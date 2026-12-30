@extends('studio.layouts.app')

@section('title', 'Templates')

@section('content')
<style>
    .template-toolbar{display:flex;justify-content:space-between;align-items:end;gap:14px;margin-bottom:18px;flex-wrap:wrap}
    .template-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}
    .template-card{background:#fff;border:1px solid var(--line);border-radius:9px;overflow:hidden;display:flex;flex-direction:column}
    .template-art{height:176px;background:#eef2f6;padding:14px;display:flex;align-items:stretch;justify-content:center}
    .mini-screen{width:100%;max-width:290px;background:#fff;border:1px solid #d5dde7;border-radius:5px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 4px 12px rgba(20,40,70,.08)}
    .mini-header,.mini-footer{height:17px;background:#20334f;flex:none}.mini-footer{height:10px;background:#e2e8f0}
    .mini-body{display:flex;flex:1;min-height:0;gap:5px;padding:6px}.mini-side{width:22%;background:#e5edf5;border-radius:2px}.mini-side.right{background:#f0e9e3}.mini-content{flex:1;display:grid;grid-template-rows:9px 1fr 1fr;gap:5px}.mini-line{background:#dce5ef;border-radius:2px}.mini-block{background:#f1f5f9;border:1px solid #e2e8f0;border-radius:3px}
    .template-info{padding:14px;display:grid;gap:7px;flex:1}.template-info h3{margin:0;font-size:14px;color:var(--navy)}.template-meta{display:flex;align-items:center;justify-content:space-between;gap:8px}.template-actions{padding:0 14px 14px;display:flex;gap:7px;flex-wrap:wrap}
    .builder{border:1px solid var(--line);border-radius:8px;padding:16px;background:#fff;margin-bottom:20px}.builder-grid{display:grid;grid-template-columns:1fr 1fr;gap:15px}.region-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.region-option{display:flex;align-items:center;gap:8px;padding:9px;border:1px solid var(--line);border-radius:5px;font-size:11px}.region-option input{width:auto;min-height:0}.layout-preview{min-height:180px;border:1px dashed #bdc9d7;border-radius:6px;padding:8px;display:flex;flex-direction:column;gap:6px;background:#f8fafc}.preview-region{padding:8px;border:1px solid #b8c8d8;background:#e9f0f7;color:#3d526b;border-radius:3px;text-align:center;font-size:10px;font-weight:700}.preview-middle{display:flex;gap:6px;flex:1;min-height:58px}.preview-middle .preview-region{flex:1;display:flex;align-items:center;justify-content:center}.layout-preview [hidden]{display:none!important}.preview-middle [hidden]{display:none!important}.preview-region.sidebar{flex:0 0 22%}.preview-region.content{background:#fff;border-color:#9ecfc7;color:#087e70}
    @media(max-width:1050px){.template-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:650px){.template-grid,.builder-grid{grid-template-columns:1fr}}
</style>
<div class="page-head">
    <div><div class="eyebrow">Design workspace</div><h1>Template Gallery</h1><p class="lead">Choose a ready-made layout or compose your own template from reusable page regions.</p></div>
    <a class="btn btn-dark" href="{{ route('studio.design-tokens.index') }}">Design tokens</a>
</div>

<section class="builder">
    <div class="template-toolbar"><div><h2 style="margin:0;color:var(--navy);font-size:15px">Create a template</h2><div class="muted small">Select the regions you want in your application shell.</div></div></div>
    <form method="POST" action="{{ route('studio.templates.store') }}" class="stack">
        @csrf
        <div class="builder-grid">
            <div class="stack">
                <div class="form-row">
                    <div class="field"><label for="template-name">Template name</label><input id="template-name" name="name" value="{{ old('name') }}" required placeholder="e.g. Student Portal"></div>
                    <div class="field"><label for="template-category">Category</label><input id="template-category" name="category" value="{{ old('category', 'Web application') }}" required></div>
                </div>
                <div class="field"><label for="template-description">Description</label><textarea id="template-description" name="description" placeholder="What is this template for?">{{ old('description') }}</textarea></div>
                <div class="field"><label>Page regions</label>
                    <div class="region-options">
                        @foreach(['header' => 'Header', 'left_sidebar' => 'Left sidebar', 'content' => 'Content', 'right_sidebar' => 'Right sidebar', 'footer' => 'Footer'] as $key => $label)
                            <label class="region-option"><input type="checkbox" name="regions[]" value="{{ $key }}" @checked(in_array($key, old('regions', ['header','left_sidebar','content','footer'])))> {{ $label }}</label>
                        @endforeach
                    </div>
                </div>
                <div><button class="btn btn-primary" type="submit">Create template</button></div>
            </div>
            <div><label class="field" style="margin-bottom:8px"><span>Live layout preview</span></label>
                <div class="layout-preview" id="layout-preview">
                    <div class="preview-region" data-region="header">Header</div>
                    <div class="preview-middle"><div class="preview-region sidebar" data-region="left_sidebar">Left sidebar</div><div class="preview-region content" data-region="content">Content area</div><div class="preview-region sidebar" data-region="right_sidebar">Right sidebar</div></div>
                    <div class="preview-region" data-region="footer">Footer</div>
                </div>
            </div>
        </div>
    </form>
</section>

<div class="template-toolbar">
    <div><h2 style="margin:0;color:var(--navy);font-size:15px">Available templates</h2><span class="muted small">{{ $templates->count() }} templates</span></div>
    <form method="GET" action="{{ route('studio.templates.index') }}" class="actions">
        <input name="q" value="{{ request('q') }}" placeholder="Search templates" style="width:180px">
        <select name="category" style="width:150px"><option value="">All categories</option>@foreach($categories as $category)<option value="{{ $category }}" @selected(request('category') === $category)>{{ $category }}</option>@endforeach</select>
        <button class="btn" type="submit">Filter</button>
    </form>
</div>
<div class="template-grid">
    @forelse($templates as $template)
        @php($regions = $template->layout['regions'] ?? [])
        <article class="template-card">
            <div class="template-art"><div class="mini-screen">
                @if(in_array('header', $regions))<div class="mini-header"></div>@endif
                <div class="mini-body">
                    @if(in_array('left_sidebar', $regions))<div class="mini-side"></div>@endif
                    <div class="mini-content"><div class="mini-line"></div><div class="mini-block"></div><div class="mini-block"></div></div>
                    @if(in_array('right_sidebar', $regions))<div class="mini-side right"></div>@endif
                </div>
                @if(in_array('footer', $regions))<div class="mini-footer"></div>@endif
            </div></div>
            <div class="template-info"><div class="template-meta"><span class="pill">{{ $template->category }}</span>@if($template->is_system)<span class="pill">Built-in</span>@endif</div><h3>{{ $template->name }}</h3><p class="muted small" style="margin:0">{{ $template->description }}</p><div class="muted small">{{ count($regions) }} regions · {{ implode(', ', array_map(fn($r) => ucwords(str_replace('_', ' ', $r)), $regions)) }}</div></div>
            <div class="template-actions">
                <a class="btn" href="{{ route('studio.templates.edit', $template) }}">Edit</a>
                <form method="POST" action="{{ route('studio.templates.duplicate', $template) }}">@csrf<button class="btn" type="submit">Duplicate</button></form>
                @unless($template->is_system)<form method="POST" action="{{ route('studio.templates.destroy', $template) }}" onsubmit="return confirm('Delete this template?')">@csrf @method('DELETE')<button class="btn btn-danger" type="submit">Delete</button></form>@endunless
            </div>
        </article>
    @empty
        <div class="panel"><strong>No templates found.</strong><p class="muted small">Create a template using the layout composer above.</p></div>
    @endforelse
</div>
<script>
document.addEventListener('DOMContentLoaded', () => {
    const boxes = [...document.querySelectorAll('input[name="regions[]"]')];
    const sync = () => boxes.forEach(box => {
        const region = document.querySelector(`[data-region="${box.value}"]`);
        if (region) region.hidden = !box.checked;
    });
    boxes.forEach(box => box.addEventListener('change', sync));
    sync();
});
</script>
@endsection
