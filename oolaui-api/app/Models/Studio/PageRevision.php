<?php

namespace App\Models\Studio;

use App\Models\Identity\IdentityUser;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PageRevision extends Model
{
    protected $table = 'studio_page_revisions';

    protected $fillable = ['page_id', 'revision_number', 'content', 'created_by'];

    protected function casts(): array
    {
        return ['content' => 'array'];
    }

    public function page(): BelongsTo
    {
        return $this->belongsTo(Page::class, 'page_id');
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(IdentityUser::class, 'created_by');
    }
}
