import { api } from './api-service';
import type { DesignTokenExport, DesignTokenExportFormat } from '../types/design-token-export';

const endpoint = '/api/v1/design-token-exports';

export interface CreateDesignTokenExportInput {
  design_token_set_id: number | string;
  design_theme_id?: number | string;
  format: DesignTokenExportFormat;
}

export const designTokenExportService = {
  create(input: CreateDesignTokenExportInput): Promise<{ data: DesignTokenExport }> {
    return api.post(endpoint, input);
  },
  get(id: DesignTokenExport['id']): Promise<{ data: DesignTokenExport }> {
    return api.get(`${endpoint}/${id}`);
  },
};
