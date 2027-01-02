import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Brand,
  OolaButton,
  OolaCheckbox,
  OolaFormField,
  OolaInput,
  OolaPasswordInput,
} from '../../../components';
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
  const verified = new URLSearchParams(location.search).get('verified') === '1';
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
        <Brand className="brand-auth" size={48} />
        <h1>Welcome back</h1>
        <p className="muted">
          Sign in to continue working on your projects, pages and design systems.
        </p>

        <form onSubmit={handleSubmit}>
          <OolaFormField label="Email address" htmlFor="login-email" required>
            <OolaInput
              id="login-email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={isSubmitting}
            />
          </OolaFormField>

          <OolaPasswordInput
            id="login-password"
            label="Password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            disabled={isSubmitting}
            required
          />

          <OolaCheckbox
            className="remember"
            label="Remember me"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
            disabled={isSubmitting}
          />

          <OolaButton className="login-submit" type="submit" loading={isSubmitting}>
            {isSubmitting ? 'Signing in…' : 'Sign in to Studio'}
          </OolaButton>
        </form>

        {message && <p className="form-notice" role="alert">{message}</p>}

        {verified && <p className="form-notice" role="status">Your email has been verified. You can now sign in.</p>}
        <p className="login-foot">
          New to Oola UI? <Link to={ROUTE_PATHS.register}>Create an account</Link>
        </p>
      </section>
    </main>
  );
}
