"use client";

import { Providers } from "@/providers";
import { ToastProvider } from "@/components/ui/toast";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <Providers><ToastProvider>{children}</ToastProvider></Providers>;
}
