import { useEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { StudioIcon } from "../components/StudioIcon";
import { Brand } from "../components/Brand";
import { ROUTE_PATHS } from "./route-paths";
import { StudioUserTools } from "../components/StudioUserTools";
import ThemeSettingsPanel from "../shared/layout/ThemeSettingsPanel";
import { useAuth } from "../modules/identity/contexts/useAuth";

type OpenMenu = "appearance" | "help" | "notifications" | null;

export default function StudioShell() {

  const location = useLocation();
  const { user } = useAuth();

  const isDesigner = location.pathname.includes("/design") || location.pathname.includes("/pages");
  const isAdmin = location.pathname.includes("/admin/");
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (actionsRef.current && !actionsRef.current.contains(event.target as Node)) setOpenMenu(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);



  return (
    <div className={`studio-app ${isDesigner ? "studio-app-designer" : ""} ${isAdmin ? "studio-app-admin" : ""}`}>
      <header className="studio-topbar">
        <Brand studio />
        <div className="studio-product-label">UI Design · Build · Generate</div>
        <nav aria-label="Studio navigation" className="studio-main-navigation">
          <Link className={location.pathname.startsWith(ROUTE_PATHS.studio.projects) ? "active" : ""} to={ROUTE_PATHS.studio.projects}>Projects</Link>
          <Link className={location.pathname.startsWith(ROUTE_PATHS.studio.templates) ? "active" : ""} to={ROUTE_PATHS.studio.templates}>Templates</Link>
          <Link className={location.pathname.startsWith(ROUTE_PATHS.studio.tokens) ? "active" : ""} to={ROUTE_PATHS.studio.tokens}>Design Tokens</Link>
          <Link className={location.pathname.startsWith("/studio/components") ? "active" : ""} to="/studio/components">Controls</Link>
          <Link className={location.pathname.startsWith(ROUTE_PATHS.studio.shellLibrary) ? "active" : ""} to={ROUTE_PATHS.studio.shellLibrary}>OolaUI Admin</Link>
        </nav>
        <div className="studio-header-actions" ref={actionsRef}>
          <button className="studio-header-icon" type="button" aria-label="Notifications" title="Notifications"
            onClick={() => setOpenMenu(openMenu === "notifications" ? null : "notifications")}>
            <StudioIcon name="bell" size={19} />
          </button>
          <div className="studio-header-menu">
            <button className={`studio-header-icon studio-appearance-trigger ${openMenu === "appearance" ? "is-open" : ""}`}
              type="button" aria-label="Appearance settings" aria-expanded={openMenu === "appearance"}
              title="Appearance settings" onClick={() => setOpenMenu(openMenu === "appearance" ? null : "appearance")}>
              <StudioIcon name="palette" size={19} />
            </button>
            {openMenu === "appearance" && <div className="studio-header-popover studio-appearance-popover"><ThemeSettingsPanel /></div>}
          </div>
          <div className="studio-header-menu">
            <button className="studio-header-icon" type="button" aria-label="Help and support"
              title="Help and support" aria-expanded={openMenu === "help"}
              onClick={() => setOpenMenu(openMenu === "help" ? null : "help")}>
              <StudioIcon name="help" size={19} />
            </button>
            {openMenu === "help" && <div className="studio-header-popover studio-help-popover">
              <strong>Help &amp; Support</strong><p>Studio help resources will be available here.</p>
            </div>}
          </div>
          <StudioUserTools showAppearance={false} />
        </div>
      </header>
      <div className="studio-workspace-frame">
        {!isDesigner && <aside className="studio-side-navigation" aria-label="Workspace navigation">
          <Link to={ROUTE_PATHS.studio.projects}>⌂ <span>Home</span></Link>
          <Link to={ROUTE_PATHS.studio.projects}>▱ <span>Projects</span></Link>
          <Link to={ROUTE_PATHS.studio.templates}>▦ <span>Templates</span></Link>
          <Link to={ROUTE_PATHS.studio.tokens}>◇ <span>Design Tokens</span></Link>
          <Link to="/studio/components">▦ <span>Controls Library</span></Link>
          <Link to={ROUTE_PATHS.studio.shellLibrary}>⬡ <span>Application Shells</span></Link>
          {user?.roles?.includes("platform-admin") && <Link to={ROUTE_PATHS.studio.platformAccess}>⚿ <span>Platform Access</span></Link>}
        </aside>}
        <main className="studio-shell"><Outlet /></main>
      </div>
    </div>
  );
}
