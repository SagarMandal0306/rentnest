<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\InventoryUnit;
use Illuminate\Http\Request;

class RentalUnitsController extends Controller
{
    public function updateStatus(Request $request, InventoryUnit $unit)
    {
        $request->validate([
            'status' => 'required|in:available,reserved,rented,maintenance,retired'
        ]);

        $unit->update([
            'status' => $request->status
        ]);

        return redirect()->back()->with('success', 'Unit status updated successfully.');
    }
}