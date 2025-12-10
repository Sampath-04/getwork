import apiClient from './client';
import { Task, CreateTaskDTO, UpdateTaskDTO, TaskFilters } from '@/types';

export const taskApi = {
  // Get all tasks for a project
  getByProject: async (projectId: string, filters?: TaskFilters): Promise<Task[]> => {
    const params = new URLSearchParams();
    if (filters?.status) params.append('status', filters.status);
    if (filters?.priority) params.append('priority', filters.priority);
    if (filters?.search) params.append('search', filters.search);

    const queryString = params.toString();
    const url = `/projects/${projectId}/tasks${queryString ? `?${queryString}` : ''}`;
    
    const response = await apiClient.get<Task[]>(url);
    return response.data;
  },

  // Get single task
  getById: async (projectId: string, taskId: string): Promise<Task> => {
    const response = await apiClient.get<Task>(`/projects/${projectId}/tasks/${taskId}`);
    return response.data;
  },

  // Create task
  create: async (projectId: string, data: CreateTaskDTO): Promise<Task> => {
    const response = await apiClient.post<Task>(`/projects/${projectId}/tasks`, data);
    return response.data;
  },

  // Update task
  update: async (projectId: string, taskId: string, data: UpdateTaskDTO): Promise<Task> => {
    const response = await apiClient.put<Task>(`/projects/${projectId}/tasks/${taskId}`, data);
    return response.data;
  },

  // Delete task
  delete: async (projectId: string, taskId: string): Promise<void> => {
    await apiClient.delete(`/projects/${projectId}/tasks/${taskId}`);
  },
};

