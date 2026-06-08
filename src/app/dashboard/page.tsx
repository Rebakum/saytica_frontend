"use client";

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { DashboardCard } from "@/components/shared/dashboard-card";
import { ErrorBoundary } from "@/components/error-boundary";
import { LoadingPage } from "@/components/ui/loading";
import { useDashboardStats, useActivities } from "@/hooks";
import { Building2, FolderKanban, ListChecks, Brain } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
} from "recharts";

const STATUS_COLORS: Record<string, string> = {
  task_completed: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  project_created: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  model_updated: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
  client_added: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
  task_created: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
};

const STATUS_LABELS: Record<string, string> = {
  task_completed: "Task Completed",
  project_created: "Project Created",
  model_updated: "Model Updated",
  client_added: "Client Added",
  task_created: "Task Created",
};

const TASK_STATUS_FILLS: Record<string, string> = {
  pending: "#f59e0b",
  "in-progress": "#3b82f6",
  completed: "#10b981",
};

export default function DashboardPage() {
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: activities, isLoading: activitiesLoading } = useActivities(8);

  const tasksByStatus = (stats?.tasksByStatus ?? []).map((item) => ({
    ...item,
    fill: TASK_STATUS_FILLS[item.status] ?? "#6b7280",
  }));

  return (
    <DashboardLayout>
      <ErrorBoundary>
        <PageHeader
          title="Dashboard"
          description="Welcome back! Here's an overview of your AI evaluation system."
          breadcrumbs={[{ label: "Dashboard" }]}
        />

        {statsLoading ? (
          <LoadingPage />
        ) : (
          <>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
              <StatCard title="Total Clients" value={stats?.totalClients ?? 0} icon={Building2} description="total clients" />
              <StatCard title="Total Projects" value={stats?.totalProjects ?? 0} icon={FolderKanban} description="total projects" />
              <StatCard title="Total Tasks" value={stats?.totalTasks ?? 0} icon={ListChecks} description="total tasks" />
              <StatCard title="AI Models" value={stats?.totalModels ?? 0} icon={Brain} description="registered models" />
            </div>

            <div className="grid gap-6 lg:grid-cols-2 mb-8">
              <DashboardCard title="Monthly Activity" description="Tasks and projects over time">
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={stats?.monthlyActivity ?? []}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="month" className="text-xs" />
                      <YAxis className="text-xs" />
                      <Tooltip />
                      <Area type="monotone" dataKey="tasks" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
                      <Area type="monotone" dataKey="projects" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </DashboardCard>

              <DashboardCard title="Tasks by Status" description="Current task distribution">
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={tasksByStatus} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={4} dataKey="count">
                        {tasksByStatus.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-6 mt-4">
                  {tasksByStatus.map((item) => (
                    <div key={item.status} className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.fill }} />
                      <span className="text-sm text-muted-foreground capitalize">{item.status.replace("-", " ")} ({item.count})</span>
                    </div>
                  ))}
                </div>
              </DashboardCard>
            </div>

            <div className="grid gap-6 lg:grid-cols-2 mb-8">
              <DashboardCard title="Projects by Client" description="Project distribution across clients">
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats?.projectsByClient ?? []}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="client" className="text-xs" />
                      <YAxis className="text-xs" />
                      <Tooltip />
                      <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </DashboardCard>

              <DashboardCard title="Model Accuracy" description="AI model performance comparison">
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats?.modelAccuracy ?? []} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis type="number" domain={[0, 100]} className="text-xs" />
                      <YAxis type="category" dataKey="name" className="text-xs" width={80} />
                      <Tooltip />
                      <Bar dataKey="accuracy" fill="#06b6d4" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </DashboardCard>
            </div>

            <DashboardCard title="Recent Activities" description="Latest system activities">
              {activitiesLoading ? (
                <div className="space-y-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-12 bg-muted rounded animate-pulse" />
                  ))}
                </div>
              ) : !activities || activities.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">No recent activities</p>
              ) : (
                <div className="space-y-4">
                  {activities.map((activity) => (
                    <div key={activity.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-3">
                        <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ${STATUS_COLORS[activity.type] ?? ""}`}>
                          {STATUS_LABELS[activity.type] ?? activity.type}
                        </span>
                        <div>
                          <p className="text-sm font-medium">{activity.description}</p>
                          {activity.user && <p className="text-xs text-muted-foreground">by {activity.user}</p>}
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {new Date(activity.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </DashboardCard>
          </>
        )}
      </ErrorBoundary>
    </DashboardLayout>
  );
}
