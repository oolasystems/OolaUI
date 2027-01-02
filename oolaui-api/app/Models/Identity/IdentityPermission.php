<?php

namespace App\Models\Identity;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class IdentityPermission extends Model
{
    protected $table = 'identity_permissions';

    protected $fillable = ['name', 'label', 'group'];

    public function roles(): BelongsToMany
    {
        return $this->belongsToMany(IdentityRole::class, 'identity_permission_role', 'permission_id', 'role_id')->withTimestamps();
    }
}
