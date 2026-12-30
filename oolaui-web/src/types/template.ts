import type { IdentifiedEntity } from './api';

export type TemplateRegion = 'header' | 'left_sidebar' | 'content' | 'right_sidebar' | 'footer';

export interface Template extends IdentifiedEntity {
  name: string;
  slug: string;
  category?: string | null;
  description?: string | null;
  regions: TemplateRegion[];
  is_system?: boolean;
  status?: 'draft' | 'published' | 'archived';
}

export interface CreateTemplateInput {
  name: string;
  slug?: string;
  category?: string;
  description?: string;
  regions: TemplateRegion[];
}

export type UpdateTemplateInput = Partial<CreateTemplateInput> & {
  status?: Template['status'];
};
