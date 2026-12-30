@extends('studio.layouts.app')

@section('title', 'Edit Template')

@section('content')
<div class="page-head">
    <div>
        <div class="eyebrow">Template management</div>
        <h1>Edit template</h1>
        <p class="lead">Update the template details and its page regions.</p>
    </div>
    <a class="btn" href="{{ route('studio.templates.index') }}">Back to templates</a>
</div>

<section class="panel" style="max-width:900px">
    <form method="POST" action="{{ route('studio.templates.update', $template) }}" class="stack">
        @csrf
        @method('PUT')
        <div class="form-row">
            <div class="field">
                <label for="template-name">Template name</label>
                <input id="template-name" name="name" value="{{ old('name', $template->name) }}" required maxlength="120">
            </div>
            <div class="field">
                <label for="template-slug">Slug</label>
                <input id="template-slug" name="slug" value="{{ old('slug', $template->slug) }}" required maxlength="140">
            </div>
        </div>
        <div class="form-row">
            <div class="field">
                <label for="template-category">Category</label>
                <input id="template-category" name="category" value="{{ old('category', $template->category) }}" required maxlength="60">
            </div>
            <div class="field">
                <label>Template type</label>
                <input value="{{ $template->is_system ? 'Built-in template' : 'Custom template' }}" disabled>
            </div>
        </div>
        <div class="field">
            <label for="template-description">Description</label>
            <textarea id="template-description" name="description" maxlength="1500">{{ old('description', $template->description) }}</textarea>
        </div>
        @php($selectedRegions = old('regions', $template->layout['regions'] ?? ['header', 'left_sidebar', 'content', 'footer']))
        <div class="field">
            <label>Page regions</label>
            <div class="region-options">
                @foreach(['header' => 'Header', 'left_sidebar' => 'Left sidebar', 'content' => 'Content', 'right_sidebar' => 'Right sidebar', 'footer' => 'Footer'] as $key => $label)
                    <label class="region-option">
                        <input type="checkbox" name="regions[]" value="{{ $key }}" @checked(in_array($key, $selectedRegions, true))>
                        {{ $label }}
                    </label>
                @endforeach
            </div>
        </div>
        <div class="actions">
            <button class="btn btn-primary" type="submit">Save changes</button>
            <a class="btn" href="{{ route('studio.templates.index') }}">Cancel</a>
        </div>
    </form>
</section>
@endsection
