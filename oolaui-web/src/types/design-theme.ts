import type { IdentifiedEntity } from './api';

export type DesignThemeMode = 'light' | 'dark' | 'custom';

export interface DesignTheme extends IdentifiedEntity {
  design_token_set_id: number | string;
  name: string;
  slug: string;
  mode: DesignThemeMode;
  description?: string | null;
  is_default?: boolean;
}

export interface CreateDesignThemeInput {
  design_token_set_id: number | string;
  name: string;
  slug?: string;
  mode: DesignThemeMode;
  description?: string;
}

export type UpdateDesignThemeInput = Partial<CreateDesignThemeInput>;
