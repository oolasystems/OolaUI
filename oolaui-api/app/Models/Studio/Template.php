<?php

namespace App\Models\Studio;

use App\Models\Identity\IdentityUser;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Template extends Model
{
    protected $table = 'studio_templates';
    protected $fillable = ['name', 'slug', 'description', 'category', 'layout', 'is_system', 'is_active', 'created_by'];

    protected function casts(): array
    {
        return ['layout' => 'array', 'is_system' => 'boolean', 'is_active' => 'boolean'];
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(IdentityUser::class, 'created_by');
    }
}
