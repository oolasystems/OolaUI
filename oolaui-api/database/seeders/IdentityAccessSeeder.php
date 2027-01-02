<?php

namespace Database\Seeders;

use App\Models\Identity\IdentityPermission;
use App\Models\Identity\IdentityRole;
use Illuminate\Database\Seeder;

class IdentityAccessSeeder extends Seeder
{
    public function run(): void
    {
        $permissions = [
            ['name' => 'users.view', 'label' => 'View users', 'group' => 'Administration'],
            ['name' => 'users.manage', 'label' => 'Manage users and role assignments', 'group' => 'Administration'],
            ['name' => 'roles.view', 'label' => 'View roles and permissions', 'group' => 'Administration'],
            ['name' => 'roles.manage', 'label' => 'Manage roles and permissions', 'group' => 'Administration'],
            ['name' => 'shells.manage', 'label' => 'Manage platform application shells', 'group' => 'Studio'],
        ];

        foreach ($permissions as $permission) {
            IdentityPermission::query()->updateOrCreate(['name' => $permission['name']], $permission);
        }

        $admin = IdentityRole::query()->updateOrCreate(
            ['name' => 'platform-admin'],
            ['label' => 'Platform Administrator', 'description' => 'Full platform administration access.', 'is_system' => true],
        );
        $admin->permissions()->sync(IdentityPermission::query()->pluck('id')->all());

        IdentityRole::query()->firstOrCreate(
            ['name' => 'studio-user'],
            ['label' => 'Studio User', 'description' => 'Standard Oola UI Studio access.', 'is_system' => true],
        );
    }
}
