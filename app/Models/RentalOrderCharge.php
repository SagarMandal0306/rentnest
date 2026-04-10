<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RentalOrderCharge extends Model
{
    use HasFactory;

    protected $table = 'rental_order_charges';

    protected $fillable = [
        'rental_order_id',
        'title',
        'code',
        'type',
        'amount',
        'is_included',
        'meta',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'is_included' => 'boolean',
        'meta' => 'array', // auto JSON decode/encode
    ];

    /**
     * Relationship: Charge belongs to Rental Order
     */
    public function rentalOrder()
    {
        return $this->belongsTo(RentalOrder::class);
    }
}