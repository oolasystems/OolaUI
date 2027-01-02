<?php

namespace App\Models\Studio;

use App\Models\Identity\IdentityUser;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ApplicationShell extends Model
{
    protected $table = 'studio_application_shells';

    protected $fillable = [
        'name',
        'slug',
        'category',
        'description',
        'layout',
        'is_system',
        'is_active',
        'created_by',
    ];

    protected $attributes = [
        'is_system' => false,
        'is_active' => true,
    ];

    protected function casts(): array
    {
        return [
            'layout' => 'array',
            'is_system' => 'boolean',
            'is_active' => 'boolean',
        ];
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(IdentityUser::class, 'created_by');
    }
}
