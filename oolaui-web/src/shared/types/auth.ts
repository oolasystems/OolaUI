export interface User {
  id: number;
  name: string;
  email: string;
  email_verified_at?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  remember?: boolean;
}

export interface AuthApiResponse {
  message: string;
  data: {
    user: User;
    token?: string;
    token_type?: string;
  };
}

export interface CurrentUserApiResponse {
  data?: { user?: User };
  user?: User;
}
