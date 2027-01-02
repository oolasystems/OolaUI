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
    public function test_user_cannot_modify_or_delete_another_users_custom_template(): void
    {
        $owner = IdentityUser::factory()->create();
        $other = IdentityUser::factory()->create();
        $template = Template::create([
            'name' => 'Private template', 'slug' => 'private-template', 'category' => 'Web application',
            'layout' => ['regions' => ['content']], 'created_by' => $owner->id,
        ]);

        $this->actingAs($other)->putJson("/api/v1/templates/{$template->id}", [
            'name' => 'Changed', 'slug' => 'changed', 'category' => 'Web application', 'regions' => ['content'],
        ])->assertNotFound();
        $this->deleteJson("/api/v1/templates/{$template->id}")->assertNotFound();
        $this->assertDatabaseHas('studio_templates', ['id' => $template->id, 'name' => 'Private template']);
    }

    public function test_user_cannot_modify_builtin_template(): void
    {
        $user = IdentityUser::factory()->create();
        $template = Template::create([
            'name' => 'Built in', 'slug' => 'built-in', 'category' => 'Web application',
            'layout' => ['regions' => ['content']], 'is_system' => true,
        ]);
        $this->actingAs($user)->putJson("/api/v1/templates/{$template->id}", [
            'name' => 'Changed', 'slug' => 'changed', 'category' => 'Web application', 'regions' => ['content'],
        ])->assertForbidden();
        $this->deleteJson("/api/v1/templates/{$template->id}")->assertForbidden();
    }

}
