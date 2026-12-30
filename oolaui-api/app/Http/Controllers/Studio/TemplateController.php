<?php

namespace App\Http\Controllers\Studio;

use App\Http\Controllers\Controller;
use App\Models\Studio\Template;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\View\View;

class TemplateController extends Controller
{
    private const REGIONS = ['header', 'left_sidebar', 'content', 'right_sidebar', 'footer'];

    public function index(Request $request): View
    {
        $query = Template::query()->where('is_active', true)->orderBy('is_system', 'desc')->orderBy('name');
        if ($request->filled('category')) $query->where('category', $request->string('category'));
        if ($request->filled('q')) $query->where(fn ($q) => $q->where('name', 'like', '%'.$request->string('q').'%')->orWhere('description', 'like', '%'.$request->string('q').'%'));

        return view('studio.templates.index', [
            'templates' => $query->get(),
            'categories' => Template::where('is_active', true)->distinct()->orderBy('category')->pluck('category'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'slug' => ['nullable', 'alpha_dash', 'max:140', 'unique:studio_templates,slug'],
            'description' => ['nullable', 'string', 'max:1500'],
            'category' => ['required', 'string', 'max:60'],
            'regions' => ['required', 'array', 'min:1'],
            'regions.*' => [Rule::in(self::REGIONS)],
        ]);
        $slug = $data['slug'] ?: Str::slug($data['name']);
        abort_if(Template::where('slug', $slug)->exists(), 422, 'A template with this name already exists.');
        $regions = array_values(array_unique($data['regions']));
        $layout = ['regions' => $regions, 'region_order' => array_values(array_filter(self::REGIONS, fn ($region) => in_array($region, $regions, true)))];
        Template::create([
            'name' => $data['name'], 'slug' => $slug, 'description' => $data['description'] ?? null,
            'category' => $data['category'], 'layout' => $layout, 'created_by' => $request->user()->id,
        ]);
        return redirect()->route('studio.templates.index')->with('success', 'Template created.');
    }

    public function edit(Template $template): View
    {
        return view('studio.templates.edit', ['template' => $template]);
    }

    public function update(Request $request, Template $template): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'slug' => ['required', 'alpha_dash', 'max:140', Rule::unique('studio_templates', 'slug')->ignore($template->id)],
            'description' => ['nullable', 'string', 'max:1500'],
            'category' => ['required', 'string', 'max:60'],
            'regions' => ['required', 'array', 'min:1'],
            'regions.*' => [Rule::in(self::REGIONS)],
        ]);

        $regions = array_values(array_unique($data['regions']));
        $template->update([
            'name' => $data['name'],
            'slug' => $data['slug'],
            'description' => $data['description'] ?? null,
            'category' => $data['category'],
            'layout' => [
                'regions' => $regions,
                'region_order' => array_values(array_filter(self::REGIONS, fn ($region) => in_array($region, $regions, true))),
            ],
        ]);

        return redirect()->route('studio.templates.index')->with('success', 'Template updated.');
    }

    public function duplicate(Template $template): RedirectResponse
    {
        $copy = $template->replicate();
        $copy->name = $template->name.' Copy';
        $copy->slug = Str::slug($template->slug.'-copy-'.now()->format('His'));
        $copy->is_system = false;
        $copy->created_by = request()->user()->id;
        $copy->save();
        return redirect()->route('studio.templates.index')->with('success', 'Template duplicated.');
    }

    public function destroy(Template $template): RedirectResponse
    {
        abort_if($template->is_system, 403, 'Built-in templates cannot be deleted.');
        $template->delete();
        return redirect()->route('studio.templates.index')->with('success', 'Template deleted.');
    }
}
