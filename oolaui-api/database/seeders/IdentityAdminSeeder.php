<?php

namespace Database\Seeders;

use App\Models\Identity\IdentityUser;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class IdentityAdminSeeder extends Seeder
{
    public function run(): void
    {
        $name = trim((string) env('STUDIO_ADMIN_NAME'));
        $email = Str::lower(trim((string) env('STUDIO_ADMIN_EMAIL')));
        $password = (string) env('STUDIO_ADMIN_PASSWORD');

        if ($name === '' || ! filter_var($email, FILTER_VALIDATE_EMAIL) || $password === '') {
            $this->command?->warn(
                'Studio admin seeding skipped. Set STUDIO_ADMIN_NAME, STUDIO_ADMIN_EMAIL and STUDIO_ADMIN_PASSWORD to provision the initial Studio account.'
            );
            return;
        }

        if (mb_strlen($password) < 12) {
            $this->command?->error('Studio admin seeding skipped: STUDIO_ADMIN_PASSWORD must contain at least 12 characters.');
            return;
        }

        $user = IdentityUser::firstOrCreate(
            ['email' => $email],
            [
                'name' => $name,
                'password' => Hash::make($password),
                'email_verified_at' => now(),
            ]
        );

        $adminRole = \App\Models\Identity\IdentityRole::query()->where('name', 'platform-admin')->first();
        if ($adminRole && ! $user->assignedRoles()->whereKey($adminRole->getKey())->exists()) {
            $user->assignedRoles()->attach($adminRole->getKey());
        }

        if ($user->wasRecentlyCreated) {
            $this->command?->info("Initial Studio administrator created: {$email}");
        } else {
            $this->command?->info("Studio administrator already exists; existing credentials were left unchanged: {$email}");
        }
    }
}
