import type { IdentifiedEntity } from './api';

export interface User extends IdentifiedEntity {
  name: string;
  email: string;
  email_verified_at?: string | null;
  avatar_path?: string | null;
  avatar_url?: string | null;
  roles?: string[];
  permissions?: string[];
}

export interface LoginCredentials {
  email: string;
  password: string;
  remember?: boolean;
}

export interface AuthSession {
  user: User;
}
