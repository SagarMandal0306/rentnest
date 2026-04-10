<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PaymentTransaction extends Model
{
    protected $table = 'payment_transactions';

    protected $fillable = [
        'rental_order_id',
        'user_id',
        'rental_payment_id',
        'order_no',
        'flow',
        'gateway',
        'amount',
        'cf_order_id',
        'cf_payment_id',
        'payment_session_id',
        'status',
        'meta',
        'paid_at',
    ];

    protected $casts = [
        'meta' => 'array',
        'paid_at' => 'datetime',
        'amount' => 'decimal:2',
    ];

    /**
     * Get the user that owns the transaction.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the rental order associated with the transaction.
     */
    public function rentalOrder(): BelongsTo
    {
        return $this->belongsTo(RentalOrder::class);
    }

    /**
     * Get the rental payment record that this transaction is linked to.
     */
    public function rentalPayment(): BelongsTo
    {
        return $this->belongsTo(RentalPayments::class, 'rental_payment_id');
    }
}
