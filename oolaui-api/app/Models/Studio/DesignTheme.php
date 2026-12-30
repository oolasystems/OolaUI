<?php

namespace App\Models\Studio;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class DesignTheme extends Model
{
    protected $table = 'studio_design_themes';
    protected $fillable = ['token_set_id', 'name', 'slug', 'mode', 'description', 'is_system', 'is_default'];

    protected function casts(): array
    {
        return ['is_system' => 'boolean', 'is_default' => 'boolean'];
    }

    public function tokenSet(): BelongsTo { return $this->belongsTo(DesignTokenSet::class, 'token_set_id'); }
    public function values(): HasMany { return $this->hasMany(DesignThemeTokenValue::class, 'theme_id'); }
}
