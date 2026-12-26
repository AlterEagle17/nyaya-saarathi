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

const ADVOCATE_WORKSPACE: PortalNavItem[] = [
  { label: "Dashboard", href: "/advocate/dashboard", icon: LayoutDashboard },
  {
    label: "Incoming Requests",
    href: "/advocate/requests",
    icon: Inbox,
    badge: 4,
    badgeTone: "cobalt",
  },
  { label: "My Cases", href: "/advocate/cases", icon: Briefcase },
  { label: "AI Legal Workspace", href: "/advocate/ai/workspace", icon: Bot },
  {
    label: "Messages",
    href: "/advocate/messages",
    icon: Mail,
    badge: 3,
    badgeTone: "cobalt",
  },
  { label: "My Documents", href: "/advocate/documents", icon: FolderOpen },
];

const ADVOCATE_PROFESSIONAL: PortalNavItem[] = [
  { label: "My Public Profile", href: "/advocate/profile", icon: IdCard },
  {
    label: "Professional Verification",
    href: "/advocate/verification",
    icon: BadgeCheck,
  },
  {
    label: "Availability & Schedule",
    href: "/advocate/availability",
    icon: CalendarDays,
  },
];

const ADVOCATE_ACCOUNT: PortalNavItem[] = [
  {
    label: "Notifications",
    href: "/advocate/notifications",
    icon: Bell,
    badgeTone: "lime",
  },
  { label: "Settings", href: "/advocate/settings", icon: Settings },
];

export function AdvocateSidebar({
  onNavigate,
  onLogout,
}: {
  onNavigate?: () => void;
  onLogout?: () => void;
}) {
  return (
    <PortalSidebarContent
      portalTitle="Advocate Portal"
      primaryItems={ADVOCATE_WORKSPACE}
      professionalItems={ADVOCATE_PROFESSIONAL}
      secondaryItems={ADVOCATE_ACCOUNT}
      onNavigate={onNavigate}
      onLogout={onLogout}
      logoutDescription="Are you sure you want to log out of your Advocate Portal?"
      variant="ink"
    />
  );
}
