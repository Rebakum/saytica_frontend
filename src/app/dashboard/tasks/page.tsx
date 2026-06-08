"use client";

import { useState, useCallback } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { PageHeader } from "@/components/shared/page-header";
import { FormModal } from "@/components/shared/form-modal";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { ErrorBoundary } from "@/components/error-boundary";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTasks, useProjects, useCreateTask, useUpdateTask, useDeleteTask } from "@/hooks";
import { Plus, Circle, CheckCircle2, Clock, Trash2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const taskSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters"),
  projectId: z.string().min(1, "Please select a project"),
});

type TaskFormData = z.infer<typeof taskSchema>;

const STATUS_CONFIG: Record<string, { label: string; icon: typeof Circle; color: string; bg: string }> = {
  pending: { label: "Pending", icon: Circle, color: "text-yellow-500", bg: "bg-yellow-500/10" },
  "in-progress": { label: "In Progress", icon: Clock, color: "text-blue-500", bg: "bg-blue-500/10" },
  completed: { label: "Completed", icon: CheckCircle2, color: "text-green-500", bg: "bg-green-500/10" },
};

const COLUMNS = ["pending", "in-progress", "completed"] as const;

export default function TasksPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  const { data: tasks = [], isLoading } = useTasks();
  const { data: projects = [] } = useProjects();
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  const form = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: { title: "", projectId: "" },
  });

  const handleDragStart = useCallback((e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData("taskId", taskId);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent, status: string) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("taskId");
    if (taskId) {
      updateTask.mutate({ id: taskId, data: { status } });
    }
  }, [updateTask]);

  const handleCreateTask = async (formData: TaskFormData) => {
    await createTask.mutateAsync({ ...formData, status: "pending" });
    setShowCreateModal(false);
    form.reset();
  };

  const handleDeleteTask = async () => {
    if (selectedTaskId) {
      await deleteTask.mutateAsync(selectedTaskId);
      setShowDeleteDialog(false);
      setSelectedTaskId(null);
    }
  };

  return (
    <DashboardLayout>
      <ErrorBoundary>
        <PageHeader
          title="Tasks"
          description="Manage and track your evaluation tasks with a Kanban board."
          breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Tasks" }]}
          actions={
            <Button onClick={() => setShowCreateModal(true)}>
              <Plus className="h-4 w-4 mr-2" />
              New Task
            </Button>
          }
        />

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COLUMNS.map((status) => (
              <div key={status} className="space-y-4">
                <div className="h-8 bg-muted rounded animate-pulse" />
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-32 bg-muted rounded-xl animate-pulse" />
                ))}
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COLUMNS.map((status) => {
              const config = STATUS_CONFIG[status];
              const columnTasks = tasks.filter((t) => t.status === status);
              const Icon = config.icon;
              return (
                <div key={status} className="space-y-4">
                  <div className="flex items-center gap-2 px-1">
                    <Icon className={`h-5 w-5 ${config.color}`} />
                    <h3 className="font-semibold text-sm">{config.label}</h3>
                    <span className="ml-auto text-xs text-muted-foreground bg-muted rounded-full px-2 py-0.5">
                      {columnTasks.length}
                    </span>
                  </div>
                  <div
                    className={`min-h-[200px] rounded-xl border-2 border-dashed p-3 space-y-3 transition-colors ${config.bg}`}
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, status)}
                  >
                    {columnTasks.map((task) => (
                      <div
                        key={task.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, task.id)}
                        className="bg-card rounded-lg border p-4 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium text-sm leading-tight">{task.title}</h4>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 shrink-0"
                            onClick={() => {
                              setSelectedTaskId(task.id);
                              setShowDeleteDialog(true);
                            }}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {task.project?.name ?? "No project"}
                        </p>
                        {task.user && (
                          <p className="text-xs text-muted-foreground mt-1">Assigned to: {task.user.name}</p>
                        )}
                      </div>
                    ))}
                    {columnTasks.length === 0 && (
                      <div className="flex items-center justify-center h-24 text-sm text-muted-foreground">
                        Drop tasks here
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <FormModal open={showCreateModal} onOpenChange={setShowCreateModal} title="Create Task" description="Create a new task for your project." maxWidth="max-w-lg">
          <form onSubmit={form.handleSubmit(handleCreateTask)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" {...form.register("title")} placeholder="Enter task title" />
              {form.formState.errors.title && <p className="text-sm text-destructive">{form.formState.errors.title.message}</p>}
            </div>
            <div className="space-y-2">
              <Label>Project</Label>
              <Select onValueChange={(value) => form.setValue("projectId", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select project" />
                </SelectTrigger>
                <SelectContent>
                  {projects.map((project) => (
                    <SelectItem key={project.id} value={project.id}>
                      {project.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setShowCreateModal(false)}>Cancel</Button>
              <Button type="submit" disabled={createTask.isPending}>
                {createTask.isPending ? "Creating..." : "Create Task"}
              </Button>
            </div>
          </form>
        </FormModal>

        <ConfirmDialog
          open={showDeleteDialog}
          onOpenChange={setShowDeleteDialog}
          title="Delete Task"
          description="Are you sure you want to delete this task? This action cannot be undone."
          onConfirm={handleDeleteTask}
          loading={deleteTask.isPending}
        />
      </ErrorBoundary>
    </DashboardLayout>
  );
}
