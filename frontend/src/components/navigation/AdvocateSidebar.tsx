"use client";

import {
  BadgeCheck,
  Bell,
  Bot,
  Briefcase,
  CalendarDays,
  FolderOpen,
  IdCard,
  Inbox,
  LayoutDashboard,
  Mail,
  Settings,
} from "lucide-react";
import {
  PortalSidebarContent,
  type PortalNavItem,
} from "@/components/navigation/PortalNavList";

const ADVOCATE_PRIMARY: PortalNavItem[] = [
  { label: "Dashboard", href: "/advocate/dashboard", icon: LayoutDashboard },
  {
    label: "Incoming Requests",
    href: "/advocate/incoming-requests",
    icon: Inbox,
    badge: 4,
  },
  { label: "My Cases", href: "/advocate/cases", icon: Briefcase },
  { label: "AI Legal Workspace", href: "/advocate/ai/workspace", icon: Bot },
  { label: "Messages", href: "/advocate/messages", icon: Mail, badge: 3 },
  { label: "My Documents", href: "/advocate/documents", icon: FolderOpen },
  { label: "My Public Profile", href: "/advocate/profile", icon: IdCard },
  {
    label: "Professional Verification",
    href: "/advocate/professional-verification",
    icon: BadgeCheck,
  },
  {
    label: "Availability & Schedule",
    href: "/advocate/availability",
    icon: CalendarDays,
  },
  { label: "Notifications", href: "/advocate/notifications", icon: Bell },
];

const ADVOCATE_SECONDARY: PortalNavItem[] = [
  { label: "Settings", href: "/advocate/settings", icon: Settings },
];

export function AdvocateSidebar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <PortalSidebarContent
      portalTitle="Advocate Portal"
      primaryItems={ADVOCATE_PRIMARY}
      secondaryItems={ADVOCATE_SECONDARY}
      onNavigate={onNavigate}
    />
  );
}
