"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { PortalShell } from "@/components/layouts/PortalShell";
import { AdminSidebar } from "@/components/navigation/AdminSidebar";

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  const handleLogout = React.useCallback(() => {
    router.replace("/get-started/login");
  }, [router]);

  return (
    <PortalShell
      portalLabel="Admin Governance Console"
      accountName="Platform Admin"
      accountRole="Governance (Demo)"
      initials="AD"
      enableHeaderMenus
      sidebarWidth="wide"
      headerSurface="white"
      baseHref="/admin/dashboard"
      profileHref="/admin/users"
      settingsHref="/admin/audit-log"
      notificationsHref="/admin/verification-queue"
      onLogout={handleLogout}
      logoutDescription="Are you sure you want to log out of your Admin Governance Console?"
      renderSidebar={(onNavigate) => (
        <AdminSidebar onNavigate={onNavigate} onLogout={handleLogout} />
      )}
    >
      {children}
    </PortalShell>
  );
}
