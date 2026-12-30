import { useState, type FormEvent } from 'react';
import { Brand } from '../../components/Brand';
import { ApiError } from '../../services/api';
import { authService } from '../../services/auth-service';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage('');
    setIsSubmitting(true);

    try {
      await authService.login({ email, password, remember });
      window.location.assign('/studio');
    } catch (error) {
      if (error instanceof ApiError) {
        setMessage(error.errors
          ? Object.values(error.errors).flat().join(' ')
          : error.message);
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
        <p className="muted">Sign in to manage design tokens, themes and framework foundations.</p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <label className="remember">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
            />
            Remember me
          </label>
          <button className="button button-primary login-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Signing in…' : 'Sign in to Studio'}
          </button>
        </form>
        {message && <p className="form-notice" role="status">{message}</p>}
        <p className="login-foot">Access is restricted to provisioned Studio users.</p>
      </section>
    </main>
  );
}
