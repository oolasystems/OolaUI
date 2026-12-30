import { api, endpoints } from './api-service';
import { authToken } from '../lib/auth-token';
import type { LoginCredentials, User } from '../types/user';

interface LoginApiResponse {
  message: string;
  data: {
    user: User;
    token: string;
    token_type?: string;
  };
}

interface MeApiResponse {
  data?: { user?: User };
  user?: User;
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<User> {
    const response = await api.post<LoginApiResponse>(endpoints.login, credentials);
    const { user, token } = response.data ?? {};

    if (!user || !token) {
      throw new Error('Unexpected sign-in response. A user and API token are required.');
    }

    authToken.set(token);
    return user;
  },

  async me(): Promise<User> {
    const response = await api.get<MeApiResponse>(endpoints.me);
    const user = response.data?.user ?? response.user;

    if (!user) {
      throw new Error('The server did not return an authenticated user.');
    }

    return user;
  },

  async logout(): Promise<void> {
    try {
      await api.post<void>(endpoints.logout);
    } finally {
      authToken.clear();
    }
  },
};
