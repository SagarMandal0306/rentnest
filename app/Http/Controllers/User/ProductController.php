<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\RentalProducts;
use App\Models\RentalProductVariant;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    public function show($slug)
    {
        $product = RentalProducts::where('slug', $slug)
            ->where('is_active', true)
            ->with([
                'variants' => function ($query) {
                    $query->where('is_active', true)->with([
                        'packages' => function ($query) {
                            $query->orderBy('duration_months', 'asc');
                        }
                    ]);
                }
            ])
            ->firstOrFail();

        // Process data for the frontend
        $formattedProduct = [
            'id' => $product->id,
            'name' => $product->name,
            'description' => $product->description ?? "Quality rental solution with multiple variants to suit your needs.",
            'image' => $product->image ? Storage::disk('public')->url($product->image) : "/images/placeholder.png",
            'variants' => $product->variants->map(function ($variant) {
                return [
                    'id' => $variant->id,
                    'name' => $variant->name,
                    'subtitle' => $variant->name . ' Capacity',
                    'description' => "Selected variant: " . $variant->name,
                    'pricing' => $variant->packages->map(function ($package) {
                        return [
                            'id' => $package->id,
                            'tenure' => $package->duration_months . ' Months',
                            'price' => $package->monthly_price,
                            'security_deposit' => $package->security_deposit,
                            'maintenance_charge' => $package->maintenance_charge ?? 'Free',
                            'installation_charge' => $package->installation_charge ?? 'Free',
                            'delivery_charge' => $package->delivery_charge ?? 'Free',
                            'label' => $package->duration_months >= 12 ? "Best Value" : ($package->duration_months >= 6 ? "Medium Term" : "Short Term"),
                        ];
                    })->values()
                ];
            }),
            'features' => [
                "Free Installation",
                "Periodic Maintenance",
                "Quick Support",
                "Free Delivery & Pickup",
                "Inverter Technology (where applicable)",
                "Energy Efficient"
            ]
        ];

        return Inertia::render('Product/Details', [
            'product' => $formattedProduct,
            'initialVariantId' => request()->query('variant')
        ]);
    }
}
