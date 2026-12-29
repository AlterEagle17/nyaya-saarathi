"use client";

import * as React from "react";
import { PortalShell } from "@/components/layouts/PortalShell";
import { IndividualSidebar } from "@/components/navigation/IndividualSidebar";

export function IndividualLayout({ children }: { children: React.ReactNode }) {
  return (
    <PortalShell
      portalLabel="Individual Portal"
      accountName="Aarav Sharma"
      accountRole="Individual Account (Demo)"
      initials="AS"
      enableHeaderMenus
      showBreadcrumb={false}
      baseHref="/individual/dashboard"
      profileHref="/individual/profile"
      settingsHref="/individual/settings"
      notificationsHref="/individual/notifications"
      renderSidebar={(onNavigate) => <IndividualSidebar onNavigate={onNavigate} />}
    >
      {children}
    </PortalShell>
  );
}
