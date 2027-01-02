<?php

namespace App\Models\Identity;

use Database\Factories\IdentityUserFactory;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Auth\MustVerifyEmail as MustVerifyEmailTrait;
use Illuminate\Notifications\Notifiable;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Laravel\Sanctum\HasApiTokens;

#[Fillable(['name', 'email', 'password', 'avatar_path'])]
#[Hidden(['password', 'remember_token', 'avatar_path'])]
class IdentityUser extends Authenticatable implements MustVerifyEmail
{
    protected $table = 'identity_users';

    protected $appends = ['avatar_url', 'roles', 'permissions'];

    public function getAvatarUrlAttribute(): ?string
    {
        return $this->avatar_path
            ? \Illuminate\Support\Facades\Storage::disk('public')->url($this->avatar_path)
            : null;
    }

    public function assignedRoles(): BelongsToMany
    {
        return $this->belongsToMany(IdentityRole::class, 'identity_role_user', 'user_id', 'role_id')->withTimestamps();
    }

    public function getRolesAttribute(): array
    {
        return $this->assignedRoles()->pluck('name')->all();
    }

    public function getPermissionsAttribute(): array
    {
        return IdentityPermission::query()
            ->whereHas('roles.users', fn ($query) => $query->where('identity_users.id', $this->getKey()))
            ->pluck('name')->all();
    }

    public function hasRole(string $role): bool
    {
        return $this->assignedRoles()->where('name', $role)->exists();
    }

    public function hasPermission(string $permission): bool
    {
        return IdentityPermission::query()
            ->where('name', $permission)
            ->whereHas('roles.users', fn ($query) => $query->where('identity_users.id', $this->getKey()))
            ->exists();
    }

    /** @use HasFactory<IdentityUserFactory> */
    use HasApiTokens, HasFactory, Notifiable, MustVerifyEmailTrait;

    protected static function newFactory(): Factory
    {
        return IdentityUserFactory::new();
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }
}
