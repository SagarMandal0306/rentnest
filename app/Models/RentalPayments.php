<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RentalPayments extends Model
{
    protected $table = 'rental_payments';

    protected $fillable = [
        'rental_order_id',
        'amount',
        'type',
        'month_number',
        'due_date',
        'paid_at',
        'status',
        'order_id'
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'due_date' => 'date',
        'paid_at' => 'datetime',
    ];

    public function rentalOrder()
    {
        return $this->belongsTo(RentalOrder::class, 'rental_order_id');
    }

    public function transactions()
    {
        return $this->hasMany(PaymentTransaction::class, 'rental_payment_id');
    }
}
