import { StudioIcon } from "../../components/StudioIcon";
import type { CSSProperties } from "react";
import { useTheme, type ThemePreference } from "../../contexts/ThemeProvider";
import { ACCENT_PALETTES } from "../../contexts/theme-constants";

const MODES: { value: ThemePreference; label: string; icon: "sun" | "moon" | "monitor" }[] = [
  { value: "light", label: "Light", icon: "sun" },
  { value: "dark", label: "Dark", icon: "moon" },
  { value: "system", label: "System", icon: "monitor" },
];

export default function ThemeSettingsPanel() {
  const { preference, setTheme, accentPalette, setAccentPalette, accentColor, setCustomAccent } = useTheme();
  return (
    <section className="oola-appearance-panel" aria-label="Appearance settings">
      <div className="oola-appearance-heading">
        <span className="oola-appearance-heading-icon"><StudioIcon name="palette" size={17} /></span>
        <div><strong>Appearance</strong><small>Personalise your workspace</small></div>
      </div>
      <div className="oola-appearance-section">
        <span className="oola-appearance-label">Theme mode</span>
        <div className="oola-theme-modes" role="group" aria-label="Theme mode">
          {MODES.map(({ value, label, icon }) => (
            <button key={value} type="button" className={preference === value ? "is-selected" : ""}
              aria-pressed={preference === value} onClick={() => setTheme(value)}>
              <StudioIcon name={icon} size={17} /><span>{label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="oola-appearance-section">
        <span className="oola-appearance-label">Accent colour</span>
        <div className="oola-accent-grid" role="group" aria-label="Accent colour presets">
          {ACCENT_PALETTES.map((palette) => (
            <button key={palette.id} type="button"
              className={accentPalette === palette.id ? "is-selected" : ""}
              style={{ "--oola-swatch": palette.color } as CSSProperties}
              aria-label={`${palette.label} accent`} aria-pressed={accentPalette === palette.id}
              onClick={() => setAccentPalette(palette.id)}>
              <span className="oola-accent-dot">{accentPalette === palette.id && <StudioIcon name="check" size={13} />}</span>
              <small>{palette.label}</small>
            </button>
          ))}
        </div>
      </div>
      <div className="oola-appearance-section">
        <label className="oola-appearance-label" htmlFor="oola-custom-accent">Custom colour</label>
        <div className="oola-custom-accent">
          <input id="oola-custom-accent" type="color" value={accentColor}
            onChange={(event) => setCustomAccent(event.target.value)}
            aria-label="Choose a custom accent colour" />
          <span>{accentPalette === "custom" ? accentColor.toUpperCase() : "Choose any colour"}</span>
        </div>
      </div>
      <p className="oola-appearance-note">Your appearance preferences are saved on this device.</p>
    </section>
  );
}
