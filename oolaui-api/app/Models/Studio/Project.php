<?php

namespace App\Models\Studio;

use App\Models\Identity\IdentityUser;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Project extends Model
{
    protected $table = 'studio_projects';

    protected $hidden = ['workspace_path'];

    protected $fillable = [
        'user_id', 'template_id', 'application_shell_id', 'name', 'slug', 'project_type', 'language',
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

    public function pages(): HasMany
    {
        return $this->hasMany(Page::class, 'project_id');
    }

    public function applicationShell(): BelongsTo
    {
        return $this->belongsTo(ApplicationShell::class, 'application_shell_id');
    }

    public function template(): BelongsTo
    {
        return $this->belongsTo(Template::class, 'template_id');
    }
}
