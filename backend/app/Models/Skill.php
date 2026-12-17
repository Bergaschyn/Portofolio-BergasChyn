<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Skill extends Model
{
    protected $fillable = [
        'title',
        'icon',
        'description',
        'chips',
        'size',
        'sort_order',
        'is_active',
    ];

    protected $casts = [
        'chips' => 'array',
        'is_active' => 'boolean',
    ];
}