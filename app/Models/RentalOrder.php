<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Model;


class RentalOrder extends Model
{
    protected $table = 'rental_orders';

    protected $fillable = [
        'user_id',
        'package_id',
        'units',
        'monthly_price',
        'security_deposit',
        'total_amount',
        'status',
        'payment_type',
        'user_address_id',
        'payment_mode',
        'order_no',
        'draft_at',
        'approved_at',
        'installed_at',
        'active_at',
        'completed_at',
        'cancelled_at',
        'rejected_at'
    ];
    
    protected $casts = [
        'draft_at' => 'datetime',
        'approved_at' => 'datetime',
        'installed_at' => 'datetime',
        'active_at' => 'datetime',
        'completed_at' => 'datetime',
        'cancelled_at' => 'datetime',
        'rejected_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function package()
    {
        return $this->belongsTo(RentalPackages::class);
    }

    public function assignments()
    {
        return $this->hasMany(RentalUnitAssign::class);
    }

    public function address()
    {
        return $this->belongsTo(UserAddress::class, 'user_address_id');
    }

    public function charges()
    {
        return $this->hasMany(RentalOrderCharge::class);
    }

    public function payments()
    {
        return $this->hasMany(RentalPayments::class, 'rental_order_id');
    }

    public function transactions()
    {
        return $this->hasMany(PaymentTransaction::class);
    }
}