import type { IdentifiedEntity } from './api';

export type PageStatus = 'draft' | 'published' | 'archived';

export interface PageBlock {
  id: string;
  type: string;
  text?: string;
  body?: string;
  settings?: Record<string, unknown>;
}

export interface Page extends IdentifiedEntity {
  title: string;
  slug: string;
  description?: string | null;
  status: PageStatus;
  template_id?: number | string | null;
  content?: PageBlock[] | Record<string, unknown>;
  published_at?: string | null;
}

export interface CreatePageInput {
  title: string;
  slug?: string;
  description?: string;
  template_id?: number | string;
  content?: Page['content'];
  status?: PageStatus;
}

export type UpdatePageInput = Partial<CreatePageInput>;
