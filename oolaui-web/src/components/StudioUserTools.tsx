import { useEffect, useRef, useState, type FormEvent } from "react";
import { useAuth } from "../modules/identity/contexts/useAuth";
import { ROUTE_PATHS } from "../app/route-paths";
import { authService } from "../shared/services/auth-service";
import { useTheme } from "../contexts/ThemeProvider";
import { ACCENT_PALETTES } from "../contexts/theme-constants";
import { API_BASE_URL } from "../shared/services/api-service";

type ProfileDialog = "profile" | "password" | null;

function resolveAvatarUrl(value?: string | null): string | undefined {
  if (!value?.trim()) return undefined;

  try {
    const apiOrigin = new URL(API_BASE_URL).origin;
    const url = new URL(value, `${apiOrigin}/`);

    // Laravel may return a localhost APP_URL while the frontend is using
    // a different local port or a deployed API hostname.
    if (url.hostname === "localhost" || url.hostname === "127.0.0.1") {
      const apiUrl = new URL(API_BASE_URL);
      if (apiUrl.hostname !== "localhost" && apiUrl.hostname !== "127.0.0.1") {
        url.protocol = apiUrl.protocol;
        url.host = apiUrl.host;
      } else {
        url.port = apiUrl.port;
      }
    }

    return url.toString();
  } catch {
    return undefined;
  }
}

