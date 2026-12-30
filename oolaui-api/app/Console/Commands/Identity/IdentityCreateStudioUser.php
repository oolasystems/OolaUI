<?php

namespace App\Console\Commands\Identity;

use App\Models\Identity\IdentityUser;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class IdentityCreateStudioUser extends Command
{
    protected $signature = 'studio:user {--name= : User name} {--email= : Login email}';
    protected $description = 'Create a user account for the protected Oola UI Studio.';

    public function handle(): int
    {
        $name = $this->option('name') ?: $this->ask('Name');
        $email = $this->option('email') ?: $this->ask('Email address');

        if (!filter_var($email, FILTER_VALIDATE_EMAIL) || trim((string) $name) === '') {
            $this->components->error('A valid name and email address are required.');
            return self::FAILURE;
        }

        if (IdentityUser::where('email', $email)->exists()) {
            $this->components->error('A user with this email already exists.');
            return self::FAILURE;
        }

        $password = $this->secret('Password (minimum 12 characters)');
        if (mb_strlen((string) $password) < 12) {
            $this->components->error('Password must contain at least 12 characters.');
            return self::FAILURE;
        }

        $user = IdentityUser::create([
            'name' => $name,
            'email' => Str::lower($email),
            'password' => Hash::make($password),
        ]);

        $this->components->info("Studio user created: {$user->email}");
        return self::SUCCESS;
    }
}
