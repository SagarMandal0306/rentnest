<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RentalUnitAssign extends Model
{
    protected $table = 'rental_unit_assignments';

    protected $fillable = [
        'rental_order_id',
        'inventory_unit_id',
        'assigned_at',
        'returned_at',
    ];

    public function rentalOrder()
    {
        return $this->belongsTo(RentalOrder::class);
    }

    public function inventoryUnit()
    {
        return $this->belongsTo(InventoryUnit::class);
    }

    public function unit()
    {
        return $this->belongsTo(InventoryUnit::class, 'inventory_unit_id');
    }
}