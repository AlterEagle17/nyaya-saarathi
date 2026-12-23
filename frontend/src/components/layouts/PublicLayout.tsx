import * as React from "react";
import { PublicNavbar } from "@/components/navigation/PublicNavbar";
import { PublicFooter } from "@/components/navigation/PublicFooter";
import { GuestAiChatbot } from "@/components/navigation/GuestAiChatbot";

export function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-light-background dark:bg-dark-background">
      <PublicNavbar />
      <aside
        aria-label="Website preview notice"
        className="border-b border-accent/40 bg-tertiary-95 px-gutter-md py-2 text-center font-label text-label-sm text-on-accent"
      >
        Preview build: account, contact, document, messaging, and AI services are not
        connected. Do not enter confidential information.
      </aside>
      <main className="flex-1">{children}</main>
      <PublicFooter />
      <GuestAiChatbot />
    </div>
  );
}
