<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\MaintenanceTicket;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\QueryBuilder\QueryBuilder;
use Spatie\QueryBuilder\AllowedFilter;
use Illuminate\Support\Facades\Storage;
use App\Models\MaintenanceTicketMedia;

class MaintenanceTicketController extends Controller
{
    public function index()
    {
        $tickets = QueryBuilder::for(MaintenanceTicket::class)
            ->with(['user', 'inventoryUnit', 'rentalOrder'])
            ->allowedFilters([
                'status',
                'ticket_no',
                AllowedFilter::partial('user_name', 'user.name'),
            ])
            ->allowedSorts(['created_at', 'status'])
            ->latest();

        return Inertia::render('Admin/Maintenance/Index', [
            'tickets' => paginateResponse($tickets)
        ]);
    }

    public function show(MaintenanceTicket $maintenance_ticket)
    {
        $maintenance_ticket->load(['user', 'media', 'inventoryUnit.variant', 'rentalOrder']);

        return Inertia::render('Admin/Maintenance/Show', [
            'ticket' => $maintenance_ticket
        ]);
    }

    public function update(Request $request, MaintenanceTicket $maintenance_ticket)
    {
        $request->validate([
            'status' => 'required|in:pending,approved,in_progress,resolved,rejected',
            'admin_note' => 'nullable|string',
        ]);

        $updateData = [
            'status' => $request->status,
            'admin_note' => $request->admin_note,
        ];

        if ($request->status === 'resolved' && !$maintenance_ticket->resolved_at) {
            $updateData['resolved_at'] = now();
        }

        if (!$maintenance_ticket->handled_by) {
            $updateData['handled_by'] = auth()->id();
        }

        $maintenance_ticket->update($updateData);

        return back()->with('success', 'Ticket updated successfully.');
    }

    public function serve(MaintenanceTicketMedia $media)
    {
        // Admin middleware already covers authorization for this whole controller
        if (!Storage::disk('private')->exists($media->file_path)) {
            // Check public disk for legacy images
            if (Storage::disk('public')->exists($media->file_path)) {
                return Storage::disk('public')->response($media->file_path);
            }
            abort(404, 'File not found.');
        }

        return Storage::disk('private')->response($media->file_path);
    }
}
