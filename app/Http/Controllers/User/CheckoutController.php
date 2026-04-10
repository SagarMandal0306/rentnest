<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\RentalPackages;
use App\Models\RentalCharges;
use App\Models\RentalProductVariant;
use App\Models\UserAddress;
use App\Models\RentalOrder;
use App\Models\RentalOrderCharge;
use App\Models\RentalUnitAssign;
use App\Models\InventoryUnit;
use App\Models\RentalPayments;
use App\Services\PaymentService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Cache;
use Carbon\Carbon;
use App\Services\Notification\NotificationService;
use App\Models\PaymentTransaction;

class CheckoutController extends Controller
{
    /**
     * Display the checkout page with order summary and user addresses.
     */
    public function index(Request $request)
    {
        $request->validate([
            'variant' => 'required|exists:rental_product_variants,id',
            'package' => 'required|exists:rental_packages,id',
            'quantity' => 'required|integer|min:1',
        ]);

        $variantId = $request->input('variant');
        $packageId = $request->input('package');
        $quantity = $request->input('quantity', 1);

        $variant = RentalProductVariant::with('rentalProduct')->findOrFail($variantId);
        $package = RentalPackages::where('variant_id', $variantId)->findOrFail($packageId);

        $user = Auth::user();
        // $user->load('kyc'); // Redundant

        // Highly optimized query to avoid OOM
        $pendingOrder = RentalOrder::where('user_id', $user->id)
            ->where('status', 'draft')
            ->select('id', 'user_id', 'package_id', 'order_no', 'total_amount', 'status')
            ->whereHas('transactions', function($q) {
                $q->whereNotNull('payment_session_id')
                  ->where('status', 'pending');
            })
            ->with(['package' => function($q) {
                $q->select('id', 'variant_id')->with(['variant' => function($qv) {
                    $qv->select('id', 'rental_product_id', 'name')->with('rentalProduct:id,name');
                }]);
            }, 'transactions' => function($q) {
                $q->select('id', 'rental_order_id', 'payment_session_id', 'status')
                  ->whereNotNull('payment_session_id')
                  ->where('status', 'pending');
            }])
            ->first();

        $addresses = UserAddress::where('user_id', $user->id)
            ->orderBy('is_default', 'desc')
            ->get();

        // Fetch active rental charges
        $charges = RentalCharges::active()->get();

        // Fetch brand name from available inventory units
        $brandName = InventoryUnit::where('variant_id', $variantId)
            ->where('status', 'available')
            ->value('brand') ?: 'Multi-Brand';

        return Inertia::render('Checkout/Index', [
            'checkoutData' => [
                'variant' => [
                    'id' => $variant->id,
                    'name' => $variant->name,
                    'product_name' => $variant->rentalProduct->name,
                    'brand_name' => $brandName,
                    'image' => $variant->rentalProduct->image ? asset('storage/' . $variant->rentalProduct->image) : "/images/placeholder.png",
                ],
                'package' => [
                    'id' => $package->id,
                    'tenure' => $package->duration_months . ' Months',
                    'monthly_price' => $package->monthly_price,
                    'security_deposit' => $package->security_deposit,
                    'maintenance_charge' => $package->maintenance_charge ?? 'Free',
                    'installation_charge' => $package->installation_charge ?? 'Free',
                    'delivery_charge' => $package->delivery_charge ?? 'Free',
                ],
                'charges' => $charges,
                'quantity' => (int) $quantity,
                'auth_user_kyc_status' => $user->kyc?->status,
                'summary' => [
                    'monthly_total' => $package->monthly_price * $quantity,
                    'refundable_deposit' => $package->security_deposit * $quantity,
                ]
            ],
            'addresses' => $addresses,
            'pendingOrder' => $pendingOrder ? [
                'id' => $pendingOrder->id,
                'order_no' => $pendingOrder->order_no,
                'product_name' => $pendingOrder->package->variant->rentalProduct->name,
                'total_amount' => $pendingOrder->total_amount,
                'payment_session_id' => $pendingOrder->transactions->first()?->payment_session_id,
            ] : null,
        ]);
    }

    /**
     * Discard an unfinished pending order.
     */
    public function discardPendingOrder(RentalOrder $order)
    {
        if ($order->user_id !== Auth::id() || $order->status !== 'draft') {
            abort(403);
        }

        try {
            $this->performOrderCancellation($order);
            return back()->with('success', 'Pending order discarded successfully.');
        } catch (\Exception $e) {
            return back()->with('error', 'Failed to discard the order.');
        }
    }

