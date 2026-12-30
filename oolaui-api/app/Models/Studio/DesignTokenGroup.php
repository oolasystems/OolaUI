<?php

namespace App\Models\Studio;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class DesignTokenGroup extends Model
{
    protected $table = 'studio_design_token_groups';
    protected $fillable = ['token_set_id', 'parent_id', 'group_key', 'label', 'description', 'sort_order'];

    public function tokenSet(): BelongsTo { return $this->belongsTo(DesignTokenSet::class, 'token_set_id'); }
    public function parent(): BelongsTo { return $this->belongsTo(self::class, 'parent_id'); }
    public function children(): HasMany { return $this->hasMany(self::class, 'parent_id')->orderBy('sort_order'); }
    public function tokens(): HasMany { return $this->hasMany(DesignToken::class, 'group_id')->orderBy('sort_order'); }
}
