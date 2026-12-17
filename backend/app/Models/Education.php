<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Education extends Model
{
    protected $table = 'education';

    protected $fillable = [
        'school',
        'degree',
        'period',
        'description',
        'status',
        'is_current',
        'sort_order',
        'is_active',
    ];

    protected $casts = [
        'is_current' => 'boolean',
        'is_active' => 'boolean',
    ];
}