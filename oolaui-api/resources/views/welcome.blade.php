
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#101b32">

    <title>Oola UI — Design. Generate. Build.</title>

    <meta name="description" content="Oola UI is an AI-assisted visual design and application code generation platform by Oola Systems. Turn ideas into beautiful interfaces and production-ready code.">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">

    @vite(['resources/css/app.css', 'resources/js/app.js'])

    <style>
        :root {
            --navy: #101b32;
            --navy-light: #192944;
            --teal: #24cdb4;
            --teal-dark: #13a991;
            --ink: #18243b;
            --muted: #64748b;
            --line: #e7ebf1;
            --surface: #f6f8fb;
            --white: #ffffff;
        }

        * { box-sizing: border-box; }

        html {
            scroll-behavior: smooth;
            scroll-padding-top: 90px;
        }

        body {
            margin: 0;
            color: var(--ink);
            background: var(--white);
            font-family: 'DM Sans', sans-serif;
            -webkit-font-smoothing: antialiased;
        }

        a { text-decoration: none; color: inherit; }

        .container {
            width: min(1160px, calc(100% - 48px));
            margin: 0 auto;
        }

        .topbar {
            background: var(--navy);
            color: #d8e2f0;
            padding: 9px 24px;
            text-align: center;
            font-size: 12px;
            letter-spacing: .2px;
        }

        .topbar strong { color: var(--teal); }

        .navbar {
            height: 78px;
            display: flex;
            align-items: center;
            background: rgba(255,255,255,.94);
            border-bottom: 1px solid var(--line);
            position: sticky;
            top: 0;
            z-index: 100;
            backdrop-filter: blur(16px);
        }

        .nav-inner {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 28px;
        }

        .brand {
            display: flex;
            align-items: center;
            gap: 11px;
            flex-shrink: 0;
        }

        .brand-mark {
            width: 43px;
            height: 43px;
        }

        .brand-name {
            font: 800 23px 'Manrope', sans-serif;
            letter-spacing: -1.1px;
            color: var(--navy);
        }

        .brand-sub {
            display: block;
            font-size: 9px;
            color: #7c8ba0;
            letter-spacing: 1.5px;
            font-weight: 700;
            margin-top: -3px;
        }

        .nav-links {
            display: flex;
            align-items: center;
            gap: 30px;
            color: #536177;
            font-size: 13px;
            font-weight: 600;
        }

        .nav-links a:hover { color: var(--teal-dark); }

        .nav-actions {
            display: flex;
            align-items: center;
            gap: 17px;
        }

        .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 9px;
            min-height: 45px;
            padding: 0 21px;
            border: 1px solid transparent;
            border-radius: 7px;
            font-size: 13px;
            font-weight: 700;
            transition: .2s ease;
            cursor: pointer;
        }

        .btn-primary {
            color: var(--navy);
            background: var(--teal);
            border-color: var(--teal);
        }

        .btn-primary:hover {
            background: #43ddc6;
            transform: translateY(-2px);
            box-shadow: 0 8px 22px rgba(36,205,180,.2);
        }

        .btn-outline {
            border-color: #d8e0ea;
            background: #fff;
            color: var(--navy);
        }

        .btn-outline:hover {
            border-color: var(--teal);
            color: var(--teal-dark);
        }

        .btn-dark {
            background: var(--navy);
            color: #fff;
        }

        .hero {
            position: relative;
            overflow: hidden;
            padding: 94px 0 100px;
            background:
                radial-gradient(ellipse at 80% 30%, rgba(36,205,180,.13), transparent 35%),
                linear-gradient(135deg, #f8fbff 0%, #fff 55%, #f2fbfa 100%);
        }

        .hero-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            align-items: center;
            gap: 64px;
        }

        .eyebrow {
            display: inline-flex;
            align-items: center;
            gap: 9px;
            padding: 8px 13px;
            background: #e8faf7;
            color: #078d7c;
            border: 1px solid #c9f2eb;
            border-radius: 30px;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: .8px;
            text-transform: uppercase;
        }

        .eyebrow-dot {
            width: 7px;
            height: 7px;
            background: var(--teal-dark);
            border-radius: 50%;
        }

        h1, h2, h3, p { margin-top: 0; }

        .hero h1 {
            margin: 24px 0 20px;
            font: 800 clamp(42px, 5.1vw, 66px)/1.12 'Manrope', sans-serif;
            letter-spacing: -3.3px;
            color: var(--navy);
        }

        .hero h1 span {
            color: #13ae9a;
            display: block;
        }

        .hero-copy {
            max-width: 540px;
            color: #637188;
            font-size: 17px;
            line-height: 1.8;
            margin-bottom: 29px;
        }

        .hero-buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            margin-bottom: 27px;
        }

        .hero-note {
            color: #8a97a9;
            font-size: 11px;
        }

        .hero-note strong { color: #526176; }

        .visual-wrap {
            position: relative;
            min-width: 0;
        }

        .visual-glow {
            position: absolute;
            width: 390px;
            height: 390px;
            border-radius: 50%;
            background: rgba(36,205,180,.13);
            filter: blur(60px);
            top: 5%;
            left: 12%;
        }

        .app-window {
            position: relative;
            background: white;
            border: 1px solid #e2e9f0;
            border-radius: 13px;
            overflow: hidden;
            box-shadow: 0 30px 80px rgba(22,42,69,.14);
            transform: perspective(1200px) rotateY(-5deg) rotateX(2deg);
        }

        .window-bar {
            height: 43px;
            display: flex;
            align-items: center;
            gap: 7px;
            padding: 0 15px;
            border-bottom: 1px solid #edf0f4;
            background: #fbfcfe;
        }

        .window-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #d4dce6;
        }

        .window-label {
            margin-left: 8px;
            color: #8995a6;
            font-size: 10px;
        }

        .mock-editor {
            display: grid;
            grid-template-columns: 53px 1fr;
            min-height: 330px;
        }

        .mock-sidebar {
            background: #14223b;
            padding: 17px 12px;
            display: flex;
            align-items: center;
            flex-direction: column;
            gap: 20px;
        }

        .mock-tool {
            width: 25px;
            height: 25px;
            border: 1px solid rgba(255,255,255,.14);
            border-radius: 6px;
            color: #a7b7ca;
            display: grid;
            place-items: center;
            font-size: 11px;
        }

        .mock-tool.active {
            color: var(--teal);
            background: rgba(36,205,180,.13);
            border-color: var(--teal);
        }

        .mock-canvas {
            background: #f3f6fa;
            padding: 23px;
        }

        .mock-canvas-top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 17px;
            color: #42516a;
            font-size: 10px;
            font-weight: 700;
        }

        .mock-preview {
            background: white;
            min-height: 240px;
            border-radius: 7px;
            padding: 22px;
            box-shadow: 0 3px 14px rgba(20,40,70,.05);
        }

        .mock-preview-header {
            height: 8px;
            width: 45%;
            background: #172b49;
            border-radius: 4px;
            margin-bottom: 13px;
        }

        .mock-preview-text {
            height: 5px;
            width: 78%;
            background: #dce4ed;
            border-radius: 4px;
            margin-bottom: 7px;
        }

        .mock-preview-text.short { width: 53%; }

        .mock-preview-button {
            margin-top: 15px;
            width: 92px;
            height: 25px;
            border-radius: 4px;
            background: var(--teal);
        }

        .mock-cards {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 9px;
            margin-top: 20px;
        }

        .mock-card {
            height: 65px;
            border-radius: 5px;
            background: linear-gradient(145deg, #e8f8f5, #f2f6fa);
            border: 1px solid #e8edf2;
        }

        .floating-card {
            position: absolute;
            padding: 13px 16px;
            background: white;
            border: 1px solid #e6edf1;
            border-radius: 9px;
            box-shadow: 0 14px 35px rgba(20,40,70,.12);
            font-size: 11px;
        }

        .floating-card strong {
            display: block;
            color: var(--navy);
            font-size: 13px;
            margin-bottom: 4px;
        }

        .float-one { top: 13%; right: -30px; }
        .float-two { bottom: 7%; left: -34px; }

        .float-icon {
            display: inline-grid;
            place-items: center;
            width: 23px;
            height: 23px;
            background: #e6faf6;
            color: #0b9e89;
            border-radius: 6px;
            margin-right: 7px;
        }

        .trust-strip {
            padding: 28px 0;
            border-top: 1px solid var(--line);
            border-bottom: 1px solid var(--line);
            background: white;
        }

        .trust-inner {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 25px;
            flex-wrap: wrap;
        }

        .trust-title {
            color: #8a96a7;
            font-size: 11px;
            font-weight: 700;
            letter-spacing: .8px;
            text-transform: uppercase;
        }

        .trust-item {
            color: #5c6c82;
            font: 800 14px 'Manrope', sans-serif;
        }

        .section {
            padding: 96px 0;
        }

        .section-soft { background: var(--surface); }

        .section-heading {
            max-width: 680px;
            margin: 0 auto 48px;
            text-align: center;
        }

        .section-kicker {
            color: #0ba994;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 1.5px;
            text-transform: uppercase;
            margin-bottom: 13px;
        }

        .section-heading h2 {
            font: 800 clamp(30px, 3.5vw, 43px)/1.2 'Manrope', sans-serif;
            letter-spacing: -1.8px;
            color: var(--navy);
            margin-bottom: 16px;
        }

        .section-heading p {
            color: var(--muted);
            font-size: 15px;
            line-height: 1.8;
        }

        .feature-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 19px;
        }

        .feature-card {
            background: white;
            border: 1px solid #e7ecf2;
            border-radius: 10px;
            padding: 29px;
            transition: .2s ease;
        }

        .feature-card:hover {
            transform: translateY(-5px);
            border-color: #a8e9df;
            box-shadow: 0 16px 35px rgba(20,40,70,.07);
        }

        .feature-icon {
            display: grid;
            place-items: center;
            width: 47px;
            height: 47px;
            border-radius: 10px;
            background: #e8faf7;
            color: #079d88;
            font-size: 21px;
            margin-bottom: 22px;
        }

        .feature-card h3 {
            color: var(--navy);
            font: 800 17px 'Manrope', sans-serif;
            margin-bottom: 11px;
        }

        .feature-card p {
            color: var(--muted);
            font-size: 13px;
            line-height: 1.8;
            margin-bottom: 0;
        }

        .workflow {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 35px;
            position: relative;
        }

        .workflow-step {
            text-align: center;
            padding: 15px 20px;
        }

        .step-number {
            display: grid;
            place-items: center;
            margin: 0 auto 20px;
            width: 53px;
            height: 53px;
            border-radius: 50%;
            background: var(--navy);
            color: var(--teal);
            font: 800 18px 'Manrope', sans-serif;
            box-shadow: 0 0 0 8px #eaf8f6;
        }

        .workflow-step h3 {
            color: var(--navy);
            font: 800 18px 'Manrope', sans-serif;
            margin-bottom: 10px;
        }

        .workflow-step p {
            color: var(--muted);
            font-size: 13px;
            line-height: 1.8;
        }

        .code-section {
            background: var(--navy);
            color: white;
            overflow: hidden;
            position: relative;
        }

        .code-section:before {
            content: "";
            position: absolute;
            width: 500px;
            height: 500px;
            border-radius: 50%;
            background: rgba(36,205,180,.1);
            filter: blur(70px);
            right: -150px;
            top: -200px;
        }

        .code-grid {
            position: relative;
            display: grid;
            grid-template-columns: 1fr 1fr;
            align-items: center;
            gap: 65px;
        }

        .code-copy h2 {
            font: 800 clamp(30px, 3.6vw, 43px)/1.2 'Manrope', sans-serif;
            letter-spacing: -1.7px;
            margin-bottom: 18px;
        }

        .code-copy p {
            color: #b7c5d7;
            font-size: 15px;
            line-height: 1.9;
            margin-bottom: 25px;
        }

        .code-tags {
            display: flex;
            gap: 9px;
            flex-wrap: wrap;
        }

        .code-tag {
            padding: 8px 13px;
            border: 1px solid rgba(255,255,255,.18);
            color: #d5e3ef;
            border-radius: 5px;
            font-size: 11px;
            font-weight: 700;
        }

        .code-tag.active {
            color: var(--teal);
            border-color: var(--teal);
            background: rgba(36,205,180,.08);
        }

        .code-panel {
            background: #0b1426;
            border: 1px solid rgba(255,255,255,.12);
            border-radius: 10px;
            overflow: hidden;
            box-shadow: 0 25px 55px rgba(0,0,0,.25);
        }

        .code-panel-head {
            display: flex;
            justify-content: space-between;
            padding: 15px 19px;
            border-bottom: 1px solid rgba(255,255,255,.1);
            color: #a6b6cb;
            font-size: 11px;
        }

        .code-content {
            padding: 25px;
            font: 12px/2 'Courier New', monospace;
            color: #c1d2e5;
        }

        .code-content .green { color: #58d9c2; }
        .code-content .blue { color: #82b8ff; }
        .code-content .muted { color: #72839b; }

        .integrations {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 14px;
        }

        .integration-card {
            padding: 22px 16px;
            border: 1px solid var(--line);
            border-radius: 8px;
            text-align: center;
            background: white;
        }

        .integration-card strong {
            display: block;
            color: var(--navy);
            font: 800 14px 'Manrope', sans-serif;
            margin-bottom: 5px;
        }

        .integration-card span {
            color: #8995a6;
            font-size: 11px;
        }

        .cta-section { padding: 78px 0; }

        .cta-box {
            padding: 58px 35px;
            text-align: center;
            border-radius: 13px;
            background:
                radial-gradient(circle at 85% 20%, rgba(36,205,180,.19), transparent 30%),
                var(--navy);
            color: white;
        }

        .cta-box h2 {
            font: 800 clamp(29px, 4vw, 43px)/1.2 'Manrope', sans-serif;
            letter-spacing: -1.5px;
            margin-bottom: 14px;
        }

        .cta-box p {
            color: #bdcada;
            font-size: 14px;
            line-height: 1.8;
            max-width: 600px;
            margin: 0 auto 25px;
        }

        .footer {
            padding: 55px 0 22px;
            background: #0b1426;
            color: #aab9ca;
        }

        .footer-grid {
            display: grid;
            grid-template-columns: 1.7fr 1fr 1fr 1fr;
            gap: 40px;
            padding-bottom: 40px;
        }

        .footer .brand-name { color: white; }
        .footer .brand-sub { color: #8294aa; }

        .footer-about {
            max-width: 300px;
            margin-top: 18px;
            color: #8d9db1;
            font-size: 12px;
            line-height: 1.9;
        }

        .footer h4 {
            color: white;
            font-size: 12px;
            margin-bottom: 18px;
        }

        .footer-links {
            display: grid;
            gap: 12px;
        }

        .footer-links a {
            color: #9cacc0;
            font-size: 12px;
        }

        .footer-links a:hover { color: var(--teal); }

        .footer-bottom {
            padding-top: 21px;
            border-top: 1px solid rgba(255,255,255,.1);
            display: flex;
            justify-content: space-between;
            gap: 20px;
            flex-wrap: wrap;
            color: #788ba3;
            font-size: 11px;
        }

        .footer-company {
            color: #d0dbe8;
            font-weight: 700;
        }

        @media (max-width: 950px) {
            .nav-links { gap: 16px; }
            .hero-grid { gap: 35px; }
            .float-one { right: -10px; }
            .feature-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 760px) {
            .container { width: min(100% - 34px, 560px); }
            .navbar { height: 68px; }
            .nav-links { display: none; }
            .nav-actions { gap: 9px; }
            .nav-actions .btn { min-height: 39px; padding: 0 12px; font-size: 11px; }
            .brand-name { font-size: 21px; }
            .hero { padding: 66px 0 75px; }
            .hero-grid, .code-grid { grid-template-columns: 1fr; }
            .hero h1 { letter-spacing: -2px; }
            .hero-copy { font-size: 15px; }
            .visual-wrap { margin: 15px 8px 0; }
            .app-window { transform: none; }
            .float-one { right: -8px; }
            .float-two { left: -8px; }
            .section { padding: 70px 0; }
            .feature-grid { grid-template-columns: 1fr; }
            .workflow { grid-template-columns: 1fr; gap: 15px; }
            .integrations { grid-template-columns: repeat(2, 1fr); }
            .footer-grid { grid-template-columns: repeat(2, 1fr); gap: 30px; }
        }

        @media (max-width: 420px) {
            .nav-actions .btn-outline { display: none; }
            .hero-buttons .btn { width: 100%; }
            .mock-canvas { padding: 12px; }
            .mock-editor { grid-template-columns: 39px 1fr; }
            .mock-sidebar { padding: 13px 7px; }
            .mock-preview { padding: 14px; }
            .floating-card { padding: 9px 11px; }
            .footer-grid { grid-template-columns: 1fr 1fr; }
        }
    </style>
</head>

<body>

    <div class="topbar">
        A new way to turn ideas into applications. <strong>Meet Oola UI.</strong>
    </div>

    <header class="navbar">
        <div class="container nav-inner">

            <a href="{{ url('/') }}" class="brand" aria-label="Oola UI home">
                <svg class="brand-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                    <path d="M32 4L57 18V46L32 60L7 46V18L32 4Z"
                          stroke="#16BDA7" stroke-width="3.5"/>
                    <path d="M32 15L47 23.5V40.5L32 49L17 40.5V23.5L32 15Z"
                          fill="#16BDA7"/>
                    <path d="M32 25L40 29.5V38.5L32 43L24 38.5V29.5L32 25Z"
                          fill="#101B32"/>
                </svg>
                <span>
                    <span class="brand-name">oola<span style="color:#13b99f">ui</span></span>
                    <span class="brand-sub">BY OOLA SYSTEMS</span>
                </span>
            </a>

            <nav class="nav-links">
                <a href="#platform">Platform</a>
                <a href="#features">Features</a>
                <a href="#workflow">How it works</a>
                <a href="#integrations">Integrations</a>
                <a href="{{ route('about') }}">About</a>
            </nav>

            <div class="nav-actions">
                <a href="{{ rtrim(config('oola.studio_url'), '/') . '/login' }}" class="btn btn-outline">Sign In</a>
                <a href="#get-started" class="btn btn-primary">Start Free →</a>
            </div>
        </div>
    </header>

    <main>

        <section class="hero" id="platform">
            <div class="container hero-grid">

                <div>
                    <div class="eyebrow">
                        <span class="eyebrow-dot"></span>
                        Intelligent UI creation platform
                    </div>

                    <h1>
                        From imagination
                        <span>to application.</span>
                    </h1>

                    <p class="hero-copy">
                        Design stunning interfaces, transform ideas into working
                        experiences, and generate clean application code.
                        One intelligent workspace. Endless possibilities.
                    </p>

                    <div class="hero-buttons">
                        <a href="#get-started" class="btn btn-primary">
                            Start Creating Free <span>→</span>
                        </a>
                        <a href="{{ route('request-demo') }}"
                           class="btn btn-outline">
                            Request a Demo
                        </a>
                    </div>

                    <div class="hero-note">
                        <strong>Design visually. Generate intelligently.</strong>
                        &nbsp; Build with confidence.
                    </div>
                </div>

                <div class="visual-wrap">
                    <div class="visual-glow"></div>

                    <div class="app-window">
                        <div class="window-bar">
                            <span class="window-dot"></span>
                            <span class="window-dot"></span>
                            <span class="window-dot"></span>
                            <span class="window-label">Oola UI Studio / My Workspace</span>
                        </div>

                        <div class="mock-editor">
                            <div class="mock-sidebar">
                                <div class="mock-tool active">◈</div>
                                <div class="mock-tool">▦</div>
                                <div class="mock-tool">⌘</div>
                                <div class="mock-tool">◉</div>
                                <div class="mock-tool">⚙</div>
                            </div>

                            <div class="mock-canvas">
                                <div class="mock-canvas-top">
                                    <span>Page Designer</span>
                                    <span style="color:#0aa991">● Live Preview</span>
                                </div>

                                <div class="mock-preview">
                                    <div style="font-size:9px;color:#0ca991;font-weight:800;margin-bottom:13px">
                                        YOUR NEXT BIG IDEA
                                    </div>
                                    <div class="mock-preview-header"></div>
                                    <div class="mock-preview-text"></div>
                                    <div class="mock-preview-text short"></div>
                                    <div class="mock-preview-button"></div>

                                    <div class="mock-cards">
                                        <div class="mock-card"></div>
                                        <div class="mock-card"></div>
                                        <div class="mock-card"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="floating-card float-one">
                        <strong><span class="float-icon">✦</span>AI Assisted</strong>
                        Turn ideas into interfaces
                    </div>

                    <div class="floating-card float-two">
                        <strong><span class="float-icon">✓</span>Code Ready</strong>
                        Designed for developers
                    </div>
                </div>
            </div>
        </section>

        <section class="trust-strip">
            <div class="container trust-inner">
                <div class="trust-title">One platform. Multiple possibilities.</div>
                <div class="trust-item">Visual Design</div>
                <div class="trust-item">AI Assistance</div>
                <div class="trust-item">Reusable Components</div>
                <div class="trust-item">Code Generation</div>
            </div>
        </section>

        <section class="section" id="features">
            <div class="container">
                <div class="section-heading">
                    <div class="section-kicker">The Oola UI advantage</div>
                    <h2>Everything you need to create better interfaces</h2>
                    <p>
                        Bring design, intelligence and development together in
                        one streamlined environment. Spend less time on repetitive
                        work and more time creating meaningful digital experiences.
                    </p>
                </div>

                <div class="feature-grid">

                    <article class="feature-card">
                        <div class="feature-icon">✦</div>
                        <h3>AI-Assisted Design</h3>
                        <p>
                            Describe your ideas in natural language and use AI
                            assistance to accelerate interface creation and
                            design refinement.
                        </p>
                    </article>

                    <article class="feature-card">
                        <div class="feature-icon">▦</div>
                        <h3>Visual Page Designer</h3>
                        <p>
                            Build structured, responsive interfaces with a
                            visual design environment and reusable building blocks.
                        </p>
                    </article>

                    <article class="feature-card">
                        <div class="feature-icon">⌘</div>
                        <h3>Intelligent Code Generation</h3>
                        <p>
                            Transform approved designs into structured,
                            maintainable application code, beginning with React.
                        </p>
                    </article>

                    <article class="feature-card">
                        <div class="feature-icon">◈</div>
                        <h3>Reusable Design System</h3>
                        <p>
                            Maintain consistency through shared components,
                            design tokens, typography, colours and layouts.
                        </p>
                    </article>

                    <article class="feature-card">
                        <div class="feature-icon">◎</div>
                        <h3>Live Preview</h3>
                        <p>
                            Review responsive layouts and visual changes as
                            your designs evolve, before exporting your work.
                        </p>
                    </article>

                    <article class="feature-card">
                        <div class="feature-icon">⇧</div>
                        <h3>Developer-Friendly Export</h3>
                        <p>
                            Generate organised project code that developers
                            can review, customise and extend.
                        </p>
                    </article>

                </div>
            </div>
        </section>

        <section class="section section-soft" id="workflow">
            <div class="container">
                <div class="section-heading">
                    <div class="section-kicker">A simpler creative process</div>
                    <h2>From first thought to working code</h2>
                    <p>
                        A connected workflow that helps bridge the gap between
                        design concepts and application development.
                    </p>
                </div>

                <div class="workflow">
                    <div class="workflow-step">
                        <div class="step-number">01</div>
                        <h3>Describe & Design</h3>
                        <p>
                            Start with an idea, a reference or a design concept.
                            Create your interface visually with AI assistance.
                        </p>
                    </div>

                    <div class="workflow-step">
                        <div class="step-number">02</div>
                        <h3>Refine & Preview</h3>
                        <p>
                            Arrange components, refine layouts, review responsive
                            behaviour and bring your design to life.
                        </p>
                    </div>

                    <div class="workflow-step">
                        <div class="step-number">03</div>
                        <h3>Generate & Build</h3>
                        <p>
                            Generate application code and take your design
                            forward into your development workflow.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <section class="section code-section">
            <div class="container code-grid">

                <div class="code-copy">
                    <div class="section-kicker">Designed for developers</div>
                    <h2>Your design. Your code. Your freedom.</h2>
                    <p>
                        Oola UI aims to make the transition from visual design
                        to application development more seamless. Start with
                        React code generation, with a framework-independent
                        foundation for future Vue and Angular support.
                    </p>

                    <div class="code-tags">
                        <span class="code-tag active">React · Initial</span>
                        <span class="code-tag">Vue · Planned</span>
                        <span class="code-tag">Angular · Planned</span>
                    </div>
                </div>

                <div class="code-panel">
                    <div class="code-panel-head">
                        <span>GeneratedComponent.tsx</span>
                        <span style="color:#55d8c1">● Preview</span>
                    </div>
                    <div class="code-content">
                        <div><span class="muted">// Your design, translated into code</span></div>
                        <div><span class="blue">export default function</span> <span class="green">Welcome()</span> {</div>
                        <div>&nbsp;&nbsp;<span class="blue">return</span> (</div>
                        <div>&nbsp;&nbsp;&nbsp;&nbsp;<span class="green">&lt;main</span> className="page-shell"<span class="green">&gt;</span></div>
                        <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="green">&lt;h1&gt;</span></div>
                        <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Build something remarkable.</div>
                        <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="green">&lt;/h1&gt;</span></div>
                        <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="green">&lt;Button&gt;</span></div>
                        <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Get started</div>
                        <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="green">&lt;/Button&gt;</span></div>
                        <div>&nbsp;&nbsp;&nbsp;&nbsp;<span class="green">&lt;/main&gt;</span></div>
                        <div>&nbsp;&nbsp;);</div>
                        <div>}</div>
                    </div>
                </div>

            </div>
        </section>

        <section class="section" id="integrations">
            <div class="container">
                <div class="section-heading">
                    <div class="section-kicker">Connected by design</div>
                    <h2>Work with the tools you already use</h2>
                    <p>
                        A growing integration ecosystem designed to connect
                        your design assets, development workflows and project
                        resources.
                    </p>
                </div>

                <div class="integrations">
                    <div class="integration-card">
                        <strong>Figma</strong>
                        <span>Design references</span>
                    </div>
                    <div class="integration-card">
                        <strong>GitHub</strong>
                        <span>Code workflows</span>
                    </div>
                    <div class="integration-card">
                        <strong>OpenAPI</strong>
                        <span>API specifications</span>
                    </div>
                    <div class="integration-card">
                        <strong>Web Assets</strong>
                        <span>Images and resources</span>
                    </div>
                </div>
                <p style="text-align:center;color:#96a1b0;font-size:11px;margin-top:18px">
                    Integration availability will be introduced progressively.
                </p>
            </div>
        </section>

        <section class="cta-section" id="get-started">
            <div class="container">
                <div class="cta-box">
                    <div class="section-kicker">Your next creation starts here</div>
                    <h2>Have an idea? Let's build it.</h2>
                    <p>
                        Explore a smarter way to design and generate application
                        interfaces. Connect with Oola Systems to learn more about
                        early access and product demonstrations.
                    </p>
                    <div class="hero-buttons" style="justify-content:center;margin-bottom:0">
                        <a href="mailto:hello@oolasystems.com?subject=Oola%20UI%20Early%20Access"
                           class="btn btn-primary">
                            Get Early Access →
                        </a>
                        <a href="mailto:hello@oolasystems.com?subject=Oola%20UI%20Demo%20Request"
                           class="btn btn-outline" style="background:transparent;color:white;border-color:#61718a">
                            Request a Demo
                        </a>
                    </div>
                </div>
            </div>
        </section>

    </main>

    <footer class="footer" id="about">
        <div class="container">

            <div class="footer-grid">

                <div>
                    <a href="{{ url('/') }}" class="brand">
                        <svg class="brand-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                            <path d="M32 4L57 18V46L32 60L7 46V18L32 4Z"
                                  stroke="#16BDA7" stroke-width="3.5"/>
                            <path d="M32 15L47 23.5V40.5L32 49L17 40.5V23.5L32 15Z"
                                  fill="#16BDA7"/>
                            <path d="M32 25L40 29.5V38.5L32 43L24 38.5V29.5L32 25Z"
                                  fill="#101B32"/>
                        </svg>
                        <span>
                            <span class="brand-name">oola<span style="color:#13b99f">ui</span></span>
                            <span class="brand-sub">BY OOLA SYSTEMS</span>
                        </span>
                    </a>

                    <p class="footer-about">
                        An intelligent design and code generation platform
                        created to help turn ideas into digital experiences.
                    </p>
                </div>

                <div>
                    <h4>Platform</h4>
                    <div class="footer-links">
                        <a href="#features">Features</a>
                        <a href="#workflow">How it works</a>
                        <a href="#integrations">Integrations</a>
                        <a href="#get-started">Early Access</a>
                    </div>
                </div>

                <div>
                    <h4>Resources</h4>
                    <div class="footer-links">
                        <a href="{{ route('contact') }}">Contact</a>
                        <a href="{{ route('request-demo') }}">Request Demo</a>
                        <a href="{{ route('about') }}">About Oola UI</a>
                    </div>
                </div>

                <div>
                    <h4>Oola Systems</h4>
                    <div class="footer-links">
                        <a href="https://oolasystems.com/" target="_blank" rel="noopener noreferrer">Company Website ↗</a>
                        <a href="{{ route('contact') }}">Email Us</a>
                    </div>
                </div>

            </div>

            <div class="footer-bottom">
                <span>© {{ date('Y') }} Oola Systems. All rights reserved.</span>
                <span>Oola UI is a product of <span class="footer-company">Oola Systems</span>.</span>
            </div>

        </div>
    </footer>

</body>
</html>
