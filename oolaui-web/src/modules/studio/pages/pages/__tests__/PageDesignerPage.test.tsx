import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import PageDesignerPage from '../PageDesignerPage';
import { AuthProvider } from '../../../../identity/contexts/AuthContext';
import { ThemeProvider } from '../../../../../contexts/ThemeProvider';
import { projectService } from '../../../../../shared/services/project-service';

vi.mock('../../../../../shared/services/project-service', () => ({
  projectService: { get: vi.fn() },
}));

const mockedProjectService = vi.mocked(projectService);

function renderPageDesigner(initialEntry = '/studio/pages/new') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <ThemeProvider>
        <AuthProvider>
          <Routes>
            <Route path="/studio/projects/:projectId/design" element={<PageDesignerPage />} />
            <Route path="/studio/pages/new" element={<PageDesignerPage />} />
          </Routes>
        </AuthProvider>
      </ThemeProvider>
    </MemoryRouter>,
  );
}

describe('PageDesignerPage', () => {
  beforeEach(() => vi.clearAllMocks());

  it('shows the design canvas and component toolbox', () => {
    renderPageDesigner();

    expect(screen.getByText('Toolbox')).toBeInTheDocument();
    expect(screen.getByText(/content canvas is empty/i)).toBeInTheDocument();
  });

  it('loads and renders the saved project shell configuration', async () => {
    mockedProjectService.get.mockResolvedValue({
      data: {
        id: 42,
        name: 'Admissions Portal',
        slug: 'admissions-portal',
        project_type: 'web',
        language: 'TypeScript',
        framework: 'React + Vite',
        tech_stack: [],
        shell_layout: {
          regions: ['header', 'left_sidebar', 'content', 'right_sidebar', 'footer'],
          sidebar_mode: 'rail',
          container_width: 'contained',
          content_padding: 32,
          show_breadcrumbs: true,
          show_page_title: true,
        },
        workspace_path: 'workspaces/42/demo',
        status: 'active',
      },
    });

    renderPageDesigner('/studio/projects/42/design');

    expect(await screen.findByText('Project: Admissions Portal')).toBeInTheDocument();
    expect(screen.getByText('Left Sidebar')).toBeInTheDocument();
    expect(screen.getByText('Right Sidebar')).toBeInTheDocument();
    expect(screen.getByText('Header')).toBeInTheDocument();
    expect(screen.getByText('Footer')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Untitled page' })).toBeInTheDocument();
    expect(mockedProjectService.get).toHaveBeenCalledWith(42);
  });

  it('adds a heading block from the Basic toolbox category', () => {
    renderPageDesigner();

    fireEvent.click(screen.getByRole('button', { name: 'Basic' }));
    fireEvent.click(screen.getByRole('button', { name: /Heading/ }));

    expect(screen.getByRole('heading', { name: 'Your heading' })).toBeInTheDocument();
    expect(screen.getByText('Properties')).toBeInTheDocument();
  });
});
