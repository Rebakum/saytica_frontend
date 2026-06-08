"use client";

import { useState, useMemo } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { PageHeader } from "@/components/shared/page-header";
import { DataTable, type Column } from "@/components/shared/data-table";
import { SearchInput } from "@/components/shared/search-input";
import { FormModal } from "@/components/shared/form-modal";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { ErrorBoundary } from "@/components/error-boundary";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useProjects, useClients, useCreateProject, useDeleteProject } from "@/hooks";
import { Plus, Trash2, Eye, FolderKanban } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const projectSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  clientId: z.string().min(1, "Please select a client"),
});

type ProjectFormData = z.infer<typeof projectSchema>;

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const { data: projects = [], isLoading } = useProjects();
  const { data: clients = [] } = useClients();
  const createProject = useCreateProject();
  const deleteProject = useDeleteProject();

  const form = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: { name: "", clientId: "" },
  });

  const filteredProjects = useMemo(() => {
    if (!search) return projects;
    const q = search.toLowerCase();
    return projects.filter((p) => p.name.toLowerCase().includes(q) || p.client?.name?.toLowerCase().includes(q));
  }, [projects, search]);

  const columns: Column<Record<string, unknown>>[] = [
    {
      header: "Project",
      accessorKey: "name",
      cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-primary/10">
            <FolderKanban className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="font-medium">{String(row.name)}</p>
          </div>
        </div>
      ),
    },
    {
      header: "Client",
      accessorKey: "client",
      cell: (row) => {
        const client = row.client as { name?: string } | undefined;
        return <span>{client?.name ?? "—"}</span>;
      },
    },
    {
      header: "Tasks",
      accessorKey: "tasks",
      cell: (row) => {
        const tasks = row.tasks as unknown[] | undefined;
        return <span className="text-sm font-medium">{tasks?.length ?? 0}</span>;
      },
    },
    {
      header: "Created",
      accessorKey: "createdAt",
      cell: (row) => <span>{new Date(String(row.createdAt)).toLocaleDateString()}</span>,
    },
    {
      header: "Actions",
      accessorKey: "id",
      cell: (row) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-destructive hover:text-destructive"
            onClick={() => {
              setSelectedProjectId(String(row.id));
              setShowDeleteDialog(true);
            }}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  const handleCreateProject = async (formData: ProjectFormData) => {
    await createProject.mutateAsync(formData);
    setShowCreateModal(false);
    form.reset();
  };

  const handleDeleteProject = async () => {
    if (selectedProjectId) {
      await deleteProject.mutateAsync(selectedProjectId);
      setShowDeleteDialog(false);
      setSelectedProjectId(null);
    }
  };

  return (
    <DashboardLayout>
      <ErrorBoundary>
        <PageHeader
          title="Projects"
          description="Manage your AI evaluation projects."
          breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Projects" }]}
          actions={
            <Button onClick={() => setShowCreateModal(true)}>
              <Plus className="h-4 w-4 mr-2" />
              New Project
            </Button>
          }
        />

        <div className="mb-6">
          <SearchInput value={search} onChange={setSearch} placeholder="Search projects..." className="max-w-sm" />
        </div>

        <DataTable
          columns={columns}
          data={filteredProjects as unknown as Record<string, unknown>[]}
          loading={isLoading}
          emptyTitle="No projects found"
          emptyDescription="Get started by creating your first project."
        />

        <FormModal open={showCreateModal} onOpenChange={setShowCreateModal} title="Create Project" description="Create a new AI evaluation project." maxWidth="max-w-lg">
          <form onSubmit={form.handleSubmit(handleCreateProject)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Project Name</Label>
              <Input id="name" {...form.register("name")} placeholder="Enter project name" />
              {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
            </div>
            <div className="space-y-2">
              <Label>Client</Label>
              <Select onValueChange={(value) => form.setValue("clientId", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select client" />
                </SelectTrigger>
                <SelectContent>
                  {clients.map((client) => (
                    <SelectItem key={client.id} value={client.id}>
                      {client.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setShowCreateModal(false)}>Cancel</Button>
              <Button type="submit" disabled={createProject.isPending}>
                {createProject.isPending ? "Creating..." : "Create Project"}
              </Button>
            </div>
          </form>
        </FormModal>

        <ConfirmDialog
          open={showDeleteDialog}
          onOpenChange={setShowDeleteDialog}
          title="Delete Project"
          description="Are you sure you want to delete this project? All associated tasks will also be removed."
          onConfirm={handleDeleteProject}
          loading={deleteProject.isPending}
        />
      </ErrorBoundary>
    </DashboardLayout>
  );
}
