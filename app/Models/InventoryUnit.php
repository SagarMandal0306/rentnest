<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InventoryUnit extends Model{
    protected $table='inventory_units';

    protected $fillable=[
        'variant_id',
        'serial_number',
        'brand',
        'model_number',
        'condition',
        'status',
        'purchase_date',
        'purchase_cost',
    ];

    public function variant(){
        return $this->belongsTo(RentalProductVariant::class);
    }

    public function assignments()
    {
        return $this->hasMany(RentalUnitAssign::class, 'inventory_unit_id');
    }

    public function activeAssignment()
    {
        return $this->hasOne(RentalUnitAssign::class, 'inventory_unit_id')->whereNull('returned_at');
    }
}