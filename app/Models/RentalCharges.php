<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RentalCharges extends Model
{
    protected $table = 'rental_charges';

    protected $fillable = [
        'title',
        'code',
        'type',
        'price_type',
        'price',
        'min_unit',
        'is_default',
        'is_active',
        'meta'
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'is_default' => 'boolean',
        'is_active' => 'boolean',
        'meta' => 'array',
    ];

    /*
    |--------------------------------------------------------------------------
    | Constants (Recommended)
    |--------------------------------------------------------------------------
    */

    const TYPE_ADDON = 'addon';
    const TYPE_FEE = 'fee';
    const TYPE_MANDATORY = 'mandatory';
    const TYPE_OPTIONAL = 'optional';

    const PRICE_FIXED = 'fixed';
    const PRICE_PER_UNIT = 'per_unit';

    /*
    |--------------------------------------------------------------------------
    | Scopes (VERY USEFUL)
    |--------------------------------------------------------------------------
    */

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopeDefault($query)
    {
        return $query->where('is_default', true);
    }

    /*
    |--------------------------------------------------------------------------
    | Helper Methods (Clean Business Logic)
    |--------------------------------------------------------------------------
    */

    public function calculateAmount($quantity = 1)
    {
        if ($this->price_type === self::PRICE_PER_UNIT) {
            return $this->price * $quantity;
        }

        return $this->price;
    }
}