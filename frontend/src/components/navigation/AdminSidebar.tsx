"use client";

import {
  Activity,
  BadgeCheck,
  ScrollText,
  Shield,
  Users,
} from "lucide-react";
import {
  PortalSidebarContent,
  type PortalNavItem,
} from "@/components/navigation/PortalNavList";

const ADMIN_PRIMARY: PortalNavItem[] = [
  { label: "Admin Dashboard", href: "/admin/dashboard", icon: Shield },
  { label: "Users", href: "/admin/users", icon: Users },
  {
    label: "Verification Queue",
    href: "/admin/verification-queue",
    icon: BadgeCheck,
    badge: 6,
  },
  { label: "Audit Log", href: "/admin/audit-log", icon: ScrollText },
  { label: "AI Monitoring", href: "/admin/ai-monitoring", icon: Activity },
];

export function AdminSidebar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <PortalSidebarContent
      portalTitle="Admin Governance"
      primaryItems={ADMIN_PRIMARY}
      onNavigate={onNavigate}
    />
  );
}
