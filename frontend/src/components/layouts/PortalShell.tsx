"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/common/Logo";

interface PortalShellProps {
  portalLabel: string;
  accountName: string;
  accountRole: string;
  initials: string;
  renderSidebar: (onNavigate?: () => void) => React.ReactNode;
  children: React.ReactNode;
}

export function PortalShell({
  portalLabel,
  accountName,
  accountRole,
  initials,
  renderSidebar,
  children,
}: PortalShellProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  React.useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  // Document viewer routes render a dedicated full-width split-pane layout
  if (pathname.endsWith("/document-viewer")) {
    return (
      <div className="min-h-screen bg-light-background dark:bg-dark-background">
        <p className="bg-tertiary-95 px-gutter-md py-2 text-center font-label text-label-sm text-on-accent">
          Demo preview: sample content only; document services are not connected. Do not
          enter confidential information.
        </p>
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-light-background dark:bg-dark-background">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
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
              className="absolute top-3 right-3 z-20 inline-flex items-center justify-center w-8 h-8 rounded border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface text-light-on-surface cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            {renderSidebar(() => setDrawerOpen(false))}
          </aside>
        </div>
      ) : null}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 bg-light-surface dark:bg-dark-surface border-b border-light-border dark:border-dark-border px-gutter-md sm:px-gutter-lg flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open portal navigation"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-light-border dark:border-dark-border bg-light-background dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface cursor-pointer"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="lg:hidden">
              <Logo href="/" compact />
            </div>
            <span className="hidden lg:inline-flex items-center px-2.5 py-1 rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-border dark:border-dark-border font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
              {portalLabel}
            </span>
          </div>

          <div className="flex items-center gap-gutter-sm">
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded bg-tertiary-95 border border-accent/40 font-label text-[11px] font-medium text-on-accent">
              Frontend Demo UI
            </span>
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
          </div>
        </header>

        <main className="flex-1 p-gutter-md sm:p-gutter-lg lg:p-gutter-xl max-w-7xl w-full mx-auto">
          <p
            role="note"
            className="mb-gutter-md rounded border border-accent/40 bg-tertiary-95 px-gutter-md py-2 font-label text-label-sm text-on-accent"
          >
            Demo preview: sample content only. Authentication, storage, messaging, and AI
            are not connected; do not enter confidential information.
          </p>
          {children}
        </main>
      </div>
    </div>
  );
}
