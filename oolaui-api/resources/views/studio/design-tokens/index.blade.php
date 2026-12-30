@extends('studio.layouts.app')

@section('title', 'Design Token Architecture')

@section('content')
<div class="page-head">
    <div>
        <div class="eyebrow">FOUNDATION</div>
        <h1>Design Token Architecture</h1>
        <p class="lead">Manage primitive, semantic and component tokens from one source of truth. Preview themes and export framework-independent design resources.</p>
    </div>
    @if($theme)
        <div class="actions">
            <a class="btn btn-dark" href="{{ route('studio.design-tokens.themes.export', [$theme, 'css']) }}">Export CSS</a>
            <a class="btn" href="{{ route('studio.design-tokens.themes.export', [$theme, 'json']) }}">Export JSON</a>
        </div>
    @endif
</div>

@if(!$set)
    <section class="panel">
        <h2>Create your first token set</h2>
        <form class="stack" method="POST" action="{{ route('studio.design-tokens.sets.store') }}">@csrf
            <div class="form-row">
                <div class="field"><label>Name</label><input name="name" required placeholder="Oola Default"></div>
                <div class="field"><label>Slug</label><input name="slug" required pattern="[A-Za-z0-9_-]+" placeholder="oola-default"></div>
            </div>
            <div class="field"><label>Description</label><textarea name="description"></textarea></div>
            <button class="btn btn-primary" type="submit">Create token set</button>
        </form>
    </section>
