"use client";

import * as React from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, CheckCircle2, Lightbulb } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";

export default function CaseDocumentReviewPage() {
  const [confirmed, setConfirmed] = React.useState(false);
  const [approved, setApproved] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleApprove = () => {
    if (!confirmed) {
      setError("Please check the review confirmation box before approving.");
      return;
    }
    setError(null);
    setApproved(true);
  };

  return (
    <div className="space-y-gutter-lg max-w-5xl">
      <PageHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/individual/dashboard" },
          { label: "AI Legal Intake", href: "/individual/ai/assistant" },
          { label: "Case Document Review" },
        ]}
        title="Review Your Case Document"
        badge={
          <StatusBadge
            label={approved ? "Version 1.2 Approved & Locked" : "Pending User Review"}
            tone={approved ? "success" : "warning"}
          />
        }
        actions={
          <Link
            href="/individual/ai/assistant"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-light-border font-label text-label-sm hover:border-light-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to AI Assistant</span>
          </Link>
        }
      />

      <div className="p-gutter-md rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-wrap items-center gap-2 font-label text-label-sm">
        <span>Fact Classification Key:</span>
        <StatusBadge label="Confirmed (User/Document Verified)" tone="success" />
        <StatusBadge label="Inferred (AI Derived – Please Verify)" tone="warning" />
        <StatusBadge label="Unverified (Missing Proof / Pending)" tone="danger" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        <div className="p-gutter-md rounded-md bg-amber-50 border border-amber-200 text-amber-950 flex items-start gap-2.5">
          <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1 font-body text-body-sm">
            <h3 className="font-title text-label-lg">Missing Information Warning</h3>
            <p>
              No written job-sheet or escalation ticket number from the authorized
              service centre was uploaded. This fact is marked Unverified and may be
              requested by an advocate during initial conversation.
            </p>
          </div>
        </div>

        <div className="p-gutter-md rounded-md bg-light-surface-container dark:bg-dark-surface border border-light-border dark:border-dark-border flex items-start gap-2.5">
          <Lightbulb className="h-5 w-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1 font-body text-body-sm">
            <h3 className="font-title text-label-lg">
              AI Structuring Suggestions (Advisory Only)
            </h3>
            <p className="text-light-on-surface-variant">
              Consider confirming the exact date of the second technician visit in
              Section 2. Nyaya Saarathi AI does not assess legal merit or predict case
              outcomes.
            </p>
          </div>
        </div>
      </div>

      {/* Sections 01 - 04 */}
      <div className="space-y-gutter-md">
        <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-title text-title-md">
              SECTION 01 • Parties &amp; Jurisdiction
            </h3>
            <StatusBadge label="Confirmed" tone="success" />
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            <strong>Complainant (Individual):</strong> Aarav Sharma, Indiranagar,
            Bengaluru, Karnataka – 560038.
            <br />
            <strong>Opposite Party:</strong> Apex Home Appliances Pvt. Ltd. &amp; Metro
            Retail Electronics, Bengaluru.
            <br />
            <strong>Territorial Jurisdiction:</strong> District Consumer Disputes
            Redressal Commission, Bengaluru Urban.
          </p>
        </section>

        <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-title text-title-md">
              SECTION 02 • Chronology of Facts
            </h3>
            <StatusBadge label="Inferred" tone="warning" />
          </div>
          <ol className="list-decimal pl-5 space-y-1.5 font-body text-body-sm text-light-on-surface-variant">
            <li>
              <strong>14 Mar 2026 [Confirmed – Tax Invoice]:</strong> Purchased a
              1.5-Ton Inverter Refrigerator (Model AX-420) for ₹48,500 via UPI with a
              24-month warranty.
            </li>
            <li>
              <strong>02 Oct 2026 [Confirmed – Email Thread]:</strong> Compressor
              cooling failure reported to customer care; service request registered.
            </li>
            <li>
              <strong>19 Oct 2026 [Inferred – User Chat]:</strong> Technician verbally
              stated motherboard replacement was required; unresolved after 30 days.
            </li>
            <li>
              <strong>11 Nov 2026 [Unverified – No Job Sheet]:</strong> Follow-up
              escalation allegedly closed without resolution or written job-sheet.
            </li>
          </ol>
        </section>

        <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-title text-title-md">
              SECTION 03 • Identified Issues &amp; Applicable Context
            </h3>
            <StatusBadge label="Inferred" tone="warning" />
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Deficiency in Service &amp; Defective Goods under the Consumer Protection
            Act, 2019 (Section 2(11) &amp; Section 35) — failure to honor an active
            24-month written warranty within a reasonable timeframe.
          </p>
        </section>

        <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-title text-title-md">
              SECTION 04 • Relief Sought by User
            </h3>
            <StatusBadge label="Confirmed" tone="success" />
          </div>
          <ul className="list-disc pl-5 font-body text-body-sm text-light-on-surface-variant space-y-1">
            <li>Full replacement of the defective unit or refund of ₹48,500.</li>
            <li>Reasonable compensation for inconvenience plus formal legal notice drafting.</li>
          </ul>
        </section>
      </div>

      {/* Approve Box */}
      <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-accent/60 space-y-gutter-md">
        <div>
          <h3 className="font-title text-title-md">Approve Case Document</h3>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Approving locks Version 1.2 for advocate review. Editing later creates a
            new draft version.
          </p>
        </div>

        {approved ? (
          <div className="p-gutter-md rounded bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2">
            <div className="flex items-center gap-2 font-title text-label-lg">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              <span>Version Locked &amp; Approved (Demo Preview)</span>
            </div>
            <p className="font-body text-body-sm">
              This demo shows a possible next step. Advocate matching and conversation
              requests are not connected in this preview.
            </p>
            <Link
              href="/individual/find-advocate"
              className="inline-flex items-center px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-sm"
            >
              Find Recommended Advocates →
            </Link>
          </div>
        ) : (
          <div className="space-y-gutter-sm">
            <label className="flex items-start gap-2 font-body text-body-sm cursor-pointer">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="mt-1 rounded border-light-border text-light-primary focus:ring-accent"
              />
              <span>
                I have reviewed the facts, sources, and classifications above, and
                approve this case document to be shared when I request an advocate.
              </span>
            </label>
            {error ? (
              <p role="alert" className="font-body text-body-sm text-red-700">
                {error}
              </p>
            ) : null}
            <Button onClick={handleApprove}>Approve &amp; Continue</Button>
          </div>
        )}
      </section>
    </div>
  );
}
