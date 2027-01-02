<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Studio\Template;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class TemplateController extends Controller
{
    private const REGIONS = ['header', 'left_sidebar', 'content', 'right_sidebar', 'footer'];

    public function index(Request $request): JsonResponse
    {
        $query = Template::query()->where('is_active', true)
            ->where(fn ($q) => $q->where('is_system', true)->orWhere('created_by', $request->user()->id))
            ->orderByDesc('is_system')->orderBy('name');
        if ($request->filled('category')) $query->where('category', $request->string('category')->toString());
        if ($request->filled('q')) $query->where(fn ($q) => $q->where('name', 'like', '%'.$request->string('q')->toString().'%')->orWhere('description', 'like', '%'.$request->string('q')->toString().'%'));
        return response()->json(['data' => $query->get(), 'meta' => ['categories' => Template::where('is_active', true)->distinct()->orderBy('category')->pluck('category')]]);
    }

    public function show(Template $template, Request $request): JsonResponse
    {
        $this->authorizeTemplate($request, $template);
        return response()->json(['data' => $template]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'], 'slug' => ['nullable', 'alpha_dash', 'max:140', 'unique:studio_templates,slug'],
            'description' => ['nullable', 'string', 'max:1500'], 'category' => ['required', 'string', 'max:60'],
            'regions' => ['required', 'array', 'min:1'], 'regions.*' => [Rule::in(self::REGIONS)],
        ]);
        $slug = $data['slug'] ?: Str::slug($data['name']);
        abort_if(Template::where('slug', $slug)->exists(), 422, 'A template with this name already exists.');
        $regions = array_values(array_unique($data['regions']));
        $template = Template::create([
            'name' => $data['name'], 'slug' => $slug, 'description' => $data['description'] ?? null,
            'category' => $data['category'],
            'layout' => ['regions' => $regions, 'region_order' => array_values(array_filter(self::REGIONS, fn ($r) => in_array($r, $regions, true)))],
            'created_by' => $request->user()->id,
        ]);
        return response()->json(['message' => 'Template created.', 'data' => $template], 201);
    }

    public function update(Request $request, Template $template): JsonResponse
    {
        $this->authorizeTemplate($request, $template, true);
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'], 'slug' => ['required', 'alpha_dash', 'max:140', Rule::unique('studio_templates', 'slug')->ignore($template->id)],
            'description' => ['nullable', 'string', 'max:1500'], 'category' => ['required', 'string', 'max:60'],
            'regions' => ['required', 'array', 'min:1'], 'regions.*' => [Rule::in(self::REGIONS)],
        ]);
        $regions = array_values(array_unique($data['regions']));
        $template->update([
            'name' => $data['name'], 'slug' => $data['slug'], 'description' => $data['description'] ?? null, 'category' => $data['category'],
            'layout' => ['regions' => $regions, 'region_order' => array_values(array_filter(self::REGIONS, fn ($r) => in_array($r, $regions, true)))],
        ]);
        return response()->json(['message' => 'Template updated.', 'data' => $template->fresh()]);
    }

    public function duplicate(Template $template, Request $request): JsonResponse
    {
        $this->authorizeTemplate($request, $template);
        $copy = $template->replicate(); $copy->name = $template->name.' Copy';
        $copy->slug = Str::slug($template->slug.'-copy-'.now()->format('His')); $copy->is_system = false;
        $copy->created_by = $request->user()->id; $copy->save();
        return response()->json(['message' => 'Template duplicated.', 'data' => $copy], 201);
    }

    public function destroy(Template $template, Request $request): JsonResponse
    {
        $this->authorizeTemplate($request, $template, true);
        $template->delete(); return response()->json(['message' => 'Template deleted.']);
    }

    private function authorizeTemplate(Request $request, Template $template, bool $mustOwn = false): void
    {
        abort_unless($template->is_system || (int) $template->created_by === (int) $request->user()->id, 404);
        abort_if($mustOwn && $template->is_system, 403, 'Built-in templates cannot be modified.');
    }
}
