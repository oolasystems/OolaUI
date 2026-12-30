import { Navigate, Route, Routes } from 'react-router-dom';
import { ROUTE_PATHS } from './route-paths';
import ProtectedStudio from './ProtectedStudio';
import LoginPage from '../modules/identity/pages/LoginPage';
import LandingPage from '../modules/public/pages/LandingPage';
import PublicInfoPage from '../modules/public/pages/PublicInfoPage';
import DesignTokensPage from '../modules/studio/pages/design-tokens/DesignTokensPage';
import TemplatesPage from '../modules/studio/pages/templates/TemplatesPage';
import PageDesignerPage from '../modules/studio/pages/pages/PageDesignerPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTE_PATHS.root} element={<LandingPage />} />
      <Route path={ROUTE_PATHS.login} element={<LoginPage />} />
      <Route path={ROUTE_PATHS.about} element={<PublicInfoPage kind="about" />} />
      <Route path={ROUTE_PATHS.contact} element={<PublicInfoPage kind="contact" />} />
      <Route path={ROUTE_PATHS.requestDemo} element={<PublicInfoPage kind="demo" />} />

      <Route path={ROUTE_PATHS.studio.root} element={<ProtectedStudio />}>
        <Route index element={<DesignTokensPage />} />
        <Route path="tokens" element={<DesignTokensPage />} />
        <Route
          path="design-tokens"
          element={<Navigate to={ROUTE_PATHS.studio.tokens} replace />}
        />
        <Route path="templates" element={<TemplatesPage />} />
        <Route path="pages" element={<PageDesignerPage />} />
        <Route path="pages/create" element={<PageDesignerPage />} />
        <Route path="pages/:pageId" element={<PageDesignerPage />} />
      </Route>

      <Route path="*" element={<Navigate to={ROUTE_PATHS.root} replace />} />
    </Routes>
  );
}
