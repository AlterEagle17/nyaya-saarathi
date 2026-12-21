"use client";

import * as React from "react";
import { PortalShell } from "@/components/layouts/PortalShell";
import { AdvocateSidebar } from "@/components/navigation/AdvocateSidebar";

export function AdvocateLayout({ children }: { children: React.ReactNode }) {
  return (
    <PortalShell
      portalLabel="Advocate Portal"
      accountName="Adv. Meera Deshmukh"
      accountRole="Advocate Account (Demo)"
      initials="MD"
      renderSidebar={(onNavigate) => <AdvocateSidebar onNavigate={onNavigate} />}
    >
      {children}
    </PortalShell>
  );
}
