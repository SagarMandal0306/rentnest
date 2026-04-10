<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MaintenanceTicket extends Model
{
    protected $table= 'maintenance_tickets';

    protected $fillable= [
        'user_id',
        'rental_order_id',
        'inventory_unit_id',
        'ticket_no',
        'problem_description',
        'status',
        'admin_note',
        'handled_by',
        'resolved_at',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function rentalOrder()
    {
        return $this->belongsTo(RentalOrder::class);
    }

    public function inventoryUnit()
    {
        return $this->belongsTo(InventoryUnit::class);
    }

    public function handledBy()
    {
        return $this->belongsTo(User::class, 'handled_by');
    }

    public function media()
    {
        return $this->hasMany(MaintenanceTicketMedia::class);
    }
}