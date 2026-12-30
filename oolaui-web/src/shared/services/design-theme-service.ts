import { api } from './api-service';
import type { ApiCollection } from '../types/api';
import type { CreateDesignThemeInput, DesignTheme, UpdateDesignThemeInput } from '../types/design-theme';

const endpoint = '/api/v1/design-themes';
const resource = (id: DesignTheme['id']) => `${endpoint}/${id}`;

export const designThemeService = {
  list(tokenSetId?: DesignTheme['design_token_set_id']): Promise<ApiCollection<DesignTheme>> {
    const query = tokenSetId ? `?design_token_set_id=${encodeURIComponent(String(tokenSetId))}` : '';
    return api.get(`${endpoint}${query}`);
  },
  get(id: DesignTheme['id']): Promise<{ data: DesignTheme }> {
    return api.get(resource(id));
  },
  create(input: CreateDesignThemeInput): Promise<{ data: DesignTheme }> {
    return api.post(endpoint, input);
  },
  update(id: DesignTheme['id'], input: UpdateDesignThemeInput): Promise<{ data: DesignTheme }> {
    return api.put(resource(id), input);
  },
  remove(id: DesignTheme['id']): Promise<void> {
    return api.delete(resource(id));
  },
};
