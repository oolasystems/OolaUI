import { api } from './api-service';
import type { PlatformRole, PlatformUserListResponse, PlatformUser } from '../types/platform-access';

export const platformAccessService = {
  listUsers(search = ''): Promise<PlatformUserListResponse> {
    const params = new URLSearchParams();
    if (search.trim()) params.set('search', search.trim());
    return api.get<PlatformUserListResponse>(`/api/v1/admin/users${params.size ? `?${params}` : ''}`);
  },

  listRoles(): Promise<{ data: PlatformRole[] }> {
    return api.get<{ data: PlatformRole[] }>('/api/v1/admin/roles');
  },

  updateUserRoles(userId: number, roles: number[]): Promise<{ data: { user: PlatformUser }; message: string }> {
    return api.put<{ data: { user: PlatformUser }; message: string }>(`/api/v1/admin/users/${userId}/roles`, { roles });
  },
};
