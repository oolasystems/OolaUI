import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ACCENT_PALETTES } from "./theme-constants";

export type ThemePreference = "light" | "dark" | "system";
export type AccentPalette = "teal" | "blue" | "violet" | "emerald" | "rose" | "amber" | "custom";

interface ThemeContextValue {
  preference: ThemePreference;
  resolvedTheme: "light" | "dark";
  accentPalette: AccentPalette;
  accentColor: string;
  setTheme: (value: ThemePreference) => void;
  setAccentPalette: (value: AccentPalette) => void;
  setCustomAccent: (value: string) => void;
}
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);
const THEME_KEY = "oolaui-theme";
const ACCENT_KEY = "oolaui-accent-palette";
const CUSTOM_KEY = "oolaui-custom-accent";
const DEFAULT_CUSTOM = "#0BC8B5";

function systemIsDark() {
  return typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-color-scheme: dark)").matches === true;
}
function validHex(value: string) {
  return /^#[0-9a-fA-F]{6}$/.test(value);
}
function readPreference(): ThemePreference {
  if (typeof window === "undefined") return "system";
  const value = window.localStorage.getItem(THEME_KEY);
  return value === "light" || value === "dark" || value === "system" ? value : "system";
}
function readAccent(): AccentPalette {
  if (typeof window === "undefined") return "teal";
  const value = window.localStorage.getItem(ACCENT_KEY);
  return ["teal", "blue", "violet", "emerald", "rose", "amber", "custom"].includes(value ?? "")
    ? value as AccentPalette : "teal";
}
function rgb(hex: string): [number, number, number] {
  const value = hex.replace("#", "");
  return [0, 2, 4].map((index) => parseInt(value.slice(index, index + 2), 16)) as [number, number, number];
}
function mix(hex: string, target: string, amount: number) {
  const a = rgb(hex);
  const b = rgb(target);
  return `#${a.map((value, index) => Math.round(value * (1 - amount) + b[index] * amount).toString(16).padStart(2, "0")).join("")}`;
}
function luminance(hex: string) {
  const channels = rgb(hex).map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}
