<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\RentalCharges;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RentalChargesController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/RentalCharges/Index', [
            'charges' => RentalCharges::latest()->get()
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'code' => 'required|string|max:255|unique:rental_charges,code',
            'type' => 'required|in:addon,fee,mandatory,optional',
            'price_type' => 'required|in:fixed,per_unit',
            'price' => 'required|numeric|min:0',
            'min_unit' => 'required|numeric|min:0',
            'is_default' => 'required|boolean',
            'is_active' => 'required|boolean',
        ]);

        RentalCharges::create($request->all());

        return redirect()->back()->with('success', 'Rental charge created successfully.');
    }

    public function update(Request $request, $id)
    {
        $charge = RentalCharges::findOrFail($id);

        $request->validate([
            'title' => 'required|string|max:255',
            'code' => 'required|string|max:255|unique:rental_charges,code,' . $id,
            'type' => 'required|in:addon,fee,mandatory,optional',
            'price_type' => 'required|in:fixed,per_unit',
            'price' => 'required|numeric|min:0',
            'min_unit' => 'required|numeric|min:0',
            'is_default' => 'required|boolean',
            'is_active' => 'required|boolean',
        ]);

        $charge->update($request->all());

        return redirect()->back()->with('success', 'Rental charge updated successfully.');
    }

    public function destroy($id)
    {
        $charge = RentalCharges::findOrFail($id);
        $charge->delete();

        return redirect()->back()->with('success', 'Rental charge deleted successfully.');
    }
}