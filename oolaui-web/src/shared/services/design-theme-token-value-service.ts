import { api } from './api-service';
import type { ApiCollection } from '../types/api';
import type { DesignThemeTokenValue, UpsertDesignThemeTokenValueInput } from '../types/design-theme-token-value';

const endpoint = '/api/v1/design-theme-token-values';

export const designThemeTokenValueService = {
  list(themeId?: DesignThemeTokenValue['design_theme_id']): Promise<ApiCollection<DesignThemeTokenValue>> {
    const query = themeId ? `?design_theme_id=${encodeURIComponent(String(themeId))}` : '';
    return api.get(`${endpoint}${query}`);
  },
  upsert(input: UpsertDesignThemeTokenValueInput): Promise<{ data: DesignThemeTokenValue }> {
    return api.post(endpoint, input);
  },
  remove(id: DesignThemeTokenValue['id']): Promise<void> {
    return api.delete(`${endpoint}/${id}`);
  },
};
