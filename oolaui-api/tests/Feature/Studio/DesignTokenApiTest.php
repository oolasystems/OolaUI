<?php

namespace Tests\Feature\Studio;

use App\Models\Identity\IdentityUser;
use App\Models\Studio\DesignTheme;
use App\Models\Studio\DesignToken;
use App\Models\Studio\DesignTokenSet;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DesignTokenApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_cannot_access_design_token_api(): void
    {
        $this->getJson('/api/v1/design-token-sets')->assertUnauthorized();
    }

    public function test_authenticated_user_can_read_design_token_workspace(): void
    {
        $user = IdentityUser::factory()->create();
        $set = DesignTokenSet::create([
            'name' => 'Test Set',
            'slug' => 'test-set',
            'is_default' => true,
            'status' => 'active',
            'created_by' => $user->id,
        ]);

        $this->actingAs($user)
            ->getJson('/api/v1/design-token-sets?set=' . $set->id)
            ->assertOk()
            ->assertJsonPath('data.set.id', $set->id);
    }

    public function test_primitive_token_can_be_created_and_increments_set_version(): void
    {
        $user = IdentityUser::factory()->create();
        $set = DesignTokenSet::create([
            'name' => 'Test Set',
            'slug' => 'test-set',
            'created_by' => $user->id,
        ]);

        $this->actingAs($user)
            ->postJson('/api/v1/design-tokens', [
                'token_set_id' => $set->id,
                'token_key' => 'palette-indigo-600',
                'label' => 'Indigo 600',
                'layer' => 'primitive',
                'token_type' => 'color',
                'value' => '#4F46E5',
            ])
            ->assertCreated()
            ->assertJsonPath('data.token_key', 'palette-indigo-600');

        $this->assertDatabaseHas('studio_design_tokens', [
            'token_set_id' => $set->id,
            'token_key' => 'palette-indigo-600',
            'value' => '#4F46E5',
            'layer' => 'primitive',
        ]);
        $this->assertDatabaseHas('studio_design_token_sets', [
            'id' => $set->id,
            'version' => 2,
        ]);
    }

    public function test_primitive_token_requires_a_value(): void
    {
        $user = IdentityUser::factory()->create();
        $set = DesignTokenSet::create(['name' => 'Test Set', 'slug' => 'test-set']);

        $this->actingAs($user)
            ->postJson('/api/v1/design-tokens', [
                'token_set_id' => $set->id,
                'token_key' => 'palette-indigo-600',
                'label' => 'Indigo 600',
                'layer' => 'primitive',
                'token_type' => 'color',
                'value' => '',
            ])
            ->assertUnprocessable();
    }

    public function test_theme_exports_css_and_json_and_records_exports(): void
    {
        $user = IdentityUser::factory()->create();
        $set = DesignTokenSet::create([
            'name' => 'Test Set',
            'slug' => 'test-set',
            'created_by' => $user->id,
        ]);
        DesignToken::create([
            'token_set_id' => $set->id,
            'token_key' => 'palette-indigo-600',
            'label' => 'Indigo 600',
            'layer' => 'primitive',
            'token_type' => 'color',
            'value' => '#4F46E5',
        ]);
        $theme = DesignTheme::create([
            'token_set_id' => $set->id,
            'name' => 'Light',
            'slug' => 'light',
            'mode' => 'light',
        ]);

        $this->actingAs($user)
            ->get("/api/v1/design-themes/{$theme->id}/export/css")
            ->assertOk()
            ->assertSee('--oola-palette-indigo-600: #4F46E5;', false);

        $this->actingAs($user)
            ->get("/api/v1/design-themes/{$theme->id}/export/json")
            ->assertOk()
            ->assertSee('"palette-indigo-600"', false);

        $this->assertDatabaseHas('studio_design_token_exports', [
            'token_set_id' => $set->id,
            'theme_id' => $theme->id,
            'format' => 'css',
            'status' => 'generated',
        ]);
        $this->assertDatabaseHas('studio_design_token_exports', [
            'token_set_id' => $set->id,
            'theme_id' => $theme->id,
            'format' => 'json',
            'status' => 'generated',
        ]);
    }

    public function test_design_token_seeder_creates_default_set_and_themes(): void
    {
        $this->seed(\Database\Seeders\DesignTokenSeeder::class);

        $this->assertDatabaseHas('studio_design_token_sets', [
            'slug' => 'oola-default',
            'is_system' => 1,
            'is_default' => 1,
        ]);
        $this->assertDatabaseHas('studio_design_themes', ['slug' => 'light', 'mode' => 'light']);
        $this->assertDatabaseHas('studio_design_themes', ['slug' => 'dark', 'mode' => 'dark']);
    }
}
