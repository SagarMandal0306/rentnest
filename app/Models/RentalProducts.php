<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class RentalProducts extends Model
{
    protected $table = 'rental_products';
    protected $appends = ['image_url'];
    protected $fillable = [
        'name',
        'slug',
        'image',
        'is_active',
    ];

    public function variants()
    {
        return $this->hasMany(RentalProductVariant::class, 'rental_product_id', 'id');
    }

    public function getImageUrlAttribute()
    {
        return $this->image ? Storage::disk('public')->url($this->image) : "/images/placeholder.png";
    }
}