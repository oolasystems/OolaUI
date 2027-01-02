import { api } from './api-service';
import type { ApiCollection } from '../types/api';
import type { CreatePageInput, Page, UpdatePageInput } from '../types/page';

const projectPages = (projectId: number | string) => `/api/v1/projects/${projectId}/pages`;
const resource = (id: Page['id']) => `/api/v1/pages/${id}`;

export const pageService = {
  list(projectId: number | string, params: { page?: number } = {}): Promise<ApiCollection<Page>> {
    const query = new URLSearchParams();
    if (params.page) query.set('page', String(params.page));
    return api.get(`${projectPages(projectId)}${query.size ? `?${query.toString()}` : ''}`);
  },
  get(id: Page['id']): Promise<{ data: Page }> {
    return api.get(resource(id));
  },
  create(projectId: number | string, input: CreatePageInput): Promise<{ data: Page }> {
    return api.post(projectPages(projectId), input);
  },
  update(id: Page['id'], input: UpdatePageInput): Promise<{ data: Page }> {
    return api.put(resource(id), input);
  },
  revisions(id: Page['id']): Promise<{ data: Array<{ id: number; revision_number: number; created_at: string }> }> {
    return api.get(`${resource(id)}/revisions`);
  },
  remove(id: Page['id']): Promise<void> {
    return api.delete(resource(id));
  },
};
