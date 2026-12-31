import { Outlet } from 'react-router-dom';
import { Brand } from '../components/Brand';
import { ROUTE_PATHS } from './route-paths';
import { useAuth } from '../modules/identity/contexts/useAuth';

export default function StudioShell() {
  const { logout } = useAuth();

  async function handleLogout() {
    await logout();
    window.location.assign(ROUTE_PATHS.login);
  }

  return (
    <div className="studio-app">
      <header className="studio-topbar">
        <Brand studio />
        <nav aria-label="Studio navigation">
          <a href={ROUTE_PATHS.studio.projects}>Projects</a>
          <a href={ROUTE_PATHS.studio.pages}>Page Designer</a>
          <a href={ROUTE_PATHS.studio.templates}>Templates</a>
          <a href={ROUTE_PATHS.studio.tokens}>Design tokens</a>
          <a href="https://oolasystems.com/" target="_blank" rel="noreferrer">OolaUI Admin</a>
          <button className="signout" type="button" onClick={() => void handleLogout()}>Sign out</button>
        </nav>
      </header>
      <main className="studio-shell"><Outlet /></main>
    </div>
  );
}
