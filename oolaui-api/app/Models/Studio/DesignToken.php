<?php

namespace App\Models\Studio;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class DesignToken extends Model
{
    protected $table = 'studio_design_tokens';
    protected $fillable = [
        'token_set_id', 'group_id', 'reference_token_id', 'token_key', 'label',
        'layer', 'token_type', 'value', 'description', 'metadata', 'is_active', 'sort_order',
    ];

    protected function casts(): array
    {
        return ['metadata' => 'array', 'is_active' => 'boolean', 'sort_order' => 'integer'];
    }

    public function tokenSet(): BelongsTo { return $this->belongsTo(DesignTokenSet::class, 'token_set_id'); }
    public function group(): BelongsTo { return $this->belongsTo(DesignTokenGroup::class, 'group_id'); }
    public function referenceToken(): BelongsTo { return $this->belongsTo(self::class, 'reference_token_id'); }
    public function referencedBy(): HasMany { return $this->hasMany(self::class, 'reference_token_id'); }
    public function themeValues(): HasMany { return $this->hasMany(DesignThemeTokenValue::class, 'token_id'); }
}
