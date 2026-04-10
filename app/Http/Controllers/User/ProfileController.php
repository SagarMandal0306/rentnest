<?php

namespace App\Http\Controllers\User;
use App\Http\Controllers\Controller;
use App\Models\RentalOrder;
use App\Models\User;
use App\Models\UserAddress;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use Log;
use Spatie\QueryBuilder\QueryBuilder;

class ProfileController extends Controller
{
    public function update(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:20',
            'alternate_phone' => 'nullable|string|max:20',
            'dob' => 'nullable|date',
        ]);

        $user = auth()->user();
        $user->update($request->only('name', 'phone', 'alternate_phone', 'dob'));

        return Redirect::back()->with('success', 'Profile updated successfully.');
    }

    public function index()
    {
       
       
        $user = User::findOrFail(auth()->user()->id);
        return Inertia::render('Profile/Index', [
            'user' => $user
        ]);
    }

    public function personal()
    {
        $user = User::findOrFail(auth()->user()->id);
        return Inertia::render('Profile/Personal', [
            'user' => $user
        ]);
    }

    public function address()
    {
        $addresses = UserAddress::where('user_id', auth()->id())->get();
        return Inertia::render('Profile/Address', [
            'addresses' => $addresses
        ]);
    }

    public function storeAddress(Request $request)
    {
        $request->validate([
            'label' => 'nullable|string|max:50',
            'full_name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:20',
            'address_line1' => 'required|string|max:255',
            'address_line2' => 'nullable|string|max:255',
            'city' => 'required|string|max:100',
            'state' => 'nullable|string|max:100',
            'postal_code' => 'nullable|string|max:20',
            'country' => 'required|string|max:100',
            'is_default' => 'boolean',
        ]);

        $user = auth()->user();

        // If this is the first address or explicitly set as default, handle default status
        if ($request->is_default || UserAddress::where('user_id', $user->id)->count() === 0) {
            UserAddress::where('user_id', $user->id)->update(['is_default' => false]);
            $is_default = true;
        } else {
            $is_default = false;
        }

        UserAddress::create([
            'user_id' => $user->id,
            'label' => $request->label,
            'full_name' => $request->full_name,
            'phone' => $request->phone,
            'address_line1' => $request->address_line1,
            'address_line2' => $request->address_line2,
            'city' => $request->city,
            'state' => $request->state,
            'postal_code' => $request->postal_code,
            'country' => $request->country,
            'is_default' => $is_default,
        ]);

        return Redirect::back()->with('success', 'Address added successfully.');
    }

    public function updateAddress(Request $request, UserAddress $address)
    {
        if ($address->user_id !== auth()->id()) {
            abort(403);
        }

        $request->validate([
            'label' => 'nullable|string|max:50',
            'full_name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:20',
            'address_line1' => 'required|string|max:255',
            'address_line2' => 'nullable|string|max:255',
            'city' => 'required|string|max:100',
            'state' => 'nullable|string|max:100',
            'postal_code' => 'nullable|string|max:20',
            'country' => 'required|string|max:100',
            'is_default' => 'boolean',
        ]);

        if ($request->is_default && !$address->is_default) {
            UserAddress::where('user_id', auth()->id())->update(['is_default' => false]);
        }

        $address->update($request->all());

        return Redirect::back()->with('success', 'Address updated successfully.');
    }

    public function deleteAddress(UserAddress $address)
    {
        if ($address->user_id !== auth()->id()) {
            abort(403);
        }

        $address->delete();

        // If we deleted the default address, set another one as default if exists
        if ($address->is_default) {
            $next = UserAddress::where('user_id', auth()->id())->first();
            if ($next) {
                $next->update(['is_default' => true]);
            }
        }

        return Redirect::back()->with('success', 'Address deleted successfully.');
    }

    public function setDefaultAddress(UserAddress $address)
    {
        if ($address->user_id !== auth()->id()) {
            abort(403);
        }

        UserAddress::where('user_id', auth()->id())->update(['is_default' => false]);
        $address->update(['is_default' => true]);

        return Redirect::back()->with('success', 'Default address updated.');
    }

    public function kyc()
    {
        $user = User::with('kyc.documents')->findOrFail(auth()->user()->id);

        if ($user->kyc && $user->kyc->documents) {
            $user->kyc->documents->each(function ($doc) {
                $doc->append('image_url');
            });
        }

        return Inertia::render('Profile/KYC', [
            'user' => $user
        ]);
    }

    public function rentals()
    {
        $orders = QueryBuilder::for(RentalOrder::class)->
            where('user_id', auth()->id())->
            allowedFields(['id', 'order_number', 'status', 'total_amount', 'created_at', 'updated_at'])
            ->with('package:id,duration_months')
            ->orderBy('created_at', 'desc');


        return Inertia::render('Profile/Rentals', [
            'orders' => paginateResponse($orders),
        ]);
    }

    public function settings()
    {
        $user = User::findOrFail(auth()->user()->id);
        return Inertia::render('Profile/Settings', [
            'user' => $user
        ]);
    }
}
