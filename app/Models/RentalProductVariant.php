<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RentalProductVariant extends Model
{
    protected $table = 'rental_product_variants';
    protected $fillable = [
        'name',
        'rental_product_id',
        'is_active',
    ];

    public function rentalProduct()
    {
        return $this->belongsTo(RentalProducts::class);
    }

    public function packages()
    {
        return $this->hasMany(RentalPackages::class, 'variant_id');
    }

    public function units()
    {
        return $this->hasMany(InventoryUnit::class, 'variant_id');
    }
}