"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { LogOut } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { cn } from "@/lib/utils/cn";

export interface PortalNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number;
}

interface PortalSidebarContentProps {
  portalTitle?: string;
  primaryItems: PortalNavItem[];
  secondaryItems?: PortalNavItem[];
  onNavigate?: () => void;
}

export function PortalSidebarContent({
  portalTitle,
  primaryItems,
  secondaryItems = [],
  onNavigate,
}: PortalSidebarContentProps) {
  const pathname = usePathname();

  const renderItem = (item: PortalNavItem) => {
    const Icon = item.icon;
    const isActive =
      pathname === item.href ||
      (item.href !== "/individual/dashboard" &&
        item.href !== "/advocate/dashboard" &&
        item.href !== "/admin/dashboard" &&
        pathname.startsWith(`${item.href}/`));

    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={onNavigate}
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
          href="/login"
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
