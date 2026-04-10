<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\UserKyc;
use App\Models\KycDocument;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\QueryBuilder\QueryBuilder;
use Spatie\QueryBuilder\AllowedFilter;

class KycController extends Controller
{
    public function index()
    {
        $kycs = QueryBuilder::for(UserKyc::class)
            ->with(['user', 'documents'])
            ->allowedFilters([
                AllowedFilter::partial('user.name'),
                AllowedFilter::exact('status'),
            ])
            ->defaultSort('-created_at');

        return Inertia::render('Admin/Kyc/Index', [
            'kycs' => paginateResponse($kycs),
            'filters' => request()->all('search', 'status'),
        ]);
    }

    public function show(UserKyc $kyc)
    {
        $kyc->load(['user', 'documents', 'verifier']);

        $kyc->documents->each(function ($doc) {
            $doc->append(['image_url']);
        });

        return Inertia::render('Admin/Kyc/Show', [
            'kyc' => $kyc,

        ]);
    }

    public function showDocument(KycDocument $document)
    {
        $document->load(['userKyc.user']);
        $document->append(['image_url']);

        return Inertia::render('Admin/Kyc/DocumentView', [
            'document' => $document,
        ]);
    }

    public function updateStatus(Request $request, UserKyc $kyc)
    {
        $request->validate([
            'status' => 'required|in:pending,under_review,approved,rejected',
            'rejection_reason' => 'required_if:status,rejected|nullable|string',
        ]);

        $kyc->update([
            'status' => $request->status,
            'rejection_reason' => $request->status === 'rejected' ? $request->rejection_reason : null,
            'verified_by' => auth()->id(),
            'verified_at' => in_array($request->status, ['approved', 'rejected']) ? now() : $kyc->verified_at,
            'is_locked' => $request->status === 'approved', // Keep locked if approved
        ]);

        return back()->with('success', 'KYC status updated successfully.');
    }
}
