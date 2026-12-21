"use client";

import * as React from "react";
import { PortalShell } from "@/components/layouts/PortalShell";
import { AdminSidebar } from "@/components/navigation/AdminSidebar";

export function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <PortalShell
      portalLabel="Admin Governance Console"
      accountName="Platform Admin"
      accountRole="Governance (Demo)"
      initials="AD"
      renderSidebar={(onNavigate) => <AdminSidebar onNavigate={onNavigate} />}
    >
      {children}
    </PortalShell>
  );
}
