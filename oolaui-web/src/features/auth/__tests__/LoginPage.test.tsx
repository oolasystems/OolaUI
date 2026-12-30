import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import LoginPage from '../LoginPage';
import { authService } from '../../../services/auth-service';

vi.mock('../../../services/auth-service', () => ({
  authService: {
    login: vi.fn(),
  },
}));

const loginMock = vi.mocked(authService.login);

describe('LoginPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders accessible login fields and submit action', () => {
    render(<LoginPage />);
    expect(screen.getByLabelText('Email address')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sign in to Studio' })).toBeInTheDocument();
  });

  it('submits credentials through the authentication API service', async () => {
    loginMock.mockResolvedValue({ user: { id: 1, name: 'Studio User', email: 'user@example.com' } });
    render(<LoginPage />);

    fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'user@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret123' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign in to Studio' }));

    await waitFor(() => {
      expect(loginMock).toHaveBeenCalledWith({
        email: 'user@example.com',
        password: 'secret123',
        remember: false,
      });
    });
  });
});
