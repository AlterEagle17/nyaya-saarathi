"use client";

import * as React from "react";
import Link from "next/link";
import { Bot, FileSearch, Send } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

interface ResearchMessage {
  id: string;
  sender: "ai" | "advocate";
  text: string;
}

const SUGGESTIONS = [
  "Find Karnataka RERA Section 18 interest precedents",
  "Draft legal notice for delayed possession",
  "Summarize gaps in client's approved case doc",
];

export default function AdvocateAiWorkspacePage() {
  const [context, setContext] = React.useState("CASE-2026-0089");
  const [query, setQuery] = React.useState("");
  const [history, setHistory] = React.useState<ResearchMessage[]>([
    {
      id: "init",
      sender: "ai",
      text: "Select an active case context or enter a statutory query. All citations and drafts are generated for advocate verification before filing.",
    },
  ]);

  const runResearch = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setHistory((prev) => [
      ...prev,
      { id: `q-${Date.now()}`, sender: "advocate", text: `[${context}] ${trimmed}` },
      {
        id: `a-${Date.now() + 1}`,
        sender: "ai",
        text: "Demo research preview: Statutory lookup and precedent RAG will connect to backend/ai_service (/api/v1/chat & /api/v1/timeline). Verify all citations independently before filing.",
      },
    ]);
    setQuery("");
  };

  return (
    <div className="space-y-gutter-lg">
      <PageHeader
        title="Advocate AI Legal Research Workspace"
        description="Dedicated statutory research, precedent lookup, and pleading drafting for advocates."
        badge={<StatusBadge label="Advocate Research Mode" tone="gold" />}
        actions={
          <Link
            href="/advocate/ai/document-analysis"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-light-border font-label text-label-sm hover:border-light-primary"
          >
            <FileSearch className="h-4 w-4" aria-hidden="true" />
            <span>Analyse an Existing Document</span>
          </Link>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        <aside className="lg:col-span-4 space-y-gutter-md">
          <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-sm">
            <h2 className="font-title text-title-md">Active Case Context</h2>
            <Select
              aria-label="Select active case context"
              value={context}
              onChange={(e) => setContext(e.target.value)}
            >
              <option value="CASE-2026-0089">
                CASE-2026-0089 • RERA Possession Delay
              </option>
              <option value="CASE-2026-0084">
                CASE-2026-0084 • Wrongful Termination
              </option>
              <option value="GENERAL">General Statutory Research</option>
            </Select>

            <div className="pt-2 space-y-2">
              <p className="font-label text-label-sm text-light-on-surface-variant">
                Suggested Research Prompts
              </p>
              {SUGGESTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => runResearch(item)}
                  className="w-full text-left p-2.5 rounded border border-light-border dark:border-dark-border bg-light-background dark:bg-dark-surface-container hover:border-light-primary font-label text-label-sm transition-colors cursor-pointer"
                >
                  {item}
                </button>
              ))}
            </div>
          </section>

          <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-2">
            <h2 className="font-title text-title-md">Document Tools</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Analyse an existing client document independently of an active case.
            </p>
            <Link
              href="/advocate/ai/document-analysis"
              className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-primary hover:underline"
            >
              <span>Open Advocate Document Analysis →</span>
            </Link>
          </section>
        </aside>

        <section className="lg:col-span-8 rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col min-h-[420px]">
          <div className="p-gutter-md border-b border-light-border dark:border-dark-border flex items-center gap-2">
            <Bot className="h-5 w-5 text-light-primary" aria-hidden="true" />
            <h2 className="font-title text-title-md">Advocate Research Assistant</h2>
          </div>

          <div className="flex-1 p-gutter-md space-y-gutter-md bg-light-background dark:bg-dark-background overflow-y-auto">
            {history.map((item) => (
              <div
                key={item.id}
                className={
                  item.sender === "advocate"
                    ? "ml-auto max-w-[85%] p-3 rounded-md bg-light-primary dark:bg-cta text-light-on-primary font-body text-body-sm"
                    : "max-w-[90%] p-3 rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border font-body text-body-sm"
                }
              >
                {item.text}
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runResearch(query);
            }}
            className="p-gutter-md border-t border-light-border dark:border-dark-border flex gap-2"
          >
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter statutory query, section, or drafting instruction..."
              aria-label="Statutory research query"
            />
            <Button type="submit">
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Run Research</span>
            </Button>
          </form>
        </section>
      </div>
    </div>
  );
}
