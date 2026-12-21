"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Info } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";

export default function SubmitLegalRequestPage() {
  const [consent, setConsent] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [sent, setSent] = React.useState(false);

  const handleConfirm = () => {
    if (!consent) {
      setError("Please confirm consent to share your approved Case Document.");
      return;
    }
    setError(null);
    setSent(true);
  };

  return (
    <div className="space-y-gutter-lg max-w-4xl">
      <PageHeader
        breadcrumbs={[
          { label: "Find an Advocate", href: "/individual/find-advocate" },
          { label: "Confirm Request" },
        ]}
        title="Confirm Advocate Conversation Request"
      />

      <div className="p-gutter-md rounded-md bg-light-surface-container dark:bg-dark-surface border border-light-border dark:border-dark-border flex items-start gap-2.5">
        <Info className="h-5 w-5 text-light-primary dark:text-dark-primary shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <h2 className="font-title text-title-md">Two-Stage Advocate Engagement</h2>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Sending this request shares your approved case document so the advocate can
            decide whether to accept an initial conversation (<strong>Stage 1</strong>).
            An active case workspace is created only if the advocate separately accepts
            the case (<strong>Stage 2</strong>) after speaking with you.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-title text-title-md">Selected Advocate</h3>
            <Link
              href="/individual/find-advocate"
              className="font-label text-label-sm text-light-primary hover:underline"
            >
              Change
            </Link>
          </div>
          <p className="font-title text-title-md">Adv. Meera Deshmukh</p>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Bar Council Verified • Consumer &amp; Civil Law • Bengaluru • 11 Years Experience
          </p>
        </section>

        <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-title text-title-md">Approved Case Document</h3>
            <Link
              href="/individual/ai/case-document-review"
              className="font-label text-label-sm text-light-primary hover:underline"
            >
              Review
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-label text-label-sm">DOC-NS-2026-0148</span>
            <StatusBadge label="Version 1.2 Approved" tone="success" />
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Defective Home Appliance &amp; Warranty Refusal • Consumer Protection
          </p>
        </section>
      </div>

      <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
        <h3 className="font-title text-title-md">
          Supporting Documents &amp; Request Summary
        </h3>
        <div className="flex flex-wrap gap-2">
          {[
            "Appliance_Warranty_Invoice.jpg",
            "Service_Center_Email_Thread.pdf",
            "Bank_UPI_Payment_Receipt.png",
          ].map((file) => (
            <span
              key={file}
              className="px-2.5 py-1 rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-border dark:border-dark-border font-label text-label-sm"
            >
              {file}
            </span>
          ))}
        </div>
        <p className="font-body text-body-sm text-light-on-surface-variant">
          Seeking legal advice and representation regarding a defective ₹48,500
          inverter refrigerator under an active 24-month warranty, where the authorized
          service center failed to repair or replace the compressor after 45 days.
        </p>

        <label className="flex items-start gap-2 font-body text-body-sm cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 rounded border-light-border text-light-primary focus:ring-accent"
          />
          <span>
            I consent to share my approved Case Document (Version 1.2) and the 3
            supporting files above with <strong>Adv. Meera Deshmukh</strong> solely for
            evaluating this conversation request under Nyaya Saarathi&apos;s privacy
            policy.
          </span>
        </label>

        {error ? (
          <p role="alert" className="font-body text-body-sm text-red-700">
            {error}
          </p>
        ) : null}

        {sent ? (
          <div
            role="status"
            className="p-gutter-md rounded bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2"
          >
            <div className="flex items-center gap-2 font-title text-label-lg">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Conversation Request Preview Recorded (NS-2026-0148)</span>
            </div>
            <p className="font-body text-body-sm">
              Demo state only: No real backend submission occurred. Live requests will
              be handled by Database Service (`POST /api/v1/requests`).
            </p>
            <Link
              href="/individual/requests"
              className="inline-block font-label text-label-sm underline"
            >
              Track in My Legal Requests →
            </Link>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <Link
              href="/individual/find-advocate"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded border border-light-border font-label text-label-sm hover:bg-light-surface-container"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back</span>
            </Link>
            <Button onClick={handleConfirm}>
              Confirm &amp; Send Conversation Request
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}
