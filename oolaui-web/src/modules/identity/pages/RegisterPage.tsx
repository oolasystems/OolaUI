import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Brand,
  OolaButton,
  OolaFormField,
  OolaInput,
  OolaPasswordInput,
} from '../../../components';
import { ApiError } from '../../../shared/services/api-service';
import { authService } from '../../../shared/services/auth-service';
import { ROUTE_PATHS } from '../../../app/route-paths';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [message, setMessage] = useState('');
  const [complete, setComplete] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setMessage('');
    if (password !== confirmation) {
      setMessage('The password confirmation does not match.');
      return;
    }
    setSubmitting(true);
    try {
      const result = await authService.register({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        password_confirmation: confirmation,
      });
      setMessage(result);
      setComplete(true);
    } catch (error) {
      setMessage(error instanceof ApiError
        ? (error.errors ? Object.values(error.errors).flat().join(' ') : error.message)
        : error instanceof Error ? error.message : 'Unable to create your account. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="login-screen">
      <section className="login-card auth-card">
        <Brand />
        {complete ? (
          <div className="auth-success">
            <div className="auth-success-mark" aria-hidden="true">✓</div>
            <h1>Check your inbox</h1>
            <p className="muted">{message}</p>
            <p className="muted">Open the verification email and follow its activation link. You can sign in after your email address is verified.</p>
            <Link className="button button-primary login-submit" to={ROUTE_PATHS.login}>Back to sign in</Link>
          </div>
        ) : (
          <>
            <h1>Create your account</h1>
            <p className="muted">Register for Oola UI Studio. We’ll email you a link to verify and activate your account.</p>
            <form onSubmit={handleSubmit}>
              <OolaFormField label="Full name" htmlFor="register-name" required>
                <OolaInput id="register-name" type="text" autoComplete="name" required maxLength={255} value={name} onChange={(event) => setName(event.target.value)} disabled={submitting} />
              </OolaFormField>
              <OolaFormField label="Email address" htmlFor="register-email" required>
                <OolaInput id="register-email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} disabled={submitting} />
              </OolaFormField>
              <OolaPasswordInput id="register-password" label="Password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} disabled={submitting} required />
              <OolaPasswordInput id="register-password-confirmation" label="Confirm password" autoComplete="new-password" value={confirmation} onChange={(event) => setConfirmation(event.target.value)} disabled={submitting} required />
              <OolaButton className="login-submit" type="submit" loading={submitting}>{submitting ? 'Creating account…' : 'Create account'}</OolaButton>
            </form>
            {message && <p className="form-notice" role="alert">{message}</p>}
            <p className="login-foot">Already registered? <Link to={ROUTE_PATHS.login}>Sign in</Link></p>
          </>
        )}
      </section>
    </main>
  );
}