    /**
     * Store a new rental order and reserve inventory units.
     */
    public function store(Request $request, PaymentService $paymentService)
    {
        $request->validate([
            'address_id' => 'required|exists:user_addresses,id',
            'payment_method' => 'required|in:online',
            'variant_id' => 'required|exists:rental_product_variants,id',
            'package_id' => 'required|exists:rental_packages,id',
            'quantity' => 'required|integer|min:1',
            'selected_charges' => 'nullable|array',
        ]);

        $variantId = $request->variant_id;
        $packageId = $request->package_id;
        $quantity = $request->quantity;
        $user = Auth::user();
        $user->load('kyc');

        // Extract phone from user or selected address
        $address = UserAddress::findOrFail($request->address_id);
        $phone = $user->phone ?: $address->phone;

        if (!$phone) {
            return response()->json(['error' => 'A valid phone number is required to place an order. Please update your profile or address.'], 422);
        }

        // Check if user is KYC verified
        if ($user->kyc?->status !== 'approved') {
            return response()->json(['error' => 'You must have an approved KYC status to place an order. Please visit your KYC Status page.'], 422);
        }

        // 1. Check for available units
        $availableUnits = InventoryUnit::where('variant_id', $variantId)
            ->where('status', 'available')
            ->limit($quantity)
            ->get();

        if ($availableUnits->count() < $quantity) {
            return response()->json(['error' => 'Sorry, requested quantity is not available for this variant.'], 422);
        }

        $package = RentalPackages::findOrFail($packageId);

        // Calculate extra charges total
        $extraChargesTotal = 0;
        if ($request->has('selected_charges')) {
            foreach ($request->selected_charges as $code => $chargeData) {
                if ($chargeData['selected']) {
                    $charge = RentalCharges::where('code', $code)->active()->first();
                    if ($charge) {
                        $qty = max($chargeData['quantity'], $charge->min_unit);
                        $extraChargesTotal += ($charge->price * $qty * $quantity);
                    }
                }
            }
        }

        $order_no = "RNT" . time();

        try {
            return DB::transaction(function () use ($request, $user, $availableUnits, $package, $quantity, $order_no, $extraChargesTotal, $paymentService, $phone) {
                // 2. Create the order
                $order = RentalOrder::create([
                    'user_id' => $user->id,
                    'package_id' => $package->id,
                    'units' => $quantity,
                    'monthly_price' => $package->monthly_price,
                    'security_deposit' => $package->security_deposit,
                    'total_amount' => (($package->monthly_price + $package->security_deposit) * $quantity) + $extraChargesTotal,
                    'status' => 'draft',
                    'user_address_id' => $request->address_id,
                    'payment_mode' => $request->payment_method,
                    'order_no' => $order_no,
                    'draft_at' => now(),
                ]);

                // Store charges snapshot
                if ($request->has('selected_charges')) {
                    foreach ($request->selected_charges as $code => $chargeData) {
                        if ($chargeData['selected']) {
                            $charge = RentalCharges::where('code', $code)->active()->first();
                            if ($charge) {
                                $qty = max($chargeData['quantity'], $charge->min_unit);
                                RentalOrderCharge::create([
                                    'rental_order_id' => $order->id,
                                    'title' => $charge->title,
                                    'code' => $charge->code,
                                    'type' => $charge->type,
                                    'amount' => $charge->price * $qty * $quantity, // Total amount for this charge across all orders/units
                                    'is_included' => true,
                                    'meta' => [
                                        'quantity' => $qty,
                                        'price_type' => $charge->price_type,
                                        'base_price' => $charge->price,
                                        'order_quantity' => $quantity // quantity of orders
                                    ]
                                ]);
                            }
                        }
                    }
                }

                // 3. Create refund payout transaction (Liability for admin)
                PaymentTransaction::create([
                    'user_id' => $user->id,
                    'rental_order_id' => $order->id,
                    'order_no' => $order_no,
                    'flow' => 'out',
                    'amount' => $order->security_deposit * $order->units,
                    'status' => 'pending',
                    'gateway' => 'manual',
                    'meta' => ['type' => 'security_deposit_refund']
                ]);

                // 4. Reserve units and create assignments
                /** @var InventoryUnit $unit */
                foreach ($availableUnits as $unit) {
                    $unit->update(['status' => 'reserved']);

                    RentalUnitAssign::create([
                        'rental_order_id' => $order->id,
                        'inventory_unit_id' => $unit->id,
                        'assigned_at' => now(),
                    ]);
                }

                // 5. Generate Payments
                // Initial 'booking' payment (Paid)
                $payment = RentalPayments::create([
                    'rental_order_id' => $order->id,
                    'amount' => $order->total_amount,
                    'type' => 'booking',
                    'month_number' => 1,
                    'due_date' => Carbon::today(),
                    'status' => 'pending',
                    'order_id' => $order->order_no, // Using order_no as gateway ref for now
                ]);

                // // Future 'monthly' payments (Pending) - BEFORE payment initiation
                // $duration = $package->duration_months;
                // if ($duration > 1) {
                //     for ($i = 1; $i < $duration; $i++) {
                //         RentalPayments::create([
                //             'rental_order_id' => $order->id,
                //             'amount' => $package->monthly_price * $quantity,
                //             'type' => 'monthly',
                //             'month_number' => $i + 1,
                //             'due_date' => Carbon::today()->addMonths($i),
                //             'status' => 'pending',
                //         ]);
                //     }
                // }

                // 6. Initiate Online Payment
                $sessionId = $paymentService->initiate($order, $payment, auth()->user(), $phone);

                return response()->json([
                    'payment_session_id' => $sessionId
                ]);
            });
        } catch (\Exception $e) {
            return response()->json(['error' => 'An error occurred while placing your order: ' . $e->getMessage()], 422);
        }
    }

