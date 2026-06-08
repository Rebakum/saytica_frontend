"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import {
  Sparkles,
  Brain,
  BarChart3,
  Shield,
  Zap,
  ArrowRight,
  Building2,
  FolderKanban,
  ListChecks,
  Moon,
  Sun,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";

const features = [
  {
    icon: Brain,
    title: "AI Model Management",
    description: "Track and compare AI model performance across accuracy, latency, and cost metrics.",
    color: "from-violet-500 to-purple-600",
    shadowColor: "shadow-violet-500/20",
  },
  {
    icon: BarChart3,
    title: "Real-time Analytics",
    description: "Interactive dashboards with charts showing tasks, projects, and model performance.",
    color: "from-blue-500 to-cyan-600",
    shadowColor: "shadow-blue-500/20",
  },
  {
    icon: FolderKanban,
    title: "Project Tracking",
    description: "Organize evaluation projects with Kanban boards and status tracking.",
    color: "from-emerald-500 to-teal-600",
    shadowColor: "shadow-emerald-500/20",
  },
  {
    icon: Building2,
    title: "Client Management",
    description: "Manage clients and their associated projects in one centralized platform.",
    color: "from-orange-500 to-amber-600",
    shadowColor: "shadow-orange-500/20",
  },
  {
    icon: ListChecks,
    title: "Task Automation",
    description: "Drag-and-drop Kanban boards for efficient task management and workflow.",
    color: "from-pink-500 to-rose-600",
    shadowColor: "shadow-pink-500/20",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Role-based access control and secure data handling for enterprise teams.",
    color: "from-indigo-500 to-blue-600",
    shadowColor: "shadow-indigo-500/20",
  },
];

const stats = [
  { value: "99.9%", label: "Uptime" },
  { value: "50+", label: "AI Models" },
  { value: "10K+", label: "Evaluations" },
  { value: "24/7", label: "Monitoring" },
];

const steps = [
  { step: "01", title: "Connect", description: "Link your AI models and data sources" },
  { step: "02", title: "Evaluate", description: "Run automated performance evaluations" },
  { step: "03", title: "Optimize", description: "Get insights and optimize your models" },
];

export default function HomePage() {
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between lg:px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/25">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              Saytica
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</Link>
            <Link href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">How it Works</Link>
            <Link href="#stats" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</Link>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>
            <Link href="/dashboard">
              <Button className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-lg shadow-violet-500/25">
                Open Dashboard
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-background p-4 space-y-3">
            <Link href="#features" className="block text-sm text-muted-foreground hover:text-foreground" onClick={() => setMobileMenuOpen(false)}>Features</Link>
            <Link href="#how-it-works" className="block text-sm text-muted-foreground hover:text-foreground" onClick={() => setMobileMenuOpen(false)}>How it Works</Link>
            <Link href="/dashboard" className="block">
              <Button className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white">
                Open Dashboard <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-50/50 to-transparent dark:from-violet-950/20 dark:to-transparent" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-violet-600/20 to-indigo-600/20 blur-3xl rounded-full" />

        <div className="relative mx-auto max-w-7xl px-4 py-24 lg:px-6 lg:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border bg-background/50 backdrop-blur px-4 py-1.5 text-sm mb-6">
              <Zap className="h-3.5 w-3.5 text-violet-600" />
              <span className="text-muted-foreground">AI-Powered Evaluation Platform</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                Evaluate AI Models
              </span>
              <br />
              <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                With Precision
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              Monitor, benchmark, and optimize your AI models with real-time analytics.
              Track performance across accuracy, latency, and cost metrics in one unified dashboard.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/dashboard">
                <Button size="lg" className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-lg shadow-violet-500/25 h-12 px-8 text-base">
                  Get Started Free
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
              <Link href="#features">
                <Button size="lg" variant="outline" className="h-12 px-8 text-base">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>

          {/* Dashboard Preview Card */}
          <div className="mt-16 lg:mt-20 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600/10 to-indigo-600/10 blur-2xl rounded-3xl" />
            <Card className="relative border bg-card/50 backdrop-blur-xl shadow-2xl shadow-violet-500/10 rounded-2xl overflow-hidden">
              <CardContent className="p-0">
                <div className="flex items-center gap-2 px-4 py-3 border-b bg-muted/30">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-red-400" />
                    <div className="h-3 w-3 rounded-full bg-yellow-400" />
                    <div className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <div className="flex-1 text-center text-xs text-muted-foreground">saytica.dev/dashboard</div>
                </div>
                <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: "Total Clients", value: "24", icon: Building2, color: "text-violet-600" },
                    { label: "Active Projects", value: "58", icon: FolderKanban, color: "text-blue-600" },
                    { label: "Tasks Tracked", value: "342", icon: ListChecks, color: "text-emerald-600" },
                    { label: "AI Models", value: "8", icon: Brain, color: "text-orange-600" },
                  ].map((item) => (
                    <div key={item.label} className="rounded-xl border bg-background/50 p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-muted-foreground">{item.label}</span>
                        <item.icon className={`h-4 w-4 ${item.color}`} />
                      </div>
                      <p className="text-2xl font-bold">{item.value}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="border-y bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Everything you need to evaluate AI
            </h2>
            <p className="text-muted-foreground text-lg">
              A comprehensive platform built for ML teams to track, benchmark, and improve their models.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border bg-card">
                <CardContent className="p-6">
                  <div className={`inline-flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br ${feature.color} text-white shadow-lg ${feature.shadowColor} mb-4 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 lg:py-28 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              How it works
            </h2>
            <p className="text-muted-foreground text-lg">
              Get started in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={step.step} className="relative">
                <div className="text-6xl font-bold bg-gradient-to-b from-foreground/10 to-transparent bg-clip-text text-transparent absolute -top-4 left-0">
                  {step.step}
                </div>
                <div className="relative pt-12 pb-6 px-6">
                  <h3 className="font-semibold text-xl mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 right-0 w-1/3 h-px bg-gradient-to-r from-border to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-violet-600 to-indigo-700 text-white">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjA1Ij48cGF0aCBkPSJNMzYgMzRoLTJ2LTRoMnYtMmgtNHY2aDJ2Mmg0di0yem0wLTR2Mmgydi0yaC0yek0yMCAyMGgtMnYtMmg0djJoLTJ6bTAtNHYyaDJ2LTJoLTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
            <CardContent className="relative p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to optimize your AI?
              </h2>
              <p className="text-white/80 text-lg max-w-xl mx-auto mb-8">
                Join teams using Saytica to track, evaluate, and improve their AI model performance.
              </p>
              <Link href="/dashboard">
                <Button size="lg" className="bg-white text-violet-700 hover:bg-white/90 shadow-xl h-12 px-8 text-base font-semibold">
                  Start Evaluating
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background">
        <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-3">
                <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/25">
                  <Sparkles className="h-4 w-4" />
                </div>
                <span className="font-bold text-lg bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                  Saytica
                </span>
              </Link>
              <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
                AI Evaluation Dashboard — Monitor, manage, and optimize your AI models with real-time analytics and comprehensive performance tracking.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-3">Product</h4>
              <ul className="space-y-2">
                <li><Link href="/dashboard/models" className="text-sm text-muted-foreground hover:text-foreground transition-colors">AI Models</Link></li>
                <li><Link href="/dashboard/projects" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Projects</Link></li>
                <li><Link href="/dashboard/tasks" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Tasks</Link></li>
                <li><Link href="/dashboard/clients" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Clients</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-3">Company</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Documentation</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} Saytica. All rights reserved.</p>
            <p className="text-xs text-muted-foreground">Built with Next.js, TypeScript & Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
