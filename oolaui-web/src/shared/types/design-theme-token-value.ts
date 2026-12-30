import type { IdentifiedEntity } from './api';

export interface DesignThemeTokenValue extends IdentifiedEntity {
  design_theme_id: number | string;
  design_token_id: number | string;
  value: string;
}

export interface UpsertDesignThemeTokenValueInput {
  design_theme_id: number | string;
  design_token_id: number | string;
  value: string;
}