function readableAccent(hex: string, dark: boolean) {
  const surface = dark ? "#0C2136" : "#FFFFFF";
  const anchor = dark ? "#FFFFFF" : "#081A2E";
  for (let amount = 0; amount <= 1; amount += 0.05) {
    const candidate = mix(hex, anchor, amount);
    const l1 = luminance(candidate);
    const l2 = luminance(surface);
    if ((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05) >= 4.5) return candidate;
  }
  return anchor;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState<ThemePreference>(readPreference);
  const [systemDark, setSystemDark] = useState(systemIsDark);
  const [accentPalette, setAccentPaletteState] = useState<AccentPalette>(readAccent);
  const [customAccent, setCustomAccentState] = useState(() => {
    const value = typeof window === "undefined" ? DEFAULT_CUSTOM : window.localStorage.getItem(CUSTOM_KEY) ?? DEFAULT_CUSTOM;
    return validHex(value) ? value : DEFAULT_CUSTOM;
  });
  const resolvedTheme = preference === "system" ? (systemDark ? "dark" : "light") : preference;
  const accentColor = accentPalette === "custom"
    ? customAccent
    : ACCENT_PALETTES.find((item) => item.id === accentPalette)?.color ?? ACCENT_PALETTES[0].color;

  useEffect(() => {
    const root = document.documentElement;
    const dark = resolvedTheme === "dark";
    root.dataset.theme = resolvedTheme;
    root.dataset.accent = accentPalette;
    root.classList.toggle("dark", dark);
    root.style.colorScheme = resolvedTheme;

    // Keep workspace surfaces neutral. Accent colour is reserved for active states,
    // focus rings and primary actions rather than tinting entire pages.
    const background = dark ? "#081A2E" : "#F4F6F8";
    const surface = dark ? "#102338" : "#FFFFFF";
    const secondary = dark ? "#172D43" : "#F1F4F7";
    const tertiary = dark ? "#20394F" : "#E8EDF2";
    const accentText = readableAccent(accentColor, dark);

    root.style.setProperty("--brand-teal", accentColor);
    root.style.setProperty("--brand-teal-hover", `color-mix(in srgb, ${accentColor} 82%, white)`);
    root.style.setProperty("--brand-teal-light", `color-mix(in srgb, ${accentColor} 15%, transparent)`);
    root.style.setProperty("--background", background);
    root.style.setProperty("--workspace-background", background);
    root.style.setProperty("--surface", surface);
    root.style.setProperty("--surface-secondary", secondary);
    root.style.setProperty("--surface-tertiary", tertiary);
    root.style.setProperty("--text-primary", dark ? "#E8EEF7" : "#18243B");
    root.style.setProperty("--ink", dark ? "#E8EEF7" : "#18243B");
    root.style.setProperty("--muted", dark ? "#91A1B7" : "#66758A");
    root.style.setProperty("--line", `color-mix(in srgb, ${accentColor} ${dark ? 32 : 25}%, ${dark ? "#29445A" : "#DFE6EE"})`);
    root.style.setProperty("--text-secondary", dark ? "#B8C6D8" : "#526176");
    root.style.setProperty("--text-muted", dark ? "#91A1B7" : "#718096");
    root.style.setProperty("--text-accent", accentText);
    root.style.setProperty("--border", `color-mix(in srgb, ${accentColor} ${dark ? 32 : 25}%, ${dark ? "#29445A" : "#C8D5DC"})`);
    root.style.setProperty("--border-strong", `color-mix(in srgb, ${accentColor} ${dark ? 44 : 36}%, ${dark ? "#49647A" : "#AABCC7"})`);
    root.style.setProperty("--primary", accentColor);
    root.style.setProperty("--primary-foreground", luminance(accentColor) > 0.42 ? "#102027" : "#FFFFFF");
    root.style.setProperty("--ring", accentColor);
    root.style.setProperty("--accent", `color-mix(in srgb, ${accentColor} 12%, var(--background))`);
    root.style.setProperty("--accent-foreground", accentText);
    root.style.setProperty("--surface-accent", `color-mix(in srgb, ${accentColor} 8%, var(--surface))`);
    root.style.setProperty("--border-accent", `color-mix(in srgb, ${accentColor} 48%, var(--border))`);
    root.style.setProperty("--gradient-accent", `linear-gradient(110deg, color-mix(in srgb, ${accentColor} 55%, var(--surface)), ${accentColor}, color-mix(in srgb, ${accentColor} 65%, white))`);
    // Compatibility aliases used by the existing Studio pages and designer.
    root.style.setProperty("--navy", dark ? "#0A1729" : "#101B32");
    root.style.setProperty("--navy-2", dark ? "#12263D" : "#172844");
    root.style.setProperty("--teal", accentColor);
    root.style.setProperty("--teal-dark", accentText);
    root.style.setProperty("--ink", dark ? "#E8EEF7" : "#18243B");
    root.style.setProperty("--muted", dark ? "#A4B3C7" : "#66758A");
    root.style.setProperty("--line", dark ? "#2B4058" : "#DFE6EE");
    root.style.setProperty("--surface", dark ? "#10263C" : "#FFFFFF");
    root.style.setProperty("--white", dark ? "#10263C" : "#FFFFFF");
    root.style.setProperty("--studio-background", background);
    root.style.setProperty("--studio-surface", surface);
    root.style.setProperty("--studio-surface-secondary", secondary);
    root.style.setProperty("--studio-text", dark ? "#E8EEF7" : "#18243B");
    root.style.setProperty("--studio-muted", dark ? "#A4B3C7" : "#66758A");
    root.style.setProperty("--studio-border", dark ? "#2B4058" : "#DFE6EE");
    root.style.setProperty("--danger", dark ? "#FF8B83" : "#B42318");
    root.style.setProperty("--success", dark ? "#55D6A6" : "#13734F");
  }, [resolvedTheme, accentPalette, accentColor]);

  useEffect(() => {
    if (preference !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = (event: MediaQueryListEvent) => setSystemDark(event.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [preference]);

  const setTheme = useCallback((value: ThemePreference) => {
    setPreference(value);
    window.localStorage.setItem(THEME_KEY, value);
  }, []);
  const setAccentPalette = useCallback((value: AccentPalette) => {
    setAccentPaletteState(value);
    window.localStorage.setItem(ACCENT_KEY, value);
  }, []);
  const setCustomAccent = useCallback((value: string) => {
    if (!validHex(value)) return;
    setCustomAccentState(value);
    setAccentPaletteState("custom");
    window.localStorage.setItem(CUSTOM_KEY, value);
    window.localStorage.setItem(ACCENT_KEY, "custom");
  }, []);

  const value = useMemo(() => ({
    preference, resolvedTheme, accentPalette, accentColor,
    setTheme, setAccentPalette, setCustomAccent,
  }), [preference, resolvedTheme, accentPalette, accentColor, setTheme, setAccentPalette, setCustomAccent]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// The context hook is intentionally exported alongside the provider for the existing public API.
// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside <ThemeProvider>");
  return context;
}
