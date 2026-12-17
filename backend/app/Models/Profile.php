<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Profile extends Model
{
    protected $fillable = [
        'name',
        'role',
        'photo',
        'about_photo',
        'description',
        'about',
        'quote',
        'email',
        'phone',
        'whatsapp',
        'location',
        'github',
        'linkedin',
        'instagram',
        'availability',
        'cv',
        'hero_tags',
        'about_facts',
        'section_texts',
    ];

    protected $casts = [
        'hero_tags' => 'array',
        'about_facts' => 'array',
        'section_texts' => 'array',
    ];
}