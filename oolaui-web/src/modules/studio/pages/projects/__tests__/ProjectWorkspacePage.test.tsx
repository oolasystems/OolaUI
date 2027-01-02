import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import ProjectWorkspacePage from '../ProjectWorkspacePage';
import { projectService } from '../../../../../shared/services/project-service';

vi.mock('../../../../../shared/services/project-service', () => ({
  projectService: { get: vi.fn(), pages: vi.fn() },
}));

const project = {
  id: 7, name: 'Student Portal', slug: 'student-portal', project_type: 'web' as const,
  language: 'TypeScript', framework: 'React + Vite', tech_stack: ['Oola UI'],
  shell_layout: { regions: ['header', 'left_sidebar', 'content', 'footer'] },
  status: 'active' as const,
};

describe('ProjectWorkspacePage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(projectService.get).mockResolvedValue({ data: project });
    vi.mocked(projectService.pages).mockResolvedValue({ data: [] });
  });

  it('loads project details and shows the page creation action', async () => {
    render(<MemoryRouter initialEntries={['/studio/projects/7']}><Routes><Route path="/studio/projects/:projectId" element={<ProjectWorkspacePage />} /></Routes></MemoryRouter>);
    expect(await screen.findByRole('heading', { name: 'Student Portal' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'No pages yet' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /New page|Design a page|Open Page Designer/ }).length).toBeGreaterThan(0);
    expect(projectService.pages).toHaveBeenCalledWith(7);
  });

  it('shows the saved project pages', async () => {
    vi.mocked(projectService.pages).mockResolvedValue({ data: [{
      id: 12, project_id: 7, name: 'Dashboard', slug: 'dashboard',
      content: { schema_version: 1, regions: ['content'], components: [{ id: 1, type: 'heading', text: 'Welcome' }] },
    }] });
    render(<MemoryRouter initialEntries={['/studio/projects/7']}><Routes><Route path="/studio/projects/:projectId" element={<ProjectWorkspacePage />} /></Routes></MemoryRouter>);
    expect(await screen.findByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('/dashboard · 1 components')).toBeInTheDocument();
  });
});
