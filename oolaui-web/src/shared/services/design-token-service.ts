import { api } from './api-service';
import type { ApiCollection } from '../types/api';
import type { CreateDesignTokenInput, DesignToken, UpdateDesignTokenInput } from '../types/design-token';

const endpoint = '/api/v1/design-tokens';
const resource = (id: DesignToken['id']) => `${endpoint}/${id}`;

export const designTokenService = {
  list(params: { tokenSetId?: DesignToken['design_token_set_id']; groupId?: DesignToken['design_token_group_id']; layer?: DesignToken['layer']; search?: string } = {}): Promise<ApiCollection<DesignToken>> {
    const query = new URLSearchParams();
    if (params.tokenSetId) query.set('design_token_set_id', String(params.tokenSetId));
    if (params.groupId) query.set('design_token_group_id', String(params.groupId));
    if (params.layer) query.set('layer', params.layer);
    if (params.search) query.set('search', params.search);
    return api.get(`${endpoint}${query.size ? `?${query.toString()}` : ''}`);
  },
  get(id: DesignToken['id']): Promise<{ data: DesignToken }> {
    return api.get(resource(id));
  },
  create(input: CreateDesignTokenInput): Promise<{ data: DesignToken }> {
    return api.post(endpoint, input);
  },
  update(id: DesignToken['id'], input: UpdateDesignTokenInput): Promise<{ data: DesignToken }> {
    return api.put(resource(id), input);
  },
  remove(id: DesignToken['id']): Promise<void> {
    return api.delete(resource(id));
  },
};
