<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Studio\Page;
use App\Models\Studio\Project;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\DB;

class PageController extends Controller
{
    public function index(Request $request, Project $project): JsonResponse
    {
        $this->authorizeProject($request, $project);
        return response()->json($project->pages()->with('template')->latest('updated_at')->paginate(20));
    }

    public function store(Request $request, Project $project): JsonResponse
    {
        $this->authorizeProject($request, $project);
        $data = $this->validated($request, $project);
        $page = DB::transaction(function () use ($project, $data, $request): Page {
            $page = $project->pages()->create($data + ['created_by' => $request->user()->id]);
            $page->revisions()->create(['revision_number' => 1, 'content' => $page->content, 'created_by' => $request->user()->id]);
            return $page;
        });
        return response()->json(['message' => 'Page created.', 'data' => $page->load('template')], 201);
    }

    public function show(Request $request, Page $page): JsonResponse
    {
        $this->authorizePage($request, $page);
        return response()->json(['data' => $page->load('template')]);
    }

    public function update(Request $request, Page $page): JsonResponse
    {
        $this->authorizePage($request, $page);
        $data = $this->validated($request, $page->project, $page);
        DB::transaction(function () use ($page, $data, $request): void {
            $page->update($data);
            $nextRevision = ((int) $page->revisions()->max('revision_number')) + 1;
            $page->revisions()->create(['revision_number' => $nextRevision, 'content' => $page->content, 'created_by' => $request->user()->id]);
        });
        return response()->json(['message' => 'Page saved.', 'data' => $page->fresh('template')]);
    }

    public function revisions(Request $request, Page $page): JsonResponse
    {
        $this->authorizePage($request, $page);
        return response()->json(['data' => $page->revisions()->latest('revision_number')->get(['id', 'page_id', 'revision_number', 'created_by', 'created_at'])]);
    }

    public function destroy(Request $request, Page $page): JsonResponse
    {
        $this->authorizePage($request, $page);
        $page->delete();
        return response()->json(['message' => 'Page deleted.']);
    }

    private function validated(Request $request, Project $project, ?Page $page = null): array
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'slug' => ['required', 'alpha_dash', 'max:140', Rule::unique('studio_pages', 'slug')->where('project_id', $project->id)->ignore($page?->id)],
            'description' => ['nullable', 'string', 'max:1500'],
            'template_id' => ['nullable', 'integer', 'exists:studio_templates,id'],
            'content' => ['required', 'array'],
            'content.schema_version' => ['sometimes', 'integer', 'in:1'],
            'content.regions' => ['sometimes', 'array'],
            'content.regions.*' => ['string', Rule::in(['header', 'left_sidebar', 'content', 'right_sidebar', 'footer'])],
            'content.components' => ['present', 'array', 'max:500'],
            'content.components.*' => ['required', 'array'],
            'content.components.*.id' => ['required', 'distinct'],
            'content.components.*.type' => ['required', 'string', 'max:60'],
            'content.components.*.name' => ['sometimes', 'string', 'max:120'],
            'content.components.*.text' => ['sometimes', 'string', 'max:5000'],
        ]);
        // Preserve the complete component payload after validating its document envelope.
        $data['content'] = $request->input('content');
        $data['content']['schema_version'] = 1;
        $data['content']['regions'] ??= ['content'];
        if (! empty($data['template_id'])) {
            $template = \App\Models\Studio\Template::query()->findOrFail($data['template_id']);
            abort_unless($template->is_system || (int) $template->created_by === (int) $request->user()->id, 422, 'The selected template is not available to this account.');
        }
        return $data;
    }

    private function authorizeProject(Request $request, Project $project): void
    {
        abort_unless((int) $project->user_id === (int) $request->user()->id, 404);
    }

    private function authorizePage(Request $request, Page $page): void
    {
        abort_unless($page->project && (int) $page->project->user_id === (int) $request->user()->id, 404);
    }
}
