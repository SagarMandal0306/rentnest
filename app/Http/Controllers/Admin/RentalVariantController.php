<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\RentalProductVariant;
use App\Models\RentalProducts;
use App\Models\RentalPackages;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class RentalVariantController extends Controller
{
    public function index(Request $request)
    {
        $query = RentalProductVariant::with(['rentalProduct', 'packages', 'units.activeAssignment.rentalOrder.user'])
            ->withCount('units');

        if ($request->has('filter.name')) {
            $query->where('name', 'like', '%' . $request->input('filter.name') . '%');
        }

        $sort = $request->input('sort', 'id');
        $direction = str_starts_with($sort, '-') ? 'desc' : 'asc';
        $column = ltrim($sort, '-');

        if (in_array($column, ['id', 'name', 'created_at'])) {
            $query->orderBy($column, $direction);
        } else {
            $query->orderBy('id', 'desc');
        }

        $variants = $query->paginate($request->input('per_page', 10))->withQueryString();

        return Inertia::render('Admin/RentalVariants/Index', [
            'variants' => $variants,
            'filters' => $request->only(['filter', 'sort'])
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/RentalVariants/Form', [
            'products' => RentalProducts::where('is_active', true)->get(),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'rental_product_id' => 'required|exists:rental_products,id',
            'name' => 'required|string|max:255',
            'is_active' => 'required|boolean',
            'packages' => 'required|array|min:1',
            'packages.*.duration_months' => 'required|integer|min:1',
            'packages.*.monthly_price' => 'required|numeric|min:0',
            'packages.*.security_deposit' => 'required|numeric|min:0',
            'packages.*.maintenance_charge' => 'required|string|max:255',
            'packages.*.installation_charge' => 'required|string|max:255',
            'packages.*.delivery_charge' => 'required|string|max:255',
            'units' => 'nullable|array',
            'units.*.serial_number' => 'required|string|distinct|unique:inventory_units,serial_number',
            'units.*.brand' => 'nullable|string|max:255',
            'units.*.model_number' => 'nullable|string|max:255',
            'units.*.condition' => 'required|in:new,good,needs_service,damaged',
            'units.*.status' => 'required|in:available,reserved,rented,maintenance,retired',
            'units.*.purchase_date' => 'nullable|date',
            'units.*.purchase_cost' => 'nullable|numeric|min:0|max:10000000',
        ], [
            'units.*.purchase_cost.max' => 'The purchase cost for Unit #:position cannot exceed ₹1,00,00,000.',
            'units.*.serial_number.unique' => 'The serial number in row #:position is already taken.',
            'units.*.serial_number.required' => 'Serial number is required for row #:position.',
        ]);

        DB::transaction(function () use ($request) {
            $variant = RentalProductVariant::create([
                'rental_product_id' => $request->rental_product_id,
                'name' => $request->name,
                'is_active' => $request->is_active,
            ]);

            foreach ($request->packages as $packageData) {
                $variant->packages()->create($packageData);
            }

            if ($request->has('units')) {
                foreach ($request->units as $unitData) {
                    $variant->units()->create($unitData);
                }
            }
        });

        return redirect()->route('admin.rental_variants.index')
            ->with('success', 'Variant, packages and units created successfully.');
    }

    public function show($id)
    {
        $variant = RentalProductVariant::with(['rentalProduct', 'packages', 'units.activeAssignment.rentalOrder.user'])->findOrFail($id);

        return Inertia::render('Admin/RentalVariants/Show', [
            'variant' => $variant
        ]);
    }

    public function edit($id)
    {
        $variant = RentalProductVariant::with(['packages', 'units'])->findOrFail($id);

        return Inertia::render('Admin/RentalVariants/Form', [
            'variant' => $variant,
            'products' => RentalProducts::where('is_active', true)->get(),
        ]);
    }

    public function update(Request $request, $id)
    {
        $variant = RentalProductVariant::findOrFail($id);

        $rules = [
            'rental_product_id' => 'required|exists:rental_products,id',
            'name' => 'required|string|max:255',
            'is_active' => 'required|boolean',
            'packages' => 'required|array|min:1',
            'packages.*.duration_months' => 'required|integer|min:1',
            'packages.*.monthly_price' => 'required|numeric|min:0',
            'packages.*.security_deposit' => 'required|numeric|min:0',
            'packages.*.maintenance_charge' => 'required|string|max:255',
            'packages.*.installation_charge' => 'required|string|max:255',
            'packages.*.delivery_charge' => 'required|string|max:255',
            'units' => 'nullable|array',
            'units.*.id' => 'nullable|exists:inventory_units,id',
            'units.*.serial_number' => 'required|string|distinct',
            'units.*.brand' => 'nullable|string|max:255',
            'units.*.model_number' => 'nullable|string|max:255',
            'units.*.condition' => 'required|in:new,good,needs_service,damaged',
            'units.*.status' => 'required|in:available,reserved,rented,maintenance,retired',
            'units.*.purchase_date' => 'nullable|date',
            'units.*.purchase_cost' => 'nullable|numeric|min:0|max:10000000',
        ];

        if ($request->has('units')) {
            foreach ($request->units as $index => $unit) {
                $rules["units.$index.serial_number"] = [
                    'required',
                    'string',
                    'distinct',
                    Rule::unique('inventory_units', 'serial_number')
                        ->ignore($unit['id'] ?? null),
                ];
            }
        }

        $request->validate($rules, [
            'units.*.purchase_cost.max' => 'The purchase cost for Unit #:position cannot exceed ₹1,00,00,000.',
            'units.*.serial_number.unique' => 'The serial number in row #:position is already taken.',
            'units.*.serial_number.required' => 'Serial number is required for row #:position.',
        ]);

        DB::transaction(function () use ($request, $variant) {
            $variant->update([
                'rental_product_id' => $request->rental_product_id,
                'name' => $request->name,
                'is_active' => $request->is_active,
            ]);

            // Sync Packages
            if ($request->has('packages')) {
                $inputPackageIds = array_filter(array_column($request->packages, 'id'));

                // Identify packages to delete (those not in the request)
                $packagesToDelete = $variant->packages()->whereNotIn('id', $inputPackageIds)->get();

                foreach ($packagesToDelete as $package) {
                    try {
                        $package->delete();
                    } catch (\Illuminate\Database\QueryException $e) {
                        // If package is linked to orders, we can't delete it. 
                        // We might want to mark it as inactive here if we had an is_active flag on packages,
                        // but for now we'll just skip deletion to avoid crashing.
                        if ($e->getCode() !== '23000') {
                            throw $e;
                        }
                    }
                }

                foreach ($request->packages as $packageData) {
                    if (isset($packageData['id'])) {
                        $variant->packages()->where('id', $packageData['id'])->update($packageData);
                    } else {
                        $variant->packages()->create($packageData);
                    }
                }
            }

            // Sync Units
            if ($request->has('units')) {
                $inputUnitIds = array_filter(array_column($request->units, 'id'));

                // Delete units that are no longer in the input
                $variant->units()->whereNotIn('id', $inputUnitIds)->delete();

                foreach ($request->units as $unitData) {
                    if (isset($unitData['id'])) {
                        $variant->units()->where('id', $unitData['id'])->update($unitData);
                    } else {
                        $variant->units()->create($unitData);
                    }
                }
            } else {
                $variant->units()->delete();
            }
        });

        return redirect()->route('admin.rental_variants.index')
            ->with('success', 'Variant and associations updated successfully.');
    }

    public function destroy($id)
    {
        $variant = RentalProductVariant::findOrFail($id);
        $variant->delete();

        return redirect()->back()->with('success', 'Variant deleted successfully.');
    }
}