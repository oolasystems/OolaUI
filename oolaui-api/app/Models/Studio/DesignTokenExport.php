<?php

namespace App\Models\Studio;

use App\Models\Identity\IdentityUser;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DesignTokenExport extends Model
{
    protected $table = 'studio_design_token_exports';
    protected $fillable = ['token_set_id', 'theme_id', 'format', 'file_name', 'framework', 'status', 'metadata', 'created_by'];
    protected function casts(): array { return ['metadata' => 'array']; }
    public function tokenSet(): BelongsTo { return $this->belongsTo(DesignTokenSet::class, 'token_set_id'); }
    public function theme(): BelongsTo { return $this->belongsTo(DesignTheme::class, 'theme_id'); }
    public function creator(): BelongsTo { return $this->belongsTo(IdentityUser::class, 'created_by'); }
}
