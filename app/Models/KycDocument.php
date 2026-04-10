<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class KycDocument extends Model
{
    protected $table = 'kyc_documents';
    protected $fillable = [
        'user_kyc_id',
        'document_type',
        'file_path',
        'file_name',
        'metadata',
    ];

    protected $appends = [];

    public function getImageUrlAttribute()
    {
        if ($this->id) {
            return route('kyc.serve', $this->id);
        }
        return null;
    }

    

    public function userKyc()
    {
        return $this->belongsTo(UserKyc::class);
    }
}