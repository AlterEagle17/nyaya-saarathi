"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, FileText, SplitSquareHorizontal, Upload } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function IndividualAiDocumentAnalysisPage() {
  const [analysed, setAnalysed] = React.useState(true);
  const [question, setQuestion] = React.useState("");
  const [qaReply, setQaReply] = React.useState(
    "Ask me any question about Rental_Agreement_2025.pdf—for example, what happens if your deposit refund is delayed."
  );

  return (
    <div className="space-y-gutter-lg">
      <PageHeader
        breadcrumbs={[
          { label: "Individual AI Legal Assistant", href: "/individual/ai/assistant" },
          { label: "Document Analysis" },
        ]}
        title="Individual AI Document Analysis"
        badge={<StatusBadge label="Individual Portal" tone="primary" />}
        actions={
          <>
            <Link
              href="/individual/ai/assistant"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-light-border font-label text-label-sm hover:border-light-primary"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Assistant</span>
            </Link>
            <Link
              href="/individual/ai/document-viewer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-sm hover:bg-light-secondary transition-colors"
            >
              <SplitSquareHorizontal className="h-4 w-4" aria-hidden="true" />
              <span>Open Analysed Document</span>
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        <div className="lg:col-span-7 space-y-gutter-md">
          <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
            <div>
              <h2 className="font-title text-title-md">
                Upload &amp; Analyse a Legal Document
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Understand agreements, legal notices, or receipts in plain language
                before consulting an advocate.
              </p>
            </div>

            <div className="p-gutter-lg rounded border border-dashed border-light-border dark:border-dark-border bg-light-background dark:bg-dark-surface-container text-center space-y-1">
              <Upload className="h-6 w-6 mx-auto text-light-primary" aria-hidden="true" />
              <p className="font-label text-label-sm">
                Drop your PDF, DOCX, JPG, or PNG here (Demo Preview)
              </p>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                Private to your Individual account (Max 15 MB)
              </p>
            </div>

            <div className="p-3 rounded bg-light-background dark:bg-dark-surface-container border border-light-border dark:border-dark-border flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-light-primary" aria-hidden="true" />
                <div>
                  <p className="font-label text-label-sm">Rental_Agreement_2025.pdf</p>
                  <p className="font-body text-label-sm text-light-on-surface-variant">
                    PDF Document • 1.24 MB • 4 Pages
                  </p>
                </div>
              </div>
              <Button size="sm" onClick={() => setAnalysed(true)}>
                Analyse Document (Demo)
              </Button>
            </div>
          </section>

          {analysed ? (
            <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-title text-title-md">
                  AI Document Summary &amp; Key Findings
                </h2>
                <StatusBadge label="Advisory • Review Recommended" tone="gold" />
              </div>
              <div className="space-y-2 font-body text-body-sm text-light-on-surface-variant">
                <p>
                  <strong>Document Overview:</strong> 11-month residential Leave &amp;
                  License Agreement for Flat 402, Shivaji Nagar, Pune.
                </p>
                <p>
                  <strong>Important Dates &amp; Amounts:</strong> Term: 01 Jan – 30 Nov
                  2025 • Deposit: ₹45,000 • Refund Window: 15 days.
                </p>
                <h3 className="font-title text-label-lg text-light-on-surface dark:text-dark-on-surface pt-1">
                  Key Clauses &amp; Findings
                </h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    Clause 4 (Refund Timeline): Deposit must be refunded within 15 days
                    of handing over keys.
                  </li>
                  <li>
                    Clause 7 (Notice Period): Requires 1 month written notice from
                    either party.
                  </li>
                </ul>
                <h3 className="font-title text-label-lg text-light-on-surface dark:text-dark-on-surface pt-1">
                  Missing Information &amp; Potential Inconsistencies
                </h3>
                <p>
                  Clause 9 allows repair deductions without requiring itemized bills or
                  receipts. Stamp duty registration number is not visible on page 1.
                </p>
              </div>
            </section>
          ) : null}
        </div>

        <aside className="lg:col-span-5 p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md h-fit">
          <div>
            <h2 className="font-title text-title-md">Ask About This Document</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Clarify clauses or terms in plain language.
            </p>
          </div>
          <div className="p-gutter-md rounded bg-light-background dark:bg-dark-surface-container border border-light-border dark:border-dark-border font-body text-body-sm">
            {qaReply}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!question.trim()) return;
              setQaReply(
                `Demo preview for "${question.trim()}": Under Clause 4, the ₹45,000 deposit must be returned within 15 days of key handover. Live document Q&A connects to backend/ai_service.`
              );
              setQuestion("");
            }}
            className="flex gap-2"
          >
            <Input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask about a clause..."
              aria-label="Ask about this document"
            />
            <Button type="submit" size="sm">
              Ask
            </Button>
          </form>
        </aside>
      </div>
    </div>
  );
}
