import { Brand } from "../../../components/Brand";
import { OolaBadge, OolaButton } from "../../../components";

function StudioPreview() {
  return (
    <div className="studio-visual">
      <div className="visual-aura" />
      <div className="studio-window">
        <div className="studio-titlebar">
          <div className="window-controls">
            <i />
            <i />
            <i />
          </div>
          <span>Oola UI Studio / My Workspace</span>
          <OolaBadge className="preview-status" variant="success" size="sm">Live preview</OolaBadge>
        </div>
        <div className="studio-body">
          <aside className="studio-tools">
            <b>◇</b>
            <b>▤</b>
            <b>⌘</b>
            <b>◉</b>
            <b>⚙</b>
          </aside>
          <div className="studio-canvas">
            <div className="canvas-toolbar">
              <b>Page Designer</b>
              <span>Preview · 100%</span>
            </div>
            <div className="canvas-page">
              <div className="canvas-brand">
                <i /> YOUR NEXT BIG IDEA
              </div>
              <div className="canvas-heading" />
              <div className="canvas-copy" />
              <div className="canvas-copy canvas-copy-short" />
              <div className="canvas-cta" />
              <div className="canvas-cards">
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
          <aside className="studio-properties">
            <b>Properties</b>
            <span />
            <span className="property-wide" />
            <span />
            <span className="property-wide" />
          </aside>
        </div>
      </div>
      <div className="floating-note note-ai">
        <span>✦</span>
        <div>
          <b>Visual design</b>
          <small>Shape reusable interfaces</small>
        </div>
      </div>
      <div className="floating-note note-code">
        <span>✓</span>
        <div>
          <b>Developer focused</b>
          <small>Built around developer workflows</small>
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="oola-public">
      <div className="announcement">
        A new way to turn ideas into applications.{" "}
        <strong>Meet Oola UI.</strong>
      </div>
      <header className="site-header">
        <div className="site-container nav-shell">
          <Brand />
          <nav className="primary-navigation">
            <a href="#platform">Platform</a>
            <a href="#features">Features</a>
            <a href="#workflow">How it works</a>
            <a href="#integrations">Integrations</a>
            <a href="https://oolasystems.com/" target="_blank" rel="noreferrer">
              About
            </a>
          </nav>
          <div className="nav-actions">
            <OolaButton variant="secondary" size="sm" onClick={() => window.location.assign("/login")}>
              Sign In
            </OolaButton>
            <OolaButton variant="primary" size="sm" onClick={() => window.location.assign("/register")}>
              Start Free →
            </OolaButton>
          </div>
        </div>
      </header>
      <main>
        <section className="hero-section" id="platform">
          <div className="hero-orb hero-orb-one" />
          <div className="site-container hero-layout">
            <div className="hero-content">
              <div className="eyebrow">
                <i className="eyebrow-pulse" /> Intelligent UI creation platform
              </div>
              <h1>
                From imagination
                <br />
                <span>to application.</span>
              </h1>
              <p className="hero-lead">
                Design interfaces, shape reusable design systems and organise your
                application foundations in one visual workspace. React code
                generation is part of the product roadmap.
              </p>
              <div className="hero-actions">
                <OolaButton size="lg" onClick={() => window.location.assign("/register")}>
                  Start Creating Free →
                </OolaButton>
                <OolaButton variant="secondary" size="lg" onClick={() => window.location.assign("/request-demo")}>
                  Request a Demo
                </OolaButton>
              </div>
              <div className="hero-assurance">
                <b>Design visually. Generate intelligently.</b>
                <span>Build with confidence.</span>
              </div>
            </div>
            <StudioPreview />
          </div>
        </section>
        <section className="capability-ribbon">
          <div className="site-container ribbon-inner">
            <span>VISUAL DESIGN</span>
            <i />
            <span>DESIGN SYSTEMS</span>
            <i />
            <span>DESIGN WORKFLOWS</span>
            <i />
            <span>REACT-FIRST ROADMAP</span>
          </div>
        </section>
        <section className="section-space" id="features">
          <div className="site-container">
            <div className="section-intro section-intro-centered">
              <span className="section-kicker">ONE CONNECTED WORKSPACE</span>
              <h2>Everything you need to create with confidence.</h2>
              <p>
                Move from the first layout idea to a consistent, reusable
                interface system and clean application code.
              </p>
            </div>
            <div className="capability-grid">
              {[
                [
                  "◇",
                  "Visual page designer",
                  "Compose responsive pages using reusable components and flexible regions.",
                ],
                [
                  "◈",
                  "Design token architecture",
                  "Manage primitive, semantic and component tokens with theme previews.",
                ],
                [
                  "▦",
                  "Reusable templates",
                  "Create and maintain application shells for consistent experiences.",
                ],
                [
                  "⌘",
                  "React code generation",
                  "A planned output capability built on a structured, reusable design foundation.",
                ],
                [
                  "✦",
                  "Design foundations",
                  "Organise visual decisions, reusable components and project structure.",
                ],
                [
                  "⇧",
                  "Developer workflow",
                  "Keep design decisions and implementation aligned.",
                ],
              ].map(([icon, title, desc]) => (
                <article className="capability-card" key={title}>
                  <div className="capability-icon icon-teal">{icon}</div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section-space workflow-section" id="workflow">
          <div className="site-container">
            <div className="section-intro">
              <span className="section-kicker">HOW IT WORKS</span>
              <h2>From concept to a structured design foundation.</h2>
              <p>
                Build the structure, refine the visual language, and move
                forward with a clear implementation.
              </p>
            </div>
            <div className="workflow-grid">
              {[
                ["01", "Design", "Compose pages and application layouts."],
                [
                  "02",
                  "Systemize",
                  "Define tokens, themes and reusable templates.",
                ],
                [
                  "03",
                  "Prepare",
                  "Review the design foundation and prepare for future code generation.",
                ],
              ].map(([n, t, d]) => (
                <div className="workflow-step" key={n}>
                  <span>{n}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="closing-section" id="integrations">
          <div className="site-container closing-panel">
            <div>
              <span className="section-kicker">READY WHEN YOU ARE</span>
              <h2>Bring your next big idea to life.</h2>
              <p>Explore the Oola UI Studio workspace and its visual design foundations.</p>
            </div>
            <div className="closing-actions">
              <OolaButton size="lg" onClick={() => window.location.assign("/register")}>
                Start Creating Free →
              </OolaButton>
              <OolaButton variant="secondary" size="lg" onClick={() => window.location.assign("/request-demo")}>
                Request a Demo
              </OolaButton>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="site-container footer-bottom">
          <Brand />
          <span>
            © {new Date().getFullYear()} Oola Systems. All rights reserved.
          </span>
          <a href="https://oolasystems.com/" target="_blank" rel="noreferrer">
            Oola Systems ↗
          </a>
        </div>
      </footer>
    </div>
  );
}
