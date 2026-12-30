<div class="announcement">
    <span class="announcement-mark">✦</span>
    A smarter way to move from idea to application. <strong>Discover Oola UI.</strong>
</div>

<header class="site-header" data-site-header>
    <div class="site-container nav-shell">
        <a class="brand" href="{{ route('home') }}" aria-label="Oola UI home">
            <img src="{{ asset('images/oola-ui/mark.svg') }}" alt="" class="brand-symbol">
            <span class="brand-copy">
                <span class="brand-name">oola<span>ui</span></span>
                <span class="brand-byline">A PRODUCT BY OOLA SYSTEMS</span>
            </span>
        </a>

        <button class="mobile-menu-toggle" type="button" aria-expanded="false"
                aria-controls="primary-navigation" data-menu-toggle>
            <span></span><span></span><span></span>
            <span class="sr-only">Toggle navigation</span>
        </button>

        <nav class="primary-navigation" id="primary-navigation" data-navigation aria-label="Main navigation">
            <a href="#platform">Platform</a>
            <a href="#capabilities">Capabilities</a>
            <a href="#workflow">How it works</a>
            <a href="#integrations">Integrations</a>
            <a href="https://oolasystems.com/" target="_blank" rel="noopener noreferrer">Oola Systems ↗</a>
        </nav>

        <div class="nav-actions">
            <a class="button button-quiet" href="{{ route('login') }}">Sign in</a>
            <a class="button button-primary button-small" href="#get-started">Start free <span aria-hidden="true">→</span></a>
        </div>
    </div>
</header>
