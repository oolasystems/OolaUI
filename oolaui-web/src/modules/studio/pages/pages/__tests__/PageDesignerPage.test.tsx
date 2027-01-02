import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import PageDesignerPage from '../PageDesignerPage';
import { AuthProvider } from '../../../../identity/contexts/AuthContext';
import { ThemeProvider } from '../../../../../contexts/ThemeProvider';
import { projectService } from '../../../../../shared/services/project-service';
import { pageService } from '../../../../../shared/services/page-service';

vi.mock('../../../../../shared/services/project-service', () => ({
  projectService: { get: vi.fn() },
}));

vi.mock('../../../../../shared/services/page-service', () => ({
  pageService: { get: vi.fn(), create: vi.fn(), update: vi.fn(), revisions: vi.fn(), remove: vi.fn(), list: vi.fn() },
}));

const mockedProjectService = vi.mocked(projectService);
const mockedPageService = vi.mocked(pageService);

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
  beforeEach(() => {
    vi.clearAllMocks();
    mockedPageService.create.mockResolvedValue({ data: { id: 101, project_id: 42, name: 'Untitled page', slug: 'untitled-page', content: { schema_version: 1, regions: ['content'], components: [] } } });
  });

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


  it('persists a new page document to its project', async () => {
    mockedProjectService.get.mockResolvedValue({
      data: { id: 42, name: 'Admissions Portal', slug: 'admissions-portal', project_type: 'web', language: 'TypeScript', framework: 'React + Vite', tech_stack: [], status: 'active' },
    });
    renderPageDesigner('/studio/projects/42/design');
    fireEvent.click((await screen.findAllByRole('button', { name: 'Save draft' }))[0]);
    await screen.findByText('Saved to project');
    expect(mockedPageService.create).toHaveBeenCalledWith(42, expect.objectContaining({
      name: 'Untitled page',
      slug: 'untitled-page',
      content: expect.objectContaining({ schema_version: 1, components: [] }),
    }));
  });

  it('adds a heading block from the Basic toolbox category', () => {
    renderPageDesigner();

    fireEvent.click(screen.getByRole('button', { name: 'Basic' }));
    fireEvent.click(screen.getByRole('button', { name: /Heading/ }));

    expect(screen.getByRole('heading', { name: 'Your heading' })).toBeInTheDocument();
    expect(screen.getByText('Properties')).toBeInTheDocument();
  });

  it('generates React JSX in Code mode', () => {
    renderPageDesigner();
    fireEvent.click(screen.getByRole('button', { name: 'Code' }));
    expect(screen.getByText(/export default function UntitledPage/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Copy code' })).toBeInTheDocument();
  });
});
