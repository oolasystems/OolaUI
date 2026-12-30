@extends('studio.layouts.app')
@section('title', 'Page Designer')
@section('content')
<div class="page-head">
    <div><div class="eyebrow">Visual workspace</div><h1>Page Designer</h1><p class="lead">Create and manage pages using reusable visual components.</p></div>
    <a class="btn btn-primary" href="{{ route('studio.pages.create') }}">Create page</a>
</div>
<div class="panel">
    @if($pages->isEmpty())
        <p class="muted">No pages yet. Create your first page to open the visual designer.</p>
    @else
        <div class="table-wrap"><table><thead><tr><th>Page</th><th>Template</th><th>Last updated</th><th>Actions</th></tr></thead><tbody>
        @foreach($pages as $page)
            <tr><td><strong>{{ $page->name }}</strong><br><span class="muted">{{ $page->slug }}</span></td><td>{{ $page->template?->name ?? 'Custom layout' }}</td><td>{{ $page->updated_at->format('d M Y, H:i') }}</td><td><div class="actions"><a class="btn" href="{{ route('studio.pages.edit', $page) }}">Open designer</a><form method="POST" action="{{ route('studio.pages.destroy', $page) }}" onsubmit="return confirm('Delete this page?')">@csrf @method('DELETE')<button class="btn btn-danger">Delete</button></form></div></td></tr>
        @endforeach
        </tbody></table></div>
    @endif
</div>
@endsection
