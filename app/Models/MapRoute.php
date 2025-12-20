<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MapRoute extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'from_address',
        'to_address',
        'from_lat',
        'from_lng',
        'to_lat',
        'to_lng',
        'geometry',
        'distance',
        'duration',
    ];

    protected $casts = [
        'geometry' => 'array',
    ];
}
