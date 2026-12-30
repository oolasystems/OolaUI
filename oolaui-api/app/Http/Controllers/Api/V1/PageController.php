<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Studio\Page;
use App\Models\Studio\Template;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class PageController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(['data' => Page::with('template')->latest()->get()]);
    }

    public function show(Page $page): JsonResponse
    {
        return response()->json(['data' => $page->load('template')]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $this->validated($request);
        $page = Page::create($data + ['created_by' => $request->user()->id]);
        return response()->json(['message' => 'Page created.', 'data' => $page->load('template')], 201);
    }

    public function update(Request $request, Page $page): JsonResponse
    {
        $page->update($this->validated($request, $page));
        return response()->json(['message' => 'Page saved.', 'data' => $page->fresh('template')]);
    }

    public function destroy(Page $page): JsonResponse
    {
        $page->delete();
        return response()->json(['message' => 'Page deleted.']);
    }

    private function validated(Request $request, ?Page $page = null): array
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'slug' => ['required', 'alpha_dash', 'max:140', Rule::unique('studio_pages', 'slug')->ignore($page?->id)],
            'description' => ['nullable', 'string', 'max:1500'],
            'template_id' => ['nullable', 'integer', 'exists:studio_templates,id'],
            'content' => ['required', 'array'],
        ]);
        abort_unless(isset($data['content']['components']) && is_array($data['content']['components']), 422, 'Invalid page layout.');
        return $data;
    }
}
