<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\UserKyc;
use App\Models\KycDocument;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Log;

class KycController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'aadhaar_front' => 'required|file|mimes:jpg,jpeg,png,pdf|max:5120',
            'aadhaar_back' => 'required|file|mimes:jpg,jpeg,png,pdf|max:5120',
            'pan_card' => 'nullable|file|mimes:jpg,jpeg,png,pdf|max:5120',
            'passport_photo' => 'nullable|file|mimes:jpg,jpeg,png,pdf|max:5120',
            'address_proof' => 'nullable|file|mimes:jpg,jpeg,png,pdf|max:5120',
        ]);

        $user = $request->user();

        // Check if user already has a locked KYC
        if ($user->kyc && $user->kyc->is_locked) {
            return back()->with('error', 'Your KYC is currently under review or already approved.');
        }

        try {
            DB::beginTransaction();

            // Create or update UserKyc
            $kyc = UserKyc::updateOrCreate(
                ['user_id' => $user->id],
                [
                    'status' => 'pending',
                    'is_locked' => true, // Lock after submission
                    'rejection_reason' => null,
                ]
            );

            $documentTypes = ['aadhaar_front', 'aadhaar_back', 'pan_card', 'passport_photo', 'address_proof'];

            foreach ($documentTypes as $type) {
                if ($request->hasFile($type)) {
                    $file = $request->file($type);

                    // Generate unique filename
                    $fileName = Str::slug($user->name) . '_' . $type . '_' . time() . '.' . $file->getClientOriginalExtension();
                    $path = $file->storeAs('kyc/' . $user->id, $fileName, 'private');

                    // Delete old document record if exists
                    $kyc->documents()->where('document_type', $type)->delete();

                    KycDocument::create([
                        'user_kyc_id' => $kyc->id,
                        'document_type' => $type,
                        'file_path' => $path,
                        'file_name' => $file->getClientOriginalName(),
                        'mime_type' => $file->getClientMimeType(),
                    ]);
                }
            }

            DB::commit();
            return back()->with('success', 'KYC documents submitted successfully. We will review them shortly.');

        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Something went wrong while uploading documents: ' . $e->getMessage());
        }
    }

    public function serve(KycDocument $document)
    {


        $user = auth()->user();

        // Authorization check: User must be an admin or the owner of the document
        if ($user->role !== 'admin' && $document->userKyc->user_id !== $user->id) {
            abort(403, 'Unauthorized access to this document.');
        }

        if (!Storage::disk('private')->exists($document->file_path)) {
            abort(404, 'File not found.');
        }

        return Storage::disk('private')->response($document->file_path);
    }
}
