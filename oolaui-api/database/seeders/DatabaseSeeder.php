<?php

namespace Database\Seeders;

use Database\Seeders\IdentityAdminSeeder;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            IdentityAccessSeeder::class,
            IdentityAdminSeeder::class,
            DesignTokenSeeder::class,
            TemplateSeeder::class,
            ApplicationShellSeeder::class,
        ]);
    }
}
