<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#101b32">
    <title>@yield('title', 'Oola UI') | Oola Systems</title>
    <meta name="description" content="@yield('meta_description', 'Oola UI by Oola Systems — a reusable React component framework.')">
    <style>
        :root{color-scheme:light;--navy:#101b32;--ink:#17253d;--muted:#64748b;--teal:#27cbb3;--line:#e2e8f0;--soft:#f5f8fb}
        *{box-sizing:border-box}body{margin:0;background:var(--soft);color:var(--ink);font-family:Inter,"Segoe UI",Arial,sans-serif;-webkit-font-smoothing:antialiased}
        a{color:inherit;text-decoration:none}.shell{width:min(1080px,calc(100% - 40px));margin:auto}
        .header{background:#fff;border-bottom:1px solid var(--line)}.header-inner{min-height:76px;display:flex;align-items:center;justify-content:space-between;gap:20px}
        .brand{display:flex;align-items:center;gap:11px;font-weight:800;font-size:23px;letter-spacing:-1px;color:var(--navy)}.brand span span{color:#13aa96}
        .brand small{display:block;margin-top:4px;color:#8290a2;font-size:8px;letter-spacing:1.2px}
        .nav{display:flex;gap:24px;align-items:center;color:#536278;font-size:13px;font-weight:650}.nav a:hover{color:#0e9e8b}
        .button{display:inline-flex;justify-content:center;align-items:center;min-height:44px;padding:0 18px;border:1px solid #d5e0e8;border-radius:6px;background:#fff;font-size:13px;font-weight:750;cursor:pointer}
        .button-primary{background:var(--teal);border-color:var(--teal);color:#092b2a}.button:hover{filter:brightness(.98)}
        .main{padding:58px 0 76px}.intro{max-width:700px;margin-bottom:28px}.kicker{color:#0e9e8b;font-size:11px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase}
        h1{margin:12px 0;color:var(--navy);font-size:clamp(32px,5vw,48px);line-height:1.12;letter-spacing:-1.8px}
        .lead{color:var(--muted);font-size:16px;line-height:1.8}
        .panel{max-width:760px;padding:30px;background:#fff;border:1px solid var(--line);border-radius:10px;box-shadow:0 14px 38px rgba(16,27,50,.05)}
        .form-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}.field{display:flex;flex-direction:column;gap:7px}.field-full{grid-column:1/-1}
        label{font-size:13px;font-weight:700;color:#34445d}input,textarea,select{width:100%;border:1px solid #cfd9e4;border-radius:5px;padding:12px 13px;background:#fff;color:var(--ink);font:inherit;font-size:14px}
        textarea{min-height:145px;resize:vertical}input:focus,textarea:focus,select:focus{outline:3px solid rgba(39,203,179,.2);border-color:#18ad99}
        .hint{font-size:12px;color:#7a899c}.error{color:#b42318;font-size:12px}.alert{padding:13px 15px;margin:0 0 18px;border-radius:6px;font-size:14px}.success{background:#e8f8f1;color:#126344}.failure{background:#fff0ef;color:#9b1c1c}
        .form-actions{display:flex;align-items:center;gap:14px;margin-top:22px;flex-wrap:wrap}.contact-note{margin-top:18px;color:var(--muted);font-size:13px}
        .about-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px;margin-top:26px}.about-card{padding:22px;background:#fff;border:1px solid var(--line);border-radius:8px}.about-card h2{margin:0 0 8px;font-size:17px;color:var(--navy)}.about-card p{margin:0;color:var(--muted);font-size:14px;line-height:1.75}
        .footer{padding:24px 0;background:var(--navy);color:#b9c7d8;font-size:12px}.footer-inner{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}.footer a{color:#fff}
        @media(max-width:680px){.header-inner{padding:14px 0;align-items:flex-start;flex-direction:column}.nav{gap:16px;flex-wrap:wrap}.main{padding:38px 0 54px}.panel{padding:20px}.form-grid,.about-grid{grid-template-columns:1fr}.field-full{grid-column:auto}}
    </style>
</head>
<body>
<header class="header">
    <div class="shell header-inner">
        <a class="brand" href="{{ route('home') }}" aria-label="Oola UI home">
            <span>oola<span>ui</span><small>A PRODUCT BY OOLA SYSTEMS</small></span>
        </a>
        <nav class="nav" aria-label="Main navigation">
            <a href="{{ route('home') }}">Home</a>
            <a href="{{ route('about') }}">About Oola UI</a>
            <a href="{{ route('contact') }}">Contact</a>
            <a href="{{ route('request-demo') }}">Request Demo</a>
        </nav>
    </div>
</header>
<main class="main"><div class="shell">@yield('content')</div></main>
<footer class="footer"><div class="shell footer-inner"><span>© {{ date('Y') }} Oola Systems. Oola UI is a product of Oola Systems.</span><a href="https://oolasystems.com/" target="_blank" rel="noopener noreferrer">Oola Systems ↗</a></div></footer>
</body>
</html>
