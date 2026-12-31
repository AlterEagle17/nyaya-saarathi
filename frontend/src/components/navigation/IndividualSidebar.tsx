"use client";

import {
  Bell,
  Bot,
  FileCheck,
  FileText,
  FolderOpen,
  LayoutDashboard,
  Mail,
  Settings,
  UserCircle,
  UserSearch,
} from "lucide-react";
import {
  PortalSidebarContent,
  type PortalNavItem,
} from "@/components/navigation/PortalNavList";

const INDIVIDUAL_PRIMARY: PortalNavItem[] = [
  { label: "Dashboard", href: "/individual/dashboard", icon: LayoutDashboard },
  { label: "AI Legal Assistant", href: "/individual/ai/assistant", icon: Bot },
  {
    label: "Case Document Review",
    href: "/individual/ai/final-approval",
    icon: FileCheck,
  },
  { label: "Find an Advocate", href: "/individual/find-advocate", icon: UserSearch },
  { label: "My Legal Requests", href: "/individual/requests", icon: FileText },
  { label: "My Documents", href: "/individual/documents", icon: FolderOpen },
  {
    label: "Messages",
    href: "/individual/messages",
    icon: Mail,
    badge: 2,
    badgeTone: "cobalt",
  },
  {
    label: "Notifications",
    href: "/individual/notifications",
    icon: Bell,
    badge: 3,
    badgeTone: "lime",
  },
];

const INDIVIDUAL_SECONDARY: PortalNavItem[] = [
  { label: "My Profile", href: "/individual/profile", icon: UserCircle },
  { label: "Settings", href: "/individual/settings", icon: Settings },
];

export function IndividualSidebar({
  onNavigate,
  onLogout,
}: {
  onNavigate?: () => void;
  onLogout?: () => void;
}) {
  return (
    <PortalSidebarContent
      portalTitle="Individual Portal"
      primaryItems={INDIVIDUAL_PRIMARY}
      secondaryItems={INDIVIDUAL_SECONDARY}
      onNavigate={onNavigate}
      onLogout={onLogout}
      variant="ink"
    />
  );
}
