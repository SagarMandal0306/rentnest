<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RentalPackages extends Model{
    protected $table = 'rental_packages';
    protected $fillable = [
        'variant_id',
        'duration_months',
        'monthly_price',
        'security_deposit',
        'is_active',
        'maintenance_charge',
        'installation_charge',
        'delivery_charge'
    ];

    public function variant(){
        return $this->belongsTo(RentalProductVariant::class);
    }
}