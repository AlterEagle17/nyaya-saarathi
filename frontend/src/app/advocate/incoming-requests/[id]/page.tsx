"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function IncomingRequestDetailsPage() {
  const params = useParams<{ id: string }>();
  const requestId = params.id ?? "NS-2026-0148";

  const [stage1Status, setStage1Status] = React.useState<
    "pending" | "accepted" | "rejected"
  >("pending");
  const [rejectReason, setRejectReason] = React.useState("");
  const [stage2Status, setStage2Status] = React.useState<
    "locked" | "accepted" | "rejected" | "confirmed"
  >("locked");

  return (
    <div className="space-y-gutter-lg max-w-5xl">
      <PageHeader
        breadcrumbs={[
          { label: "Incoming Requests", href: "/advocate/incoming-requests" },
          { label: requestId },
        ]}
        title="Stage 1 Conversation Request Review"
      />

      {/* User-Approved Case Document */}
      <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <StatusBadge
              label="User-Approved Case Document (DOC-NS-2026-0148 • v1.2)"
              tone="primary"
            />
            <h2 className="mt-2 font-headline text-title-lg">
              Defective Home Appliance &amp; Warranty Refusal
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Client: Aarav Sharma • Bengaluru
            </p>
          </div>
        </div>

        <div className="space-y-gutter-md pt-gutter-sm border-t border-light-border dark:border-dark-border font-body text-body-sm">
          <div>
            <h3 className="font-title text-label-lg">
              01. Parties &amp; Jurisdiction [Confirmed]
            </h3>
            <p className="text-light-on-surface-variant">
              Complainant: Aarav Sharma (Indiranagar, Bengaluru). Opposite Party: Apex
              Home Appliances Pvt. Ltd. &amp; Metro Retail Electronics.
            </p>
          </div>
          <div>
            <h3 className="font-title text-label-lg">
              02. Chronology [2 Confirmed, 1 Inferred, 1 Unverified]
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-light-on-surface-variant">
              <li>14 Mar 2026 [Confirmed]: Purchased AX-420 Inverter Refrigerator (₹48,500) with 24-month warranty.</li>
              <li>02 Oct 2026 [Confirmed]: Compressor cooling failure reported.</li>
              <li>19 Oct 2026 [Inferred]: Technician verbally noted motherboard replacement needed.</li>
              <li>11 Nov 2026 [Unverified]: Escalation closed without written job-sheet.</li>
            </ul>
          </div>
          <div>
            <h3 className="font-title text-label-lg">
              03. Supporting Evidence Shared (3 Files)
            </h3>
            <p className="text-light-on-surface-variant">
              Appliance_Warranty_Invoice.jpg • Service_Center_Email_Thread.pdf • Bank_UPI_Payment_Receipt.png
            </p>
          </div>
        </div>
      </section>

      {/* Stage 1 & Stage 2 Separated Decision Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
        {/* Stage 1 */}
        <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
          <StatusBadge label="Stage 1 – Conversation Decision" tone="gold" />
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Accepting a conversation opens secure messaging with the individual. It
            does <strong>not</strong> create an active case workspace. You will make a
            separate Stage 2 decision after speaking.
          </p>

          {stage1Status === "accepted" ? (
            <div className="p-3 rounded bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2">
              <p className="font-label text-label-sm">
                Stage 1 Conversation Accepted (Demo Preview).
              </p>
              <Link
                href="/advocate/messages"
                className="inline-block font-label text-label-sm underline"
              >
                Open Conversation →
              </Link>
            </div>
          ) : stage1Status === "rejected" ? (
            <div className="p-3 rounded bg-red-50 border border-red-200 text-red-900 font-label text-label-sm">
              Stage 1 Conversation Rejected (Demo Preview).
            </div>
          ) : (
            <div className="space-y-gutter-sm">
              <Button
                className="w-full"
                onClick={() => {
                  setStage1Status("accepted");
                  setStage2Status("locked");
                }}
              >
                Accept Conversation (Stage 1)
              </Button>
              <div className="flex gap-2">
                <Input
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Optional rejection reason"
                  aria-label="Optional rejection reason"
                />
                <Button
                  variant="danger"
                  onClick={() => setStage1Status("rejected")}
                >
                  Reject
                </Button>
              </div>
            </div>
          )}
        </section>

        {/* Stage 2 */}
        <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
          <StatusBadge label="Stage 2 – Final Case Decision" tone="primary" />
          <h3 className="font-title text-title-md">Accept or Reject Case</h3>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Available separately after Stage 1 conversation acceptance and initial
            discussion.
          </p>

          {stage1Status !== "accepted" ? (
            <p className="p-3 rounded bg-light-surface-container dark:bg-dark-surface-container font-label text-label-sm text-light-on-surface-variant">
              Accept Stage 1 Conversation first to unlock Stage 2 Case Decision.
            </p>
          ) : stage2Status === "confirmed" ? (
            <div className="p-3 rounded bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2">
              <p className="font-label text-label-sm">
                Engagement Confirmed — Active Case Workspace Ready (Demo Preview).
              </p>
              <Link href="/advocate/cases" className="font-label text-label-sm underline">
                View Active Cases →
              </Link>
            </div>
          ) : stage2Status === "accepted" ? (
            <div className="p-3 rounded bg-tertiary-95 border border-accent/40 space-y-2">
              <p className="font-title text-label-lg">
                Engagement Confirmation Required
              </p>
              <p className="font-body text-body-sm">
                Complete Engagement Confirmation to create the Active Case workspace.
              </p>
              <Button onClick={() => setStage2Status("confirmed")}>
                Complete Engagement Confirmation
              </Button>
            </div>
          ) : stage2Status === "rejected" ? (
            <p className="p-3 rounded bg-red-50 border border-red-200 text-red-900 font-label text-label-sm">
              Stage 2 Case Rejected (Demo Preview).
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => setStage2Status("accepted")}>Accept Case</Button>
              <Button variant="danger" onClick={() => setStage2Status("rejected")}>
                Reject Case
              </Button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