    /**
     * Display the order receipt.
     */
    public function receipt($order_no)
    {
        $order = RentalOrder::with([
            'package.variant.rentalProduct',
            'address',
            'assignments.inventoryUnit',
            'charges',
            'payments'
        ])->where('order_no', $order_no)->firstOrFail();

        // Ensure the user owns the order
        if ($order->user_id !== Auth::id()) {
            abort(403);
        }

        // Format data for the frontend
        $formattedOrder = [
            'id' => $order->id,
            'status' => ucfirst($order->status),
            'date' => $order->created_at->format('F j, Y, g:i a'),
            'payment_mode' => strtoupper($order->payment_mode),
            'units' => $order->units,
            'monthly_price' => $order->monthly_price,
            'security_deposit' => $order->security_deposit,
            'total_amount' => $order->total_amount,
            'order_no' => $order->order_no,
            'address' => [
                'full_name' => $order->address->full_name,
                'address_line1' => $order->address->address_line1,
                'address_line2' => $order->address->address_line2,
                'city' => $order->address->city,
                'state' => $order->address->state,
                'postal_code' => $order->address->postal_code,
                'phone' => $order->address->phone,
            ],
            'product' => [
                'name' => $order->package->variant->rentalProduct->name,
                'variant' => $order->package->variant->name,
                'image' => $order->package->variant->rentalProduct->image ? asset('storage/' . $order->package->variant->rentalProduct->image) : "/images/placeholder.png",
                'tenure' => $order->package->duration_months . ' Months',
            ],
            'assigned_units' => $order->assignments->map(function ($assignment) {
                return [
                    'serial_number' => $assignment->inventoryUnit->serial_number,
                    'brand' => $assignment->inventoryUnit->brand,
                    'condition' => $assignment->inventoryUnit->condition,
                ];
            }),
            'charges' => $order->charges->map(function ($charge) {
                return [
                    'title' => $charge->title,
                    'code' => $charge->code,
                    'type' => $charge->type,
                    'amount' => $charge->amount,
                    'meta' => $charge->meta,
                ];
            }),
            'payments' => $order->payments->map(function ($payment) {
                return [
                    'id' => $payment->id,
                    'amount' => $payment->amount,
                    'type' => $payment->type,
                    'month_number' => $payment->month_number,
                    'due_date' => $payment->due_date->format('F j, Y'),
                    'paid_at' => $payment->paid_at ? $payment->paid_at->format('F j, Y, g:i a') : null,
                    'status' => $payment->status,
                ];
            }),
        ];

        return Inertia::render('Order/Receipt', [
            'order' => $formattedOrder
        ]);
    }

    /**
     * Cancel an existing order and release inventory units.
     */
    public function cancel($order_no)
    {
        $order = RentalOrder::where('order_no', $order_no)->firstOrFail();

        // Prevent cancellation if order is already installed or active
        $restrictedStatuses = ['installed', 'active', 'completed'];
        if (in_array(strtolower($order->status), $restrictedStatuses)) {
            return back()->with('error', 'Orders cannot be cancelled after installation. Please contact support for assistance.');
        }

        // Only allow cancellation of 'draft', 'payment_completed' or 'approved' orders
        $allowedStatuses = ['draft', 'payment_completed', 'approved'];
        if (!in_array(strtolower($order->status), $allowedStatuses)) {
            return back()->with('error', 'This order cannot be cancelled in its current state.');
        }

        try {
            $this->performOrderCancellation($order);
            return redirect()->route('profile.rentals')->with('success', 'Order cancelled successfully and units released.');
        } catch (\Exception $e) {
            return back()->with('error', 'An error occurred while cancelling the order.');
        }
    }

