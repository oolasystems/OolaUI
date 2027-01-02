<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Studio\ApplicationShell;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class ApplicationShellController extends Controller
{
    private const REGIONS = ['header', 'left_sidebar', 'content', 'right_sidebar', 'footer'];

    public function index(Request $request): JsonResponse
    {
        $query = ApplicationShell::query()
            ->where('is_active', true)
            ->where(fn ($builder) => $builder
                ->where('is_system', true)
                ->orWhere('created_by', $request->user()->id));

        if ($request->filled('q')) {
            $term = $request->string('q')->toString();
            $query->where(fn ($builder) => $builder
                ->where('name', 'like', "%{$term}%")
                ->orWhere('description', 'like', "%{$term}%"));
        }

        if ($request->filled('category')) {
            $query->where('category', $request->string('category')->toString());
        }

        return response()->json($query
            ->orderByDesc('is_system')
            ->orderBy('name')
            ->paginate(24));
    }

    public function store(Request $request): JsonResponse
    {
        $data = $this->validatedData($request);
        $slug = $data['slug'] ?? Str::slug($data['name']);

        abort_if(
            ApplicationShell::where('slug', $slug)->exists(),
            422,
            'A shell with this name already exists.'
        );

        $shell = ApplicationShell::create([
            'name' => $data['name'],
            'slug' => $slug,
            'category' => $data['category'] ?? 'Custom',
            'description' => $data['description'] ?? null,
            'layout' => ['regions' => array_values(array_unique($data['regions']))],
            // Set these explicitly so the freshly-created model and JSON response
            // contain the same values as the database defaults.
            'is_system' => false,
            'is_active' => true,
            'created_by' => $request->user()->id,
        ]);

        return response()->json(['data' => $shell], 201);
    }

    public function show(Request $request, ApplicationShell $applicationShell): JsonResponse
    {
        $this->ensureAccessible($request, $applicationShell);

        return response()->json(['data' => $applicationShell]);
    }

    public function update(Request $request, ApplicationShell $applicationShell): JsonResponse
    {
        $this->ensureAccessible($request, $applicationShell, true);
        $data = $this->validatedData($request);
        $slug = $data['slug'] ?? Str::slug($data['name']);

        abort_if(
            ApplicationShell::where('slug', $slug)
                ->where('id', '<>', $applicationShell->id)
                ->exists(),
            422,
            'A shell with this name already exists.'
        );

        $applicationShell->update([
            'name' => $data['name'],
            'slug' => $slug,
            'category' => $data['category'] ?? 'Custom',
            'description' => $data['description'] ?? null,
            'layout' => ['regions' => array_values(array_unique($data['regions']))],
        ]);

        return response()->json(['data' => $applicationShell->fresh()]);
    }

    public function duplicate(Request $request, ApplicationShell $applicationShell): JsonResponse
    {
        $this->ensureAccessible($request, $applicationShell);

        $copy = $applicationShell->replicate();
        $copy->name .= ' Copy';
        $copy->slug = Str::slug($copy->slug . '-copy-' . Str::lower(Str::random(6)));
        $copy->is_system = false;
        $copy->is_active = true;
        $copy->created_by = $request->user()->id;
        $copy->save();

        return response()->json(['data' => $copy], 201);
    }

    public function destroy(Request $request, ApplicationShell $applicationShell): JsonResponse
    {
        $this->ensureAccessible($request, $applicationShell, true);
        $applicationShell->delete();

        return response()->json(['message' => 'Application shell deleted.']);
    }

    private function validatedData(Request $request): array
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'slug' => ['nullable', 'alpha_dash', 'max:140'],
            'category' => ['nullable', 'string', 'max:60'],
            'description' => ['nullable', 'string', 'max:1500'],
            'regions' => ['required', 'array', 'min:1'],
            'regions.*' => [Rule::in(self::REGIONS)],
        ]);

        abort_unless(
            in_array('content', $data['regions'], true),
            422,
            'The Content region is required.'
        );

        return $data;
    }

    private function ensureAccessible(
        Request $request,
        ApplicationShell $shell,
        bool $mustBeCustom = false
    ): void {
        abort_unless(
            $shell->is_system || (int) $shell->created_by === (int) $request->user()->id,
            404
        );

        abort_if(
            $mustBeCustom && $shell->is_system,
            403,
            'Built-in application shells cannot be modified.'
        );
    }
}
