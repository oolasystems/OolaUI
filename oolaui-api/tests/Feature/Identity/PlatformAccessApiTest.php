<?php

namespace Tests\Feature\Identity;

use App\Models\Identity\IdentityPermission;
use App\Models\Identity\IdentityRole;
use App\Models\Identity\IdentityUser;
use Database\Seeders\IdentityAccessSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PlatformAccessApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(IdentityAccessSeeder::class);
    }

    public function test_non_administrator_cannot_access_platform_access_endpoints(): void
    {
        $user = IdentityUser::factory()->create();

        $this->actingAs($user)->getJson('/api/v1/admin/users')->assertForbidden();
        $this->actingAs($user)->getJson('/api/v1/admin/roles')->assertForbidden();
    }

    public function test_platform_administrator_can_list_users_and_roles(): void
    {
        $admin = IdentityUser::factory()->create();
        $adminRole = IdentityRole::query()->where('name', 'platform-admin')->firstOrFail();
        $admin->assignedRoles()->attach($adminRole->id);

        IdentityUser::factory()->create(['name' => 'Studio Member', 'email' => 'member@example.com']);

        $response = $this->actingAs($admin)->getJson('/api/v1/admin/users')
            ->assertOk()
            ->assertJsonPath('meta.total', 2);

        $adminData = collect($response->json('data'))->firstWhere('email', $admin->email);
        $this->assertNotNull($adminData);
        $this->assertSame(['platform-admin'], $adminData['roles']);

        $this->actingAs($admin)->getJson('/api/v1/admin/roles')
            ->assertOk()
            ->assertJsonFragment(['name' => 'platform-admin']);
    }

    public function test_administrator_can_assign_roles_to_another_user(): void
    {
        $admin = IdentityUser::factory()->create();
        $adminRole = IdentityRole::query()->where('name', 'platform-admin')->firstOrFail();
        $admin->assignedRoles()->attach($adminRole->id);

        $member = IdentityUser::factory()->create();
        $studioRole = IdentityRole::query()->where('name', 'studio-user')->firstOrFail();

        $this->actingAs($admin)->putJson("/api/v1/admin/users/{$member->id}/roles", [
            'roles' => [$studioRole->id],
        ])->assertOk()->assertJsonPath('data.user.roles.0', 'studio-user');

        $this->assertTrue($member->fresh()->hasRole('studio-user'));
    }

    public function test_administrator_cannot_remove_own_platform_administrator_role(): void
    {
        $admin = IdentityUser::factory()->create();
        $adminRole = IdentityRole::query()->where('name', 'platform-admin')->firstOrFail();
        $admin->assignedRoles()->attach($adminRole->id);

        $this->actingAs($admin)->putJson("/api/v1/admin/users/{$admin->id}/roles", [
            'roles' => [],
        ])->assertUnprocessable();
    }
}
