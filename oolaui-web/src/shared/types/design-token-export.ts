import type { IdentifiedEntity } from './api';

export type DesignTokenExportFormat = 'css' | 'json';

export interface DesignTokenExport extends IdentifiedEntity {
  design_token_set_id: number | string;
  design_theme_id?: number | string | null;
  format: DesignTokenExportFormat;
  file_name?: string;
  download_url?: string;
}
