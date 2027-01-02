<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Studio\Project;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class ProjectController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Project::query()->where('user_id', $request->user()->id)->with(['template', 'applicationShell']);
        if ($request->filled('q')) {
            $term = $request->string('q')->toString();
            $query->where(fn ($builder) => $builder->where('name', 'like', "%{$term}%")->orWhere('description', 'like', "%{$term}%")->orWhere('framework', 'like', "%{$term}%"));
        }
        if ($request->filled('status') && in_array($request->string('status')->toString(), ['active', 'archived'], true)) {
            $query->where('status', $request->string('status')->toString());
        }
        $projects = $query->latest('updated_at')->paginate(12)->withQueryString();

        return response()->json($projects);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'description' => ['nullable', 'string', 'max:2000'],
            'project_type' => ['required', Rule::in(['web', 'mobile', 'windows'])],
            'language' => ['required', 'string', 'max:40'],
            'framework' => ['required', 'string', 'max:60'],
            'tech_stack' => ['nullable', 'array', 'max:30'],
            'tech_stack.*' => ['string', 'max:60'],
            'shell_layout' => ['nullable', 'array'],
            'shell_layout.regions' => ['nullable', 'array'],
            'shell_layout.regions.*' => [Rule::in(['header', 'left_sidebar', 'content', 'right_sidebar', 'footer'])],
            'shell_layout.sidebar_mode' => ['nullable', Rule::in(['expanded', 'collapsed', 'rail'])],
            'shell_layout.container_width' => ['nullable', Rule::in(['fluid', 'wide', 'contained'])],
            'shell_layout.content_padding' => ['nullable', 'integer', 'in:16,24,32'],
            'shell_layout.show_breadcrumbs' => ['nullable', 'boolean'],
            'shell_layout.show_page_title' => ['nullable', 'boolean'],
            'template_id' => ['nullable', 'integer', 'exists:studio_templates,id'],
            'application_shell_id' => ['nullable', 'integer', 'exists:studio_application_shells,id'],
        ]);

        $this->assertTemplateAccess($request, $data['template_id'] ?? null);
        $this->assertShellAccess($request, $data['application_shell_id'] ?? null);

        $userId = $request->user()->id;
        $baseSlug = Str::slug($data['name']) ?: 'project';
        $slug = $baseSlug;
        $suffix = 2;
        while (Project::where('user_id', $userId)->where('slug', $slug)->exists()) {
            $slug = $baseSlug.'-'.$suffix++;
        }

        $workspacePath = 'workspaces/'.$userId.'/'.Str::uuid();
        Storage::disk('local')->makeDirectory($workspacePath);

        $project = Project::create([
            'user_id' => $userId,
            'template_id' => $data['template_id'] ?? null,
            'application_shell_id' => $data['application_shell_id'] ?? null,
            'name' => $data['name'],
            'slug' => $slug,
            'description' => $data['description'] ?? null,
            'project_type' => $data['project_type'],
            'language' => $data['language'],
            'framework' => $data['framework'],
            'tech_stack' => array_values(array_unique($data['tech_stack'] ?? [])),
            'shell_layout' => $data['shell_layout'] ?? null,
            'workspace_path' => $workspacePath,
            'status' => 'active',
        ]);

        return response()->json(['message' => 'Project workspace created.', 'data' => $project->load(['template', 'applicationShell'])], 201);
    }

    public function show(Request $request, Project $project): JsonResponse
    {
        $this->authorizeProject($request, $project);
        return response()->json(['data' => $project->load(['template', 'applicationShell'])]);
    }

    public function update(Request $request, Project $project): JsonResponse
    {
        $this->authorizeProject($request, $project);
        $data = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:120'],
            'description' => ['nullable', 'string', 'max:2000'],
            'project_type' => ['sometimes', Rule::in(['web', 'mobile', 'windows'])],
            'language' => ['sometimes', 'string', 'max:40'],
            'framework' => ['sometimes', 'string', 'max:60'],
            'tech_stack' => ['sometimes', 'array', 'max:30'],
            'tech_stack.*' => ['string', 'max:60'],
            'shell_layout' => ['nullable', 'array'],
            'shell_layout.regions' => ['nullable', 'array'],
            'shell_layout.regions.*' => [Rule::in(['header', 'left_sidebar', 'content', 'right_sidebar', 'footer'])],
            'shell_layout.sidebar_mode' => ['nullable', Rule::in(['expanded', 'collapsed', 'rail'])],
            'shell_layout.container_width' => ['nullable', Rule::in(['fluid', 'wide', 'contained'])],
            'shell_layout.content_padding' => ['nullable', 'integer', 'in:16,24,32'],
            'shell_layout.show_breadcrumbs' => ['nullable', 'boolean'],
            'shell_layout.show_page_title' => ['nullable', 'boolean'],
            'template_id' => ['nullable', 'integer', 'exists:studio_templates,id'],
            'status' => ['sometimes', Rule::in(['active', 'archived'])],
            'application_shell_id' => ['nullable', 'integer', 'exists:studio_application_shells,id'],
        ]);
        $this->assertTemplateAccess($request, array_key_exists('template_id', $data) ? $data['template_id'] : $project->template_id);
        $this->assertShellAccess($request, array_key_exists('application_shell_id', $data) ? $data['application_shell_id'] : $project->application_shell_id);
        if (isset($data['name']) && $data['name'] !== $project->name) {
            $baseSlug = Str::slug($data['name']) ?: 'project';
            $slug = $baseSlug; $suffix = 2;
            while (Project::where('user_id', $project->user_id)->where('slug', $slug)->where('id', '<>', $project->id)->exists()) $slug = $baseSlug.'-'.$suffix++;
            $data['slug'] = $slug;
        }
        $project->update($data);
        return response()->json(['message' => 'Project updated.', 'data' => $project->fresh(['template', 'applicationShell'])]);
    }

    public function destroy(Request $request, Project $project): JsonResponse
    {
        $this->authorizeProject($request, $project);
        $project->delete();
        return response()->json(['message' => 'Project deleted.']);
    }

    private function assertTemplateAccess(Request $request, ?int $templateId): void
    {
        if ($templateId === null) return;
        $template = \App\Models\Studio\Template::query()->findOrFail($templateId);
        abort_unless($template->is_system || (int) $template->created_by === (int) $request->user()->id, 422, 'The selected template is not available to this account.');
    }

    private function assertShellAccess(Request $request, ?int $shellId): void
    {
        if ($shellId === null) return;
        $shell = \App\Models\Studio\ApplicationShell::query()->findOrFail($shellId);
        abort_unless($shell->is_system || (int) $shell->created_by === (int) $request->user()->id, 422, 'The selected application shell is not available to this account.');
    }

    private function authorizeProject(Request $request, Project $project): void
    {
        abort_unless((int) $project->user_id === (int) $request->user()->id, 404);
    }
}
