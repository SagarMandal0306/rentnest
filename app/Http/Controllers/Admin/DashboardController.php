<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $filter = $request->input('filter', 'all');
        $startDate = null;
        $endDate = null;

        switch ($filter) {
            case 'today':
                $startDate = Carbon::today();
                $endDate = Carbon::today()->endOfDay();
                break;
            case 'yesterday':
                $startDate = Carbon::yesterday();
                $endDate = Carbon::yesterday()->endOfDay();
                break;
            case 'this_month':
                $startDate = Carbon::now()->startOfMonth();
                $endDate = Carbon::now()->endOfMonth();
                break;
            case 'last_month':
                $startDate = Carbon::now()->subMonth()->startOfMonth();
                $endDate = Carbon::now()->subMonth()->endOfMonth();
                break;
            case 'this_year':
                $startDate = Carbon::now()->startOfYear();
                $endDate = Carbon::now()->endOfYear();
                break;
            case 'last_year':
                $startDate = Carbon::now()->subYear()->startOfYear();
                $endDate = Carbon::now()->subYear()->endOfYear();
                break;
            case 'quarterly':
                $startDate = Carbon::now()->startOfQuarter();
                $endDate = Carbon::now()->endOfQuarter();
                break;
            case 'custom':
                if ($request->has('start_date') && $request->has('end_date')) {
                    $startDate = Carbon::parse($request->input('start_date'))->startOfDay();
                    $endDate = Carbon::parse($request->input('end_date'))->endOfDay();
                }
                break;
        }

        $applyFilter = function ($query) use ($startDate, $endDate) {
            if ($startDate && $endDate) {
                return $query->whereBetween('created_at', [$startDate, $endDate]);
            }
            return $query;
        };

        $stats = [
            'total_users' => $applyFilter(\App\Models\User::where('role', 'user'))->count(),
            'active_users' => $applyFilter(\App\Models\User::where('role', 'user')->where('is_active', true))->count(),
            'total_subscriptions' => $applyFilter(\App\Models\RentalOrder::whereIn('status', ['approved', 'active', 'installed']))->count(),
            'total_revenue' => $applyFilter(\App\Models\PaymentTransaction::where('flow', 'in')->where('status', 'success'))->sum('amount'),
            'pending_payouts' => $applyFilter(\App\Models\PaymentTransaction::where('flow', 'out')->where('status', 'pending'))->sum('amount'),
            'total_products' => \App\Models\RentalProducts::count(),
            'total_variants' => \App\Models\RentalProductVariant::count(),
            'total_units' => \App\Models\InventoryUnit::count(),
        ];

        // For inventory, it's a snapshot, but we can filter recently added units or rented units in range
        // However, better to keep it snapshot or filter variants added in range.
        // For now, let's keep inventory as snapshot of current state but we can filter rented units if we use rental_unit_assignments table
        
        $productInventory = \App\Models\RentalProducts::with(['variants.units'])
            ->get()
            ->map(function ($product) use ($startDate, $endDate) {
                $totalUnits = 0;
                $rentedUnits = 0;
                $availableUnits = 0;
                $reservedUnits = 0;
                $maintenanceUnits = 0;
                $retiredUnits = 0;
                foreach ($product->variants as $variant) {
                    $totalUnits += $variant->units->count();
                    
                    // Detailed Status Counts
                    $counts = $variant->units->groupBy('status')->map->count();
                    $rentedUnits += $counts->get('rented', 0);
                    $availableUnits += $counts->get('available', 0);
                    $reservedUnits += $counts->get('reserved', 0);
                    $maintenanceUnits += $counts->get('maintenance', 0);
                    $retiredUnits += $counts->get('retired', 0);
                }
                return [
                    'id' => $product->id,
                    'name' => $product->name,
                    'total_units' => $totalUnits,
                    'rented_units' => $rentedUnits,
                    'available_units' => $availableUnits,
                    'reserved_units' => $reservedUnits,
                    'maintenance_units' => $maintenanceUnits,
                    'retired_units' => $retiredUnits,
                ];
            });

        $recentOrders = $applyFilter(\App\Models\RentalOrder::with(['user', 'package.variant'])->latest())
            ->take(5)
            ->get();

        // Growth Data Calculation
        $growthData = [];
        if ($filter === 'this_year' || $filter === 'last_year' || $filter === 'all') {
            $year = ($filter === 'last_year') ? Carbon::now()->subYear()->year : Carbon::now()->year;
            $months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            
            foreach ($months as $index => $monthName) {
                $monthNum = $index + 1;
                $revenue = \App\Models\PaymentTransaction::where('flow', 'in')
                    ->where('status', 'success')
                    ->whereYear('created_at', $year)
                    ->whereMonth('created_at', $monthNum)
                    ->sum('amount');
                
                $growthData[] = ['name' => $monthName, 'revenue' => (float)$revenue];
            }
        } else {
            // Default to last 7 days for small ranges or custom
            $daysCount = 7;
            if ($filter === 'this_month' || $filter === 'last_month') $daysCount = 30;
            
            $currentDate = ($endDate) ? Carbon::parse($endDate) : Carbon::now();
            for ($i = $daysCount - 1; $i >= 0; $i--) {
                $date = (isset($currentDate) ? clone $currentDate : Carbon::now())->subDays($i);
                $revenue = \App\Models\PaymentTransaction::where('flow', 'in')
                    ->where('status', 'success')
                    ->whereDate('created_at', $date)
                    ->sum('amount');
                
                $growthData[] = ['name' => $date->format('d M'), 'revenue' => (float)$revenue];
            }
        }

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
            'productInventory' => $productInventory,
            'recentOrders' => $recentOrders,
            'growthData' => $growthData,
            'maintenanceUnits' => \App\Models\InventoryUnit::with(['variant.product'])
                ->where('status', 'maintenance')
                ->latest()
                ->take(5)
                ->get(),
            'filters' => [
                'range' => $filter,
                'start_date' => $request->input('start_date'),
                'end_date' => $request->input('end_date'),
            ]
        ]);
    }
}
