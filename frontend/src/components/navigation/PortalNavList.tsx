"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { LogOut, Scale, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { cn } from "@/lib/utils/cn";

export interface PortalNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number;
  badgeTone?: "cobalt" | "lime";
}

interface PortalSidebarContentProps {
  portalTitle?: string;
  primaryItems: PortalNavItem[];
  professionalItems?: PortalNavItem[];
  secondaryItems?: PortalNavItem[];
  onNavigate?: () => void;
  onLogout?: () => void;
  logoutDescription?: string;
  variant?: "default" | "ink" | "light-admin";
}

export function PortalSidebarContent({
  portalTitle,
  primaryItems,
  professionalItems = [],
  secondaryItems = [],
  onNavigate,
  onLogout,
  logoutDescription,
  variant = "default",
}: PortalSidebarContentProps) {
  const pathname = usePathname();
  const [logoutOpen, setLogoutOpen] = React.useState(false);

  const isInk = variant === "ink";
  const isLightAdmin = variant === "light-admin";
  const isAdvocateCaseRoute =
    portalTitle === "Advocate Portal" && pathname.startsWith("/advocate/cases/");

  const renderItem = (item: PortalNavItem) => {
    const Icon = item.icon;
    const isActive =
      pathname === item.href ||
      (item.href !== "/individual/dashboard" &&
        item.href !== "/advocate/dashboard" &&
        item.href !== "/admin/dashboard" &&
        pathname.startsWith(`${item.href}/`));

    if (isInk) {
  return (
        <Link
          key={item.href}
          href={item.href}
          onClick={onNavigate}
          aria-current={isActive ? "page" : undefined}
          className={cn(
            "flex items-center justify-between gap-2 px-3 py-2 rounded-sm text-sm font-medium transition-colors",
            isActive
              ? "bg-cobalt text-white"
              : "text-ivory/75 hover:bg-white/10 hover:text-ivory"
          )}
        >
          <span className="flex items-center gap-3 min-w-0">
            <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
            <span className="truncate">{item.label}</span>
          </span>
          {typeof item.badge === "number" && item.badge > 0 ? (
            <span
              className={cn(
                "inline-flex items-center justify-center px-1.5 py-0.5 text-[11px] font-semibold rounded-sm tabular-nums shrink-0",
                item.badgeTone === "lime"
                  ? "bg-lime text-ink"
                  : "bg-cobalt text-white"
              )}
            >
              {item.badge}
            </span>
          ) : null}
        </Link>
      );
    }

  return (
      <Link
        key={item.href}
        href={item.href}
        onClick={onNavigate}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "flex items-center justify-between gap-2 px-3 py-2.5 rounded font-label text-label-sm transition-colors duration-state-change",
          isActive
            ? "bg-light-primary dark:bg-cta text-light-on-primary"
            : "text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
        )}
      >
        <span className="flex items-center gap-2.5 min-w-0">
          <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{item.label}</span>
        </span>
        {typeof item.badge === "number" && item.badge > 0 ? (
          <span
            className={cn(
              "inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full font-label text-[11px] font-semibold",
              isActive
                ? "bg-light-on-primary/20 text-light-on-primary"
                : "bg-light-primary/10 text-light-primary dark:bg-dark-surface-container dark:text-dark-primary"
            )}
          >
            {item.badge}
          </span>
        ) : null}
      </Link>
    );
  };

  if (isInk) {
  return (
      <>
        <div className="flex h-full flex-col justify-between bg-ink text-ivory border-r border-white/10">
          {/* Brand Header */}
          <div
            className={cn(
              "px-5 flex items-center gap-3 border-b border-white/10 shrink-0",
              isAdvocateCaseRoute ? "h-[72px]" : "h-16"
            )}
          >
            <Link
              href={
                portalTitle === "Advocate Portal"
                  ? "/advocate/dashboard"
                  : "/individual/dashboard"
              }
              onClick={onNavigate}
              className="w-8 h-8 rounded-sm bg-cobalt flex items-center justify-center shrink-0"
              aria-label={`Nyaya Saarathi ${portalTitle ?? "Individual Portal"}`}
            >
              <Scale className="w-4 h-4 text-white" aria-hidden="true" />
            </Link>
            <div className="min-w-0">
              <p className="font-display font-bold text-sm tracking-tight text-ivory leading-none">
                Nyaya Saarathi
              </p>
              <p className="text-[11px] font-medium text-ivory/60 mt-1 leading-none">
                {portalTitle ?? "Individual Portal"}
              </p>
            </div>
          </div>

          {/* Navigation Sections */}
          <nav
            aria-label={`${portalTitle ?? "Individual Portal"} navigation`}
            className="sidebar-scroll-container flex-1 px-3 py-5 space-y-6"
          >
            <div className={isAdvocateCaseRoute ? undefined : "pt-4 border-t border-white/10"}>
              <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-ivory/45">
                Workspace
              </p>
              <div className="space-y-1">{primaryItems.map(renderItem)}</div>
            </div>

            {professionalItems.length > 0 ? (
              <div className="pt-4 border-t border-white/10">
                <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-ivory/45">
                  Professional
                </p>
                <div className="space-y-1">
                  {professionalItems.map(renderItem)}
                </div>
              </div>
            ) : null}

            <div className="pt-4 border-t border-white/10">
              <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-ivory/45">
                Account
              </p>
              <div className="space-y-1">
                {secondaryItems.map(renderItem)}
                <button
                  type="button"
                  onClick={() => setLogoutOpen(true)}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-sm text-ivory/75 hover:bg-white/10 hover:text-ivory text-sm font-medium transition-colors text-left cursor-pointer"
                >
                  <LogOut className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </nav>

          {/* Privacy Footer */}
          <div className="p-4 border-t border-white/10 bg-black/15 shrink-0">
            <div className="flex items-center gap-2 text-xs text-ivory/70">
              <ShieldCheck className="h-4 w-4 text-lime shrink-0" aria-hidden="true" />
              <span>Private &amp; Encrypted</span>
            </div>
          </div>
        </div>

        <ConfirmDialog
          open={logoutOpen}
          onClose={() => setLogoutOpen(false)}
          onConfirm={() => {
            setLogoutOpen(false);
            onNavigate?.();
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
      </>
    );
  }

  if (isLightAdmin) {
    return (
      <>
        <div className="h-full flex flex-col justify-between bg-white border-r border-slate-200 select-none">
          <div className="flex flex-col min-h-0 flex-1">
            {/* Brand Section */}
            <div className="h-[68px] px-5 border-b border-slate-200 flex items-center gap-3 shrink-0">
              <div className="w-9 h-9 rounded-md bg-[#17212B] flex items-center justify-center shrink-0">
                <Scale className="h-4 w-4 text-white" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-display font-bold text-sm text-[#17212B] leading-tight truncate">
                  Nyaya Saarathi
                </p>
                <p className="text-[11px] font-medium text-slate-500 leading-tight truncate">
                  {portalTitle ?? "Admin Governance"}
                </p>
              </div>
            </div>

            {/* Primary Navigation */}
            <nav
              aria-label="Admin Governance navigation"
              className="flex-1 overflow-y-auto px-3.5 py-4 space-y-1.5"
            >
              {primaryItems.map((item) => {
                const Icon = item.icon;
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/admin/dashboard" &&
                    pathname.startsWith(`${item.href}/`));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between gap-2 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                      isActive
                        ? "bg-[#315CFF] text-white"
                        : "bg-white text-[#17212B] hover:bg-[#F6F5F0]"
                    )}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon
                        className={cn(
                          "h-[18px] w-[18px] shrink-0",
                          isActive ? "text-white" : "text-slate-500"
                        )}
                        aria-hidden="true"
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {typeof item.badge === "number" && item.badge > 0 ? (
                      <span
                        className={cn(
                          "inline-flex items-center justify-center px-2 py-0.5 text-[11px] font-semibold rounded-full tabular-nums shrink-0",
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-[#C8E6A0] text-[#17212B]"
                        )}
                      >
                        {item.badge}
                      </span>
                    ) : null}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Bottom Logout Section */}
          <div className="p-3.5 border-t border-slate-200 shrink-0">
            <button
              type="button"
              onClick={() => setLogoutOpen(true)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-[#17212B] hover:bg-[#F6F5F0] transition-colors text-left cursor-pointer"
            >
              <LogOut className="h-[18px] w-[18px] text-slate-500 shrink-0" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        <ConfirmDialog
          open={logoutOpen}
          onClose={() => setLogoutOpen(false)}
          onConfirm={() => {
            setLogoutOpen(false);
            onNavigate?.();
            onLogout?.();
          }}
          title="Confirm Logout"
          description={
            logoutDescription ??
            "Are you sure you want to log out of your Admin Governance Console?"
          }
          confirmLabel="Logout"
          cancelLabel="Stay Signed In"
          danger
        />
      </>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between bg-light-surface dark:bg-dark-surface border-r border-light-border dark:border-dark-border">
      <div className="p-gutter-md space-y-gutter-lg overflow-y-auto">
        <div className="pb-gutter-sm border-b border-light-border dark:border-dark-border">
          <Logo href="/" compact subtitle={portalTitle} />
        </div>
        <nav aria-label={`${portalTitle ?? "Portal"} primary navigation`} className="space-y-1">
          {primaryItems.map(renderItem)}
        </nav>
      </div>

      <div className="p-gutter-md border-t border-light-border dark:border-dark-border space-y-1">
        {secondaryItems.map(renderItem)}
        <Link
          href="/get-started/login"
          onClick={onNavigate}
          className="flex items-center gap-2.5 px-3 py-2.5 rounded font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-primary transition-colors duration-state-change"
        >
          <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Logout</span>
        </Link>
      </div>
    </div>
  );
}
