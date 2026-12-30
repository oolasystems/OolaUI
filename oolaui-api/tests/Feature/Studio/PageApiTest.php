<?php

namespace Tests\Feature\Studio;

use App\Models\Identity\IdentityUser;
use App\Models\Studio\Page;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PageApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_authenticated_user_can_create_page_with_json_content(): void
    {
        $user = IdentityUser::factory()->create();

        $this->actingAs($user)
            ->postJson('/api/v1/pages', [
                'name' => 'Dashboard',
                'slug' => 'dashboard',
                'content' => [
                    'regions' => ['header', 'content'],
                    'components' => [],
                ],
            ])
            ->assertCreated()
            ->assertJsonPath('data.slug', 'dashboard');

        $this->assertDatabaseHas('studio_pages', [
            'slug' => 'dashboard',
            'created_by' => $user->id,
        ]);
    }

    public function test_authenticated_user_can_list_pages(): void
    {
        $user = IdentityUser::factory()->create();
        Page::create([
            'name' => 'Dashboard',
            'slug' => 'dashboard',
            'content' => ['components' => []],
            'created_by' => $user->id,
        ]);

        $this->actingAs($user)
            ->getJson('/api/v1/pages')
            ->assertOk()
            ->assertJsonPath('data.0.slug', 'dashboard');
    }
}
