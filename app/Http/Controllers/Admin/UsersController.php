<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Inertia\Inertia;
use Spatie\QueryBuilder\QueryBuilder;

class UsersController extends Controller
{
    public function index()
    {
        $users = QueryBuilder::for(User::class)
            ->allowedFilters(['name', 'email'])
            ->allowedSorts(['name', 'email', 'created_at'])
            ->where('role', '!=', 'admin');

        return Inertia::render('Admin/Users/Index', [
            'users' => paginateResponse($users)
        ]);
    }

    public function show(User $user)
    {
        $user->load([
            'payoutDetails',
            'kyc',
            'transactions' => fn($q) => $q->latest()->limit(5)
        ]);

        $orders = \App\Models\RentalOrder::with(['package.variant.rentalProduct'])
            ->where('user_id', $user->id)
            ->latest()
            ->get();

        // Mask payout details for security
        $user->payoutDetails->each(function ($payout) {
            if ($payout->type === 'bank') {
                $payout->account_number = '****' . substr($payout->account_number, -4);
                $payout->ifsc_code = '****' . substr($payout->ifsc_code, -4);
            } else {
                // Mask UPI (e.g. s***@okaxis)
                $parts = explode('@', $payout->upi_id);
                if (count($parts) === 2) {
                    $payout->upi_id = substr($parts[0], 0, 1) . '***' . '@' . $parts[1];
                } else {
                    $payout->upi_id = '****' . substr($payout->upi_id, -4);
                }
            }
        });

        return Inertia::render('Admin/Users/Show', [
            'user' => $user,
            'orders' => $orders
        ]);
    }

    public function store(\Illuminate\Http\Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'phone' => 'nullable|string|max:20',
            'password' => 'required|string|min:8',
            'role' => 'required|string|in:user,employee',
        ]);

        User::create($validated);

        return back()->with('success', 'User created successfully.');
    }

    public function update(\Illuminate\Http\Request $request, User $user)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,' . $user->id,
            'phone' => 'nullable|string|max:20',
            'password' => 'nullable|string|min:8',
            'role' => 'required|string|in:user,employee',
            'is_active' => 'required|boolean',
        ]);

        if (empty($validated['password'])) {
            unset($validated['password']);
        }

        $user->update($validated);

        return back()->with('success', 'User updated successfully.');
    }

    public function destroy(User $user)
    {
        $user->delete();

        return back()->with('success', 'User deleted successfully.');
    }
}