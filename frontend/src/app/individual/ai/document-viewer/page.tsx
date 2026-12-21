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

export default function IndividualAiDocumentViewerPage() {
  const [page, setPage] = React.useState(2);
  const [zoom, setZoom] = React.useState(100);
  const [query, setQuery] = React.useState("");
  const [chatInput, setChatInput] = React.useState("");
  const [aiNote, setAiNote] = React.useState(
    "Clause 4 states that the ₹45,000 security deposit shall be refunded within 15 days of handing over peaceful possession and keys."
  );

  return (
    <div className="min-h-screen flex flex-col bg-light-background dark:bg-dark-background">
      {/* Compact Viewer Header */}
      <header className="sticky top-0 z-30 h-16 bg-light-surface dark:bg-dark-surface border-b border-light-border dark:border-dark-border px-gutter-md sm:px-gutter-lg flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm min-w-0">
          <Link
            href="/individual/ai/document-analysis"
            className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant hover:text-light-primary shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Analysis</span>
          </Link>
          <span className="text-light-border">|</span>
          <h1 className="font-title text-title-md truncate">
            Rental_Agreement_2025.pdf
          </h1>
          <StatusBadge label="Individual Portal" tone="primary" />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/individual/ai/assistant"
            className="hidden sm:inline-flex items-center px-3 py-1.5 rounded border border-light-border font-label text-label-sm hover:border-light-primary"
          >
            Return to AI Legal Assistant
          </Link>
          <Button size="sm" variant="outline" onClick={() => setAiNote("Demo download notice: Document download will stream from Supabase Storage.")}>
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download</span>
          </Button>
        </div>
      </header>

      {/* Split Pane */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-gutter-md sm:p-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        {/* Left AI Summary & Observation */}
        <aside className="lg:col-span-4 rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div className="space-y-gutter-md">
            <div>
              <h2 className="font-title text-title-md">
                Document Summary &amp; Findings
              </h2>
              <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">
                11-month residential Leave &amp; License Agreement. Key highlight:
                ₹45,000 security deposit must be refunded within 15 days of key
                handover (Clause 4).
              </p>
            </div>

            <div className="p-3 rounded bg-light-background dark:bg-dark-surface-container border border-light-border dark:border-dark-border space-y-1">
              <p className="font-label text-label-sm text-light-primary">
                AI Observation • Page 2, Clause 4
              </p>
              <p className="font-body text-body-sm">{aiNote}</p>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!chatInput.trim()) return;
              setAiNote(
                `Demo response for "${chatInput.trim()}": See Clause 4 on Page 2 for deposit refund terms. Live Q&A connects to backend/ai_service.`
              );
              setChatInput("");
            }}
            className="flex gap-2 pt-gutter-sm border-t border-light-border dark:border-dark-border"
          >
            <Input
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask about a clause..."
              aria-label="Ask AI about document"
            />
            <Button type="submit" size="icon" aria-label="Send">
              <Send className="h-4 w-4" aria-hidden="true" />
            </Button>
          </form>
        </aside>

        {/* Right Document Viewer */}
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
              <span className="font-label text-label-sm">Page {page} of 4</span>
              <Button
                variant="outline"
                size="icon"
                aria-label="Next page"
                disabled={page >= 4}
                onClick={() => setPage((p) => Math.min(4, p + 1))}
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
              <span>LEAVE AND LICENSE AGREEMENT</span>
              <span>Page {page}</span>
            </div>

            <p className="font-body text-body-sm">
              <strong>3. Monthly License Fee:</strong> The Licensee shall pay ₹18,000
              per calendar month on or before the 5th day of each month.
            </p>
            <p className="p-3 rounded bg-tertiary-95 border border-accent/40 font-body text-body-sm text-on-accent">
              <strong>4. Security Deposit &amp; Refund:</strong> The Licensee has
              deposited ₹45,000 (Rupees Forty-Five Thousand Only). The Licensor shall
              refund the deposit within <mark className="px-1 rounded bg-accent/30">15 days</mark> of
              peaceful handover of keys, after deducting verified unpaid utility dues.
            </p>
            <p className="font-body text-body-sm">
              <strong>5. Maintenance &amp; Society Charges:</strong> Regular society
              maintenance shall be borne by the Licensor unless otherwise agreed in
              writing.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
