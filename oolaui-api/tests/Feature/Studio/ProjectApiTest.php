<?php

namespace Tests\Feature\Studio;

use App\Models\Identity\IdentityUser;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProjectApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_authenticated_user_can_create_a_server_workspace(): void
    {
        $user = IdentityUser::factory()->create();
        $this->actingAs($user)->postJson('/api/v1/projects', [
            'name' => 'Employee Portal', 'project_type' => 'web',
            'language' => 'TypeScript', 'framework' => 'React + Vite',
            'tech_stack' => ['React + Vite', 'TypeScript', 'Oola UI'],
        ])->assertCreated()->assertJsonPath('data.name', 'Employee Portal')
            ->assertJsonPath('data.project_type', 'web')->assertJsonMissingPath('data.workspace_path');
        $this->assertDatabaseHas('studio_projects', ['user_id' => $user->id, 'slug' => 'employee-portal']);
    }


    public function test_user_can_save_application_shell_customization(): void
    {
        $user = IdentityUser::factory()->create();
        $created = $this->actingAs($user)->postJson('/api/v1/projects', [
            'name' => 'Shell Project', 'project_type' => 'web', 'language' => 'TypeScript', 'framework' => 'React + Vite',
        ])->assertCreated();
        $id = $created->json('data.id');
        $this->putJson('/api/v1/projects/'.$id, [
            'shell_layout' => ['regions' => ['header', 'left_sidebar', 'content', 'footer'], 'sidebar_mode' => 'rail', 'container_width' => 'wide', 'content_padding' => 32, 'show_breadcrumbs' => true, 'show_page_title' => false],
        ])->assertOk()->assertJsonPath('data.shell_layout.sidebar_mode', 'rail')->assertJsonPath('data.shell_layout.content_padding', 32);
    }

    public function test_user_can_only_list_their_own_projects(): void
    {
        $owner = IdentityUser::factory()->create();
        $other = IdentityUser::factory()->create();
        $this->actingAs($owner)->postJson('/api/v1/projects', [
            'name' => 'My Project', 'project_type' => 'web', 'language' => 'TypeScript', 'framework' => 'React + Vite',
        ])->assertCreated();
        $this->actingAs($other)->getJson('/api/v1/projects')->assertOk()->assertJsonCount(0, 'data');
    }

    public function test_user_cannot_open_another_users_project(): void
    {
        $owner = IdentityUser::factory()->create();
        $other = IdentityUser::factory()->create();
        $response = $this->actingAs($owner)->postJson('/api/v1/projects', [
            'name' => 'Private Project', 'project_type' => 'web', 'language' => 'TypeScript', 'framework' => 'React + Vite',
        ])->assertCreated();
        $id = $response->json('data.id');
        $this->actingAs($other)->getJson('/api/v1/projects/'.$id)->assertNotFound();
    }

    public function test_project_can_reference_an_available_application_shell(): void
    {
        $user = IdentityUser::factory()->create();
        $shell = \App\Models\Studio\ApplicationShell::create(['name' => 'Default Shell', 'slug' => 'default-shell', 'category' => 'Admin', 'layout' => ['regions' => ['header', 'left_sidebar', 'content', 'footer']], 'is_system' => true]);
        $this->actingAs($user)->postJson('/api/v1/projects', ['name' => 'Shell Linked Project', 'project_type' => 'web', 'language' => 'TypeScript', 'framework' => 'React + Vite', 'application_shell_id' => $shell->id])->assertCreated()->assertJsonPath('data.application_shell_id', $shell->id);
    }

    public function test_project_status_can_be_archived_and_restored(): void
    {
        $user = IdentityUser::factory()->create();
        $created = $this->actingAs($user)->postJson('/api/v1/projects', ['name' => 'Lifecycle Project', 'project_type' => 'web', 'language' => 'TypeScript', 'framework' => 'React + Vite'])->assertCreated();
        $id = $created->json('data.id');
        $this->putJson('/api/v1/projects/'.$id, ['status' => 'archived'])->assertOk()->assertJsonPath('data.status', 'archived');
        $this->getJson('/api/v1/projects?status=archived')->assertOk()->assertJsonCount(1, 'data');
        $this->putJson('/api/v1/projects/'.$id, ['status' => 'active'])->assertOk()->assertJsonPath('data.status', 'active');
    }
    public function test_project_workspace_can_load_project_details_and_its_pages(): void
    {
        $user = IdentityUser::factory()->create();
        $created = $this->actingAs($user)->postJson('/api/v1/projects', [
            'name' => 'Workspace Dashboard', 'project_type' => 'web',
            'language' => 'TypeScript', 'framework' => 'React + Vite',
        ])->assertCreated();
        $projectId = $created->json('data.id');

        $this->postJson('/api/v1/projects/'.$projectId.'/pages', [
            'name' => 'Dashboard', 'slug' => 'dashboard',
            'content' => ['regions' => ['content'], 'components' => []],
        ])->assertCreated();

        $this->getJson('/api/v1/projects/'.$projectId)
            ->assertOk()
            ->assertJsonPath('data.name', 'Workspace Dashboard');

        $this->getJson('/api/v1/projects/'.$projectId.'/pages')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.name', 'Dashboard');
    }

}
