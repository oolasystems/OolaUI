import { Navigate, Route, Routes } from 'react-router-dom';
import { ROUTE_PATHS } from './route-paths';
import ProtectedStudio from './ProtectedStudio';
import LoginPage from '../modules/identity/pages/LoginPage';
import RegisterPage from '../modules/identity/pages/RegisterPage';
import LandingPage from '../modules/public/pages/LandingPage';
import PublicInfoPage from '../modules/public/pages/PublicInfoPage';
import DesignTokensPage from '../modules/studio/pages/design-tokens/DesignTokensPage';
import TemplatesPage from '../modules/studio/pages/templates/TemplatesPage';
import PageDesignerPage from '../modules/studio/pages/pages/PageDesignerPage';
import ProjectsPage from '../modules/studio/pages/projects/ProjectsPage';
import ProjectWorkspacePage from '../modules/studio/pages/projects/ProjectWorkspacePage';
import ProjectWizardPage from '../modules/studio/pages/projects/ProjectWizardPage';
import TemplateCustomizationPage from '../modules/studio/pages/projects/TemplateCustomizationPage';
import ProjectPlannerPage from '../modules/studio/pages/projects/ProjectPlannerPage';
import ApplicationShellLibraryPage from '../modules/studio/pages/admin/ApplicationShellLibraryPage';
import PlatformAccessPage from '../modules/studio/pages/admin/PlatformAccessPage';
import ControlsLibraryPage from '../modules/studio/pages/ControlsLibraryPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTE_PATHS.root} element={<LandingPage />} />
      <Route path={ROUTE_PATHS.login} element={<LoginPage />} />
      <Route path={ROUTE_PATHS.register} element={<RegisterPage />} />
      <Route path={ROUTE_PATHS.about} element={<PublicInfoPage kind="about" />} />
      <Route path={ROUTE_PATHS.contact} element={<PublicInfoPage kind="contact" />} />
      <Route path={ROUTE_PATHS.requestDemo} element={<PublicInfoPage kind="demo" />} />

      <Route path={ROUTE_PATHS.studio.root} element={<ProtectedStudio />}>
        <Route index element={<ProjectsPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="planner" element={<ProjectPlannerPage />} />
        <Route path="projects/create" element={<ProjectWizardPage />} />
        <Route path="projects/:projectId" element={<ProjectWorkspacePage />} />
        <Route path="projects/:projectId/edit" element={<ProjectWizardPage />} />
        <Route path="projects/:projectId/template" element={<TemplateCustomizationPage />} />
        <Route path="projects/:projectId/design" element={<PageDesignerPage />} />
        <Route path="tokens" element={<DesignTokensPage />} />
        <Route
          path="design-tokens"
          element={<Navigate to={ROUTE_PATHS.studio.tokens} replace />}
        />
        <Route path="templates" element={<TemplatesPage />} />
        <Route path="components" element={<ControlsLibraryPage />} />
        <Route path="admin/shell-library" element={<ApplicationShellLibraryPage />} />
        <Route path="admin/access" element={<PlatformAccessPage />} />
        <Route path="pages" element={<PageDesignerPage />} />
        <Route path="pages/create" element={<PageDesignerPage />} />
        <Route path="pages/:pageId" element={<PageDesignerPage />} />
      </Route>

      <Route path="*" element={<Navigate to={ROUTE_PATHS.root} replace />} />
    </Routes>
  );
}
