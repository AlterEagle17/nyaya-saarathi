"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  Minus,
  Plus,
  Search,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusBadge } from "@/components/common/StatusBadge";

export default function AdvocateAiDocumentViewerPage() {
  const [page, setPage] = React.useState(8);
  const [zoom, setZoom] = React.useState(100);
  const [query, setQuery] = React.useState("");
  const [chatInput, setChatInput] = React.useState("");
  const [aiObs, setAiObs] = React.useState(
    "Clause 11.2 restricts compensation to ₹5 per sq.ft. per month. Under Section 18(1) of RERA, 2016, statutory interest applies for every month of delay."
  );

  return (
    <div className="min-h-screen flex flex-col bg-light-background dark:bg-dark-background">
      <header className="sticky top-0 z-30 h-16 bg-light-surface dark:bg-dark-surface border-b border-light-border dark:border-dark-border px-gutter-md sm:px-gutter-lg flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm min-w-0">
          <Link
            href="/advocate/ai/document-analysis"
            className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant hover:text-light-primary shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Analysis</span>
          </Link>
          <span className="text-light-border">|</span>
          <h1 className="font-title text-title-md truncate">
            Builder_Buyer_Agreement_2023.pdf
          </h1>
          <StatusBadge label="Advocate Portal" tone="gold" />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/advocate/ai/workspace"
            className="hidden sm:inline-flex items-center px-3 py-1.5 rounded border border-light-border font-label text-label-sm hover:border-light-primary"
          >
            Return to AI Workspace
          </Link>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              setAiObs(
                "Demo download notice: Encrypted file download will stream from Supabase Storage."
              )
            }
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download</span>
          </Button>
        </div>
      </header>

      <div className="flex-1 max-w-7xl w-full mx-auto p-gutter-md sm:p-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        <aside className="lg:col-span-4 rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div className="space-y-gutter-md">
            <div>
              <h2 className="font-title text-title-md">
                Document Summary &amp; Findings
              </h2>
              <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">
                Agreement for Sale (Unit 904). Promised possession: 31 Dec 2025.
                Clause 11.2 caps delay compensation below RERA Section 18 statutory
                interest.
              </p>
            </div>

            <div className="p-3 rounded bg-light-background dark:bg-dark-surface-container border border-light-border dark:border-dark-border space-y-1">
              <p className="font-label text-label-sm text-light-primary">
                AI Legal Observation • Page 8, Clause 11.2
              </p>
              <p className="font-body text-body-sm">{aiObs}</p>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!chatInput.trim()) return;
              setAiObs(
                `Demo observation for "${chatInput.trim()}": Check Clause 11.2 on Page 8 against RERA Section 18(1). Verify statutory citations independently.`
              );
              setChatInput("");
            }}
            className="flex gap-2 pt-gutter-sm border-t border-light-border dark:border-dark-border"
          >
            <Input
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Query clause or RERA conflict..."
              aria-label="Ask AI about agreement"
            />
            <Button type="submit" size="icon" aria-label="Send">
              <Send className="h-4 w-4" aria-hidden="true" />
            </Button>
          </form>
        </aside>

        <section className="lg:col-span-8 space-y-gutter-md">
          <div className="p-3 rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                aria-label="Previous page"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="font-label text-label-sm">Page {page} of 18</span>
              <Button
                variant="outline"
                size="icon"
                aria-label="Next page"
                disabled={page >= 18}
                onClick={() => setPage((p) => Math.min(18, p + 1))}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                aria-label="Zoom out"
                onClick={() => setZoom((z) => Math.max(80, z - 10))}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="font-label text-label-sm w-12 text-center">
                {zoom}%
              </span>
              <Button
                variant="outline"
                size="icon"
                aria-label="Zoom in"
                onClick={() => setZoom((z) => Math.min(140, z + 10))}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            <div className="relative w-full sm:w-56">
              <Search className="h-4 w-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search within document..."
                aria-label="Search within document"
                className="pl-9"
              />
            </div>
          </div>

          <div
            style={{ fontSize: `${zoom}%` }}
            className="p-gutter-xl rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md min-h-[420px]"
          >
            <div className="flex items-center justify-between pb-2 border-b border-light-border dark:border-dark-border font-label text-label-sm text-light-on-surface-variant">
              <span>AGREEMENT FOR SALE (UNIT 904)</span>
              <span>Page {page}</span>
            </div>

            <p className="font-body text-body-sm">
              <strong>11.1 Possession Timeline:</strong> The Promoter agrees to hand
              over possession of the said Apartment on or before 31 December 2025.
            </p>
            <p className="p-3 rounded bg-tertiary-95 border border-accent/40 font-body text-body-sm text-on-accent">
              <strong>11.2 Delay Compensation:</strong> In the event of delay beyond the
              grace period, the Promoter shall pay compensation at the rate of{" "}
              <mark className="px-1 rounded bg-accent/30">₹5 per sq.ft. per month</mark>{" "}
              of carpet area.
            </p>
            <p className="font-body text-body-sm">
              <strong>11.3 Statutory Remedies:</strong> Nothing herein shall prejudice
              remedies available to the Allottee under applicable law.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
