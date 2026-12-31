"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { PortalShell } from "@/components/layouts/PortalShell";
import { AdvocateSidebar } from "@/components/navigation/AdvocateSidebar";
import {
  clearAdvocateDemoSession,
  isAdvocateDemoLoggedOut,
} from "@/features/advocate/portal-store";

export function AdvocateLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [loggedOut, setLoggedOut] = React.useState(false);

  React.useEffect(() => {
    if (isAdvocateDemoLoggedOut()) {
      setLoggedOut(true);
      router.replace("/get-started/login");
    }
  }, [router]);

  const handleLogout = React.useCallback(() => {
    clearAdvocateDemoSession();
    setLoggedOut(true);
    router.replace("/get-started/login");
  }, [router]);

  if (loggedOut) {
    return null;
  }

  return (
    <PortalShell
      portalLabel="Advocate Portal"
      accountName="Adv. Meera Deshmukh"
      accountRole="Advocate Account (Demo)"
      initials="MD"
      enableHeaderMenus
      showBreadcrumb={false}
      showDemoBanner={false}
      baseHref="/advocate/dashboard"
      profileHref="/advocate/profile"
      settingsHref="/advocate/settings"
      notificationsHref="/advocate/notifications"
      onLogout={handleLogout}
      logoutDescription="Are you sure you want to log out of your Advocate Portal?"
      renderSidebar={(onNavigate) => (
        <AdvocateSidebar onNavigate={onNavigate} onLogout={handleLogout} />
      )}
    >
      {children}
    </PortalShell>
  );
}
