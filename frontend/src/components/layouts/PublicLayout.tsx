import * as React from "react";
import { PublicNavbar } from "@/components/navigation/PublicNavbar";
import { PublicFooter } from "@/components/navigation/PublicFooter";
import { GuestAiChatbot } from "@/components/navigation/GuestAiChatbot";

export function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-ivory text-ink antialiased selection:bg-lime selection:text-ink pt-20">
      <PublicNavbar />
      <main className="flex-1">{children}</main>
      <PublicFooter />
      <GuestAiChatbot />
    </div>
  );
}
