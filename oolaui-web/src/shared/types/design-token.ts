import type { IdentifiedEntity } from './api';

export type DesignTokenLayer = 'primitive' | 'semantic' | 'component';
export type DesignTokenValueType = 'color' | 'spacing' | 'radius' | 'font_size' | 'string' | 'number' | 'shadow' | 'typography';

export interface DesignToken extends IdentifiedEntity {
  design_token_set_id: number | string;
  design_token_group_id?: number | string | null;
  key: string;
  label: string;
  layer: DesignTokenLayer;
  type: DesignTokenValueType;
  value: string;
  description?: string | null;
}

export interface CreateDesignTokenInput {
  design_token_set_id: number | string;
  design_token_group_id?: number | string;
  key: string;
  label: string;
  layer: DesignTokenLayer;
  type: DesignTokenValueType;
  value: string;
  description?: string;
}

export type UpdateDesignTokenInput = Partial<CreateDesignTokenInput>;
