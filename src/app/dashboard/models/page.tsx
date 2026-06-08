"use client";

import { useMemo } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { PageHeader } from "@/components/shared/page-header";
import { DataTable, type Column } from "@/components/shared/data-table";
import { StatCard } from "@/components/shared/stat-card";
import { DashboardCard } from "@/components/shared/dashboard-card";
import { FormModal } from "@/components/shared/form-modal";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { ErrorBoundary } from "@/components/error-boundary";
import { LoadingPage } from "@/components/ui/loading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useModels, useCreateModel, useDeleteModel } from "@/hooks";
import { Plus, Trash2, Brain, Zap, DollarSign, Activity } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
} from "recharts";
import { useState } from "react";

const modelSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  provider: z.string().min(2, "Provider is required"),
  latencyMs: z.number().min(0, "Latency must be positive"),
  accuracy: z.number().min(0).max(100).optional(),
  costPer1k: z.number().min(0).optional(),
});

type ModelFormData = z.infer<typeof modelSchema>;

export default function ModelsPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedModelId, setSelectedModelId] = useState<string | null>(null);

  const { data: models = [], isLoading } = useModels();
  const createModel = useCreateModel();
  const deleteModel = useDeleteModel();

  const form = useForm<ModelFormData>({
    resolver: zodResolver(modelSchema),
    defaultValues: { name: "", provider: "", latencyMs: 0, accuracy: undefined, costPer1k: undefined },
  });

  const accuracyData = useMemo(() => models.filter((m) => m.accuracy != null).map((m) => ({ name: m.name, accuracy: m.accuracy! })), [models]);
  const latencyData = useMemo(() => models.map((m) => ({ name: m.name, latency: m.latencyMs })), [models]);
  const costData = useMemo(() => models.filter((m) => m.costPer1k != null).map((m) => ({ name: m.name, cost: m.costPer1k! })), [models]);
  const radarData = useMemo(
    () => models.filter((m) => m.accuracy != null).map((m) => ({
      name: m.name,
      accuracy: m.accuracy!,
      speed: Math.max(0, 100 - m.latencyMs),
    })),
    [models]
  );

  const activeModels = models.filter((m) => m.accuracy != null);
  const avgAccuracy = activeModels.length > 0 ? activeModels.reduce((a, m) => a + (m.accuracy ?? 0), 0) / activeModels.length : 0;
  const avgLatency = models.length > 0 ? models.reduce((a, m) => a + m.latencyMs, 0) / models.length : 0;

  const columns: Column<Record<string, unknown>>[] = [
    {
      header: "Model",
      accessorKey: "name",
      cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-primary/10">
            <Brain className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="font-medium">{String(row.name)}</p>
            <p className="text-xs text-muted-foreground">{String(row.provider)}</p>
          </div>
        </div>
      ),
    },
    {
      header: "Accuracy",
      accessorKey: "accuracy",
      cell: (row) => {
        const val = row.accuracy as number | undefined | null;
        return val != null ? (
          <div className="flex items-center gap-2">
            <div className="h-2 w-16 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-green-500 rounded-full" style={{ width: `${val}%` }} />
            </div>
            <span className="text-sm font-medium">{val}%</span>
          </div>
        ) : <span className="text-muted-foreground">—</span>;
      },
    },
    {
      header: "Latency",
      accessorKey: "latencyMs",
      cell: (row) => <span className="text-sm">{String(row.latencyMs)}ms</span>,
    },
    {
      header: "Cost/1K",
      accessorKey: "costPer1k",
      cell: (row) => {
        const val = row.costPer1k as number | undefined | null;
        return val != null ? <span className="text-sm">${val.toFixed(4)}</span> : <span className="text-muted-foreground">—</span>;
      },
    },
    {
      header: "Actions",
      accessorKey: "id",
      cell: (row) => (
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-destructive hover:text-destructive"
          onClick={() => {
            setSelectedModelId(String(row.id));
            setShowDeleteDialog(true);
          }}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      ),
    },
  ];

  const handleCreateModel = async (formData: ModelFormData) => {
    await createModel.mutateAsync(formData);
    setShowCreateModal(false);
    form.reset();
  };

  const handleDeleteModel = async () => {
    if (selectedModelId) {
      await deleteModel.mutateAsync(selectedModelId);
      setShowDeleteDialog(false);
      setSelectedModelId(null);
    }
  };

  return (
    <DashboardLayout>
      <ErrorBoundary>
        <PageHeader
          title="AI Models"
          description="Monitor and manage your AI model performance."
          breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "AI Models" }]}
          actions={
            <Button onClick={() => setShowCreateModal(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Model
            </Button>
          }
        />

        {isLoading ? (
          <LoadingPage />
        ) : (
          <>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
              <StatCard title="Total Models" value={models.length} icon={Brain} />
              <StatCard title="Avg. Accuracy" value={`${avgAccuracy.toFixed(1)}%`} icon={Activity} />
              <StatCard title="Avg. Latency" value={`${Math.round(avgLatency)}ms`} icon={Zap} />
              <StatCard title="With Cost Data" value={costData.length} icon={DollarSign} />
            </div>

            <div className="grid gap-6 lg:grid-cols-2 mb-8">
              <DashboardCard title="Model Accuracy" description="Performance comparison">
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={accuracyData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="name" className="text-xs" />
                      <YAxis domain={[0, 100]} className="text-xs" />
                      <Tooltip />
                      <Bar dataKey="accuracy" fill="#10b981" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </DashboardCard>

              <DashboardCard title="Latency Comparison" description="Response time in milliseconds">
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={latencyData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="name" className="text-xs" />
                      <YAxis className="text-xs" />
                      <Tooltip />
                      <Bar dataKey="latency" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </DashboardCard>
            </div>

            <div className="grid gap-6 lg:grid-cols-2 mb-8">
              <DashboardCard title="Cost Comparison" description="Cost per 1K tokens (USD)">
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={costData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="name" className="text-xs" />
                      <YAxis className="text-xs" />
                      <Tooltip formatter={(value) => `$${Number(value).toFixed(4)}`} />
                      <Bar dataKey="cost" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </DashboardCard>

              <DashboardCard title="Performance Radar" description="Multi-dimensional comparison">
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid className="stroke-muted" />
                      <PolarAngleAxis dataKey="name" className="text-xs" />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} className="text-xs" />
                      <Radar name="Accuracy" dataKey="accuracy" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
                      <Radar name="Speed" dataKey="speed" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
                      <Legend />
                      <Tooltip />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </DashboardCard>
            </div>
          </>
        )}

        <DataTable
          columns={columns}
          data={models as unknown as Record<string, unknown>[]}
          loading={isLoading}
          emptyTitle="No models found"
          emptyDescription="Get started by adding your first AI model."
        />

        <FormModal open={showCreateModal} onOpenChange={setShowCreateModal} title="Add Model" description="Register a new AI model." maxWidth="max-w-xl">
          <form onSubmit={form.handleSubmit(handleCreateModel)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Model Name</Label>
                <Input id="name" {...form.register("name")} placeholder="e.g., GPT-4" />
                {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="provider">Provider</Label>
                <Input id="provider" {...form.register("provider")} placeholder="e.g., OpenAI" />
                {form.formState.errors.provider && <p className="text-sm text-destructive">{form.formState.errors.provider.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="latencyMs">Latency (ms)</Label>
                <Input id="latencyMs" type="number" {...form.register("latencyMs", { valueAsNumber: true })} />
                {form.formState.errors.latencyMs && <p className="text-sm text-destructive">{form.formState.errors.latencyMs.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="accuracy">Accuracy (%)</Label>
                <Input id="accuracy" type="number" step="0.1" {...form.register("accuracy", { valueAsNumber: true })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="costPer1k">Cost/1K tokens ($)</Label>
                <Input id="costPer1k" type="number" step="0.001" {...form.register("costPer1k", { valueAsNumber: true })} />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setShowCreateModal(false)}>Cancel</Button>
              <Button type="submit" disabled={createModel.isPending}>
                {createModel.isPending ? "Adding..." : "Add Model"}
              </Button>
            </div>
          </form>
        </FormModal>

        <ConfirmDialog
          open={showDeleteDialog}
          onOpenChange={setShowDeleteDialog}
          title="Delete Model"
          description="Are you sure you want to remove this model? Historical data will be preserved."
          onConfirm={handleDeleteModel}
          loading={deleteModel.isPending}
        />
      </ErrorBoundary>
    </DashboardLayout>
  );
}
