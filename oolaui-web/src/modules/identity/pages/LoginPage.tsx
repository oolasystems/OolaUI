import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Brand } from '../../../components/Brand';
import { useAuth } from '../contexts/useAuth';
import { ApiError } from '../../../shared/services/api-service';
import { ROUTE_PATHS } from '../../../app/route-paths';

interface LoginLocationState {
  from?: { pathname?: string };
}

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    setMessage('');
    setIsSubmitting(true);

    try {
      await login({ email: email.trim(), password, remember });
      const state = location.state as LoginLocationState | null;
      const destination = state?.from?.pathname;
      navigate(destination?.startsWith('/studio') ? destination : ROUTE_PATHS.studio.root, {
        replace: true,
      });
    } catch (error) {
      if (error instanceof ApiError) {
        setMessage(
          error.errors
            ? Object.values(error.errors).flat().join(' ')
            : error.message,
        );
      } else if (error instanceof Error) {
        setMessage(error.message);
      } else {
        setMessage('Unable to connect to Oola UI. Please check your connection and try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="login-screen">
      <section className="login-card">
        <Brand />
        <h1>Welcome back</h1>
        <p className="muted">
          Sign in to manage design tokens, themes and framework foundations.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            disabled={isSubmitting}
          />

          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            disabled={isSubmitting}
          />

          <label className="remember">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
              disabled={isSubmitting}
            />
            Remember me
          </label>

          <button
            className="button button-primary login-submit"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Signing in…' : 'Sign in to Studio'}
          </button>
        </form>

        {message && <p className="form-notice" role="alert">{message}</p>}

        <p className="login-foot">
          Access is restricted to provisioned Studio users.
        </p>
      </section>
    </main>
  );
}
