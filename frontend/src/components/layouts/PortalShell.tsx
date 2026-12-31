"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  ChevronDown,
  LogOut,
  Menu,
  Settings,
  User,
  X,
} from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import {
  DEFAULT_PORTAL_NOTIFICATIONS,
  NOTIFICATIONS_EVENT,
  type PortalNotificationItem,
  loadPortalNotifications,
  savePortalNotifications,
} from "@/features/individual/portal-store";

const SEGMENT_LABELS: Record<string, string> = {
  dashboard: "Dashboard",
  ai: "AI Legal Assistant",
  assistant: "AI Legal Assistant",
  history: "Conversation History",
  consultation: "AI Legal Consultation",
  "proof-upload": "Supporting Proof Upload",
  "proof-analysis": "AI Proof Analysis",
  "document-draft": "Case Document Draft",
  "final-approval": "Case Document Review",
  documents: "My Documents",
  requests: "My Legal Requests",
  "find-advocate": "Find an Advocate",
  messages: "Messages",
  notifications: "Notifications",
  profile: "My Profile",
  settings: "Settings",
  users: "Users",
  "verification-queue": "Verification Queue",
  "audit-log": "Audit Log",
  "ai-monitoring": "AI Monitoring",
};

function getPortalBreadcrumbLabel(pathname: string): string {
  if (pathname === "/admin/dashboard") return "Admin Dashboard";
  const segments = pathname.split("/").filter(Boolean);
  const last = segments[segments.length - 1] ?? "dashboard";
  return SEGMENT_LABELS[last] ?? last.replace(/-/g, " ");
}

interface PortalShellProps {
  portalLabel: string;
  accountName: string;
  accountRole: string;
  initials: string;
  renderSidebar: (onNavigate?: () => void) => React.ReactNode;
  enableHeaderMenus?: boolean;
  baseHref?: string;
  profileHref?: string;
  settingsHref?: string;
  notificationsHref?: string;
  onLogout?: () => void;
  logoutDescription?: string;
  sidebarWidth?: "default" | "wide";
  headerSurface?: "ivory" | "white";
  showBreadcrumb?: boolean;
  showDemoBanner?: boolean;
  children: React.ReactNode;
}

