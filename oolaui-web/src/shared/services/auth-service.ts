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
  async register(input: {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
  }): Promise<string> {
    const response = await api.post<{ message: string }>(endpoints.register, input);
    return response.message;
  },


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

  async updateProfile(input: { name: string; email: string }): Promise<User> {
    const response = await api.put<{ data: { user: User } }>(endpoints.profile, input);
    return response.data.user;
  },

  async updatePassword(input: {
    current_password: string;
    password: string;
    password_confirmation: string;
  }): Promise<void> {
    await api.put<void>(endpoints.password, input);
  },

  async updateProfilePhoto(file: File): Promise<User> {
    const body = new FormData();
    body.append('photo', file);
    const response = await api.upload<{ data: { user: User } }>(endpoints.profilePhoto, body);
    return response.data.user;
  },

  async removeProfilePhoto(): Promise<User> {
    const response = await api.delete<{ data: { user: User } }>(endpoints.profilePhoto);
    return response.data.user;
  },

  async logout(): Promise<void> {
    try {
      await api.post<void>(endpoints.logout);
    } finally {
      authToken.clear();
    }
  },
};
