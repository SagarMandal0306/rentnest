<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\RentalOrder;
use Inertia\Inertia;
use Spatie\QueryBuilder\QueryBuilder;
use Spatie\QueryBuilder\AllowedFilter;
use App\Models\InventoryUnit;
use App\Models\RentalUnitAssign;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;
use App\Models\RentalPayments;

class OrdersController extends Controller
{
    public function index()
    {
        $orders = QueryBuilder::for(RentalOrder::class)
            ->with(['user', 'package.variant.rentalProduct', 'address'])
            ->allowedFilters([
                'status',
                'order_no',
                AllowedFilter::partial('user_name', 'user.name'),
                AllowedFilter::partial('product_name', 'package.variant.name'),
            ])
            ->allowedSorts(['created_at', 'total_amount', 'status'])
            ->latest();

        return Inertia::render('Admin/Orders/Index', [
            'orders' => paginateResponse($orders)
        ]);
    }

    public function show(RentalOrder $order)
    {
        $order->load([
            'user',
            'package.variant.rentalProduct',
            'address',
            'assignments.unit',
            'charges',
            'payments.transactions' => function ($q) {
                $q->where('status', 'success')->latest();
            }
        ]);

        $availableUnits = InventoryUnit::where('variant_id', $order->package->variant_id)
            ->where('status', 'available')
            ->get();

        return Inertia::render('Admin/Orders/Show', [
            'order' => array_merge($order->toArray(), [
                'payments' => $order->payments->map(function ($payment) {
                    return [
                        'id' => $payment->id,
                        'amount' => $payment->amount,
                        'type' => $payment->type,
                        'month_number' => $payment->month_number,
                        'due_date' => $payment->due_date->format('F j, Y'),
                        'paid_at' => $payment->paid_at ? $payment->paid_at->format('F j, Y, g:i a') : null,
                        'status' => $payment->status,
                        'transaction_id' => $payment->transactions->first()?->id,
                    ];
                }),
            ]),
            'availableUnits' => $availableUnits
        ]);
    }

    public function assignUnit(RentalOrder $order, Request $request)
    {
        $request->validate([
            'inventory_unit_id' => 'required|exists:inventory_units,id'
        ]);

        // Prevent assignment for cancelled or rejected orders
        if (in_array(strtolower($order->status), ['cancelled', 'rejected'])) {
            return back()->with('error', 'Cannot assign units to a ' . $order->status . ' order.');
        }

        // Check if order still needs units
        if ($order->assignments()->count() >= $order->units) {
            return back()->with('error', 'Maximum units already assigned to this order.');
        }

        DB::transaction(function () use ($order, $request) {
            $unit = InventoryUnit::findOrFail($request->inventory_unit_id);
            $unit->update(['status' => 'reserved']);

            RentalUnitAssign::create([
                'rental_order_id' => $order->id,
                'inventory_unit_id' => $unit->id,
                'assigned_at' => now(),
            ]);
        });

        return back()->with('success', 'Unit assigned successfully.');
    }

    public function unassignUnit(RentalOrder $order, RentalUnitAssign $assignment)
    {
        // Ensure the assignment belongs to the order
        if ($assignment->rental_order_id !== $order->id) {
            abort(403);
        }

        DB::transaction(function () use ($assignment) {
            $unit = $assignment->unit;
            $unit->update(['status' => 'available']);
            $assignment->delete();
        });

        return back()->with('success', 'Unit unassigned successfully.');
    }

    public function updateStatus(RentalOrder $order, Request $request)
    {
        $request->validate([
            'status' => 'required|string|in:draft,approved,installed,active,completed,cancelled,rejected',
            'installation_date' => 'nullable|date',
        ]);
        if ($request->status === 'rejected') {

            foreach ($order->assignments as $assignment) {

                if ($assignment->inventoryUnit) {
                    $assignment->inventoryUnit->update([
                        'status' => 'available'
                    ]);
                }
                $assignment->delete();
            }
        } else if ($request->status === 'active') {
            foreach ($order->assignments as $assignment) {

                if ($assignment->inventoryUnit) {
                    $assignment->inventoryUnit->update([
                        'status' => 'rented'
                    ]);
                }
            }
        }

        $status = $request->status;
        $orderData = ['status' => $status];

        // Map status to timestamp column
        $timestampColumn = match ($status) {
            'approved' => 'approved_at',
            'installed' => 'installed_at',
            'active' => 'active_at',
            'completed' => 'completed_at',
            'cancelled' => 'cancelled_at',
            'rejected' => 'rejected_at',
            default => null,
        };

        if ($timestampColumn) {
            // Use provided installation_date if status is 'approved'
            if ($status === 'approved' && $request->installation_date) {
                $orderData['installed_at'] = Carbon::parse($request->installation_date);
                $orderData[$timestampColumn] = now();
            } else if ($status === 'installed' && $request->installation_date) {
                // Keep the installed status logic as fallback or for manual adjustments
                $orderData[$timestampColumn] = Carbon::parse($request->installation_date);
            } else {
                $orderData[$timestampColumn] = now();
            }
        }

        DB::transaction(function () use ($order, $status, $orderData, $request) {
            $order->update($orderData);

            // If marked as approved, generate the payment schedule
            if ($status === 'approved') {
                $installationDate = $orderData['installed_at'] ?? now();
                $package = $order->package;
                $duration = $package->duration_months;
                $quantity = $order->units;

                if ($duration > 1) {
                    // Month 1 (Booking) is already created during checkout
                    // Generate from Month 2 onwards
                    for ($i = 1; $i < $duration; $i++) {
                        // Avoid duplicates if admin updates status multiple times
                        RentalPayments::firstOrCreate([
                            'rental_order_id' => $order->id,
                            'month_number' => $i + 1,
                            'type' => 'monthly',
                        ], [
                            'amount' => $package->monthly_price * $quantity,
                            'due_date' => Carbon::parse($installationDate)->addMonths($i),
                            'status' => 'pending',
                        ]);
                    }
                }
            }
        });

        return back()->with('success', 'Order status updated to ' . ucfirst($request->status) . ' successfully.');
    }
}