export function PortalShell({
  portalLabel,
  accountName,
  accountRole,
  initials,
  renderSidebar,
  enableHeaderMenus = false,
  baseHref = "/individual/dashboard",
  profileHref = "/individual/profile",
  settingsHref = "/individual/settings",
  notificationsHref = "/individual/notifications",
  onLogout,
  logoutDescription,
  sidebarWidth = "default",
  headerSurface = "ivory",
  showBreadcrumb = true,
  showDemoBanner = true,
  children,
}: PortalShellProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [notifOpen, setNotifOpen] = React.useState(false);
  const [profileOpen, setProfileOpen] = React.useState(false);
  const [logoutOpen, setLogoutOpen] = React.useState(false);
  const [notifications, setNotifications] = React.useState<
    PortalNotificationItem[]
  >(DEFAULT_PORTAL_NOTIFICATIONS);

  const unreadCount = notifications.filter((item) => item.unread).length;
  const currentPageLabel = getPortalBreadcrumbLabel(pathname);
  const isConsultationRoute = pathname.startsWith(
    "/individual/ai/consultation"
  );
  const isCaseWorkspaceSubtree = pathname.startsWith("/advocate/cases/");
  const isCaseWorkspaceRoute =
    isCaseWorkspaceSubtree &&
    !pathname.includes("/documents/") &&
    !pathname.includes("/evidence/");
  const isFullBleedHeaderRoute =
    isCaseWorkspaceRoute || pathname === "/advocate/messages";
  const isSingleViewportRoute =
    pathname === "/individual/ai/assistant" ||
    pathname === "/advocate/dashboard";
  const isHiddenScrollbarRoute = pathname === "/advocate/verification";

  React.useEffect(() => {
    setNotifications(loadPortalNotifications());
    const sync = () => setNotifications(loadPortalNotifications());
    window.addEventListener(NOTIFICATIONS_EVENT, sync);
    return () => window.removeEventListener(NOTIFICATIONS_EVENT, sync);
  }, []);

  React.useEffect(() => {
    setDrawerOpen(false);
    setNotifOpen(false);
    setProfileOpen(false);
  }, [pathname]);

  const handleMarkAllRead = () => {
    const updated = notifications.map((item) => ({ ...item, unread: false }));
    setNotifications(updated);
    savePortalNotifications(updated);
  };

  const isWideSidebar = sidebarWidth === "wide";
  const isWhiteHeader = headerSurface === "white";

  return (
    <div
      className={`h-dvh overflow-hidden flex ${
        isWhiteHeader ? "bg-[#F6F5F0]" : "bg-light-background dark:bg-dark-background"
      }`}
    >
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block lg:fixed lg:inset-y-0 lg:left-0 h-dvh z-30 ${
          isWideSidebar ? "w-[280px]" : "w-64"
        }`}
      >
        {renderSidebar()}
      </aside>

      {/* Mobile Drawer */}
      {drawerOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close portal menu"
              className="absolute top-3 right-3 z-20 inline-flex items-center justify-center w-8 h-8 rounded border border-white/15 bg-ink text-ivory cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            {renderSidebar(() => setDrawerOpen(false))}
          </aside>
        </div>
      ) : null}

      {/* Main Content Area */}
      <div
        className={`flex-1 min-w-0 h-dvh overflow-x-hidden flex flex-col ${
          isWideSidebar ? "lg:pl-[280px]" : "lg:pl-64"
        } ${
          isConsultationRoute
            ? "overflow-hidden"
            : isSingleViewportRoute
            ? "overflow-y-auto lg:overflow-hidden"
            : isHiddenScrollbarRoute
            ? "overflow-y-auto no-scrollbar-y"
            : "overflow-y-auto"
        }`}
      >
        {!isCaseWorkspaceSubtree ? (
          <header
            className={`sticky top-0 z-30 shrink-0 px-gutter-md sm:px-gutter-lg flex items-center justify-between gap-gutter-sm ${
              isWhiteHeader
                ? "h-[68px] bg-white border-b border-slate-200"
                : "h-16 bg-ivory/95 dark:bg-dark-surface backdrop-blur-sm border-b border-ink/15 dark:border-dark-border"
            }`}
          >
          {/* Left: Mobile drawer trigger, portal badge, breadcrumb */}
          <div className="flex items-center gap-gutter-sm min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open portal navigation"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-sm border border-ink/15 dark:border-dark-border bg-white dark:bg-dark-surface-container text-ink dark:text-dark-on-surface cursor-pointer shrink-0"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="lg:hidden shrink-0">
              <Logo href="/" compact />
            </div>

            <div className="hidden lg:flex items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-white dark:bg-dark-surface-container border border-ink/15 dark:border-dark-border font-label text-label-sm text-ink dark:text-dark-on-surface shrink-0">
                {portalLabel}
              </span>
              {showBreadcrumb ? (
                <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-ink/60 dark:text-dark-on-surface-variant truncate">
                  <Link
                    href={baseHref}
                    className="hover:text-cobalt transition-colors shrink-0"
                  >
                    {portalLabel}
                  </Link>
                  <span aria-hidden="true">/</span>
                  <span className="text-ink dark:text-dark-on-surface font-semibold truncate">
                    {currentPageLabel}
                  </span>
                </nav>
              ) : null}
            </div>
          </div>

          {/* Right: Demo badge, Notifications, Profile dropdown */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-sm bg-tertiary-95 border border-accent/40 font-label text-[11px] font-medium text-on-accent">
              Frontend Demo UI
            </span>

            {enableHeaderMenus ? (
              <>
                {/* Notification Popover */}
                <div className="relative">
                  <button
                    type="button"
                    aria-label="Notifications"
                    aria-expanded={notifOpen}
                    onClick={() => {
                      setNotifOpen((prev) => !prev);
                      setProfileOpen(false);
                    }}
                    className="relative w-9 h-9 rounded-sm border border-ink/15 bg-white flex items-center justify-center text-ink/80 hover:border-cobalt/50 hover:text-ink transition-colors cursor-pointer"
                  >
                    <Bell className="h-4 w-4" aria-hidden="true" />
                    {unreadCount > 0 ? (
                      <span className="absolute -top-1 -right-1 px-1 min-w-[16px] h-4 rounded-sm bg-cobalt text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                        {unreadCount}
                      </span>
                    ) : null}
                  </button>

                  {notifOpen ? (
                    <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] bg-white border border-ink/15 rounded-sm shadow-sm z-40">
                      <div className="px-4 py-3 border-b border-ink/10 flex items-center justify-between">
                        <span className="font-display font-semibold text-sm text-ink">
                          Notifications
                        </span>
                        <button
                          type="button"
                          onClick={handleMarkAllRead}
                          className="text-xs font-medium text-cobalt hover:underline cursor-pointer"
                        >
                          Mark all read
                        </button>
                      </div>
                      <ul className="divide-y divide-ink/10 max-h-72 overflow-y-auto">
                        {notifications.map((item) => (
                          <li
                            key={item.id}
                            className={
                              item.unread
                                ? "px-4 py-3 bg-cobalt/[0.04]"
                                : "px-4 py-3 bg-white"
                            }
                          >
                            <Link
                              href={item.href}
                              onClick={() => setNotifOpen(false)}
                              className="block hover:opacity-85"
                            >
                              <p className="text-xs font-medium text-ink">
                                {item.title}
                              </p>
                              <p className="text-xs text-ink/60 mt-0.5">
                                {item.shortDetail}
                              </p>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="px-4 py-2.5 border-t border-ink/10 bg-ivory/60 text-center">
                        <Link
                          href={notificationsHref}
                          onClick={() => setNotifOpen(false)}
                          className="text-xs font-medium text-cobalt hover:underline"
                        >
                          View all notifications
                        </Link>
                      </div>
                    </div>
                  ) : null}
                </div>

                {/* Profile Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    aria-label="User profile menu"
                    aria-expanded={profileOpen}
                    onClick={() => {
                      setProfileOpen((prev) => !prev);
                      setNotifOpen(false);
                    }}
                    className="flex items-center gap-2 pl-1.5 pr-2 py-1 rounded-sm border border-ink/15 bg-white hover:border-cobalt/50 transition-colors cursor-pointer"
                  >
                    <span className="w-7 h-7 rounded-sm bg-ink text-ivory font-display font-bold text-xs flex items-center justify-center shrink-0">
                      {initials}
                    </span>
                    <div className="hidden sm:flex flex-col items-start leading-tight text-left">
                      <span className="font-label text-xs font-medium text-ink">
                        {accountName}
                      </span>
                      <span className="font-body text-[11px] text-ink/60">
                        {accountRole}
                      </span>
                    </div>
                    <ChevronDown
                      className="h-3.5 w-3.5 text-ink/60 shrink-0"
                      aria-hidden="true"
                    />
                  </button>

                  {profileOpen ? (
                    <div className="absolute right-0 mt-2 w-52 bg-white border border-ink/15 rounded-sm shadow-sm z-40 py-1">
                      <div className="px-3.5 py-2 border-b border-ink/10">
                        <p className="text-xs font-semibold text-ink">
                          {accountName}
                        </p>
                        <p className="text-[11px] text-ink/60 truncate">
                          {accountRole}
                        </p>
                      </div>
                      <Link
                        href={profileHref}
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-ink/80 hover:bg-ivory hover:text-ink"
                      >
                        <User className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>My Profile</span>
                      </Link>
                      <Link
                        href={settingsHref}
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-ink/80 hover:bg-ivory hover:text-ink"
                      >
                        <Settings className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Settings</span>
                      </Link>
                      <div className="my-1 border-t border-ink/10" />
                      <button
                        type="button"
                        onClick={() => {
                          setProfileOpen(false);
                          setLogoutOpen(true);
                        }}
                        className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-ink/80 hover:bg-ivory hover:text-ink text-left cursor-pointer"
                      >
                        <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Logout</span>
                      </button>
                    </div>
                  ) : null}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-light-primary dark:bg-cta text-light-on-primary flex items-center justify-center font-label text-label-sm font-semibold">
                  {initials}
                </span>
                <div className="hidden sm:flex flex-col leading-tight">
                  <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                    {accountName}
                  </span>
                  <span className="font-body text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {accountRole}
                  </span>
                </div>
              </div>
            )}
          </div>
          </header>
        ) : null}

        <main
          className={`flex-1 w-full mx-auto ${
            isConsultationRoute
              ? "max-w-7xl min-h-0 flex flex-col overflow-hidden p-gutter-md sm:p-gutter-lg"
              : isSingleViewportRoute
              ? "max-w-7xl lg:min-h-0 lg:flex-1 lg:flex lg:flex-col lg:overflow-hidden p-gutter-md sm:p-gutter-lg"
              : isFullBleedHeaderRoute
              ? "p-0"
              : "max-w-7xl p-gutter-md sm:p-gutter-lg lg:p-gutter-xl"
          }`}
        >
          {showDemoBanner ? (
            <p
              role="note"
              className={`${
                isSingleViewportRoute ? "mb-3" : "mb-gutter-md"
              } shrink-0 rounded border border-accent/40 bg-tertiary-95 px-gutter-md py-1.5 font-label text-label-sm text-on-accent`}
            >
              Demo preview: sample content only. Authentication, storage, messaging, and AI
              are not connected; do not enter confidential information.
            </p>
          ) : null}
          {children}
        </main>
      </div>

      <ConfirmDialog
        open={logoutOpen}
        onClose={() => setLogoutOpen(false)}
        onConfirm={() => {
          setLogoutOpen(false);
          onLogout?.();
        }}
        title="Confirm Logout"
        description={
          logoutDescription ??
          "Are you sure you want to log out of your Individual Portal? Any unsaved AI intake drafts in this demo session should be saved first."
        }
        confirmLabel="Logout"
        cancelLabel="Stay Signed In"
        danger
      />
    </div>
  );
}
