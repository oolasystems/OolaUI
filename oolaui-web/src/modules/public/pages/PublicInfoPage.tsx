import { useState } from "react";
import { Brand } from "../../../components/Brand";
export default function PublicInfoPage({
  kind,
}: {
  kind: "about" | "contact" | "demo";
}) {
  const [submitted, setSubmitted] = useState(false);
  const title =
    kind === "about"
      ? "About Oola UI"
      : kind === "demo"
        ? "Request a demo"
        : "Contact Oola UI";
  const intro =
    kind === "about"
      ? "A considered workspace for designing digital experiences and turning approved designs into application code."
      : kind === "demo"
        ? "See how Oola UI can help your team move from interface ideas to reusable design systems and application code."
        : "Tell us what you are building and how we can help.";
  return (
    <div className="oola-public">
      <header className="site-header">
        <div className="site-container nav-shell">
          <Brand />
          <div className="nav-actions">
            <a className="button button-secondary" href="/">
              Home
            </a>
            <a className="button button-primary" href="/login">
              Sign in
            </a>
          </div>
        </div>
      </header>
      <main className="info-page site-container">
        <span className="section-kicker">OOLA SYSTEMS · OOLA UI</span>
        <h1>{title}</h1>
        <p className="lead">{intro}</p>
        {kind === "about" ? (
          <div className="info-panel">
            <h2>Design visually. Generate intelligently.</h2>
            <p>
              Oola UI brings page composition, reusable templates, design tokens
              and code generation into one connected workspace.
            </p>
            <a className="button button-primary" href="/studio/tokens">
              Explore Studio →
            </a>
          </div>
        ) : (
          <form
            className="info-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <label className="field">
              <span>Your name</span>
              <input required />
            </label>
            <label className="field">
              <span>Work email</span>
              <input type="email" required />
            </label>
            <label className="field">
              <span>Organization</span>
              <input />
            </label>
            <label className="field">
              <span>
                {kind === "demo"
                  ? "What would you like to explore?"
                  : "How can we help?"}
              </span>
              <textarea required />
            </label>
            <button className="button button-primary">
              {kind === "demo" ? "Request demo" : "Send enquiry"}
            </button>
            {submitted && (
              <p className="form-notice" role="status">
                Thank you. The form interface is ready; submission will be
                enabled when the Laravel enquiry API is connected.
              </p>
            )}
          </form>
        )}
      </main>
      <footer className="site-footer">
        <div className="site-container footer-bottom">
          <Brand />
          <span>© {new Date().getFullYear()} Oola Systems.</span>
        </div>
      </footer>
    </div>
  );
}
