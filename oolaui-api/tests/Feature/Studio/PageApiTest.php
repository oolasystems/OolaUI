<?php

namespace Tests\Feature\Studio;

use App\Models\Identity\IdentityUser;
use App\Models\Studio\Page;
use App\Models\Studio\Project;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PageApiTest extends TestCase
{
    use RefreshDatabase;

    private function project(IdentityUser $user, string $name = 'Workspace'): Project
    {
        return Project::create([
            'user_id' => $user->id, 'name' => $name, 'slug' => strtolower(str_replace(' ', '-', $name)),
            'project_type' => 'web', 'language' => 'TypeScript', 'framework' => 'React + Vite',
            'workspace_path' => 'workspaces/'.$user->id.'/'.uniqid(), 'status' => 'active',
        ]);
    }

    public function test_authenticated_user_can_create_page_inside_owned_project(): void
    {
        $user = IdentityUser::factory()->create();
        $project = $this->project($user);
        $this->actingAs($user)->postJson("/api/v1/projects/{$project->id}/pages", [
            'name' => 'Dashboard', 'slug' => 'dashboard',
            'content' => ['regions' => ['header', 'content'], 'components' => []],
        ])->assertCreated()->assertJsonPath('data.slug', 'dashboard')->assertJsonPath('data.project_id', $project->id);
        $this->assertDatabaseHas('studio_pages', ['project_id' => $project->id, 'slug' => 'dashboard', 'created_by' => $user->id]);
    }

    public function test_user_can_only_list_pages_from_owned_project(): void
    {
        $owner = IdentityUser::factory()->create();
        $other = IdentityUser::factory()->create();
        $project = $this->project($owner);
        Page::create(['project_id' => $project->id, 'name' => 'Dashboard', 'slug' => 'dashboard', 'content' => ['components' => []], 'created_by' => $owner->id]);
        $this->actingAs($other)->getJson("/api/v1/projects/{$project->id}/pages")->assertNotFound();
        $this->actingAs($owner)->getJson("/api/v1/projects/{$project->id}/pages")->assertOk()->assertJsonPath('data.0.slug', 'dashboard');
    }

    public function test_user_cannot_read_update_or_delete_another_users_page(): void
    {
        $owner = IdentityUser::factory()->create();
        $other = IdentityUser::factory()->create();
        $project = $this->project($owner);
        $page = Page::create(['project_id' => $project->id, 'name' => 'Dashboard', 'slug' => 'dashboard', 'content' => ['components' => []], 'created_by' => $owner->id]);
        $this->actingAs($other)->getJson("/api/v1/pages/{$page->id}")->assertNotFound();
        $this->putJson("/api/v1/pages/{$page->id}", ['name' => 'Changed', 'slug' => 'changed', 'content' => ['components' => []]])->assertNotFound();
        $this->deleteJson("/api/v1/pages/{$page->id}")->assertNotFound();
        $this->assertDatabaseHas('studio_pages', ['id' => $page->id, 'name' => 'Dashboard']);
    }

    public function test_page_slug_is_unique_within_project_not_globally(): void
    {
        $user = IdentityUser::factory()->create();
        $first = $this->project($user, 'First Workspace');
        $second = $this->project($user, 'Second Workspace');
        foreach ([$first, $second] as $project) {
            $this->actingAs($user)->postJson("/api/v1/projects/{$project->id}/pages", [
                'name' => 'Home', 'slug' => 'home', 'content' => ['components' => []],
            ])->assertCreated();
        }
        $this->assertDatabaseCount('studio_pages', 2);
    }
    public function test_page_document_is_normalized_and_saved_as_a_revision(): void
    {
        $user = IdentityUser::factory()->create();
        $project = $this->project($user);
        $response = $this->actingAs($user)->postJson("/api/v1/projects/{$project->id}/pages", [
            'name' => 'Admissions', 'slug' => 'admissions',
            'content' => ['components' => [['id' => 1, 'type' => 'heading', 'name' => 'Title', 'text' => 'Welcome']]],
        ])->assertCreated()->assertJsonPath('data.content.schema_version', 1)->assertJsonPath('data.content.regions.0', 'content');

        $pageId = $response->json('data.id');
        $this->getJson("/api/v1/pages/{$pageId}/revisions")->assertOk()->assertJsonPath('data.0.revision_number', 1);
        $this->putJson("/api/v1/pages/{$pageId}", [
            'name' => 'Admissions', 'slug' => 'admissions',
            'content' => ['schema_version' => 1, 'regions' => ['header', 'content'], 'components' => []],
        ])->assertOk();
        $this->getJson("/api/v1/pages/{$pageId}/revisions")->assertOk()->assertJsonCount(2, 'data')->assertJsonPath('data.0.revision_number', 2);
    }

    public function test_page_document_rejects_unsupported_schema_versions_and_invalid_regions(): void
    {
        $user = IdentityUser::factory()->create();
        $project = $this->project($user);
        $this->actingAs($user)->postJson("/api/v1/projects/{$project->id}/pages", [
            'name' => 'Invalid', 'slug' => 'invalid',
            'content' => ['schema_version' => 99, 'regions' => ['unknown'], 'components' => []],
        ])->assertUnprocessable();
    }

}
