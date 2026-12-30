<?php

namespace App\Http\Controllers\Studio;

use App\Http\Controllers\Controller;
use App\Models\Studio\DesignTokenSet;
use App\Models\Studio\DesignTokenGroup;
use App\Models\Studio\DesignToken;
use App\Models\Studio\DesignThemeTokenValue;
use App\Models\Studio\DesignTheme;
use App\Models\Studio\DesignTokenExport;
use App\Services\Studio\DesignTokenExporter;
use App\Services\Studio\DesignTokenResolver;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\View\View;
use Symfony\Component\HttpFoundation\Response;

class DesignTokenController extends Controller
{
    private const TOKEN_TYPES = [
        'color', 'font_family', 'font_size', 'font_weight', 'line_height', 'spacing',
        'dimension', 'radius', 'shadow', 'breakpoint', 'duration', 'easing', 'number', 'string',
    ];

    public function index(Request $request, DesignTokenResolver $resolver): View
    {
        $sets = DesignTokenSet::withCount(['tokens', 'themes'])->orderByDesc('is_default')->orderBy('name')->get();
        $set = DesignTokenSet::with(['groups', 'tokens.group', 'themes.values', 'exports'])
            ->find($request->integer('set'))
            ?? $sets->firstWhere('is_default', true)
            ?? $sets->first();

        $theme = $set
            ? ($set->themes->firstWhere('id', $request->integer('theme'))
                ?? $set->themes->firstWhere('is_default', true)
                ?? $set->themes->first())
            : null;

        return view('studio.design-tokens.index', [
            'sets' => $sets,
            'set' => $set,
            'theme' => $theme,
            'resolvedTokens' => $theme ? $resolver->resolve($theme) : [],
            'groups' => $set?->groups ?? collect(),
            'tokens' => $set?->tokens ?? collect(),
            'themes' => $set?->themes ?? collect(),
            'exports' => $set?->exports ?? collect(),
            'layers' => ['primitive' => 'Primitive', 'semantic' => 'Semantic', 'component' => 'Component'],
            'types' => ['color', 'font_family', 'font_size', 'font_weight', 'line_height', 'spacing', 'dimension', 'radius', 'shadow', 'breakpoint', 'duration', 'easing', 'number', 'string'],
        ]);
    }

