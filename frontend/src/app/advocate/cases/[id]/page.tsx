"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Tabs } from "@/components/ui/tabs";

const CASE_TABS = [
  { id: "overview", label: "Overview" },
  { id: "timeline", label: "Timeline" },
  { id: "documents", label: "Documents" },
  { id: "evidence", label: "Evidence Review" },
  { id: "tasks", label: "Tasks" },
  { id: "hearings", label: "Hearings" },
  { id: "messages", label: "Messages" },
];

export default function AdvocateCaseDetailsPage() {
  const params = useParams<{ id: string }>();
  const caseId = params.id ?? "CASE-2026-0089";
  const [tab, setTab] = React.useState("overview");
  const [evidenceDecision, setEvidenceDecision] = React.useState<
    "pending" | "approved" | "rejected"
  >("pending");

  return (
    <div className="space-y-gutter-lg">
      <PageHeader
        breadcrumbs={[
          { label: "My Cases", href: "/advocate/cases" },
          { label: `${caseId} • Active Case Workspace` },
        ]}
        title="RERA Possession Delay Claim – Aarav Sharma"
        actions={
          <Link
            href="/advocate/ai/workspace"
            className="px-4 py-2 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-sm hover:bg-light-secondary transition-colors"
          >
            Open AI Research
          </Link>
        }
      />

      <Tabs items={CASE_TABS} activeId={tab} onChange={setTab} />

      {(tab === "overview" || tab === "timeline") && (
        <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
          <h2 className="font-title text-title-md">Case Overview &amp; Fact Timeline</h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Client: Aarav Sharma • Forum: Karnataka RERA, Bengaluru • Approved Case
            Document: DOC-NS-2026-0142 (v2.1). Claim for 18-month possession delay
            interest under Section 18 of the Real Estate (Regulation and Development)
            Act, 2016.
          </p>
          <div className="space-y-2">
            <div className="p-3 rounded bg-light-background dark:bg-dark-surface-container border border-light-border dark:border-dark-border flex items-center justify-between gap-2">
              <span className="font-body text-body-sm">
                12 Jan 2023 – Builder-Buyer Agreement Executed
              </span>
              <StatusBadge label="Confirmed" tone="success" />
            </div>
            <div className="p-3 rounded bg-light-background dark:bg-dark-surface-container border border-light-border dark:border-dark-border flex items-center justify-between gap-2">
              <span className="font-body text-body-sm">
                30 Jun 2025 – Promised Possession Date Lapsed
              </span>
              <StatusBadge label="Inferred" tone="warning" />
            </div>
          </div>
        </section>
      )}

      {(tab === "overview" || tab === "documents") && (
        <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-2">
          <h2 className="font-title text-title-md">Case Documents</h2>
          <ul className="list-disc pl-5 font-body text-body-sm text-light-on-surface-variant space-y-1">
            <li>RERA_Delay_Approved_Case_v2.1.pdf (User-Approved Case Document)</li>
            <li>Draft_RERA_Section18_Complaint.pdf (Advocate Work Product)</li>
          </ul>
        </section>
      )}

      {(tab === "overview" || tab === "evidence") && (
        <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md">
          <div>
            <h2 className="font-title text-title-md">Evidence Review</h2>
            <p className="font-body text-body-sm">Builder_Delay_Email_Notice.pdf</p>
            <p className="font-body text-label-sm text-light-on-surface-variant">
              Uploaded by Client • Status:{" "}
              <strong>
                {evidenceDecision === "pending"
                  ? "Pending Advocate Verification"
                  : evidenceDecision === "approved"
                  ? "Approved (Demo)"
                  : "Rejected (Demo)"}
              </strong>
            </p>
          </div>
          <div className="flex gap-2">
            <Button size="sm" onClick={() => setEvidenceDecision("approved")}>
              Approve
            </Button>
            <Button
              size="sm"
              variant="danger"
              onClick={() => setEvidenceDecision("rejected")}
            >
              Reject
            </Button>
          </div>
        </section>
      )}

      {(tab === "overview" || tab === "tasks" || tab === "hearings" || tab === "messages") && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          <div className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-1">
            <h2 className="font-title text-title-md">Case Tasks</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Finalize RERA Section 18 compensation calculation sheet (Due 22 Dec 2026)
            </p>
          </div>
          <div className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-1">
            <h2 className="font-title text-title-md">Hearings &amp; Dates</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              24 Dec 2026, 11:30 AM – Preliminary Admission Hearing (Karnataka RERA Bench 2)
            </p>
          </div>
          <div className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-2">
            <h2 className="font-title text-title-md">Case Messages</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Direct case communication with Aarav Sharma.
            </p>
            <Link
              href="/advocate/messages"
              className="inline-block font-label text-label-sm text-light-primary hover:underline"
            >
              Open Full Chat →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
