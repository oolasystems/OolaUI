import { useState } from "react";
import { Brand } from "../../../components/Brand";
import {
  OolaAlert,
  OolaButton,
  OolaCard,
  OolaFormField,
  OolaInput,
  OolaTextarea,
} from "../../../components";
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
          <OolaCard
            className="info-panel"
            title="Design visually. Generate intelligently."
            description="Oola UI brings page composition, reusable templates, design tokens and code generation into one connected workspace."
            actions={
              <OolaButton onClick={() => window.location.assign("/studio/tokens")}>
                Explore Studio →
              </OolaButton>
            }
          >
            <p>Explore the tools that help teams establish consistent, reusable application foundations.</p>
          </OolaCard>
        ) : (
          <form
            className="info-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <OolaFormField label="Your name" htmlFor="public-name" required>
              <OolaInput id="public-name" name="name" autoComplete="name" required />
            </OolaFormField>
            <OolaFormField label="Work email" htmlFor="public-email" required>
              <OolaInput id="public-email" name="email" type="email" autoComplete="email" required />
            </OolaFormField>
            <OolaFormField label="Organization" htmlFor="public-organization">
              <OolaInput id="public-organization" name="organization" autoComplete="organization" />
            </OolaFormField>
            <OolaFormField
              label={kind === "demo" ? "What would you like to explore?" : "How can we help?"}
              htmlFor="public-message"
              required
            >
              <OolaTextarea id="public-message" name="message" rows={5} required />
            </OolaFormField>
            <OolaButton type="submit">
              {kind === "demo" ? "Request demo" : "Send enquiry"}
            </OolaButton>
            {submitted && (
              <OolaAlert variant="info" className="form-notice">
                Thank you. The form interface is ready; submission will be enabled when the Laravel enquiry API is connected.
              </OolaAlert>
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
