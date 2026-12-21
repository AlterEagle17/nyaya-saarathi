"use client";

import * as React from "react";
import Link from "next/link";
import { Send } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils/cn";

export default function AdvocateMessagesPage() {
  const [messages, setMessages] = React.useState([
    {
      id: "1",
      sender: "you" as const,
      time: "10:15 AM",
      text: "Hello Aarav, I have reviewed your approved Case Document. Could you confirm if you have the NEFT receipt for the ₹1,20,000 security deposit?",
    },
    {
      id: "2",
      sender: "client" as const,
      time: "10:22 AM",
      text: "Yes, I have the NEFT transaction receipt from March 2024 and the signed rental agreement. Would you be willing to take up this case?",
    },
  ]);
  const [draft, setDraft] = React.useState("");
  const [conflictClear, setConflictClear] = React.useState(false);
  const [stage2State, setStage2State] = React.useState<
    "open" | "accepted" | "rejected"
  >("open");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      { id: String(Date.now()), sender: "you", time: "Just now (Demo)", text },
    ]);
    setDraft("");
  };

  return (
    <div className="space-y-gutter-lg">
      <PageHeader
        title="Client Conversations & Stage 2 Case Decision"
        description="Aarav Sharma • NS-2026-0145 (Security Deposit Refund & Notice)"
        badge={<StatusBadge label="Stage 1 Active" tone="primary" />}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        <section className="lg:col-span-8 rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col min-h-[400px]">
          <div className="p-gutter-md border-b border-light-border dark:border-dark-border flex items-center justify-between">
            <div>
              <h2 className="font-title text-title-md">
                Aarav Sharma • NS-2026-0145
              </h2>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                Stage 1 Conversation Open (Not yet an Active Case Workspace)
              </p>
            </div>
          </div>

          <div className="flex-1 p-gutter-md space-y-gutter-md bg-light-background dark:bg-dark-background overflow-y-auto">
            {messages.map((m) => (
              <div
                key={m.id}
                className={cn(
                  "max-w-[85%] flex flex-col gap-1",
                  m.sender === "you" ? "ml-auto items-end" : "items-start"
                )}
              >
                <span className="font-label text-[11px] text-light-on-surface-variant">
                  {m.sender === "you" ? "You" : "Aarav Sharma"} • {m.time}
                </span>
                <div
                  className={cn(
                    "p-3 rounded-md font-body text-body-sm",
                    m.sender === "you"
                      ? "bg-light-primary dark:bg-cta text-light-on-primary"
                      : "bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border"
                  )}
                >
                  {m.text}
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
              placeholder="Reply to Aarav Sharma (Demo UI)..."
              aria-label="Reply message"
            />
            <Button type="submit" size="sm">
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send</span>
            </Button>
          </form>
        </section>

        {/* Separate Stage 2 Case Decision Card */}
        <aside className="lg:col-span-4 p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md h-fit">
          <StatusBadge label="Stage 2 Decision (Separate from Chat)" tone="gold" />
          <h2 className="font-title text-title-md">Formal Case Engagement</h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Accepting the case creates a formal Active Case Workspace under My Cases.
          </p>

          {stage2State === "accepted" ? (
            <div className="p-3 rounded bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2">
              <p className="font-label text-label-sm">
                Stage 2 Case Accepted (Demo Preview).
              </p>
              <Link
                href="/advocate/cases/CASE-2026-0089"
                className="font-label text-label-sm underline"
              >
                Open Active Case Workspace →
              </Link>
            </div>
          ) : stage2State === "rejected" ? (
            <p className="p-3 rounded bg-red-50 border border-red-200 text-red-900 font-label text-label-sm">
              Case Rejected at Stage 2 (Demo Preview).
            </p>
          ) : (
            <div className="space-y-gutter-sm">
              <label className="flex items-start gap-2 font-body text-body-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={conflictClear}
                  onChange={(e) => setConflictClear(e.target.checked)}
                  className="mt-1 rounded border-light-border text-light-primary focus:ring-accent"
                />
                <span>
                  I confirm conflict-of-interest check is clear and agree to formally
                  accept this matter as an Active Case.
                </span>
              </label>
              <Button
                className="w-full"
                disabled={!conflictClear}
                onClick={() => setStage2State("accepted")}
              >
                Accept Case &amp; Create Workspace
              </Button>
              <Button
                variant="danger"
                className="w-full"
                onClick={() => setStage2State("rejected")}
              >
                Reject Case (Stage 2)
              </Button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
