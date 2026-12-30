<?php

namespace Tests\Feature\Studio;

use App\Models\Identity\IdentityUser;
use App\Models\Studio\Template;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TemplateApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_authenticated_user_can_list_templates(): void
    {
        $user = IdentityUser::factory()->create();

        Template::create([
            'name' => 'Test template',
            'slug' => 'test-template',
            'category' => 'Web application',
            'layout' => ['regions' => ['header', 'content']],
            'created_by' => $user->id,
        ]);

        $this->actingAs($user)
            ->getJson('/api/v1/templates')
            ->assertOk()
            ->assertJsonPath('data.0.slug', 'test-template');
    }

    public function test_authenticated_user_can_create_a_template(): void
    {
        $user = IdentityUser::factory()->create();

        $this->actingAs($user)
            ->postJson('/api/v1/templates', [
                'name' => 'Student Portal',
                'slug' => 'student-portal',
                'category' => 'Web application',
                'regions' => ['header', 'left_sidebar', 'content', 'footer'],
            ])
            ->assertCreated()
            ->assertJsonPath('data.slug', 'student-portal');

        $this->assertDatabaseHas('studio_templates', [
            'slug' => 'student-portal',
            'name' => 'Student Portal',
            'created_by' => $user->id,
        ]);
    }

    public function test_template_can_be_duplicated(): void
    {
        $user = IdentityUser::factory()->create();
        $template = Template::create([
            'name' => 'Base template',
            'slug' => 'base-template',
            'category' => 'Web application',
            'layout' => ['regions' => ['header', 'content']],
            'is_system' => true,
            'created_by' => $user->id,
        ]);

        $this->actingAs($user)
            ->postJson("/api/v1/templates/{$template->id}/duplicate")
            ->assertCreated()
            ->assertJsonPath('data.name', 'Base template Copy');

        $this->assertDatabaseCount('studio_templates', 2);
    }
}
