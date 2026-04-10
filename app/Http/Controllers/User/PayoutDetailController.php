<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\UserPayoutDetail;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class PayoutDetailController extends Controller
{
    public function index()
    {
        $payoutDetails = Auth::user()->payoutDetails()->latest()->get();
        return Inertia::render('Profile/Payout', [
            'payoutDetails' => $payoutDetails
        ]);
    }

    public function store(Request $request)
    {
        $user = Auth::user();

        if ($user->payoutDetails()->count() >= 5) {
            return back()->with('error', 'You can only have up to 5 payout methods.');
        }

        $validated = $request->validate([
            'type' => 'required|in:bank,upi',
            'account_holder_name' => 'required_if:type,bank|nullable|string|max:255',
            'account_number' => 'required_if:type,bank|nullable|string|max:255',
            'ifsc_code' => 'required_if:type,bank|nullable|string|max:25',
            'bank_name' => 'required_if:type,bank|nullable|string|max:255',
            'upi_id' => 'required_if:type,upi|nullable|string|max:255',
            'is_default' => 'boolean',
        ]);

        if ($validated['is_default'] ?? false) {
            $user->payoutDetails()->update(['is_default' => false]);
        }

        $user->payoutDetails()->create($validated);

        return back()->with('success', 'Payout method added successfully.');
    }

    public function update(Request $request, UserPayoutDetail $payoutDetail)
    {
        if ($payoutDetail->user_id !== Auth::id()) {
            abort(403);
        }

        $validated = $request->validate([
            'type' => 'required|in:bank,upi',
            'account_holder_name' => 'required_if:type,bank|nullable|string|max:255',
            'account_number' => 'required_if:type,bank|nullable|string|max:255',
            'ifsc_code' => 'required_if:type,bank|nullable|string|max:25',
            'bank_name' => 'required_if:type,bank|nullable|string|max:255',
            'upi_id' => 'required_if:type,upi|nullable|string|max:255',
            'is_default' => 'boolean',
        ]);

        if ($validated['is_default'] ?? false) {
            Auth::user()->payoutDetails()->update(['is_default' => false]);
        }

        $payoutDetail->update($validated);

        return back()->with('success', 'Payout method updated successfully.');
    }

    public function destroy(UserPayoutDetail $payoutDetail)
    {
        if ($payoutDetail->user_id !== Auth::id()) {
            abort(403);
        }

        $payoutDetail->delete();

        return back()->with('success', 'Payout method removed successfully.');
    }

    public function setDefault(UserPayoutDetail $payoutDetail)
    {
        if ($payoutDetail->user_id !== Auth::id()) {
            abort(403);
        }

        Auth::user()->payoutDetails()->update(['is_default' => false]);
        $payoutDetail->update(['is_default' => true]);

        return back()->with('success', 'Default payout method updated.');
    }
}
