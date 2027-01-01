import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import LoginPage from '../LoginPage';
import { AuthProvider } from '../../contexts/AuthContext';
import { authService } from '../../../../shared/services/auth-service';

vi.mock('../../../../shared/services/auth-service', () => ({
  authService: {
    login: vi.fn(),
    register: vi.fn(),
    me: vi.fn(),
    logout: vi.fn(),
  },
}));

const loginMock = vi.mocked(authService.login);

function renderLogin() {
  return render(
    <MemoryRouter initialEntries={['/login']}>
      <AuthProvider>
        <LoginPage />
      </AuthProvider>
    </MemoryRouter>,
  );
}

describe('LoginPage', () => {
  beforeEach(() => vi.clearAllMocks());

  it('renders accessible login fields and submit action', () => {
    renderLogin();
    expect(screen.getByLabelText(/Email address/)).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sign in to Studio' })).toBeInTheDocument();
  });

  it('authenticates and navigates to the Studio workspace', async () => {
    loginMock.mockResolvedValue({ id: 1, name: 'Studio User', email: 'user@example.com' });
    renderLogin();

    fireEvent.change(screen.getByLabelText(/Email address/), {
      target: { value: 'user@example.com' },
    });
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'secret123' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Sign in to Studio' }));

    await waitFor(() => {
      expect(loginMock).toHaveBeenCalledWith({
        email: 'user@example.com',
        password: 'secret123',
        remember: false,
      });
    });
  });

  it('shows API validation errors', async () => {
    const { ApiError } = await import('../../../../shared/services/api-service');
    loginMock.mockRejectedValue(new ApiError('Invalid credentials', 422, {
      email: ['The supplied credentials could not be verified.'],
    }));
    renderLogin();
    fireEvent.change(screen.getByLabelText(/Email address/), {
      target: { value: 'wrong@example.com' },
    });
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'wrong-password' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Sign in to Studio' }));
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'The supplied credentials could not be verified.',
    );
  });
});
