import { authToken } from '../lib/auth-token';

// Shared HTTP client for the Laravel API. All feature services use this client.
export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ?? 'https://oolaui-api.oolasystems.com'
).replace(/\/$/, '');

export class ApiError extends Error {
  readonly status: number;
  readonly errors?: Record<string, string[]>;

  constructor(message: string, status: number, errors?: Record<string, string[]>) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set('Accept', 'application/json');

  const token = authToken.get();
  if (token) headers.set('Authorization', `Bearer ${token}`);

  if (init.body && !(init.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
  });

  if (response.status === 204) return undefined as T;

  const payload = await response.json().catch(() => ({})) as {
    message?: string;
    errors?: Record<string, string[]>;
  };

  if (!response.ok) {
    throw new ApiError(
      payload.message ?? 'The request could not be completed.',
      response.status,
      payload.errors,
    );
  }

  return payload as T;
}

export const api = {
  get: <T>(path: string): Promise<T> => request<T>(path),
  post: <T>(path: string, body?: unknown): Promise<T> =>
    request<T>(path, { method: 'POST', body: JSON.stringify(body ?? {}) }),
  put: <T>(path: string, body?: unknown): Promise<T> =>
    request<T>(path, { method: 'PUT', body: JSON.stringify(body ?? {}) }),
  patch: <T>(path: string, body?: unknown): Promise<T> =>
    request<T>(path, { method: 'PATCH', body: JSON.stringify(body ?? {}) }),
  delete: <T>(path: string): Promise<T> =>
    request<T>(path, { method: 'DELETE' }),
  upload: <T>(path: string, body: FormData): Promise<T> =>
    request<T>(path, { method: 'POST', body }),
};

export const endpoints = {
  login: '/api/v1/auth/login',
  register: '/api/v1/auth/register',
  logout: '/api/v1/auth/logout',
  me: '/api/v1/auth/me',
  profile: '/api/v1/auth/profile',
  password: '/api/v1/auth/password',
  profilePhoto: '/api/v1/auth/profile/photo',
  templates: '/api/v1/templates',
  pages: '/api/v1/pages',
  tokenSets: '/api/v1/design-token-sets',
};
