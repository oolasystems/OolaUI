import type { IdentifiedEntity } from './api';

export type PageRegion = 'header' | 'left_sidebar' | 'content' | 'right_sidebar' | 'footer';

export interface PageComponentDocument {
  id: string | number;
  type: string;
  name?: string;
  text?: string;
  [key: string]: unknown;
}

export interface PageDocument {
  schema_version: 1;
  regions: PageRegion[];
  components: PageComponentDocument[];
  [key: string]: unknown;
}

export interface Page extends IdentifiedEntity {
  project_id: number;
  name: string;
  slug: string;
  description?: string | null;
  template_id?: number | null;
  content: PageDocument;
  created_by?: number | null;
}

export interface CreatePageInput {
  name: string;
  slug: string;
  description?: string | null;
  template_id?: number | null;
  content: PageDocument;
}

export type UpdatePageInput = Partial<CreatePageInput>;
