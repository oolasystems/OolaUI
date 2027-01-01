import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import RegisterPage from '../RegisterPage';
import { authService } from '../../../../shared/services/auth-service';

vi.mock('../../../../shared/services/auth-service', () => ({
  authService: { register: vi.fn() },
}));

const registerMock = vi.mocked(authService.register);

describe('RegisterPage', () => {
  beforeEach(() => vi.clearAllMocks());

  it('submits registration details and displays the email activation message', async () => {
    registerMock.mockResolvedValue('Please check your email.');
    render(<MemoryRouter><RegisterPage /></MemoryRouter>);

    fireEvent.change(screen.getByLabelText(/Full name/), { target: { value: 'Studio User' } });
    fireEvent.change(screen.getByLabelText(/Email address/), { target: { value: 'USER@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secure-password-123' } });
    fireEvent.change(screen.getByLabelText('Confirm password'), { target: { value: 'secure-password-123' } });
    fireEvent.click(screen.getByRole('button', { name: 'Create account' }));

    await waitFor(() => expect(registerMock).toHaveBeenCalledWith({
      name: 'Studio User',
      email: 'user@example.com',
      password: 'secure-password-123',
      password_confirmation: 'secure-password-123',
    }));
    expect(await screen.findByRole('heading', { name: 'Check your inbox' })).toBeInTheDocument();
  });

  it('rejects mismatched password confirmation before calling the API', async () => {
    render(<MemoryRouter><RegisterPage /></MemoryRouter>);
    fireEvent.change(screen.getByLabelText(/Full name/), { target: { value: 'Studio User' } });
    fireEvent.change(screen.getByLabelText(/Email address/), { target: { value: 'user@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secure-password-123' } });
    fireEvent.change(screen.getByLabelText('Confirm password'), { target: { value: 'different-password' } });
    fireEvent.click(screen.getByRole('button', { name: 'Create account' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('The password confirmation does not match.');
    expect(registerMock).not.toHaveBeenCalled();
  });
});
