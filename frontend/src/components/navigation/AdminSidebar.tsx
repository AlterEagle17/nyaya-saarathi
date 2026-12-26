"use client";

import {
  Activity,
  BadgeCheck,
  LayoutDashboard,
  ScrollText,
  Users,
} from "lucide-react";
import {
  PortalSidebarContent,
  type PortalNavItem,
} from "@/components/navigation/PortalNavList";

const ADMIN_PRIMARY: PortalNavItem[] = [
  { label: "Admin Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Users", href: "/admin/users", icon: Users },
  {
    label: "Verification Queue",
    href: "/admin/verification-queue",
    icon: BadgeCheck,
    badge: 3,
    badgeTone: "lime",
  },
  { label: "Audit Log", href: "/admin/audit-log", icon: ScrollText },
  { label: "AI Monitoring", href: "/admin/ai-monitoring", icon: Activity },
];

export function AdminSidebar({
  onNavigate,
  onLogout,
}: {
  onNavigate?: () => void;
  onLogout?: () => void;
}) {
  return (
    <PortalSidebarContent
      portalTitle="Admin Governance"
      primaryItems={ADMIN_PRIMARY}
      onNavigate={onNavigate}
      onLogout={onLogout}
      logoutDescription="Are you sure you want to log out of your Admin Governance Console?"
      variant="light-admin"
    />
  );
}
