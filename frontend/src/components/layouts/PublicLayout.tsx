import * as React from "react";
import { PublicNavbar } from "@/components/navigation/PublicNavbar";
import { PublicFooter } from "@/components/navigation/PublicFooter";
import { GuestAiChatbot } from "@/components/navigation/GuestAiChatbot";

export function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-ivory text-ink antialiased selection:bg-lime selection:text-ink">
      <PublicNavbar />
      <aside
        aria-label="Website preview notice"
        className="border-b border-ink/15 bg-lime/35 px-4 py-2 text-center text-xs font-medium text-ink"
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
