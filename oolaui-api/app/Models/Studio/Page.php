<?php

namespace App\Models\Studio;

use App\Models\Identity\IdentityUser;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Page extends Model
{
    protected $table = 'studio_pages';
    protected $fillable = ['name', 'slug', 'description', 'template_id', 'content', 'created_by'];

    protected function casts(): array
    {
        return ['content' => 'array'];
    }

    public function template(): BelongsTo
    {
        return $this->belongsTo(Template::class, 'template_id');
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(IdentityUser::class, 'created_by');
    }
}
