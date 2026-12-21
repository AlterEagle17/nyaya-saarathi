"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, FileText, SplitSquareHorizontal, Upload } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AdvocateAiDocumentAnalysisPage() {
  const [analysed, setAnalysed] = React.useState(true);
  const [question, setQuestion] = React.useState("");
  const [qaReply, setQaReply] = React.useState(
    "Ask about any clause in Builder_Buyer_Agreement_2023.pdf to cross-check against RERA provisions."
  );

  return (
    <div className="space-y-gutter-lg">
      <PageHeader
        breadcrumbs={[
          { label: "Advocate AI Workspace", href: "/advocate/ai/workspace" },
          { label: "Document Analysis" },
        ]}
        title="Advocate AI Document Analysis"
        badge={<StatusBadge label="Advocate Research Mode" tone="gold" />}
        actions={
          <>
            <Link
              href="/advocate/ai/workspace"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-light-border font-label text-label-sm hover:border-light-primary"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to AI Workspace</span>
            </Link>
            <Link
              href="/advocate/ai/document-viewer"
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
                Statutory &amp; Clause Document Analysis
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Analyse agreements, pleadings, or orders to extract key clauses,
                statutory references, and evidentiary gaps.
              </p>
            </div>

            <div className="p-gutter-lg rounded border border-dashed border-light-border dark:border-dark-border bg-light-background dark:bg-dark-surface-container text-center space-y-1">
              <Upload className="h-6 w-6 mx-auto text-light-primary" aria-hidden="true" />
              <p className="font-label text-label-sm">
                Drop client agreement, notice, or court order (Demo Preview)
              </p>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                Advocate workspace confidential processing (Max 25 MB)
              </p>
            </div>

            <div className="p-3 rounded bg-light-background dark:bg-dark-surface-container border border-light-border dark:border-dark-border flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-light-primary" aria-hidden="true" />
                <div>
                  <p className="font-label text-label-sm">
                    Builder_Buyer_Agreement_2023.pdf
                  </p>
                  <p className="font-body text-label-sm text-light-on-surface-variant">
                    PDF Document • 2.8 MB • 18 Pages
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
                  Legal Summary &amp; Observations
                </h2>
                <StatusBadge label="For Advocate Verification" tone="warning" />
              </div>

              <div className="space-y-2 font-body text-body-sm text-light-on-surface-variant">
                <p>
                  <strong>Document Summary:</strong> Agreement for Sale (Tower B, Unit
                  904) executed on 12 Mar 2023; promised possession date: 31 Dec 2025.
                </p>
                <p>
                  <strong>Applicable Statutes:</strong> RERA Act, 2016 (Sec 18) •
                  Consumer Protection Act, 2019 • Indian Contract Act, 1872.
                </p>
                <h3 className="font-title text-label-lg text-light-on-surface dark:text-dark-on-surface pt-1">
                  Key Clauses &amp; Legal Issues
                </h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    Clause 11.2 (Delay Compensation): Caps compensation at ₹5/sq.ft.,
                    conflicting with RERA Section 18 statutory interest rules.
                  </li>
                  <li>
                    Clause 14 (Force Majeure): Broadly drafted without specifying
                    regulatory stop-work triggers.
                  </li>
                </ul>
                <h3 className="font-title text-label-lg text-light-on-surface dark:text-dark-on-surface pt-1">
                  Missing Information &amp; Inconsistencies
                </h3>
                <p>
                  Annexure C (Payment Schedule) is referenced in Clause 5 but missing
                  from the uploaded PDF. Occupancy Certificate status is unverified.
                </p>
              </div>
            </section>
          ) : null}
        </div>

        <aside className="lg:col-span-5 p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md h-fit">
          <div>
            <h2 className="font-title text-title-md">Document Research Q&amp;A</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Query clauses, statutory conflicts, or missing annexures.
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
                `Demo research note for "${question.trim()}": Clause 11.2 compensation cap may conflict with Section 18(1) of RERA, 2016. Live analysis connects to backend/ai_service.`
              );
              setQuestion("");
            }}
            className="flex gap-2"
          >
            <Input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask about a clause or statute..."
              aria-label="Document research question"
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
