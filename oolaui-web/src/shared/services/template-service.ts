import { api, endpoints } from './api-service';
import type { Template, TemplateRegion, CreateTemplateInput, UpdateTemplateInput } from '../types/template';

interface TemplateRecord {
  id: number;
  name: string;
  slug: string;
  category?: string | null;
  description?: string | null;
  layout?: { regions?: TemplateRegion[] } | null;
  is_system?: boolean;
  is_active?: boolean;
}

const resource = (id: Template['id']) => `${endpoints.templates}/${id}`;

const normalize = (record: TemplateRecord): Template => ({
  id: record.id,
  name: record.name,
  slug: record.slug,
  category: record.category,
  description: record.description,
  regions: record.layout?.regions ?? ['header', 'left_sidebar', 'content', 'footer'],
  is_system: record.is_system,
  is_active: record.is_active,
});

export const templateService = {
  async list(params: { search?: string } = {}): Promise<{ data: Template[] }> {
    const query = new URLSearchParams();
    if (params.search) query.set('q', params.search);

    const suffix = query.size ? `?${query.toString()}` : '';
    const response = await api.get<{ data: TemplateRecord[] }>(`${endpoints.templates}${suffix}`);

    return { data: response.data.map(normalize) };
  },

  async get(id: Template['id']): Promise<{ data: Template }> {
    const response = await api.get<{ data: TemplateRecord }>(resource(id));
    return { data: normalize(response.data) };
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
