import { api, endpoints } from './api-service';
import type { ApiCollection } from '../types/api';
import type { CreatePageInput, Page, UpdatePageInput } from '../types/page';

const resource = (id: Page['id']) => `${endpoints.pages}/${id}`;

export const pageService = {
  list(params: { page?: number; search?: string; status?: Page['status'] } = {}): Promise<ApiCollection<Page>> {
    const query = new URLSearchParams();
    if (params.page) query.set('page', String(params.page));
    if (params.search) query.set('search', params.search);
    if (params.status) query.set('status', params.status);
    const suffix = query.size ? `?${query.toString()}` : '';
    return api.get(`${endpoints.pages}${suffix}`);
  },
  get(id: Page['id']): Promise<{ data: Page }> {
    return api.get(resource(id));
  },
  create(input: CreatePageInput): Promise<{ data: Page }> {
    return api.post(endpoints.pages, input);
  },
  update(id: Page['id'], input: UpdatePageInput): Promise<{ data: Page }> {
    return api.put(resource(id), input);
  },
  remove(id: Page['id']): Promise<void> {
    return api.delete(resource(id));
  },
};
