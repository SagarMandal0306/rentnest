<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PaymentTransaction;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\QueryBuilder\QueryBuilder;
use Spatie\QueryBuilder\AllowedFilter;

class PayoutController extends Controller
{
    /**
     * Display a listing of payout transactions.
     */
    public function index()
    {
        $payouts = QueryBuilder::for(PaymentTransaction::class)
            ->where('flow', 'out')
            ->with(['user', 'rentalOrder'])
            ->allowedFilters([
                'status',
                'order_no',
                AllowedFilter::partial('user_name', 'user.name'),
            ])
            ->allowedSorts(['created_at', 'amount', 'status'])
            ->latest();

        return Inertia::render('Admin/Payouts/Index', [
            'payouts' => paginateResponse($payouts),
            'filters' => request()->all(['filter', 'sort'])
        ]);
    }

    /**
     * Display the specified payout transaction.
     */
    public function show(PaymentTransaction $transaction)
    {
        // Ensure it's a payout
        if ($transaction->flow !== 'out') {
            abort(404);
        }

        $transaction->load(['user.payoutDetails', 'rentalOrder', 'rentalPayment']);

        return Inertia::render('Admin/Payouts/Show', [
            'payout' => $transaction
        ]);
    }

    /**
     * Update the status of a payout transaction.
     */
    public function updateStatus(Request $request, PaymentTransaction $transaction)
    {
        // Ensure it's a payout
        if ($transaction->flow !== 'out') {
            abort(403);
        }

        $request->validate([
            'status' => 'required|in:success,failed,pending'
        ]);

        $transaction->update([
            'status' => $request->status,
            'paid_at' => $request->status === 'success' ? now() : null
        ]);

        return back()->with('success', 'Payout status updated successfully.');
    }
}
