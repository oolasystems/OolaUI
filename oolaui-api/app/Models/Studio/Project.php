<?php

namespace App\Models\Studio;

use App\Models\Identity\IdentityUser;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Project extends Model
{
    protected $table = 'studio_projects';

    protected $fillable = [
        'user_id', 'template_id', 'name', 'slug', 'project_type', 'language',
        'framework', 'tech_stack', 'shell_layout', 'description', 'workspace_path', 'status',
    ];

    protected function casts(): array
    {
        return ['tech_stack' => 'array', 'shell_layout' => 'array'];
    }

    public function owner(): BelongsTo
    {
        return $this->belongsTo(IdentityUser::class, 'user_id');
    }

    public function template(): BelongsTo
    {
        return $this->belongsTo(Template::class, 'template_id');
    }
}
