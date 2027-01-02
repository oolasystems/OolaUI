<?php

namespace App\Models\Studio;

use App\Models\Identity\IdentityUser;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Page extends Model
{
    protected $table = 'studio_pages';
    protected $fillable = ['project_id', 'name', 'slug', 'description', 'template_id', 'content', 'created_by'];

    protected function casts(): array
    {
        return ['content' => 'array'];
    }

    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class, 'project_id');
    }

    public function template(): BelongsTo
    {
        return $this->belongsTo(Template::class, 'template_id');
    }

    public function revisions(): HasMany
    {
        return $this->hasMany(PageRevision::class, 'page_id');
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(IdentityUser::class, 'created_by');
    }
}
