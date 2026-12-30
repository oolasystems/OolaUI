<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#101b32">
    <link rel="icon" type="image/svg+xml" href="{{ asset('images/oola-ui/mark.svg') }}">
    <link rel="alternate icon" href="{{ asset('favicon.ico') }}">
    <title>@yield('title', 'Design Tokens') — Oola UI Studio</title>
    <style>
        :root{--navy:#101b32;--navy2:#172844;--teal:#20c9b0;--ink:#18243b;--muted:#66758a;--line:#dfe6ee;--surface:#f5f7fa;--white:#fff;--danger:#b42318;--success:#13734f}
        *{box-sizing:border-box}body{margin:0;background:var(--surface);color:var(--ink);font:14px/1.5 Inter,"Segoe UI",Arial,sans-serif}
        a{color:inherit;text-decoration:none}button,input,select,textarea{font:inherit}
        .top{height:64px;background:var(--navy);color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 26px;gap:20px}
        .brand{display:inline-flex;align-items:center;gap:11px;min-width:0}.brand img{display:block;width:36px;height:36px;object-fit:contain;flex:0 0 auto}.brand-copy{display:flex;flex-direction:column;align-items:flex-start;gap:3px;min-width:max-content;font-weight:800;font-size:16px;letter-spacing:-.5px;line-height:1.1}.brand-word{display:inline-flex;align-items:baseline;white-space:nowrap}.brand-copy em{font-style:normal;color:var(--teal)}.brand-copy small{display:block;white-space:nowrap;color:#aebbd0;font-size:9px;letter-spacing:1.3px;font-weight:750}
        .top-actions{display:flex;align-items:center;gap:16px;color:#d7e1ee;font-size:12px}.top-actions form{margin:0}
        .shell{max-width:1500px;margin:0 auto;padding:26px 28px 48px}
        .page-head{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;margin-bottom:22px}.eyebrow{font-size:10px;font-weight:800;letter-spacing:1.5px;color:#0b9987;text-transform:uppercase}
        h1{font-size:28px;line-height:1.2;margin:5px 0 7px;color:var(--navy);letter-spacing:-.8px}.lead{color:var(--muted);max-width:780px;margin:0}
        .grid{display:grid;grid-template-columns:280px minmax(0,1fr);gap:18px;align-items:start}
        .panel{background:#fff;border:1px solid var(--line);border-radius:9px;padding:18px;box-shadow:0 2px 8px rgba(15,35,60,.025)}
        .panel h2{font-size:14px;margin:0 0 13px;color:var(--navy)}.panel h3{font-size:12px;margin:18px 0 9px;color:#46566e}
        .stack{display:grid;gap:10px}.field{display:grid;gap:5px}.field label{font-size:11px;font-weight:750;color:#47566b}
        input,select,textarea{width:100%;min-height:38px;border:1px solid #ccd6e2;border-radius:5px;padding:8px 10px;background:#fff;color:var(--ink);font-size:12px}
        textarea{min-height:72px;resize:vertical}.btn{display:inline-flex;align-items:center;justify-content:center;min-height:36px;padding:0 13px;border:1px solid #cbd6e2;border-radius:5px;background:#fff;color:#26374f;font-size:11px;font-weight:750;cursor:pointer}
        .btn-primary{background:var(--teal);border-color:var(--teal);color:#082d2a}.btn-dark{background:var(--navy);border-color:var(--navy);color:#fff}.btn-danger{color:var(--danger);border-color:#f1c7c4}
        .muted{color:var(--muted)}.small{font-size:11px}.divider{height:1px;background:var(--line);margin:16px 0}
        .flash{padding:10px 13px;border-radius:6px;margin-bottom:14px;font-size:12px}.flash.success{background:#eaf8f1;color:#126343}.flash.error{background:#fff0ef;color:#9b1c1c}
        .errors{margin:0 0 12px;padding:10px 14px;background:#fff0ef;color:#9b1c1c;border-radius:6px;font-size:12px}
        .set-list{display:grid;gap:6px}.set-link{padding:10px;border:1px solid transparent;border-radius:6px;display:flex;justify-content:space-between;gap:8px;font-size:12px}.set-link.active{background:#eaf8f6;border-color:#bdebe3;color:#087e70;font-weight:750}.count{color:#78869a;font-size:10px}
        .tabs{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:14px}.tab{padding:7px 11px;border:1px solid var(--line);border-radius:5px;background:#fff;font-size:11px;font-weight:700}.tab.active{background:var(--navy);border-color:var(--navy);color:#fff}
        .stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:14px}.stat{padding:12px;border:1px solid var(--line);border-radius:7px;background:#fff}.stat strong{display:block;font-size:19px;color:var(--navy)}.stat span{font-size:10px;color:var(--muted)}
        .table-wrap{overflow-x:auto}table{width:100%;border-collapse:collapse;font-size:11px}th{text-align:left;padding:9px 8px;background:#f0f4f8;color:#526176;font-size:10px;white-space:nowrap}td{padding:9px 8px;border-top:1px solid #edf0f4;vertical-align:middle}code{font-size:10px;background:#f1f4f7;padding:3px 5px;border-radius:4px;color:#34445b}
        .pill{display:inline-flex;padding:3px 7px;border-radius:20px;font-size:9px;font-weight:800;background:#edf2f7;color:#526176}.pill.primitive{background:#eaf2ff;color:#285ca2}.pill.semantic{background:#e8f7f2;color:#16735e}.pill.component{background:#fff2e1;color:#97601b}
        .swatch{display:inline-block;width:15px;height:15px;border:1px solid #ccd4de;border-radius:4px;vertical-align:middle;margin-right:6px}
        .two-col{display:grid;grid-template-columns:1fr 1fr;gap:12px}.form-row{display:grid;grid-template-columns:1fr 1fr;gap:8px}.actions{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
        .token-form{display:grid;grid-template-columns:1.2fr 1fr 1fr 1fr 1.2fr auto;gap:8px;align-items:end}
        .theme-preview{display:flex;gap:6px;flex-wrap:wrap}.theme-chip{padding:7px 10px;border:1px solid var(--line);border-radius:5px;font-size:10px}
        @media(max-width:900px){.grid{grid-template-columns:1fr}.stats{grid-template-columns:repeat(2,1fr)}.token-form{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:560px){.shell{padding:18px 12px}.top{padding:0 14px}.page-head{display:block}.stats{grid-template-columns:1fr 1fr}.two-col,.form-row{grid-template-columns:1fr}.token-form{grid-template-columns:1fr}}
    </style>
</head>
<body>
<header class="top">
    <a class="brand" href="{{ route('studio.design-tokens.index') }}" aria-label="Oola UI Studio home">
        <img src="{{ asset('images/oola-ui/mark.svg') }}" alt="">
        <span class="brand-copy"><span class="brand-word">oola<em>ui</em></span><small>STUDIO · DESIGN SYSTEM</small></span>
    </a>
    <div class="top-actions">
        <a href="{{ route('studio.pages.index') }}">Page Designer</a>
        <a href="{{ route('studio.templates.index') }}">Templates</a>
        <a href="{{ route('studio.design-tokens.index') }}">Design tokens</a>
        <span>{{ auth()->user()->name }}</span>
        <form method="POST" action="{{ route('studio.logout') }}">@csrf<button class="btn" type="submit">Sign out</button></form>
    </div>
</header>
<main class="shell">
    @if(session('success'))<div class="flash success" role="status">{{ session('success') }}</div>@endif
    @if($errors->any())<div class="errors" role="alert"><strong>Please review:</strong><ul>@foreach($errors->all() as $error)<li>{{ $error }}</li>@endforeach</ul></div>@endif
    @yield('content')
</main>
</body>
</html>
