@extends('public.layouts.utility')

@section('title', 'About Oola UI')
@section('meta_description', 'Learn about Oola UI, the reusable React component framework from Oola Systems.')

@section('content')
<div class="intro">
    <div class="kicker">A product by Oola Systems</div>
    <h1>About Oola UI</h1>
    <p class="lead">Oola UI is a reusable React component framework designed to help teams build consistent, accessible and responsive application interfaces—without rebuilding the same interface foundations for every project.</p>
</div>
<div class="about-grid">
    <article class="about-card"><h2>Reusable components</h2><p>A coherent collection of typed React components for controls, layouts, navigation, data display, forms, feedback and overlays.</p></article>
    <article class="about-card"><h2>Design tokens and themes</h2><p>A shared visual foundation with semantic design tokens, CSS variables, light and dark themes, and room for application branding.</p></article>
    <article class="about-card"><h2>Application patterns</h2><p>Configurable application shells, navigation patterns and page templates help teams establish a consistent starting point.</p></article>
    <article class="about-card"><h2>Developer-first</h2><p>Built for React and TypeScript, with documented APIs, examples, automated tests and npm-compatible distribution.</p></article>
</div>
<div class="panel" style="margin-top:24px">
    <h2 style="margin-top:0;color:#101b32">Our approach</h2>
    <p class="lead" style="font-size:14px">Design once. Configure easily. Reuse everywhere.</p>
    <p style="color:#64748b;line-height:1.8">Oola UI provides presentation and interaction building blocks. Applications using the framework remain responsible for their own routing, authentication, authorization, data fetching, business rules and persistence. Future initiatives such as Oola UI Studio and a React Native implementation will be planned separately.</p>
    <div class="form-actions"><a class="button button-primary" href="{{ route('contact') }}">Contact the Oola UI team</a><a class="button" href="{{ route('request-demo') }}">Request a demo</a></div>
</div>
@endsection