    public function storeSet(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'slug' => ['required', 'alpha_dash', 'max:140', 'unique:studio_design_token_sets,slug'],
            'description' => ['nullable', 'string', 'max:2000'],
        ]);

        $set = DesignTokenSet::create($data + ['created_by' => $request->user()->id]);
        return redirect()->route('studio.design-tokens.index', ['set' => $set->id])->with('success', 'Token set created.');
    }

    public function storeGroup(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'token_set_id' => ['required', 'exists:studio_design_token_sets,id'],
            'group_key' => ['required', 'alpha_dash', 'max:100', Rule::unique('studio_design_token_groups', 'group_key')->where('token_set_id', $request->input('token_set_id'))],
            'label' => ['required', 'string', 'max:120'],
            'description' => ['nullable', 'string', 'max:1000'],
        ]);
        $group = DesignTokenGroup::create($data);
        DesignTokenSet::whereKey($group->token_set_id)->increment('version');
        return redirect()->route('studio.design-tokens.index', ['set' => $group->token_set_id])->with('success', 'Token group created.');
    }

    public function storeToken(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'token_set_id' => ['required', 'exists:studio_design_token_sets,id'],
            'group_id' => ['nullable', 'exists:studio_design_token_groups,id'],
            'token_key' => ['required', 'regex:/^[a-z][a-z0-9-]*$/', 'max:160', Rule::unique('studio_design_tokens', 'token_key')->where('token_set_id', $request->input('token_set_id'))],
            'label' => ['required', 'string', 'max:160'],
            'layer' => ['required', Rule::in(['primitive', 'semantic', 'component'])],
            'token_type' => ['required', Rule::in(self::TOKEN_TYPES)],
            'value' => ['nullable', 'string', 'max:10000'],
            'reference_token_id' => ['nullable', 'exists:studio_design_tokens,id'],
            'description' => ['nullable', 'string', 'max:2000'],
            'sort_order' => ['nullable', 'integer', 'min:0', 'max:100000'],
        ]);

        if ($data['layer'] === 'primitive' && empty($data['value'])) {
            return back()->withErrors(['value' => 'Primitive tokens require a value.'])->withInput();
        }
        if ($data['layer'] !== 'primitive' && empty($data['value']) && empty($data['reference_token_id'])) {
            return back()->withErrors(['value' => 'Provide a value or reference another token.'])->withInput();
        }

        $this->assertTokenRelationships($data);
        $token = DesignToken::create($data + ['is_active' => true]);
        DesignTokenSet::whereKey($token->token_set_id)->increment('version');
        return redirect()->route('studio.design-tokens.index', ['set' => $token->token_set_id])->with('success', 'Design token added.');
    }

    public function updateToken(Request $request, DesignToken $token): RedirectResponse
    {
        $data = $request->validate([
            'label' => ['required', 'string', 'max:160'],
            'layer' => ['required', Rule::in(['primitive', 'semantic', 'component'])],
            'token_type' => ['required', Rule::in(self::TOKEN_TYPES)],
            'value' => ['nullable', 'string', 'max:10000'],
            'reference_token_id' => ['nullable', 'exists:studio_design_tokens,id'],
            'description' => ['nullable', 'string', 'max:2000'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        if ($data['layer'] === 'primitive' && empty($data['value'])) {
            return back()->withErrors(['value' => 'Primitive tokens require a value.'])->withInput();
        }
        if ($data['layer'] !== 'primitive' && empty($data['value']) && empty($data['reference_token_id'])) {
            return back()->withErrors(['value' => 'Provide a value or reference another token.'])->withInput();
        }

        $data['token_set_id'] = $token->token_set_id;
        $this->assertTokenRelationships($data, $token->id);
        $token->update($data);
        DesignTokenSet::whereKey($token->token_set_id)->increment('version');
        return redirect()->route('studio.design-tokens.index', ['set' => $token->token_set_id])->with('success', 'Token updated.');
    }

    public function destroyToken(DesignToken $token): RedirectResponse
    {
        $setId = $token->token_set_id;
        if ($token->referencedBy()->exists()) {
            return back()->withErrors(['token' => 'This token is referenced by another token. Update its dependants before deleting it.']);
        }
        $token->delete();
        DesignTokenSet::whereKey($setId)->increment('version');
        return redirect()->route('studio.design-tokens.index', ['set' => $setId])->with('success', 'Token deleted.');
    }

    public function storeTheme(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'token_set_id' => ['required', 'exists:studio_design_token_sets,id'],
            'name' => ['required', 'string', 'max:120'],
            'slug' => ['required', 'alpha_dash', 'max:140'],
            'mode' => ['required', Rule::in(['light', 'dark', 'custom'])],
            'description' => ['nullable', 'string', 'max:1000'],
        ]);
        validator($data, [
            'slug' => [Rule::unique('studio_design_themes', 'slug')->where('token_set_id', $data['token_set_id'])],
        ])->validate();

        $theme = DesignTheme::create($data);
        DesignTokenSet::whereKey($theme->token_set_id)->increment('version');
        return redirect()->route('studio.design-tokens.index', ['set' => $theme->token_set_id, 'theme' => $theme->id])->with('success', 'Theme created.');
    }

    public function storeThemeValue(Request $request, DesignTheme $theme): RedirectResponse
    {
        $data = $request->validate([
            'token_id' => ['required', 'exists:studio_design_tokens,id'],
            'value' => ['required', 'string', 'max:10000'],
        ]);
        $token = DesignToken::findOrFail($data['token_id']);
        abort_unless($token->token_set_id === $theme->token_set_id, 422, 'Theme and token must belong to the same token set.');
        abort_unless($token->layer === 'primitive', 422, 'Theme overrides are currently supported for primitive tokens only.');

        DesignThemeTokenValue::updateOrCreate(
            ['theme_id' => $theme->id, 'token_id' => $token->id],
            ['value' => $data['value']]
        );
        DesignTokenSet::whereKey($theme->token_set_id)->increment('version');

        return redirect()->route('studio.design-tokens.index', ['set' => $theme->token_set_id, 'theme' => $theme->id])->with('success', 'Theme value saved.');
    }

    public function export(Request $request, DesignTheme $theme, string $format, DesignTokenExporter $exporter): Response
    {
        abort_unless(in_array($format, ['css', 'json'], true), 404);
        $content = $format === 'css' ? $exporter->toCss($theme) : $exporter->toJson($theme);
        $fileName = $exporter->fileName($theme, $format);

        DesignTokenExport::create([
            'token_set_id' => $theme->token_set_id,
            'theme_id' => $theme->id,
            'format' => $format,
            'file_name' => $fileName,
            'framework' => 'agnostic',
            'status' => 'generated',
            'metadata' => ['token_count' => $theme->tokenSet->tokens()->where('is_active', true)->count()],
            'created_by' => $request->user()->id,
        ]);

        return response($content, 200, [
            'Content-Type' => $format === 'css' ? 'text/css; charset=UTF-8' : 'application/json; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename="' . $fileName . '"',
        ]);
    }

    private function assertTokenRelationships(array $data, ?int $ignoreId = null): void
    {
        if (!empty($data['group_id'])) {
            $group = DesignTokenGroup::findOrFail($data['group_id']);
            abort_unless($group->token_set_id === (int) $data['token_set_id'], 422, 'Token group must belong to the selected token set.');
        }

        if (!empty($data['reference_token_id'])) {
            $reference = DesignToken::findOrFail($data['reference_token_id']);
            abort_unless($reference->token_set_id === (int) $data['token_set_id'], 422, 'Referenced token must belong to the same token set.');
            abort_if($ignoreId && $reference->id === $ignoreId, 422, 'A token cannot reference itself.');

            $allowed = match ($data['layer']) {
                'semantic' => ['primitive'],
                'component' => ['primitive', 'semantic'],
                default => [],
            };
            abort_unless(in_array($reference->layer, $allowed, true), 422, 'A token may only reference a lower-level token layer.');
        }

        if ($ignoreId) {
            $newLayer = $data['layer'];
            foreach (DesignToken::where('reference_token_id', $ignoreId)->get() as $dependent) {
                $allowedDependentTargets = match ($dependent->layer) {
                    'semantic' => ['primitive'],
                    'component' => ['primitive', 'semantic'],
                    default => [],
                };
                abort_unless(
                    in_array($newLayer, $allowedDependentTargets, true),
                    422,
                    "Cannot change this token to [{$newLayer}] because [{$dependent->token_key}] depends on its current layer."
                );
            }
        }
    }
}
