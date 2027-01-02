<?php

namespace App\Models\Identity;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class IdentityRole extends Model
{
    protected $table = 'identity_roles';

    protected $fillable = ['name', 'label', 'description', 'is_system'];

    protected function casts(): array
    {
        return ['is_system' => 'boolean'];
    }

    public function users(): BelongsToMany
    {
        return $this->belongsToMany(IdentityUser::class, 'identity_role_user', 'role_id', 'user_id')->withTimestamps();
    }

    public function permissions(): BelongsToMany
    {
        return $this->belongsToMany(IdentityPermission::class, 'identity_permission_role', 'role_id', 'permission_id')->withTimestamps();
    }
}
