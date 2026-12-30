import { api, endpoints } from './api-service';
import type { ApiCollection } from '../types/api';
import type { CreateTemplateInput, Template, UpdateTemplateInput } from '../types/template';

const resource = (id: Template['id']) => `${endpoints.templates}/${id}`;

export const templateService = {
  list(params: { page?: number; search?: string } = {}): Promise<ApiCollection<Template>> {
    const query = new URLSearchParams();
    if (params.page) query.set('page', String(params.page));
    if (params.search) query.set('search', params.search);
    const suffix = query.size ? `?${query.toString()}` : '';
    return api.get(`${endpoints.templates}${suffix}`);
  },
  get(id: Template['id']): Promise<{ data: Template }> {
    return api.get(resource(id));
  },
  create(input: CreateTemplateInput): Promise<{ data: Template }> {
    return api.post(endpoints.templates, input);
  },
  update(id: Template['id'], input: UpdateTemplateInput): Promise<{ data: Template }> {
    return api.put(resource(id), input);
  },
  remove(id: Template['id']): Promise<void> {
    return api.delete(resource(id));
  },
  duplicate(id: Template['id']): Promise<{ data: Template }> {
    return api.post(`${resource(id)}/duplicate`);
  },
};
