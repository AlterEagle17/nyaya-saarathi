"use client";

import * as React from "react";
import Link from "next/link";
import { Bot, FileSearch, Save, Send, Upload } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const INTAKE_STAGES = [
  { stage: "Stage 1", status: "Done", label: "Describe Legal Problem" },
  { stage: "Stage 2", status: "Done", label: "AI Follow-up Questions" },
  { stage: "Stage 3", status: "Done", label: "Upload Supporting Evidence" },
  { stage: "Stage 4", status: "Done", label: "Generate Case Document" },
  { stage: "Stage 5", status: "In Progress", label: "Review and Approve Document" },
];

export default function IndividualAiAssistantPage() {
  const [messages, setMessages] = React.useState([
    {
      id: "1",
      sender: "ai" as const,
      label: "Stage 1: Problem Understanding",
      text: "Please describe your legal issue in your own words, including when it started and who the other party is.",
    },
    {
      id: "2",
      sender: "user" as const,
      label: "You",
      text: "I bought an Apex AX-420 inverter refrigerator in March 2026 for ₹48,500 with a 24-month warranty. The compressor failed in October, and the authorized service center hasn't repaired or replaced it even after 45 days.",
    },
    {
      id: "3",
      sender: "ai" as const,
      label: "Stage 2 & 3: Information & Evidence Collected",
      text: "Thank you. I have recorded your purchase invoice, UPI receipt, and service email thread. One gap remains: do you have a written job-sheet or escalation ticket number from the 11 November follow-up?",
    },
    {
      id: "4",
      sender: "ai" as const,
      label: "Stage 4: AI Analysis & Validation (Advisory)",
      text: "I have structured your facts under Consumer Protection (Deficiency in Service). Because the 11 Nov escalation lacks a written job-sheet, it is flagged as Unverified in your draft case document. Note: AI cannot verify document authenticity or predict legal outcomes.",
    },
  ]);
  const [prompt, setPrompt] = React.useState("");
  const [savedNotice, setSavedNotice] = React.useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = prompt.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", label: "You", text },
      {
        id: `a-${Date.now() + 1}`,
        sender: "ai",
        label: "Intake Assistant (Demo Preview)",
        text: "Frontend demo note recorded. Live AI intake connects to backend/ai_service (/api/v1/chat) once integrated.",
      },
    ]);
    setPrompt("");
  };

  return (
    <div className="space-y-gutter-lg">
      <PageHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/individual/dashboard" },
          { label: "AI Legal Intake" },
        ]}
        title="Guided AI Legal Intake"
        badge={<StatusBadge label="Intake Mode" tone="gold" />}
        actions={
          <Button variant="outline" size="sm" onClick={() => setSavedNotice(true)}>
            <Save className="h-4 w-4" aria-hidden="true" />
            <span>Save Draft</span>
          </Button>
        }
      />

      {savedNotice ? (
        <p role="status" className="p-3 rounded bg-emerald-50 border border-emerald-200 text-emerald-900 font-body text-body-sm">
          Draft NS-INT-0148 saved in this prototype session (demo UI).
        </p>
      ) : null}

      {/* 5-Stage Progress Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-sm">
        {INTAKE_STAGES.map((s) => (
          <div
            key={s.stage}
            className="p-3 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-1"
          >
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm">{s.stage}</span>
              <StatusBadge
                label={s.status}
                tone={s.status === "Done" ? "success" : "warning"}
              />
            </div>
            <p className="font-title text-label-lg">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        {/* Chat Column */}
        <section className="lg:col-span-8 rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col">
          <div className="p-gutter-md border-b border-light-border dark:border-dark-border flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-light-primary" aria-hidden="true" />
              <div>
                <h2 className="font-title text-title-md">Nyaya Saarathi AI Intake</h2>
                <p className="font-body text-label-sm text-light-on-surface-variant">
                  Session: Consumer Dispute – Defective Appliance (NS-INT-0148)
                </p>
              </div>
            </div>
            <Link
              href="/individual/ai/document-analysis"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-border font-label text-label-sm hover:border-light-primary"
            >
              <FileSearch className="h-4 w-4" aria-hidden="true" />
              <span>Analyse an Existing Document</span>
            </Link>
          </div>

          <div className="p-gutter-md space-y-gutter-md bg-light-background dark:bg-dark-background max-h-[420px] overflow-y-auto">
            {messages.map((m) => (
              <div
                key={m.id}
                className={
                  m.sender === "user"
                    ? "ml-auto max-w-[85%] p-3 rounded-md bg-light-primary dark:bg-cta text-light-on-primary space-y-1"
                    : "max-w-[90%] p-3 rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-1"
                }
              >
                <p className="font-label text-[11px] opacity-80">{m.label}</p>
                <p className="font-body text-body-sm">{m.text}</p>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSend}
            className="p-gutter-md border-t border-light-border dark:border-dark-border space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-light-on-surface-variant">
              <span className="inline-flex items-center gap-1.5">
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Evidence attachments supported once storage is connected (PDF, PNG, JPG)</span>
              </span>
              <span>AI assists structuring only; not legal advice.</span>
            </div>
            <div className="flex gap-2">
              <Input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Add details or clarify timeline..."
                aria-label="Intake message"
              />
              <Button type="submit">
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send</span>
              </Button>
            </div>
          </form>
        </section>

        {/* Right Sidebar: Evidence & Case Document CTA */}
        <aside className="lg:col-span-4 space-y-gutter-md">
          <div className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-md">Evidence Checklist</h2>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                3 Uploaded • 1 Missing
              </span>
            </div>
            <ul className="space-y-2 font-body text-body-sm">
              <li className="flex items-center justify-between gap-2">
                <span className="truncate">Appliance_Warranty_Invoice.jpg</span>
                <StatusBadge label="Uploaded" tone="success" />
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="truncate">Service_Center_Email_Thread.pdf</span>
                <StatusBadge label="Uploaded" tone="success" />
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="truncate">Bank_UPI_Payment_Receipt.png</span>
                <StatusBadge label="Uploaded" tone="success" />
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="truncate">Service Escalation Job-Sheet</span>
                <StatusBadge label="Missing" tone="warning" />
              </li>
            </ul>
          </div>

          <div className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-accent/60 space-y-gutter-sm">
            <StatusBadge label="Stage 5: Case Document Ready" tone="gold" />
            <h2 className="font-title text-title-md">
              Draft Case Document (v1.2)
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Review and approve your structured case document before requesting an
              advocate.
            </p>
            <ul className="list-disc pl-5 font-body text-label-sm text-light-on-surface-variant space-y-1">
              <li>Parties &amp; District Consumer Forum Jurisdiction</li>
              <li>4-point Chronology (2 Confirmed, 1 Inferred, 1 Unverified)</li>
              <li>Relief Sought (₹48,500 Refund / Replacement)</li>
            </ul>
            <Link
              href="/individual/ai/case-document-review"
              className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-sm hover:bg-light-secondary transition-colors"
            >
              Review &amp; Approve Case Document
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
