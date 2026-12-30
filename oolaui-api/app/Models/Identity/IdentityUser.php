<?php

namespace App\Models\Identity;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Database\Factories\IdentityUserFactory;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

#[Fillable(['name', 'email', 'password'])]
#[Hidden(['password', 'remember_token'])]
class IdentityUser extends Authenticatable
{
    protected $table = 'identity_users';
    /** @use HasFactory<IdentityUserFactory> */
    use HasApiTokens, HasFactory, Notifiable;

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
