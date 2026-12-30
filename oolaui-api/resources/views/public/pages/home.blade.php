@extends('public.layouts.marketing')

@section('title', 'Design. Generate. Build.')
@section('meta_description', 'Turn ideas into polished interfaces and application code with Oola UI, an intelligent design and code generation platform by Oola Systems.')

@section('content')
    @include('public.sections.hero')
    @include('public.sections.capabilities')
    @include('public.sections.workflow')
    @include('public.sections.code-generation')
    @include('public.sections.integrations')
    @include('public.sections.call-to-action')
@endsection
