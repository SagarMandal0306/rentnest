<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class UserPayoutDetail extends Model
{
    protected $fillable = [
        'user_id',
        'type',
        'account_holder_name',
        'account_number',
        'ifsc_code',
        'bank_name',
        'upi_id',
        'is_default',
    ];

    protected $casts = [
        'is_default' => 'boolean',
    ];

    /**
     * Get the user that owns the payout detail.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
