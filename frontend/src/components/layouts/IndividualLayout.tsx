"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { PortalShell } from "@/components/layouts/PortalShell";
import { IndividualSidebar } from "@/components/navigation/IndividualSidebar";
import {
  clearIndividualDemoSession,
  isIndividualDemoLoggedOut,
} from "@/features/individual/portal-store";

export function IndividualLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [loggedOut, setLoggedOut] = React.useState(false);

  React.useEffect(() => {
    if (isIndividualDemoLoggedOut()) {
      setLoggedOut(true);
      router.replace("/get-started/login");
    }
  }, [router]);

  const handleLogout = React.useCallback(() => {
    clearIndividualDemoSession();
    setLoggedOut(true);
    router.replace("/get-started/login");
  }, [router]);

  if (loggedOut) {
    return null;
  }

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
      onLogout={handleLogout}
      logoutDescription="Are you sure you want to log out of your Individual Portal?"
      renderSidebar={(onNavigate) => (
        <IndividualSidebar onNavigate={onNavigate} onLogout={handleLogout} />
      )}
    >
      {children}
    </PortalShell>
  );
}
