<?php

namespace App\Models\Studio;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DesignThemeTokenValue extends Model
{
    protected $table = 'studio_design_theme_token_values';
    protected $fillable = ['theme_id', 'token_id', 'value'];
    public function theme(): BelongsTo { return $this->belongsTo(DesignTheme::class, 'theme_id'); }
    public function token(): BelongsTo { return $this->belongsTo(DesignToken::class, 'token_id'); }
}
