export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

export const ROUTES = {
  HOME: "/",
  DASHBOARD: "/dashboard",
  USERS: "/dashboard/users",
  CLIENTS: "/dashboard/clients",
  PROJECTS: "/dashboard/projects",
  TASKS: "/dashboard/tasks",
  MODELS: "/dashboard/models",
} as const;

export const TASK_STATUSES = ["pending", "in-progress", "completed"] as const;
export const PROJECT_STATUSES = ["active", "completed", "on-hold", "cancelled"] as const;
export const PRIORITY_LEVELS = ["low", "medium", "high", "urgent"] as const;
export const USER_ROLES = ["admin", "user", "viewer"] as const;

export const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  "in-progress": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  completed: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  active: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  "on-hold": "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
  cancelled: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
  inactive: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
  deprecated: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
};

export const PRIORITY_COLORS: Record<string, string> = {
  low: "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300",
  medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  high: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
  urgent: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
};

export const CHART_COLORS = [
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#ec4899",
  "#06b6d4",
  "#84cc16",
];

export const NAV_ITEMS = [
  { label: "Overview", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "Users", href: "/dashboard/users", icon: "Users" },
  { label: "Clients", href: "/dashboard/clients", icon: "Building2" },
  { label: "Projects", href: "/dashboard/projects", icon: "FolderKanban" },
  { label: "Tasks", href: "/dashboard/tasks", icon: "ListChecks" },
  { label: "AI Models", href: "/dashboard/models", icon: "Brain" },
] as const;
