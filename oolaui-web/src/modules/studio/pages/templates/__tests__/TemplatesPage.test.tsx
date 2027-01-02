import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import TemplatesPage from '../TemplatesPage';
import { templateService } from '../../../../../shared/services/template-service';
import type { Template } from '../../../../../shared/types/template';

vi.mock('../../../../../shared/services/template-service', () => ({
  templateService: { list: vi.fn(), create: vi.fn(), update: vi.fn(), duplicate: vi.fn(), remove: vi.fn() },
}));

const builtIn: Template = { id: 1, name: 'Admin Dashboard', slug: 'admin-dashboard', category: 'Administration', description: 'Admin layout', regions: ['header', 'left_sidebar', 'content', 'footer'], is_system: true };
const custom: Template = { id: 2, name: 'Student Portal', slug: 'student-portal', category: 'Education', description: 'Student layout', regions: ['header', 'content', 'footer'], is_system: false };

describe('TemplatesPage', () => {
  beforeEach(() => { vi.clearAllMocks(); vi.mocked(templateService.list).mockResolvedValue({ data: [builtIn, custom] }); });

  it('renders templates returned by the API', async () => {
    render(<TemplatesPage />);
    expect(await screen.findByRole('heading', { name: 'Template Gallery' })).toBeInTheDocument();
    expect(await screen.findByText('Admin Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Student Portal')).toBeInTheDocument();
  });

  it('passes search text to the template API', async () => {
    render(<TemplatesPage />);
    await screen.findByText('Student Portal');
    fireEvent.change(screen.getByPlaceholderText('Search templates'), { target: { value: 'analytics' } });
    await waitFor(() => expect(templateService.list).toHaveBeenLastCalledWith({ search: 'analytics' }));
  });

  it('creates a template through the API', async () => {
    vi.mocked(templateService.create).mockResolvedValue({ data: { id: 3, name: 'Faculty Portal', slug: 'faculty-portal', regions: ['header', 'content'] } });
    render(<TemplatesPage />);
    await screen.findByText('Student Portal');
    fireEvent.change(screen.getByPlaceholderText('e.g. Student Portal'), { target: { value: 'Faculty Portal' } });
    fireEvent.click(screen.getByRole('button', { name: 'Create template' }));
    await waitFor(() => expect(templateService.create).toHaveBeenCalledWith(expect.objectContaining({ name: 'Faculty Portal' })));
  });
});
