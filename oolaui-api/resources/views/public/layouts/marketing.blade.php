<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#101b32">
    <title>@yield('title', 'Oola UI — Design. Generate. Build.') | Oola Systems</title>
    <meta name="description" content="@yield('meta_description', 'Oola UI is an intelligent visual design and application code generation platform by Oola Systems.')">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    @vite(['resources/css/app.css', 'resources/js/app.js'])
    @stack('head')
</head>
<body class="oola-public">
    @include('public.partials.navigation')

    <main id="main-content">
        @yield('content')
    </main>

    @include('public.partials.footer')
    @stack('scripts')
</body>
</html>
