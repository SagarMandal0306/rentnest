<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\RentalProductVariant;
use Inertia\Inertia;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Storage;

class HomeController extends Controller
{
    /**
     * Get all active variants with their products and packages.
     */
    private function getActiveVariants()
    {
        return RentalProductVariant::with(['rentalProduct', 'packages'])
            ->where('is_active', true)
            ->whereHas('rentalProduct', function ($query) {
                $query->where('is_active', true);
            })
            ->get()
            ->map(function ($variant) {
                // Get min price from variant's packages
                $minPrice = $variant->packages->min('monthly_price');

                return [
                    'id' => $variant->id,
                    'name' => $variant->rentalProduct->name . ' - ' . $variant->name,
                    'slug' => $variant->rentalProduct->slug,
                    'image' => $variant->rentalProduct->image ? Storage::disk('public')->url($variant->rentalProduct->image) : null,
                    'starting_price' => $minPrice,
                ];
            });
    }

    /**
     * Home page.
     */
    public function index()
    {
        return Inertia::render('Welcome', [
            'products' => $this->getActiveVariants(),
            'canLogin' => Route::has('login'),
            'canRegister' => Route::has('register'),
            'laravelVersion' => Application::VERSION,
            'phpVersion' => PHP_VERSION,
        ]);
    }

    /**
     * Services page.
     */
    public function services()
    {
        return Inertia::render('Service', [
            'products' => $this->getActiveVariants(),
        ]);
    }
}