@else
<div class="grid">
    <aside class="stack">
        <section class="panel">
            <h2>Token sets <span class="count">({{ $sets->count() }})</span></h2>
            <div class="set-list">
                @foreach($sets as $item)
                    <a class="set-link {{ $set->id === $item->id ? 'active' : '' }}" href="{{ route('studio.design-tokens.index', ['set' => $item->id]) }}">
                        <span>{{ $item->name }} @if($item->is_default)<span class="pill">DEFAULT</span>@endif</span>
                        <span class="count">{{ $item->tokens_count }} tokens</span>
                    </a>
                @endforeach
            </div>
            <div class="divider"></div>
            <h3>New token set</h3>
            <form class="stack" method="POST" action="{{ route('studio.design-tokens.sets.store') }}">@csrf
                <div class="field"><label>Name</label><input name="name" required placeholder="My Brand"></div>
                <div class="field"><label>Slug</label><input name="slug" required pattern="[A-Za-z0-9_-]+" placeholder="my-brand"></div>
                <div class="field"><label>Description</label><textarea name="description" placeholder="Optional description"></textarea></div>
                <button class="btn btn-primary" type="submit">Create token set</button>
            </form>
        </section>

        <section class="panel">
            <h2>Token groups</h2>
            <p class="muted small">Organise tokens into reusable categories.</p>
            <form class="stack" method="POST" action="{{ route('studio.design-tokens.groups.store') }}">@csrf
                <input type="hidden" name="token_set_id" value="{{ $set->id }}">
                <div class="field"><label>Group key</label><input name="group_key" required placeholder="brand-colours"></div>
                <div class="field"><label>Display name</label><input name="label" required placeholder="Brand colours"></div>
                <div class="field"><label>Description</label><textarea name="description"></textarea></div>
                <button class="btn" type="submit">Add group</button>
            </form>
            <div class="divider"></div>
            @foreach($groups as $group)
                <div class="small" style="display:flex;justify-content:space-between;padding:4px 0"><span>{{ $group->label }}</span><code>{{ $group->group_key }}</code></div>
            @endforeach
        </section>
    </aside>

    <div class="stack">
        <div class="stats">
            <div class="stat"><strong>{{ $tokens->count() }}</strong><span>Total tokens</span></div>
            <div class="stat"><strong>{{ $tokens->where('layer', 'primitive')->count() }}</strong><span>Primitive</span></div>
            <div class="stat"><strong>{{ $tokens->where('layer', 'semantic')->count() }}</strong><span>Semantic</span></div>
            <div class="stat"><strong>{{ $themes->count() }}</strong><span>Themes</span></div>
        </div>

        <section class="panel">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
                <div><h2 style="margin-bottom:3px">{{ $set->name }}</h2><div class="muted small">{{ $set->description ?: 'Design token collection' }} · v{{ $set->version }}</div></div>
                <span class="pill">{{ strtoupper($set->status) }}</span>
            </div>
            <div class="divider"></div>
            <div class="two-col">
                <div class="field">
                    <label for="theme-select">Active preview theme</label>
                    <select id="theme-select" onchange="if(this.value) window.location=this.value">
                        @foreach($themes as $item)
                            <option value="{{ route('studio.design-tokens.index', ['set' => $set->id, 'theme' => $item->id]) }}" @selected($theme?->id === $item->id)>{{ $item->name }} ({{ $item->mode }})</option>
                        @endforeach
                    </select>
                </div>
                <div class="field">
                    <label>Theme exports</label>
                    @if($theme)
                        <div class="actions">
                            <a class="btn" href="{{ route('studio.design-tokens.themes.export', [$theme, 'css']) }}">Download CSS</a>
                            <a class="btn" href="{{ route('studio.design-tokens.themes.export', [$theme, 'json']) }}">Download JSON</a>
                        </div>
                    @else
                        <span class="muted small">Create a theme to enable exports.</span>
                    @endif
                </div>
            </div>
            <div class="divider"></div>
            <h3 style="margin-top:0">Create theme</h3>
            <form class="form-row" method="POST" action="{{ route('studio.design-tokens.themes.store') }}">@csrf
                <input type="hidden" name="token_set_id" value="{{ $set->id }}">
                <div class="field"><label>Name</label><input name="name" required placeholder="Brand Dark"></div>
                <div class="field"><label>Slug</label><input name="slug" required placeholder="brand-dark"></div>
                <div class="field"><label>Mode</label><select name="mode"><option value="light">Light</option><option value="dark">Dark</option><option value="custom">Custom</option></select></div>
                <div class="field"><label>Description</label><input name="description" placeholder="Optional"></div>
                <div class="actions" style="align-self:end"><button class="btn btn-primary" type="submit">Create theme</button></div>
            </form>
        </section>

        <section class="panel oola-preview-panel">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
                <div><h2 style="margin:0">Live theme preview</h2><p class="muted small" style="margin:4px 0 0">A quick visual check of the active theme. Changes to primitive theme overrides update this preview immediately.</p></div>
                <span class="pill">LIVE PREVIEW</span>
            </div>
            @php
                $previewVars = [];
                foreach ($resolvedTokens as $resolved) {
                    if ($resolved['value'] !== null && $resolved['value'] !== '') {
                        $previewVars['--oola-' . $resolved['token']->token_key] = $resolved['value'];
                    }
                }
                $previewStyle = collect($previewVars)->map(fn ($value, $key) => $key . ':' . $value)->implode(';');
            @endphp
            <div id="oola-theme-preview" class="oola-theme-preview" data-preview-style="{{ $previewStyle }}">
                <div class="preview-toolbar"><strong>Oola UI</strong><span>Preview canvas</span><span class="preview-avatar">IA</span></div>
                <div class="preview-content">
                    <div class="preview-sidebar"><b>Workspace</b><span>Overview</span><span>Components</span><span>Settings</span></div>
                    <div class="preview-main">
                        <div class="preview-kicker">DESIGN SYSTEM PREVIEW</div>
                        <h3>Build consistent interfaces.</h3>
                        <p>Explore your theme's colours, typography, surfaces and component styling in context.</p>
                        <div class="preview-actions"><button type="button" class="preview-primary">Primary action</button><button type="button" class="preview-secondary">Secondary</button></div>
                        <div class="preview-cards"><div><small>COMPONENTS</small><strong>24</strong><span>Reusable building blocks</span></div><div><small>THEME</small><strong>{{ ucfirst($theme?->mode ?? 'custom') }}</strong><span>{{ $theme?->name }}</span></div></div>
                    </div>
                </div>
            </div>
            <style>
                .oola-theme-preview{margin-top:14px;border:1px solid var(--line);border-radius:9px;overflow:hidden;background:var(--oola-surface-page,#f8fafc);color:var(--oola-text-primary,#0f172a);font-family:var(--oola-font-family-sans,Inter,Arial,sans-serif);font-size:13px}
                .preview-toolbar{height:46px;padding:0 16px;display:flex;align-items:center;gap:16px;background:var(--oola-surface-card,#fff);border-bottom:1px solid var(--oola-border-subtle,#e2e8f0)}
                .preview-toolbar strong{color:var(--oola-color-primary,#2563eb);font-size:15px}.preview-toolbar span:nth-child(2){color:var(--oola-text-secondary,#64748b);font-size:11px;flex:1}.preview-avatar{width:27px;height:27px;border-radius:50%;display:grid;place-items:center;background:var(--oola-color-accent,#14b8a6);color:white;font-size:10px;font-weight:700}
                .preview-content{display:grid;grid-template-columns:150px 1fr;min-height:240px}.preview-sidebar{padding:16px 12px;background:var(--oola-surface-card,#fff);border-right:1px solid var(--oola-border-subtle,#e2e8f0);display:flex;flex-direction:column;gap:12px;font-size:11px}.preview-sidebar b{margin-bottom:5px}.preview-sidebar span{padding:6px 8px;border-radius:5px;color:var(--oola-text-secondary,#64748b)}.preview-sidebar span:first-of-type{background:var(--oola-surface-page,#f8fafc);color:var(--oola-color-primary,#2563eb)}
                .preview-main{padding:22px}.preview-kicker{font-size:9px;letter-spacing:1.4px;color:var(--oola-color-accent,#14b8a6);font-weight:800}.preview-main h3{font-size:22px;margin:7px 0;color:var(--oola-text-primary,#0f172a)}.preview-main p{max-width:500px;color:var(--oola-text-secondary,#64748b);font-size:12px;margin:0 0 15px}.preview-actions{display:flex;gap:8px}.preview-actions button{border-radius:var(--oola-button-radius,6px);height:var(--oola-button-height,38px);padding:0 13px;font-size:11px;font-weight:700;cursor:pointer}.preview-primary{background:var(--oola-button-background,var(--oola-color-primary,#2563eb));border:1px solid var(--oola-button-background,var(--oola-color-primary,#2563eb));color:white}.preview-secondary{background:var(--oola-surface-card,#fff);border:1px solid var(--oola-border-subtle,#cbd5e1);color:var(--oola-text-primary,#0f172a)}
                .preview-cards{display:flex;gap:10px;margin-top:20px}.preview-cards>div{min-width:130px;padding:11px 13px;background:var(--oola-card-background,var(--oola-surface-card,#fff));border:1px solid var(--oola-border-subtle,#e2e8f0);border-radius:var(--oola-card-radius,8px);display:grid;gap:3px}.preview-cards small{font-size:8px;letter-spacing:1px;color:var(--oola-text-secondary,#64748b)}.preview-cards strong{font-size:19px}.preview-cards span{font-size:9px;color:var(--oola-text-secondary,#64748b)}
                @media(max-width:600px){.preview-content{grid-template-columns:1fr}.preview-sidebar{display:none}.preview-main{padding:15px}.preview-cards{flex-wrap:wrap}}
            </style>
        </section>

        <section class="panel">
            <h2>Add design token</h2>
            <form class="token-form" method="POST" action="{{ route('studio.design-tokens.tokens.store') }}">@csrf
                <input type="hidden" name="token_set_id" value="{{ $set->id }}">
                <div class="field"><label>Token key</label><input name="token_key" required pattern="[a-z][a-z0-9-]*" placeholder="color-brand-600"></div>
                <div class="field"><label>Label</label><input name="label" required placeholder="Brand 600"></div>
                <div class="field"><label>Layer</label><select name="layer"><option value="primitive">Primitive</option><option value="semantic">Semantic</option><option value="component">Component</option></select></div>
                <div class="field"><label>Type</label><select name="token_type">@foreach($types as $type)<option value="{{ $type }}">{{ str_replace('_',' ',$type) }}</option>@endforeach</select></div>
                <div class="field"><label>Value (CSS value)</label><input name="value" id="new-token-value" placeholder="#2563EB / 1rem"></div>
                <div class="field" id="new-token-colour-wrap"><label>Colour picker</label><input type="color" id="new-token-colour" value="#2563eb" style="height:38px;padding:3px"></div>
                <div class="field"><label>Group</label><select name="group_id"><option value="">No group</option>@foreach($groups as $group)<option value="{{ $group->id }}">{{ $group->label }}</option>@endforeach</select></div>
                <div class="field"><label>Reference token (optional)</label><select name="reference_token_id"><option value="">No reference</option>@foreach($tokens as $candidate)<option value="{{ $candidate->id }}">{{ $candidate->token_key }} · {{ $candidate->layer }}</option>@endforeach</select></div>
                <div class="field"><label>Description</label><input name="description" placeholder="What this token represents"></div>
                <div class="actions" style="align-self:end"><button class="btn btn-primary" type="submit">Add token</button></div>
            </form>
            <p class="muted small" style="margin:10px 0 0">Primitive tokens require a value. Semantic tokens may reference primitives; component tokens may reference semantic or primitive tokens.</p>
        </section>

        <section class="panel">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
                <h2 style="margin:0">Token catalogue</h2>
                <span class="muted small">One canonical token set · three layers</span>
            </div>
            <div class="tabs" style="margin-top:14px">
                <button type="button" class="tab active" data-token-filter="all">All {{ $tokens->count() }}</button>
                <button type="button" class="tab" data-token-filter="primitive">Primitive {{ $tokens->where('layer','primitive')->count() }}</button>
                <button type="button" class="tab" data-token-filter="semantic">Semantic {{ $tokens->where('layer','semantic')->count() }}</button>
                <button type="button" class="tab" data-token-filter="component">Component {{ $tokens->where('layer','component')->count() }}</button>
                <input id="token-search" aria-label="Search tokens" placeholder="Search token key or label…" style="max-width:230px">
            </div>
            <div class="table-wrap">
                <table>
                    <thead><tr><th>Token</th><th>Layer</th><th>Type</th><th>Value / reference</th><th>Group</th><th>Actions</th></tr></thead>
                    <tbody>
                    @forelse($tokens as $token)
                        <tr data-token-row data-layer="{{ $token->layer }}" data-search="{{ strtolower($token->label . ' ' . $token->token_key) }}">
                            <td><strong>{{ $token->label }}</strong><br><code>{{ $token->token_key }}</code></td>
                            <td><span class="pill {{ $token->layer }}">{{ $token->layer }}</span></td>
                            <td>{{ str_replace('_',' ',$token->token_type) }}</td>
                            <td>
                                @if($token->token_type === 'color' && $token->value && preg_match('/^#[0-9a-fA-F]{3,8}$/', $token->value))
                                    <span class="swatch" data-swatch-color="{{ $token->value }}"></span>
                                @endif
                                @if($token->referenceToken)
                                    <code>→ {{ $token->referenceToken->token_key }}</code>
                                @else
                                    <code>{{ \Illuminate\Support\Str::limit($token->value ?? '—', 34) }}</code>
                                @endif
                            </td>
                            <td>{{ $token->group?->label ?? '—' }}</td>
                            <td>
                                <details>
                                    <summary style="cursor:pointer;color:#176b9a;font-weight:700">Edit</summary>
                                    <form class="stack" style="min-width:250px;padding:10px 0" method="POST" action="{{ route('studio.design-tokens.tokens.update', $token) }}">@csrf @method('PUT')
                                        <div class="field"><label>Label</label><input name="label" value="{{ $token->label }}" required></div>
                                        <div class="field"><label>Layer</label><select name="layer">@foreach($layers as $key=>$label)<option value="{{ $key }}" @selected($token->layer===$key)>{{ $label }}</option>@endforeach</select></div>
                                        <div class="field"><label>Type</label><input name="token_type" value="{{ $token->token_type }}" required></div>
                                        <div class="field"><label>Value</label><input name="value" value="{{ $token->value }}"></div>
                                        <div class="field"><label>Reference</label><select name="reference_token_id"><option value="">No reference</option>@foreach($tokens->where('id','!=',$token->id) as $candidate)<option value="{{ $candidate->id }}" @selected($token->reference_token_id===$candidate->id)>{{ $candidate->token_key }}</option>@endforeach</select></div>
                                        <div class="field"><label>Description</label><textarea name="description">{{ $token->description }}</textarea></div>
                                        <input type="hidden" name="is_active" value="0"><label class="small"><input type="checkbox" name="is_active" value="1" style="width:auto;min-height:auto" @checked($token->is_active)> Active</label>
                                        <button class="btn btn-primary" type="submit">Save token</button>
                                    </form>
                                    <form method="POST" action="{{ route('studio.design-tokens.tokens.destroy', $token) }}" onsubmit="return confirm('Delete this token?')">@csrf @method('DELETE')<button class="btn btn-danger" type="submit">Delete</button></form>
                                </details>
                            </td>
                        </tr>
                    @empty
                        <tr><td colspan="6" class="muted">No tokens in this set yet.</td></tr>
                    @endforelse
                    </tbody>
                </table>
            </div>
        </section>

        @if($theme)
        <section class="panel">
            <h2>Theme overrides — {{ $theme->name }}</h2>
            <p class="muted small">Override primitive values for this theme. Semantic and component references update automatically through CSS variables.</p>
            <form class="form-row" method="POST" action="{{ route('studio.design-tokens.themes.values.store', $theme) }}">@csrf
                <div class="field"><label>Primitive token</label><select name="token_id" id="override-token" required>@foreach($tokens->where('layer', 'primitive') as $token)<option value="{{ $token->id }}" data-type="{{ $token->token_type }}" data-value="{{ $theme->values->firstWhere('token_id', $token->id)?->value ?? $token->value }}">{{ $token->token_key }}</option>@endforeach</select></div>
                <div class="field"><label>Theme value</label><input name="value" id="override-value" required placeholder="#0B1220 / 1rem"></div>
                <div class="field"><label>Colour picker</label><input type="color" id="override-colour" value="#2563eb" aria-label="Choose theme colour" style="height:38px;padding:3px"></div>
                <div class="actions" style="align-self:end"><button class="btn btn-primary" type="submit">Save override</button></div>
            </form>
            <div class="divider"></div>
            <div class="table-wrap"><table><thead><tr><th>Token</th><th>Override value</th><th>Base value</th></tr></thead><tbody>
                @forelse($theme->values as $override)
                    <tr><td><code>{{ $override->token?->token_key }}</code></td><td>{{ $override->value }}</td><td>{{ $override->token?->value }}</td></tr>
                @empty
                    <tr><td colspan="3" class="muted">No theme overrides. This theme inherits the token-set values.</td></tr>
                @endforelse
            </tbody></table></div>
        </section>
        @endif
    </div>
</div>
@endif
<script>
document.addEventListener('DOMContentLoaded', () => {
    const buttons = [...document.querySelectorAll('[data-token-filter]')];
    const rows = [...document.querySelectorAll('[data-token-row]')];
    const search = document.getElementById('token-search');
    let layer = 'all';
    const apply = () => {
        const query = (search?.value || '').trim().toLowerCase();
        rows.forEach(row => {
            const matchesLayer = layer === 'all' || row.dataset.layer === layer;
            const matchesSearch = !query || (row.dataset.search || '').includes(query);
            row.hidden = !(matchesLayer && matchesSearch);
        });
    };
    buttons.forEach(button => button.addEventListener('click', () => {
        layer = button.dataset.tokenFilter;
        buttons.forEach(item => item.classList.toggle('active', item === button));
        apply();
    }));
    search?.addEventListener('input', apply);

    const newType = document.querySelector('select[name="token_type"]');
    const newValue = document.getElementById('new-token-value');
    const newColourWrap = document.getElementById('new-token-colour-wrap');
    const newColour = document.getElementById('new-token-colour');
    const syncNewColour = () => {
        const isColour = newType?.value === 'color';
        if (newColourWrap) newColourWrap.hidden = !isColour;
        if (isColour && newValue && /^#[0-9a-f]{6}$/i.test(newValue.value)) newColour.value = newValue.value;
    };
    newType?.addEventListener('change', syncNewColour);
    newColour?.addEventListener('input', () => { if (newValue) newValue.value = newColour.value; });
    newValue?.addEventListener('input', () => {
        if (newType?.value === 'color' && /^#[0-9a-f]{6}$/i.test(newValue.value)) newColour.value = newValue.value;
    });
    syncNewColour();
});
</script>
<script>
document.addEventListener('DOMContentLoaded', () => {
    const tokenSelect = document.getElementById('override-token');
    const valueInput = document.getElementById('override-value');
    const colourInput = document.getElementById('override-colour');
    const preview = document.getElementById('oola-theme-preview');
    if (preview) {
        const previewStyle = preview.dataset.previewStyle || '';
        previewStyle.split(';').forEach((declaration) => {
            const separator = declaration.indexOf(':');
            if (separator > 0) {
                const property = declaration.slice(0, separator).trim();
                const value = declaration.slice(separator + 1).trim();
                if (property.startsWith('--oola-') && value) {
                    preview.style.setProperty(property, value);
                }
            }
        });
    }

    document.querySelectorAll('[data-swatch-color]').forEach((swatch) => {
        const color = swatch.dataset.swatchColor;
        if (color) swatch.style.backgroundColor = color;
    });

    const syncColourVisibility = () => {
        const option = tokenSelect?.selectedOptions?.[0];
        const isColour = option?.dataset.type === 'color';
        if (colourInput) colourInput.closest('.field').hidden = !isColour;
        if (isColour && valueInput && /^#[0-9a-f]{6}$/i.test(valueInput.value)) colourInput.value = valueInput.value;
    };
    tokenSelect?.addEventListener('change', () => {
        const option = tokenSelect.selectedOptions[0];
        if (valueInput) valueInput.value = option.dataset.value || '';
        syncColourVisibility();
    });
    colourInput?.addEventListener('input', () => {
        if (valueInput) valueInput.value = colourInput.value;
        const key = tokenSelect?.selectedOptions?.[0]?.textContent?.trim();
        if (key && preview) preview.style.setProperty('--oola-' + key, colourInput.value);
    });
    valueInput?.addEventListener('input', () => {
        const option = tokenSelect?.selectedOptions?.[0];
        if (option?.dataset.type === 'color' && /^#[0-9a-f]{6}$/i.test(valueInput.value) && colourInput) {
            colourInput.value = valueInput.value;
            const key = option.textContent.trim();
            preview?.style.setProperty('--oola-' + key, valueInput.value);
        }
    });
    syncColourVisibility();
});
</script>
@endsection
