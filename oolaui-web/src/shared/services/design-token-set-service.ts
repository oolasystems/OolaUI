import { api, endpoints } from './api-service';
import type { ApiCollection } from '../types/api';
import type { CreateDesignTokenSetInput, DesignTokenSet, UpdateDesignTokenSetInput } from '../types/design-token-set';

const resource = (id: DesignTokenSet['id']) => `${endpoints.tokenSets}/${id}`;

export const designTokenSetService = {
  list(): Promise<ApiCollection<DesignTokenSet>> {
    return api.get(endpoints.tokenSets);
  },
  get(id: DesignTokenSet['id']): Promise<{ data: DesignTokenSet }> {
    return api.get(resource(id));
  },
  create(input: CreateDesignTokenSetInput): Promise<{ data: DesignTokenSet }> {
    return api.post(endpoints.tokenSets, input);
  },
  update(id: DesignTokenSet['id'], input: UpdateDesignTokenSetInput): Promise<{ data: DesignTokenSet }> {
    return api.put(resource(id), input);
  },
  remove(id: DesignTokenSet['id']): Promise<void> {
    return api.delete(resource(id));
  },
};
