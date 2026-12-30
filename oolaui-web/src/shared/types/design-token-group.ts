import type { IdentifiedEntity } from './api';

export interface DesignTokenGroup extends IdentifiedEntity {
  design_token_set_id: number | string;
  name: string;
  slug: string;
  description?: string | null;
  sort_order?: number;
}

export interface CreateDesignTokenGroupInput {
  design_token_set_id: number | string;
  name: string;
  slug?: string;
  description?: string;
  sort_order?: number;
}

export type UpdateDesignTokenGroupInput = Partial<CreateDesignTokenGroupInput>;
