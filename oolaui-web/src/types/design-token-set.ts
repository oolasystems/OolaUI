import type { IdentifiedEntity } from './api';

export interface DesignTokenSet extends IdentifiedEntity {
  name: string;
  slug: string;
  description?: string | null;
  is_default?: boolean;
  tokens_count?: number;
}

export interface CreateDesignTokenSetInput {
  name: string;
  slug?: string;
  description?: string;
  is_default?: boolean;
}

export type UpdateDesignTokenSetInput = Partial<CreateDesignTokenSetInput>;
