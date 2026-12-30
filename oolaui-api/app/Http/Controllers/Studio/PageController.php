<?php

namespace App\Http\Controllers\Studio;

use App\Http\Controllers\Controller;
use App\Models\Studio\Page;
use App\Models\Studio\Template;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\View\View;

class PageController extends Controller
{
    public function index(): View
    {
        return view('studio.pages.index', [
            'pages' => Page::with('template')->latest()->get(),
        ]);
    }

    public function create(): View
    {
        return view('studio.pages.editor', [
            'page' => new Page(['content' => ['regions' => ['header', 'left_sidebar', 'content', 'footer'], 'components' => []]]),
            'templates' => Template::where('is_active', true)->orderBy('name')->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);
        $page = Page::create($data + ['created_by' => $request->user()->id]);
        return redirect()->route('studio.pages.edit', $page)->with('success', 'Page created.');
    }

    public function edit(Page $page): View
    {
        return view('studio.pages.editor', [
            'page' => $page,
            'templates' => Template::where('is_active', true)->orderBy('name')->get(),
        ]);
    }

    public function update(Request $request, Page $page): RedirectResponse
    {
        $page->update($this->validated($request));
        return redirect()->route('studio.pages.edit', $page)->with('success', 'Page saved.');
    }

    public function destroy(Page $page): RedirectResponse
    {
        $page->delete();
        return redirect()->route('studio.pages.index')->with('success', 'Page deleted.');
    }

    private function validated(Request $request): array
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'slug' => ['required', 'alpha_dash', 'max:140', Rule::unique('studio_pages', 'slug')->ignore($request->route('page')?->id)],
            'description' => ['nullable', 'string', 'max:1500'],
            'template_id' => ['nullable', 'integer', 'exists:studio_templates,id'],
            'content_json' => ['required', 'json', 'max:100000'],
        ]);
        $content = json_decode($data['content_json'], true);
        abort_unless(is_array($content) && isset($content['components']) && is_array($content['components']), 422, 'Invalid page layout.');
        return [
            'name' => $data['name'],
            'slug' => $data['slug'],
            'description' => $data['description'] ?? null,
            'template_id' => $data['template_id'] ?: null,
            'content' => $content,
        ];
    }
}
