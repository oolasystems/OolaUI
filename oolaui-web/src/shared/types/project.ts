import type { IdentifiedEntity } from './api';

export type ProjectType = 'web' | 'mobile' | 'windows';
export type ProjectTemplateRegions = 'header' | 'left_sidebar' | 'content' | 'right_sidebar' | 'footer';

export interface Project extends IdentifiedEntity {
  name: string;
  slug: string;
  description?: string | null;
  project_type: ProjectType;
  language: string;
  framework: string;
  tech_stack: string[];
  shell_layout?: { regions: string[]; sidebar_mode?: string; container_width?: string; content_padding?: number; show_breadcrumbs?: boolean; show_page_title?: boolean } | null;
  template_id?: number | null;
  application_shell_id?: number | null;
  status: 'active' | 'archived';
}

export interface CreateProjectInput {
  name: string;
  description?: string;
  project_type: ProjectType;
  language: string;
  framework: string;
  tech_stack: string[];
  shell_layout?: { regions: string[]; sidebar_mode?: string; container_width?: string; content_padding?: number; show_breadcrumbs?: boolean; show_page_title?: boolean } | null;
  template_id?: number;
  application_shell_id?: number | null;
}

export type UpdateProjectInput = Partial<CreateProjectInput> & { status?: 'active' | 'archived' };
