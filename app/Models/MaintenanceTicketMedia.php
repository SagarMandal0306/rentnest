<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MaintenanceTicketMedia extends Model
{
    protected $table = 'maintenance_ticket_media';

    protected $fillable = [
        'maintenance_ticket_id',
        'file_path',
        'mime_type',
    ];

    protected $appends = ['file_url'];

    public function getFileUrlAttribute()
    {
        if (!$this->id) return null;

        // If the current user is an admin, use the admin serve route
        if (auth()->check() && auth()->user()->role === 'admin') {
            return route('admin.maintenance_tickets.serve', $this->id);
        }

        return route('profile.maintenance.serve', $this->id);
    }

    public function maintenanceTicket()
    {
        return $this->belongsTo(MaintenanceTicket::class);
    }
}