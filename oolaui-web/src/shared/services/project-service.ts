import { api } from './api-service';
import type { ApiCollection } from '../types/api';
import type { CreateProjectInput, Project } from '../types/project';

export const projectService = {
  list(): Promise<ApiCollection<Project>> {
    return api.get('/api/v1/projects');
  },
  create(input: CreateProjectInput): Promise<{ message: string; data: Project }> {
    return api.post('/api/v1/projects', input);
  },
  get(id: Project['id']): Promise<{ data: Project }> {
    return api.get(`/api/v1/projects/${id}`);
  },
  update(id: Project['id'], input: Partial<CreateProjectInput>): Promise<{ data: Project }> {
    return api.put(`/api/v1/projects/${id}`, input);
  },
  remove(id: Project['id']): Promise<void> {
    return api.delete(`/api/v1/projects/${id}`);
  },
};
