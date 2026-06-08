import { apiClient } from "@/lib/api-client";
import type { User, Client, Project, Task, AIModel } from "@/types";

export const userService = {
  getAll: async () => {
    const { data } = await apiClient.get<User[]>("/users");
    return data;
  },
  getById: async (id: string) => {
    const { data } = await apiClient.get<User>(`/users/${id}`);
    return data;
  },
  create: async (userData: { name: string; email: string; role?: string }) => {
    const { data } = await apiClient.post<User>("/users", userData);
    return data;
  },
  update: async (id: string, userData: Partial<User>) => {
    const { data } = await apiClient.put<User>(`/users/${id}`, userData);
    return data;
  },
  delete: async (id: string) => {
    await apiClient.delete(`/users/${id}`);
  },
};

export const clientService = {
  getAll: async () => {
    const { data } = await apiClient.get<Client[]>("/clients");
    return data;
  },
  getById: async (id: string) => {
    const { data } = await apiClient.get<Client & { projects?: Project[] }>(`/clients/${id}`);
    return data;
  },
  create: async (clientData: { name: string; email: string }) => {
    const { data } = await apiClient.post<Client>("/clients", clientData);
    return data;
  },
  update: async (id: string, clientData: Partial<Client>) => {
    const { data } = await apiClient.put<Client>(`/clients/${id}`, clientData);
    return data;
  },
  delete: async (id: string) => {
    await apiClient.delete(`/clients/${id}`);
  },
};

export const projectService = {
  getAll: async () => {
    const { data } = await apiClient.get<(Project & { client?: Client })[]>("/projects");
    return data;
  },
  getById: async (id: string) => {
    const { data } = await apiClient.get<Project & { client?: Client; tasks?: Task[] }>(`/projects/${id}`);
    return data;
  },
  create: async (projectData: { name: string; clientId: string }) => {
    const { data } = await apiClient.post<Project>("/projects", projectData);
    return data;
  },
  update: async (id: string, projectData: Partial<Project>) => {
    const { data } = await apiClient.put<Project>(`/projects/${id}`, projectData);
    return data;
  },
  delete: async (id: string) => {
    await apiClient.delete(`/projects/${id}`);
  },
};

export const taskService = {
  getAll: async () => {
    const { data } = await apiClient.get<(Task & { project?: Project; user?: User })[]>("/tasks");
    return data;
  },
  getById: async (id: string) => {
    const { data } = await apiClient.get<Task & { project?: Project; user?: User }>(`/tasks/${id}`);
    return data;
  },
  create: async (taskData: { title: string; projectId: string; status?: string; assignedTo?: string }) => {
    const { data } = await apiClient.post<Task>("/tasks", taskData);
    return data;
  },
  update: async (id: string, taskData: Partial<Task>) => {
    const { data } = await apiClient.put<Task>(`/tasks/${id}`, taskData);
    return data;
  },
  delete: async (id: string) => {
    await apiClient.delete(`/tasks/${id}`);
  },
};

export const modelService = {
  getAll: async () => {
    const { data } = await apiClient.get<AIModel[]>("/models");
    return data;
  },
  getById: async (id: string) => {
    const { data } = await apiClient.get<AIModel>(`/models/${id}`);
    return data;
  },
  create: async (modelData: { name: string; provider: string; accuracy?: number; latencyMs: number; costPer1k?: number }) => {
    const { data } = await apiClient.post<AIModel>("/models", modelData);
    return data;
  },
  update: async (id: string, modelData: Partial<AIModel>) => {
    const { data } = await apiClient.put<AIModel>(`/models/${id}`, modelData);
    return data;
  },
  delete: async (id: string) => {
    await apiClient.delete(`/models/${id}`);
  },
};
