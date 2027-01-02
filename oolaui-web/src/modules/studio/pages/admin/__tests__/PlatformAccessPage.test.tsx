import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import PlatformAccessPage from '../PlatformAccessPage';
import { platformAccessService } from '../../../../../shared/services/platform-access-service';

vi.mock('../../../../../shared/services/platform-access-service', () => ({
  platformAccessService: {
    listUsers: vi.fn(),
    listRoles: vi.fn(),
    updateUserRoles: vi.fn(),
  },
}));

describe('PlatformAccessPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(platformAccessService.listUsers).mockResolvedValue({
      data: [{
        id: 1,
        name: 'Studio Admin',
        email: 'admin@example.com',
        email_verified_at: '2027-01-01T00:00:00Z',
        roles: ['platform-admin'],
        permissions: ['users.view'],
        created_at: '2027-01-01T00:00:00Z',
      }],
      meta: { current_page: 1, last_page: 1, total: 1 },
    });
    vi.mocked(platformAccessService.listRoles).mockResolvedValue({
      data: [{
        id: 1,
        name: 'platform-admin',
        label: 'Platform Administrator',
        description: 'Full platform access.',
        is_system: true,
        permissions: ['users.view', 'users.manage'],
      }],
    });
  });

  it('loads users and roles and saves role assignments', async () => {
    vi.mocked(platformAccessService.updateUserRoles).mockResolvedValue({
      message: 'Updated',
      data: {
        user: {
          id: 1, name: 'Studio Admin', email: 'admin@example.com',
          email_verified_at: '2027-01-01T00:00:00Z',
          roles: ['platform-admin'], permissions: ['users.view'],
          created_at: '2027-01-01T00:00:00Z',
        },
      },
    });

    render(<PlatformAccessPage />);
    const userRow = await screen.findByRole('button', { name: /Studio Admin.*admin@example\.com/ });
    fireEvent.click(userRow);

    expect(screen.getByRole('heading', { name: 'Studio Admin' })).toBeInTheDocument();
    expect(screen.getByText('Full platform access.')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Save Access Roles' }));
    await waitFor(() => expect(platformAccessService.updateUserRoles).toHaveBeenCalledWith(1, [1]));
  });
});
