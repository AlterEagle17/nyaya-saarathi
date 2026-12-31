"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { PortalShell } from "@/components/layouts/PortalShell";
import { AdminSidebar } from "@/components/navigation/AdminSidebar";

export function AdminLayout({
  children,
  adminEmail,
}: {
  children: React.ReactNode;
  adminEmail?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = React.useCallback(async () => {
    document.cookie = "ns_admin_demo=; path=/; max-age=0; SameSite=Lax";
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } finally {
      router.replace("/admin");
      router.refresh();
    }
  }, [router]);

  // Render the standalone Admin Login screen without the portal sidebar/header
  if (pathname === "/admin") {
    return <>{children}</>;
  }

  return (
    <PortalShell
      portalLabel="Admin Portal"
      accountName={adminEmail || "Platform Admin"}
      accountRole="Admin Account (Demo)"
      initials="AD"
      enableHeaderMenus
      sidebarWidth="wide"
      headerSurface="ivory"
      baseHref="/admin/dashboard"
      profileHref="/admin/users"
      settingsHref="/admin/audit-log"
      notificationsHref="/admin/verification-queue"
      onLogout={handleLogout}
      logoutDescription="Are you sure you want to log out of your Admin Portal?"
      renderSidebar={(onNavigate) => (
        <AdminSidebar onNavigate={onNavigate} onLogout={handleLogout} />
      )}
    >
      {children}
    </PortalShell>
  );
}
