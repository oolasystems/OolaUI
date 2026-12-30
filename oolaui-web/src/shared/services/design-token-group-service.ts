import { api } from './api-service';
import type { ApiCollection } from '../types/api';
import type { CreateDesignTokenGroupInput, DesignTokenGroup, UpdateDesignTokenGroupInput } from '../types/design-token-group';

const endpoint = '/api/v1/design-token-groups';
const resource = (id: DesignTokenGroup['id']) => `${endpoint}/${id}`;

export const designTokenGroupService = {
  list(tokenSetId?: DesignTokenGroup['design_token_set_id']): Promise<ApiCollection<DesignTokenGroup>> {
    const query = tokenSetId ? `?design_token_set_id=${encodeURIComponent(String(tokenSetId))}` : '';
    return api.get(`${endpoint}${query}`);
  },
  get(id: DesignTokenGroup['id']): Promise<{ data: DesignTokenGroup }> {
    return api.get(resource(id));
  },
  create(input: CreateDesignTokenGroupInput): Promise<{ data: DesignTokenGroup }> {
    return api.post(endpoint, input);
  },
  update(id: DesignTokenGroup['id'], input: UpdateDesignTokenGroupInput): Promise<{ data: DesignTokenGroup }> {
    return api.put(resource(id), input);
  },
  remove(id: DesignTokenGroup['id']): Promise<void> {
    return api.delete(resource(id));
  },
};
