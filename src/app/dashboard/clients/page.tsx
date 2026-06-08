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
import { useClients, useCreateClient, useDeleteClient } from "@/hooks";
import { Plus, Trash2, Eye, Building2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const clientSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
});

type ClientFormData = z.infer<typeof clientSchema>;

export default function ClientsPage() {
  const [search, setSearch] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);

  const { data: clients = [], isLoading } = useClients();
  const createClient = useCreateClient();
  const deleteClient = useDeleteClient();

  const form = useForm<ClientFormData>({
    resolver: zodResolver(clientSchema),
    defaultValues: { name: "", email: "" },
  });

  const filteredClients = useMemo(() => {
    if (!search) return clients;
    const q = search.toLowerCase();
    return clients.filter((c) => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q));
  }, [clients, search]);

  const columns: Column<Record<string, unknown>>[] = [
    {
      header: "Client",
      accessorKey: "name",
      cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-primary/10">
            <Building2 className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="font-medium">{String(row.name)}</p>
            <p className="text-xs text-muted-foreground">{String(row.email)}</p>
          </div>
        </div>
      ),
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
              setSelectedClientId(String(row.id));
              setShowDeleteDialog(true);
            }}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  const handleCreateClient = async (formData: ClientFormData) => {
    await createClient.mutateAsync(formData);
    setShowCreateModal(false);
    form.reset();
  };

  const handleDeleteClient = async () => {
    if (selectedClientId) {
      await deleteClient.mutateAsync(selectedClientId);
      setShowDeleteDialog(false);
      setSelectedClientId(null);
    }
  };

  return (
    <DashboardLayout>
      <ErrorBoundary>
        <PageHeader
          title="Clients"
          description="Manage your clients and their information."
          breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Clients" }]}
          actions={
            <Button onClick={() => setShowCreateModal(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Client
            </Button>
          }
        />

        <div className="mb-6">
          <SearchInput value={search} onChange={setSearch} placeholder="Search clients..." className="max-w-sm" />
        </div>

        <DataTable
          columns={columns}
          data={filteredClients as unknown as Record<string, unknown>[]}
          loading={isLoading}
          emptyTitle="No clients found"
          emptyDescription="Get started by adding your first client."
        />

        <FormModal open={showCreateModal} onOpenChange={setShowCreateModal} title="Add Client" description="Add a new client to your organization.">
          <form onSubmit={form.handleSubmit(handleCreateClient)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" {...form.register("name")} placeholder="Contact name" />
              {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" {...form.register("email")} placeholder="Contact email" />
              {form.formState.errors.email && <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>}
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setShowCreateModal(false)}>Cancel</Button>
              <Button type="submit" disabled={createClient.isPending}>
                {createClient.isPending ? "Adding..." : "Add Client"}
              </Button>
            </div>
          </form>
        </FormModal>

        <ConfirmDialog
          open={showDeleteDialog}
          onOpenChange={setShowDeleteDialog}
          title="Delete Client"
          description="Are you sure you want to delete this client? All associated projects will also be affected."
          onConfirm={handleDeleteClient}
          loading={deleteClient.isPending}
        />
      </ErrorBoundary>
    </DashboardLayout>
  );
}
