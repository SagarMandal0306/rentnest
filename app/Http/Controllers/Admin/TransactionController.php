<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PaymentTransaction;
use Inertia\Inertia;
use Spatie\QueryBuilder\QueryBuilder;
use Spatie\QueryBuilder\AllowedFilter;

class TransactionController extends Controller
{
    public function index()
    {
        $transactions = QueryBuilder::for(PaymentTransaction::class)
            ->where('flow', 'in')
            ->with(['user', 'rentalOrder'])
            ->allowedFilters([
                'status',
                'order_no',
                'cf_order_id',
                AllowedFilter::partial('user_name', 'user.name'),
            ])
            ->allowedSorts(['created_at', 'amount', 'status'])
            ->latest();

        return Inertia::render('Admin/Transactions/Index', [
            'transactions' => paginateResponse($transactions),
            'filters' => request()->all(['filter', 'sort'])
        ]);
    }

    public function show(PaymentTransaction $transaction)
    {
        $transaction->load(['user', 'rentalOrder', 'rentalPayment']);

        return Inertia::render('Admin/Transactions/Show', [
            'transaction' => $transaction
        ]);
    }
}