    /**
     * Shared logic to cancel an order and release units.
     */
    private function performOrderCancellation($order)
    {
        DB::transaction(function () use ($order) {
            // 1. Get all assigned units for this order
            $assignments = RentalUnitAssign::where('rental_order_id', $order->id)->get();

            /** @var RentalUnitAssign $assignment */
            foreach ($assignments as $assignment) {
                // 2. Make the unit available again
                InventoryUnit::where('id', $assignment->inventory_unit_id)
                    ->update(['status' => 'available']);

                // 3. Remove the assignment record
                $assignment->delete();
            }

            // 4. Update the order status to cancelled
            $order->update([
                'status' => 'cancelled',
                'cancelled_at' => now(),
            ]);

            // 5. Cancel unpaid payments
            RentalPayments::where('rental_order_id', $order->id)
                ->where('status', '!=', 'paid')
                ->update(['status' => 'cancelled']);

            // 6. Cancel pending transactions (both in/out)
            PaymentTransaction::where('rental_order_id', $order->id)
                ->where('status', 'pending')
                ->update(['status' => 'failed']);
        });
    }


    public function cashfreeReturn(Request $request, PaymentService $paymentService)
    {
        $cfOrderId = $request->order_id;
        $success = $paymentService->verify($cfOrderId);
        
        // Find transaction to get the original order_no for redirection
        $txn = PaymentTransaction::where('cf_order_id', $cfOrderId)->firstOrFail();
        $order = RentalOrder::findOrFail($txn->rental_order_id);

        if ($success==="paid") {
            return redirect()->route('order.receipt', ['order_no' => $order->order_no])
                ->with('success', 'Payment successful');
        }

        else if($success==="pending"){
            return redirect()->route('checkout', ['order_no' => $order->order_no])
                ->with('success', 'Payment is still pending ');
        }

        // If payment failed or cancelled, reject the order and release units
        try {
            $this->performOrderCancellation($order);
            return redirect()->route('order.receipt', ['order_no' => $order->order_no])
                ->with('error', 'Payment failed or cancelled. The order has been cancelled and units released.');
        } catch (\Exception $e) {
            return redirect()->route('order.receipt', ['order_no' => $order->order_no])
                ->with('error', 'Payment failed. We also encountered an error while cancelling the order.');
        }
    }

    /**
     * Send OTP for payment verification.
     */
    public function sendPaymentOtp(Request $request, RentalPayments $payment, NotificationService $notificationService)
    {
        $order = RentalOrder::findOrFail($payment->rental_order_id);
        
        // Ensure the user owns the order
        if ($order->user_id !== Auth::id()) {
            abort(403);
        }

        $otp = rand(100000, 999999);
        Cache::put('payment_otp_' . $payment->id, $otp, now()->addMinutes(5));

        $user = Auth::user();
        $notificationService =(new NotificationService());
        $notificationService->sendOtp($user, $otp, ['sms'], $user->phone);

        return back()->with('success', 'OTP sent to your email successfully.');
    }

    /**
     * Verify OTP for payment.
     */
    public function verifyPaymentOtp(Request $request, RentalPayments $payment, PaymentService $paymentService)
    {
        $request->validate([
            'otp' => 'required|numeric',
        ]);

        $order = RentalOrder::findOrFail($payment->rental_order_id);
        
        if ($order->user_id !== Auth::id()) {
            abort(403);
        }

        $cachedOtp = Cache::get('payment_otp_' . $payment->id);

        if (!$cachedOtp || $cachedOtp != $request->otp) {
            return response()->json(['errors' => ['otp' => 'Invalid or expired OTP.']], 422);
        }

        // Clear OTP
        Cache::forget('payment_otp_' . $payment->id);

        try {
            $sessionId = $paymentService->initiate($order, $payment, Auth::user());
            
            return response()->json([
                'payment_session_id' => $sessionId,
                'success' => 'OTP verified successfully. Redirecting to payment...'
            ]);
        } catch (\Exception $e) {
            return response()->json(['errors' => ['otp' => 'Payment initiation failed: ' . $e->getMessage()]], 422);
        }
    }
}