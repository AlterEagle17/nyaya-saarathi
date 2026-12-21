"use client";

import * as React from "react";
import Link from "next/link";
import { Lock, Send } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils/cn";

interface Thread {
  id: string;
  advocate: string;
  matter: string;
  stageLabel: string;
  unlocked: boolean;
  messages: Array<{ id: string; sender: "advocate" | "you"; time: string; text: string }>;
}

const INITIAL_THREADS: Thread[] = [
  {
    id: "t-1",
    advocate: "Adv. Meera Deshmukh",
    matter: "NS-2026-0145 • Security Deposit Refund",
    stageLabel: "Stage 1 Open",
    unlocked: true,
    messages: [
      {
        id: "m1",
        sender: "advocate",
        time: "10:15 AM",
        text: "Hello Aarav, I have reviewed your approved Case Document for the tenancy security deposit dispute. Could you confirm if you have the bank transfer receipt for the ₹1,20,000 deposit before I decide on taking up the formal case?",
      },
      {
        id: "m2",
        sender: "you",
        time: "10:22 AM",
        text: "Yes, I have the NEFT transaction receipt from March 2024 and can share it here.",
      },
    ],
  },
  {
    id: "t-2",
    advocate: "Adv. Rajesh Kulkarni",
    matter: "NS-2026-0142 • Builder Delay RERA",
    stageLabel: "Active Case",
    unlocked: true,
    messages: [
      {
        id: "m3",
        sender: "advocate",
        time: "Yesterday",
        text: "Please review the draft Section 18 RERA complaint uploaded to your case documents before tomorrow's hearing prep.",
      },
    ],
  },
  {
    id: "t-3",
    advocate: "Pending Request",
    matter: "NS-2026-0148 • Awaiting Stage 1 Acceptance",
    stageLabel: "Locked",
    unlocked: false,
    messages: [],
  },
];

export default function IndividualMessagesPage() {
  const [threads, setThreads] = React.useState(INITIAL_THREADS);
  const [activeId, setActiveId] = React.useState("t-1");
  const [draft, setDraft] = React.useState("");

  const activeThread = threads.find((t) => t.id === activeId) ?? threads[0]!;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || !activeThread.unlocked) return;
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              messages: [
                ...t.messages,
                { id: `u-${Date.now()}`, sender: "you", time: "Just now (Demo)", text },
              ],
            }
          : t
      )
    );
    setDraft("");
  };

  return (
    <div className="space-y-gutter-lg">
      <PageHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/individual/dashboard" },
          { label: "Messages" },
        ]}
        title="Advocate Conversations"
        description="Messaging unlocks after Stage 1 conversation acceptance by the advocate."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        <aside className="lg:col-span-4 space-y-gutter-sm">
          <h2 className="font-title text-title-md">Matters</h2>
          <div className="space-y-2">
            {threads.map((thread) => (
              <button
                key={thread.id}
                type="button"
                onClick={() => setActiveId(thread.id)}
                className={cn(
                  "w-full text-left p-gutter-md rounded-md border transition-colors cursor-pointer space-y-1",
                  thread.id === activeThread.id
                    ? "bg-light-surface dark:bg-dark-surface border-light-primary dark:border-dark-primary"
                    : "bg-light-surface dark:bg-dark-surface border-light-border dark:border-dark-border hover:border-light-primary"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-title text-label-lg">{thread.advocate}</span>
                  <StatusBadge
                    label={thread.stageLabel}
                    tone={thread.unlocked ? "success" : "warning"}
                  />
                </div>
                <p className="font-body text-label-sm text-light-on-surface-variant">
                  {thread.matter}
                </p>
              </button>
            ))}
          </div>
        </aside>

        <section className="lg:col-span-8 rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col min-h-[420px]">
          <div className="p-gutter-md border-b border-light-border dark:border-dark-border flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-title text-title-md">{activeThread.advocate}</h2>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                {activeThread.matter}
              </p>
            </div>
            <Link
              href="/individual/requests"
              className="font-label text-label-sm text-light-primary hover:underline"
            >
              View Matter
            </Link>
          </div>

          {activeThread.unlocked ? (
            <>
              <div className="flex-1 p-gutter-md space-y-gutter-md overflow-y-auto bg-light-background dark:bg-dark-background">
                {activeThread.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex flex-col gap-1 max-w-[85%]",
                      msg.sender === "you" ? "ml-auto items-end" : "items-start"
                    )}
                  >
                    <span className="font-label text-[11px] text-light-on-surface-variant">
                      {msg.sender === "you" ? "You" : activeThread.advocate} • {msg.time}
                    </span>
                    <div
                      className={cn(
                        "p-3 rounded-md font-body text-body-sm",
                        msg.sender === "you"
                          ? "bg-light-primary dark:bg-cta text-light-on-primary"
                          : "bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border"
                      )}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleSend}
                className="p-3 border-t border-light-border dark:border-dark-border flex items-center gap-2"
              >
                <Input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Write a message (Demo UI — Supabase Realtime pending)..."
                  aria-label="Message input"
                />
                <Button type="submit" size="sm">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send</span>
                </Button>
              </form>
            </>
          ) : (
            <div className="flex-1 p-gutter-xl flex flex-col items-center justify-center text-center space-y-2">
              <div className="w-11 h-11 rounded-full bg-light-surface-container flex items-center justify-center text-light-primary">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-title text-title-md">
                Conversation Locked Until Stage 1 Acceptance
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant max-w-md">
                Messaging is disabled until the advocate reviews your approved Case
                Document and accepts an initial conversation.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
