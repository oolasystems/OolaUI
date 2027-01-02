import { api } from './api-service';
import type { ApiCollection } from '../types/api';
import type { CreateProjectInput, Project, UpdateProjectInput } from '../types/project';
import type { Page } from '../types/page';

export const projectService = {
  list(params: { page?: number; search?: string; status?: string } = {}): Promise<ApiCollection<Project>> {
    const query = new URLSearchParams({ page: String(params.page ?? 1) });
    if (params.search) query.set('q', params.search);
    if (params.status && params.status !== 'all') query.set('status', params.status);
    return api.get(`/api/v1/projects?${query.toString()}`);
  },
  create(input: CreateProjectInput): Promise<{ message: string; data: Project }> {
    return api.post('/api/v1/projects', input);
  },
  get(id: Project['id']): Promise<{ data: Project }> {
    return api.get(`/api/v1/projects/${id}`);
  },
  update(id: Project['id'], input: UpdateProjectInput): Promise<{ data: Project }> {
    return api.put(`/api/v1/projects/${id}`, input);
  },
  remove(id: Project['id']): Promise<void> {
    return api.delete(`/api/v1/projects/${id}`);
  },
  pages(id: Project['id'], page = 1): Promise<ApiCollection<Page>> {
    return api.get(`/api/v1/projects/${id}/pages?page=${page}`);
  },
};
