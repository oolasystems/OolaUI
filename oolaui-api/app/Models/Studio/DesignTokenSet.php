<?php

namespace App\Models\Studio;

use App\Models\Identity\IdentityUser;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DesignTokenSet extends Model
{
    protected $table = 'studio_design_token_sets';
    protected $fillable = ['name', 'slug', 'description', 'version', 'is_system', 'is_default', 'status', 'created_by'];

    protected function casts(): array
    {
        return ['is_system' => 'boolean', 'is_default' => 'boolean', 'version' => 'integer'];
    }

    public function groups(): HasMany { return $this->hasMany(DesignTokenGroup::class, 'token_set_id')->orderBy('sort_order'); }
    public function tokens(): HasMany { return $this->hasMany(DesignToken::class, 'token_set_id')->orderBy('sort_order'); }
    public function themes(): HasMany { return $this->hasMany(DesignTheme::class, 'token_set_id')->orderBy('name'); }
    public function exports(): HasMany { return $this->hasMany(DesignTokenExport::class, 'token_set_id')->latest(); }
    public function creator(): BelongsTo { return $this->belongsTo(IdentityUser::class, 'created_by'); }
}
