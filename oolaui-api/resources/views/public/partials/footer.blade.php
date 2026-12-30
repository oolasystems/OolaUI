<footer class="site-footer">
    <div class="site-container">
        <div class="footer-grid">
            <div class="footer-brand-column">
                <a class="brand brand-footer" href="{{ route('home') }}">
                    <img src="{{ asset('images/oola-ui/mark.svg') }}" alt="" class="brand-symbol">
                    <span class="brand-copy">
                        <span class="brand-name">oola<span>ui</span></span>
                        <span class="brand-byline">A PRODUCT BY OOLA SYSTEMS</span>
                    </span>
                </a>
                <p class="footer-description">
                    A considered workspace for designing digital experiences and turning
                    approved designs into application code.
                </p>
            </div>

            <div class="footer-column">
                <h2>Explore</h2>
                <a href="#platform">Platform</a>
                <a href="#capabilities">Capabilities</a>
                <a href="#workflow">How it works</a>
                <a href="#integrations">Integrations</a>
            </div>

            <div class="footer-column">
                <h2>Get in touch</h2>
                <a href="{{ route('request-demo') }}">Request a demo</a>
                <a href="{{ route('contact') }}">Contact Oola UI</a>
                <a href="https://oolasystems.com/" target="_blank" rel="noopener noreferrer">Oola Systems website ↗</a>
            </div>

            <div class="footer-column">
                <h2>Account</h2>
                <a href="{{ route('login') }}">Sign in</a>
                <a href="#get-started">Early access</a>
            </div>
        </div>

        <div class="footer-bottom">
            <span>© {{ date('Y') }} Oola Systems. All rights reserved.</span>
            <span>Oola UI is a product of <a href="https://oolasystems.com/" target="_blank" rel="noopener noreferrer">Oola Systems</a>.</span>
        </div>
    </div>
</footer>
