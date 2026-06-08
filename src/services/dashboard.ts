import { apiClient } from "@/lib/api-client";
import type { User, Client, Project, Task, AIModel, DashboardStats, Activity } from "@/types";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

async function fetchAll() {
  const [usersRes, clientsRes, projectsRes, tasksRes, modelsRes] = await Promise.all([
    apiClient.get<User[]>("/users"),
    apiClient.get<Client[]>("/clients"),
    apiClient.get<(Project & { client?: Client })[]>("/projects"),
    apiClient.get<(Task & { project?: Project; user?: User })[]>("/tasks"),
    apiClient.get<AIModel[]>("/models"),
  ]);
  return {
    users: usersRes.data,
    clients: clientsRes.data,
    projects: projectsRes.data,
    tasks: tasksRes.data,
    models: modelsRes.data,
  };
}

function computeStats(clients: Client[], projects: Project[], tasks: Task[], models: AIModel[]): DashboardStats {
  const tasksByStatusMap: Record<string, number> = {};
  tasks.forEach((t) => {
    tasksByStatusMap[t.status] = (tasksByStatusMap[t.status] || 0) + 1;
  });
  const tasksByStatus = Object.entries(tasksByStatusMap).map(([status, count]) => ({
    status,
    count,
  }));

  const projectsByClientMap: Record<string, number> = {};
  projects.forEach((p) => {
    const clientName = p.client?.name || "Unknown";
    projectsByClientMap[clientName] = (projectsByClientMap[clientName] || 0) + 1;
  });
  const projectsByClient = Object.entries(projectsByClientMap).map(([client, count]) => ({
    client,
    count,
  }));

  const tasksByMonth: Record<string, number> = {};
  const projectsByMonth: Record<string, number> = {};
  tasks.forEach((t) => {
    const d = new Date(t.createdAt);
    const key = MONTHS[d.getMonth()];
    tasksByMonth[key] = (tasksByMonth[key] || 0) + 1;
  });
  projects.forEach((p) => {
    const d = new Date(p.createdAt);
    const key = MONTHS[d.getMonth()];
    projectsByMonth[key] = (projectsByMonth[key] || 0) + 1;
  });
  const monthlyActivity = MONTHS.map((month) => ({
    month,
    tasks: tasksByMonth[month] || 0,
    projects: projectsByMonth[month] || 0,
  }));

  const modelAccuracy = models
    .filter((m) => m.accuracy != null)
    .map((m) => ({ name: m.name, accuracy: m.accuracy! }));

  const modelLatency = models.map((m) => ({
    name: m.name,
    latency: m.latencyMs,
  }));

  return {
    totalClients: clients.length,
    totalProjects: projects.length,
    totalTasks: tasks.length,
    totalModels: models.length,
    tasksByStatus,
    projectsByClient,
    monthlyActivity,
    modelAccuracy,
    modelLatency,
  };
}

function computeActivities(tasks: Task[], projects: Project[], clients: Client[], models: AIModel[]): Activity[] {
  const activities: Activity[] = [];

  tasks.forEach((t) => {
    activities.push({
      id: `task-${t.id}`,
      type: t.status === "completed" ? "task_completed" : "task_created",
      description: t.title,
      timestamp: t.createdAt,
      user: t.user?.name,
    });
  });

  projects.forEach((p) => {
    activities.push({
      id: `project-${p.id}`,
      type: "project_created",
      description: `Project "${p.name}"`,
      timestamp: p.createdAt,
    });
  });

  clients.forEach((c) => {
    activities.push({
      id: `client-${c.id}`,
      type: "client_added",
      description: `Client "${c.name}"`,
      timestamp: c.createdAt,
    });
  });

  models.forEach((m) => {
    activities.push({
      id: `model-${m.id}`,
      type: "model_updated",
      description: `Model "${m.name}"`,
      timestamp: m.updatedAt,
    });
  });

  activities.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return activities;
}

export const dashboardService = {
  getStats: async (): Promise<DashboardStats> => {
    const { clients, projects, tasks, models } = await fetchAll();
    return computeStats(clients, projects, tasks, models);
  },

  getActivities: async (limit?: number): Promise<Activity[]> => {
    const { clients, projects, tasks, models } = await fetchAll();
    const activities = computeActivities(tasks, projects, clients, models);
    return limit ? activities.slice(0, limit) : activities;
  },
};
