import { api, endpoints } from './api';
import type { AuthSession, LoginCredentials, User } from '../types/user';

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthSession> {
    await api.csrf();
    return api.post<AuthSession>(endpoints.login, credentials);
  },
  me(): Promise<{ user: User } | User> {
    return api.get(endpoints.me);
  },
  logout(): Promise<void> {
    return api.post<void>(endpoints.logout);
  },
};
