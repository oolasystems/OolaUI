export interface PlatformRole {
  id: number;
  name: string;
  label: string;
  description: string | null;
  is_system: boolean;
  permissions: string[];
}

export interface PlatformUser {
  id: number;
  name: string;
  email: string;
  email_verified_at: string | null;
  roles: string[];
  permissions: string[];
  created_at: string;
}

export interface PlatformUserListResponse {
  data: PlatformUser[];
  meta: { current_page: number; last_page: number; total: number };
}
