export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  name: string;
  clientId: string;
  client?: Client;
  tasks?: Task[];
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  title: string;
  status: string;
  projectId: string;
  project?: Project;
  assignedTo?: string;
  user?: User;
  createdAt: string;
  updatedAt: string;
}

export interface AIModel {
  id: string;
  name: string;
  provider: string;
  accuracy?: number;
  latencyMs: number;
  costPer1k?: number;
  evaluatedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  totalClients: number;
  totalProjects: number;
  totalTasks: number;
  totalModels: number;
  tasksByStatus: { status: string; count: number }[];
  projectsByClient: { client: string; count: number }[];
  monthlyActivity: { month: string; tasks: number; projects: number }[];
  modelAccuracy: { name: string; accuracy: number }[];
  modelLatency: { name: string; latency: number }[];
}

export interface Activity {
  id: string;
  type: "task_created" | "task_completed" | "project_created" | "client_added" | "model_updated";
  description: string;
  timestamp: string;
  user?: string;
}
