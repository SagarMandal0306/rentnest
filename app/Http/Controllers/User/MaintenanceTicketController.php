<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\MaintenanceTicket;
use App\Models\MaintenanceTicketMedia;
use App\Models\RentalOrder;
use App\Models\InventoryUnit;
use App\Models\RentalUnitAssign;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Spatie\QueryBuilder\QueryBuilder;

class MaintenanceTicketController extends Controller
{
    public function index()
    {
        $tickets = QueryBuilder::for(MaintenanceTicket::class)
            ->where('user_id', auth()->id())
            ->with(['inventoryUnit', 'rentalOrder'])
            ->orderBy('created_at', 'desc');

        $hasActiveRentals = RentalUnitAssign::whereHas('rentalOrder', function ($query) {
            $query->where('user_id', auth()->id())
                ->where('status', 'active');
        })->exists();

        return Inertia::render('Profile/Maintenance/Index', [
            'tickets' => paginateResponse($tickets),
            'hasActiveRentals' => $hasActiveRentals
        ]);
    }

    public function create()
    {
        // Get units assigned to this user through rental orders
        $assignments = RentalUnitAssign::whereHas('rentalOrder', function ($query) {
            $query->where('user_id', auth()->id())
                ->where('status', 'active');
        })
            ->whereHas('unit', function ($query) {
                $query->where('status', 'rented');
            })
            ->with(['unit.variant', 'rentalOrder'])
            ->get();

        $units = $assignments->map(function ($assignment) {
            return [
                'id' => $assignment->unit->id,
                'rental_order_id' => $assignment->rental_order_id,
                'serial_number' => $assignment->unit->serial_number,
                'model_number' => $assignment->unit->model_number,
                'variant_name' => $assignment->unit->variant->name ?? 'Unknown Unit',
                'order_no' => $assignment->rentalOrder->order_no,
            ];
        });

        return Inertia::render('Profile/Maintenance/Create', [
            'units' => $units
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'inventory_unit_id' => 'required|exists:inventory_units,id',
            'problem_description' => 'required|string|min:10',
            'media' => 'nullable|array',
            'media.*' => 'image|mimes:jpeg,png,jpg,gif|max:5120',
        ], [
            'media.*.max' => 'The :attribute must not be larger than 5MB.',
            'media.*.image' => 'The :attribute must be an image file.',
            'media.*.mimes' => 'The :attribute must be a file of type: jpeg, png, jpg, gif.',
        ], [
            'media.0' => 'first media',
            'media.1' => 'second media',
            'media.2' => 'third media',
            'media.3' => 'fourth media',
            'media.4' => 'fifth media',
        ]);

        // Security check: Ensure the unit is assigned to the user
        $assignment = \App\Models\RentalUnitAssign::where('inventory_unit_id', $request->inventory_unit_id)
            ->whereHas('rentalOrder', function ($query) {
                $query->where('user_id', auth()->id());
            })->firstOrFail();

        $ticketNo = 'TKT' . date('YmdHis') . rand(10, 99);

        $ticket = MaintenanceTicket::create([
            'user_id' => auth()->id(),
            'rental_order_id' => $assignment->rental_order_id,
            'inventory_unit_id' => $assignment->inventory_unit_id,
            'ticket_no' => $ticketNo,
            'problem_description' => $request->problem_description,
            'status' => 'pending',
        ]);

        if ($request->hasFile('media')) {
            foreach ($request->file('media') as $file) {
                // Using 'private' disk as requested for production compatibility
                $path = $file->store('maintenance_tickets/' . $ticket->id, 'private');
                MaintenanceTicketMedia::create([
                    'maintenance_ticket_id' => $ticket->id,
                    'file_path' => $path,
                    'mime_type' => $file->getMimeType(),
                ]);
            }
        }

        return Redirect::route('profile.maintenance.index')->with('success', 'Maintenance ticket raised successfully.');
    }

    public function show(MaintenanceTicket $ticket)
    {
        if ($ticket->user_id !== auth()->id()) {
            abort(403);
        }

        $ticket->load(['media', 'inventoryUnit', 'rentalOrder']);

        return Inertia::render('Profile/Maintenance/Show', [
            'ticket' => $ticket
        ]);
    }

    public function serve(MaintenanceTicketMedia $media)
    {
        $user = auth()->user();

        // Authorization check: User must be an admin or the owner of the ticket
        if ($user->role !== 'admin' && $media->maintenanceTicket->user_id !== $user->id) {
            abort(403, 'Unauthorized access to this document.');
        }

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