function Icon({
  name,
}: {
  name:
    | "palette"
    | "chevron"
    | "sun"
    | "moon"
    | "monitor"
    | "user"
    | "key"
    | "camera"
    | "logout"
    | "trash";
}) {
  const paths: Record<string, React.ReactNode> = {
    palette: (
      <>
        <path d="M12 3a9 9 0 1 0 0 18h1.2a2 2 0 0 0 1.4-3.4 1.8 1.8 0 0 1 1.3-3.1H18a3 3 0 0 0 3-3A9 9 0 0 0 12 3Z" />
        <path d="M7.5 11h.01M10 7.5h.01M15 7.5h.01M17 11h.01" />
      </>
    ),
    chevron: <path d="m7 10 5 5 5-5" />,
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
      </>
    ),
    moon: <path d="M20.9 13A8.5 8.5 0 0 1 11 3.1 8.5 8.5 0 1 0 20.9 13Z" />,
    monitor: (
      <>
        <rect x="3" y="4" width="18" height="13" rx="2" />
        <path d="M8 21h8m-4-4v4" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M5 20a7 7 0 0 1 14 0" />
      </>
    ),
    key: (
      <>
        <circle cx="8" cy="15" r="4" />
        <path d="m11 12 8-8 3 3-2 2 2 2-3 3-2-2-3 3" />
      </>
    ),
    camera: (
      <>
        <path d="M14 5 16 7h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3l2-2Z" />
        <circle cx="12" cy="13" r="3" />
      </>
    ),
    logout: (
      <>
        <path d="M10 17l5-5-5-5m5 5H3" />
        <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
      </>
    ),
    trash: (
      <>
        <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6" />
      </>
    ),
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="19"
      height="19"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

export function StudioUserTools({
  showAppearance = true,
}: {
  showAppearance?: boolean;
}) {
  const { user, logout, refreshUser } = useAuth();
  const {
    preference: themeMode,
    accentPalette,
    accentColor,
    setTheme,
    setAccentPalette,
    setCustomAccent,
  } = useTheme();
  const [appearanceOpen, setAppearanceOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [dialog, setDialog] = useState<ProfileDialog>(null);
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const photoInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const closeMenus = (event: PointerEvent) => {
      if (
        event.target instanceof Element &&
        !event.target.closest(".studio-user-tools")
      ) {
        setAppearanceOpen(false);
        setProfileOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAppearanceOpen(false);
        setProfileOpen(false);
        setDialog(null);
      }
    };
    document.addEventListener("pointerdown", closeMenus);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeMenus);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  async function signOut() {
    await logout();
    window.location.assign(ROUTE_PATHS.login);
  }

  function openDialog(next: Exclude<ProfileDialog, null>) {
    setName(user?.name ?? "");
    setEmail(user?.email ?? "");
    setCurrentPassword("");
    setNewPassword("");
    setPasswordConfirmation("");
    setMessage("");
    setError("");
    setProfileOpen(false);
    setDialog(next);
  }

  async function submitProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await authService.updateProfile({
        name: name.trim(),
        email: email.trim(),
      });
      await refreshUser();
      setMessage("Your profile has been updated.");
      setDialog(null);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Unable to update your profile.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function submitPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await authService.updatePassword({
        current_password: currentPassword,
        password: newPassword,
        password_confirmation: passwordConfirmation,
      });
      setDialog(null);
      setMessage("Your password has been changed.");
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Unable to change your password.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function uploadPhoto(file?: File) {
    if (!file) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await authService.updateProfilePhoto(file);
      await refreshUser();
      setMessage("Profile photo updated.");
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Unable to upload profile photo.",
      );
    } finally {
      setBusy(false);
      if (photoInput.current) photoInput.current.value = "";
    }
  }

  async function removePhoto() {
    if (!window.confirm("Remove your profile photo?")) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await authService.removeProfilePhoto();
      await refreshUser();
      setProfileOpen(false);
      setMessage("Profile photo removed.");
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Unable to remove profile photo.",
      );
    } finally {
      setBusy(false);
    }
  }

  const displayName = user?.name || "Studio user";
  const avatarUrl = resolveAvatarUrl(user?.avatar_url);
  // Track the URL that failed instead of resetting state in an effect.
  // If the user photo URL changes, the new URL is tried automatically.
  const [failedAvatarUrl, setFailedAvatarUrl] = useState<string | null>(null);
  const initials =
    displayName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "U";

  return (
    <div
      className="studio-user-tools"
      aria-label="Studio preferences and account"
    >
      {showAppearance && (
        <div className="studio-tool-menu-wrap">
          <button
            className={`studio-utility-button ${appearanceOpen ? "active" : ""}`}
            type="button"
            aria-label="Appearance settings"
            aria-expanded={appearanceOpen}
            title="Appearance"
            onClick={() => {
              setAppearanceOpen((open) => !open);
              setProfileOpen(false);
            }}
          >
            <Icon name="palette" />
          </button>
          {appearanceOpen && (
            <section
              className="studio-popover studio-appearance-popover"
              aria-label="Appearance settings"
            >
              <header>
                <span className="studio-popover-icon">
                  <Icon name="palette" />
                </span>
                <div>
                  <b>Appearance</b>
                  <small>Personalise your workspace</small>
                </div>
              </header>
              <div className="studio-popover-section">
                <label>THEME MODE</label>
                <div className="studio-theme-options">
                  {(["light", "dark", "system"] as const).map((mode) => (
                    <button
                      type="button"
                      key={mode}
                      className={themeMode === mode ? "selected" : ""}
                      aria-pressed={themeMode === mode}
                      onClick={() => setTheme(mode)}
                    >
                      <Icon
                        name={
                          mode === "light"
                            ? "sun"
                            : mode === "dark"
                              ? "moon"
                              : "monitor"
                        }
                      />
                      {mode[0].toUpperCase() + mode.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="studio-popover-section">
                <label>ACCENT COLOUR</label>
                <div className="studio-accent-options">
                  {ACCENT_PALETTES.map(({ id: colourName, color }) => (
                    <button
                      type="button"
                      key={colourName}
                      className={accentPalette === colourName ? "selected" : ""}
                      aria-pressed={accentPalette === colourName}
                      onClick={() => setAccentPalette(colourName)}
                    >
                      <i style={{ background: color }} />
                      {colourName[0].toUpperCase() + colourName.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="studio-popover-section">
                <label htmlFor="studio-custom-accent">CUSTOM COLOUR</label>
                <div className="studio-custom-colour">
                  <input
                    id="studio-custom-accent"
                    type="color"
                    value={accentColor}
                    onChange={(event) => setCustomAccent(event.target.value)}
                  />
                  <span>Choose any colour</span>
                </div>
              </div>
              <small className="studio-popover-note">
                Your appearance preferences are saved on this device.
              </small>
            </section>
          )}
        </div>
      )}
      <div className="studio-tool-menu-wrap">
        <button
          className={`studio-profile-trigger ${profileOpen ? "active" : ""}`}
          type="button"
          aria-label="User account menu"
          aria-expanded={profileOpen}
          onClick={() => {
            setProfileOpen((open) => !open);
            setAppearanceOpen(false);
          }}
        >
          {avatarUrl && failedAvatarUrl !== avatarUrl ? (
            <img
              className="studio-user-avatar"
              src={avatarUrl}
              alt=""
              onError={() => setFailedAvatarUrl(avatarUrl ?? null)}
            />
          ) : (
            <span className="studio-user-avatar">{initials}</span>
          )}
          <span className="studio-user-name">{displayName}</span>
          <Icon name="chevron" />
        </button>
        {profileOpen && (
          <section
            className="studio-popover studio-profile-popover"
            aria-label="User account"
          >
            <header className="studio-profile-summary">
              {avatarUrl && failedAvatarUrl !== avatarUrl ? (
                <img
                  className="studio-user-avatar large"
                  src={avatarUrl}
                  alt=""
                  onError={() => setFailedAvatarUrl(avatarUrl ?? null)}
                />
              ) : (
                <span className="studio-user-avatar large">{initials}</span>
              )}
              <div>
                <b>{displayName}</b>
                <small>{user?.email || "Studio account"}</small>
                <small>{user?.roles?.[0] || "Studio user"}</small>
              </div>
            </header>
            <button
              type="button"
              className="studio-menu-item"
              onClick={() => openDialog("profile")}
            >
              <Icon name="user" />
              <span>My Profile</span>
            </button>
            <button
              type="button"
              className="studio-menu-item"
              onClick={() => openDialog("password")}
            >
              <Icon name="key" />
              <span>Change Password</span>
            </button>
            <button
              type="button"
              className="studio-menu-item"
              onClick={() => photoInput.current?.click()}
            >
              <Icon name="camera" />
              <span>Change Profile Photo</span>
            </button>
            <button
              type="button"
              className="studio-menu-item destructive"
              disabled={busy || !avatarUrl}
              onClick={() => void removePhoto()}
            >
              <Icon name="trash" />
              <span>Remove Profile Photo</span>
            </button>
            <button
              type="button"
              className="studio-menu-item destructive"
              onClick={() => void signOut()}
            >
              <Icon name="logout" />
              <span>Sign Out</span>
            </button>
          </section>
        )}
      </div>
      <input
        ref={photoInput}
        className="studio-photo-input"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={(event) => void uploadPhoto(event.target.files?.[0])}
      />
      {message && (
        <span className="studio-account-feedback" role="status">
          {message}
        </span>
      )}
      {error && (
        <span className="studio-account-feedback is-error" role="alert">
          {error}
        </span>
      )}
      {dialog && (
        <div
          className="studio-dialog-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDialog(null);
          }}
        >
          <section
            className="studio-account-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="studio-account-dialog-title"
          >
            <header>
              <h2 id="studio-account-dialog-title">
                {dialog === "profile" ? "My Profile" : "Change Password"}
              </h2>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setDialog(null)}
              >
                ×
              </button>
            </header>
            {error && (
              <p className="studio-dialog-error" role="alert">
                {error}
              </p>
            )}
            {dialog === "profile" ? (
              <form onSubmit={(event) => void submitProfile(event)}>
                <label>
                  Full name
                  <input
                    required
                    maxLength={255}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </label>
                <label>
                  Email address
                  <input
                    required
                    type="email"
                    maxLength={255}
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </label>
                <footer>
                  <button
                    type="button"
                    className="studio-dialog-secondary"
                    onClick={() => setDialog(null)}
                  >
                    Cancel
                  </button>
                  <button type="submit" disabled={busy}>
                    {busy ? "Saving…" : "Save changes"}
                  </button>
                </footer>
              </form>
            ) : (
              <form onSubmit={(event) => void submitPassword(event)}>
                <label>
                  Current password
                  <input
                    required
                    type="password"
                    autoComplete="current-password"
                    value={currentPassword}
                    onChange={(event) => setCurrentPassword(event.target.value)}
                  />
                </label>
                <label>
                  New password
                  <input
                    required
                    minLength={8}
                    type="password"
                    autoComplete="new-password"
                    value={newPassword}
                    onChange={(event) => setNewPassword(event.target.value)}
                  />
                </label>
                <label>
                  Confirm new password
                  <input
                    required
                    minLength={8}
                    type="password"
                    autoComplete="new-password"
                    value={passwordConfirmation}
                    onChange={(event) =>
                      setPasswordConfirmation(event.target.value)
                    }
                  />
                </label>
                <footer>
                  <button
                    type="button"
                    className="studio-dialog-secondary"
                    onClick={() => setDialog(null)}
                  >
                    Cancel
                  </button>
                  <button type="submit" disabled={busy}>
                    {busy ? "Updating…" : "Change password"}
                  </button>
                </footer>
              </form>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
