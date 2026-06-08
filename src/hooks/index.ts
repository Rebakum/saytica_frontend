"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  userService,
  clientService,
  projectService,
  taskService,
  modelService,
} from "@/services";
import { dashboardService } from "@/services/dashboard";
import { useToast } from "@/components/ui/toast";
import type {
  User,
  Client,
  Project,
  Task,
  AIModel,
  DashboardStats,
  Activity,
} from "@/types";

export function useDashboardStats() {
  return useQuery<DashboardStats>({
    queryKey: ["dashboard-stats"],
    queryFn: () => dashboardService.getStats(),
    refetchInterval: 60000,
  });
}

export function useActivities(limit?: number) {
  return useQuery<Activity[]>({
    queryKey: ["activities", limit],
    queryFn: () => dashboardService.getActivities(limit),
  });
}

export function useUsers() {
  return useQuery<User[]>({
    queryKey: ["users"],
    queryFn: () => userService.getAll(),
  });
}

export function useUser(id: string) {
  return useQuery<User>({
    queryKey: ["user", id],
    queryFn: () => userService.getById(id),
    enabled: !!id,
  });
}

export function useCreateUser() {
  const queryClient = useQueryClient();
  const { addToast } = useToast();

  return useMutation({
    mutationFn: (data: { name: string; email: string; role?: string }) => userService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      addToast({ title: "User created successfully", variant: "success" });
    },
    onError: () => {
      addToast({ title: "Failed to create user", variant: "destructive" });
    },
  });
}

export function useUpdateUser() {
  const queryClient = useQueryClient();
  const { addToast } = useToast();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<User> }) => userService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      addToast({ title: "User updated successfully", variant: "success" });
    },
    onError: () => {
      addToast({ title: "Failed to update user", variant: "destructive" });
    },
  });
}

export function useDeleteUser() {
  const queryClient = useQueryClient();
  const { addToast } = useToast();

  return useMutation({
    mutationFn: (id: string) => userService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      addToast({ title: "User deleted successfully", variant: "success" });
    },
    onError: () => {
      addToast({ title: "Failed to delete user", variant: "destructive" });
    },
  });
}

export function useClients() {
  return useQuery<Client[]>({
    queryKey: ["clients"],
    queryFn: () => clientService.getAll(),
  });
}

export function useClient(id: string) {
  return useQuery({
    queryKey: ["client", id],
    queryFn: () => clientService.getById(id),
    enabled: !!id,
  });
}

export function useCreateClient() {
  const queryClient = useQueryClient();
  const { addToast } = useToast();

  return useMutation({
    mutationFn: (data: { name: string; email: string }) => clientService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["clients"] });
      addToast({ title: "Client created successfully", variant: "success" });
    },
    onError: () => {
      addToast({ title: "Failed to create client", variant: "destructive" });
    },
  });
}

export function useDeleteClient() {
  const queryClient = useQueryClient();
  const { addToast } = useToast();

  return useMutation({
    mutationFn: (id: string) => clientService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["clients"] });
      addToast({ title: "Client deleted successfully", variant: "success" });
    },
    onError: () => {
      addToast({ title: "Failed to delete client", variant: "destructive" });
    },
  });
}

export function useProjects() {
  return useQuery<(Project & { client?: Client })[]>({
    queryKey: ["projects"],
    queryFn: () => projectService.getAll(),
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();
  const { addToast } = useToast();

  return useMutation({
    mutationFn: (data: { name: string; clientId: string }) => projectService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      addToast({ title: "Project created successfully", variant: "success" });
    },
    onError: () => {
      addToast({ title: "Failed to create project", variant: "destructive" });
    },
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();
  const { addToast } = useToast();

  return useMutation({
    mutationFn: (id: string) => projectService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      addToast({ title: "Project deleted successfully", variant: "success" });
    },
    onError: () => {
      addToast({ title: "Failed to delete project", variant: "destructive" });
    },
  });
}

export function useTasks() {
  return useQuery<(Task & { project?: Project; user?: User })[]>({
    queryKey: ["tasks"],
    queryFn: () => taskService.getAll(),
  });
}

export function useCreateTask() {
  const queryClient = useQueryClient();
  const { addToast } = useToast();

  return useMutation({
    mutationFn: (data: { title: string; projectId: string; status?: string; assignedTo?: string }) =>
      taskService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      addToast({ title: "Task created successfully", variant: "success" });
    },
    onError: () => {
      addToast({ title: "Failed to create task", variant: "destructive" });
    },
  });
}

export function useUpdateTask() {
  const queryClient = useQueryClient();
  const { addToast } = useToast();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Task> }) => taskService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      addToast({ title: "Task updated successfully", variant: "success" });
    },
    onError: () => {
      addToast({ title: "Failed to update task", variant: "destructive" });
    },
  });
}

export function useDeleteTask() {
  const queryClient = useQueryClient();
  const { addToast } = useToast();

  return useMutation({
    mutationFn: (id: string) => taskService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      addToast({ title: "Task deleted successfully", variant: "success" });
    },
    onError: () => {
      addToast({ title: "Failed to delete task", variant: "destructive" });
    },
  });
}

export function useModels() {
  return useQuery<AIModel[]>({
    queryKey: ["models"],
    queryFn: () => modelService.getAll(),
  });
}

export function useCreateModel() {
  const queryClient = useQueryClient();
  const { addToast } = useToast();

  return useMutation({
    mutationFn: (data: { name: string; provider: string; accuracy?: number; latencyMs: number; costPer1k?: number }) =>
      modelService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["models"] });
      addToast({ title: "Model created successfully", variant: "success" });
    },
    onError: () => {
      addToast({ title: "Failed to create model", variant: "destructive" });
    },
  });
}

export function useDeleteModel() {
  const queryClient = useQueryClient();
  const { addToast } = useToast();

  return useMutation({
    mutationFn: (id: string) => modelService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["models"] });
      addToast({ title: "Model deleted successfully", variant: "success" });
    },
    onError: () => {
      addToast({ title: "Failed to delete model", variant: "destructive" });
    },
  });
}
