"use client";

import * as React from "react";
import { FileText } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import {
  INITIAL_VERIFICATION_QUEUE,
  type VerificationQueueItem,
} from "@/features/admin/mock-data";

export default function AdminVerificationQueuePage() {
  const [queue, setQueue] = React.useState(INITIAL_VERIFICATION_QUEUE);
  const [selected, setSelected] = React.useState<VerificationQueueItem | null>(
    INITIAL_VERIFICATION_QUEUE[0] ?? null
  );
  const [previewDoc, setPreviewDoc] = React.useState<string | null>(null);
  const [rejectReason, setRejectReason] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);

  const pending = queue.filter((q) => q.status === "Under Review");
  const decided = queue.filter((q) => q.status !== "Under Review");

  const handleDecision = (decision: "Approved" | "Rejected") => {
    if (!selected) return;
    if (decision === "Rejected" && !rejectReason.trim()) {
      setError("Please enter a rejection reason before rejecting.");
      return;
    }
    setError(null);
    setQueue((prev) =>
      prev.map((item) =>
        item.id === selected.id ? { ...item, status: decision } : item
      )
    );
    setSelected((prev) => (prev ? { ...prev, status: decision } : null));
    setRejectReason("");
  };

  return (
    <div className="space-y-gutter-lg">
      <PageHeader
        title="Advocate Bar Council Verification Queue"
        badge={<StatusBadge label="Only Approved advocates appear in client search" tone="gold" />}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
        <div className="p-gutter-md rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border">
          <p className="font-label text-label-sm text-light-on-surface-variant">
            Under Review
          </p>
          <p className="font-headline text-headline-md">{pending.length}</p>
        </div>
        <div className="p-gutter-md rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border">
          <p className="font-label text-label-sm text-light-on-surface-variant">
            Approved in Session
          </p>
          <p className="font-headline text-headline-md">
            {18 + queue.filter((q) => q.status === "Approved").length}
          </p>
        </div>
        <div className="p-gutter-md rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border">
          <p className="font-label text-label-sm text-light-on-surface-variant">
            Rejected / Resubmit
          </p>
          <p className="font-headline text-headline-md">
            {2 + queue.filter((q) => q.status === "Rejected").length}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        <div className="lg:col-span-5 space-y-gutter-md">
          <section className="space-y-2">
            <h2 className="font-title text-title-md">
              Pending &amp; Submitted Verifications
            </h2>
            <p className="font-body text-label-sm text-light-on-surface-variant">
              Inspect registration details and uploaded Bar Council documents before
              approving or rejecting.
            </p>
            <div className="space-y-2">
              {pending.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelected(item);
                    setError(null);
                  }}
                  className="w-full text-left p-gutter-md rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border hover:border-light-primary transition-colors cursor-pointer space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-title text-label-lg">{item.name}</span>
                    <StatusBadge label={item.status} tone="warning" />
                  </div>
                  <p className="font-body text-label-sm text-light-on-surface-variant">
                    {item.enrollmentNo} • {item.barCouncil}
                  </p>
                </button>
              ))}
            </div>
          </section>

          {decided.length > 0 ? (
            <section className="space-y-2">
              <h2 className="font-title text-title-md">
                Recent Verification Decisions (Session Demo)
              </h2>
              <div className="space-y-2">
                {decided.map((item) => (
                  <div
                    key={item.id}
                    className="p-gutter-md rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex items-center justify-between gap-2"
                  >
                    <span className="font-label text-label-sm">{item.name}</span>
                    <StatusBadge
                      label={item.status}
                      tone={item.status === "Approved" ? "success" : "danger"}
                    />
                  </div>
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <section className="lg:col-span-7 p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
          {selected ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-gutter-sm border-b border-light-border dark:border-dark-border">
                <h2 className="font-headline text-title-lg">
                  Advocate Verification Review
                </h2>
                <StatusBadge
                  label={selected.status}
                  tone={
                    selected.status === "Approved"
                      ? "success"
                      : selected.status === "Rejected"
                      ? "danger"
                      : "warning"
                  }
                />
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md font-body text-body-sm">
                <div>
                  <dt className="font-label text-label-sm text-light-on-surface-variant">
                    Full Name
                  </dt>
                  <dd className="font-medium">{selected.name}</dd>
                </div>
                <div>
                  <dt className="font-label text-label-sm text-light-on-surface-variant">
                    Email
                  </dt>
                  <dd className="font-medium">{selected.email}</dd>
                </div>
                <div>
                  <dt className="font-label text-label-sm text-light-on-surface-variant">
                    Bar Council Enrollment No.
                  </dt>
                  <dd className="font-medium">{selected.enrollmentNo}</dd>
                </div>
                <div>
                  <dt className="font-label text-label-sm text-light-on-surface-variant">
                    Area of Practice
                  </dt>
                  <dd className="font-medium">{selected.practiceArea}</dd>
                </div>
                <div>
                  <dt className="font-label text-label-sm text-light-on-surface-variant">
                    State &amp; City
                  </dt>
                  <dd className="font-medium">{selected.location}</dd>
                </div>
                <div>
                  <dt className="font-label text-label-sm text-light-on-surface-variant">
                    Submitted
                  </dt>
                  <dd className="font-medium">{selected.submittedAt}</dd>
                </div>
              </dl>

              <div className="space-y-2">
                <h3 className="font-title text-label-lg">
                  Uploaded Verification Documents
                </h3>
                {selected.documents.map((doc) => (
                  <div
                    key={doc.name}
                    className="p-3 rounded bg-light-background dark:bg-dark-surface-container border border-light-border dark:border-dark-border flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <FileText className="h-4 w-4 text-light-primary shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="font-label text-label-sm truncate">{doc.name}</p>
                        <p className="font-body text-label-sm text-light-on-surface-variant">
                          {doc.type} • {doc.size}
                        </p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setPreviewDoc(doc.name)}
                    >
                      Preview
                    </Button>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-gutter-sm border-t border-light-border dark:border-dark-border">
                <label
                  htmlFor="reject-reason"
                  className="block font-label text-label-sm"
                >
                  Rejection / Resubmission Reason (required if rejecting)
                </label>
                <Textarea
                  id="reject-reason"
                  rows={2}
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Specify why the verification is rejected or needs resubmission..."
                />
                {error ? (
                  <p role="alert" className="font-body text-body-sm text-red-700">
                    {error}
                  </p>
                ) : null}
                <div className="flex flex-wrap gap-2 pt-1">
                  <Button
                    variant="danger"
                    onClick={() => handleDecision("Rejected")}
                  >
                    Reject Verification
                  </Button>
                  <Button onClick={() => handleDecision("Approved")}>
                    Approve Verification
                  </Button>
                </div>
              </div>
            </>
          ) : null}
        </section>
      </div>

      <Dialog
        open={Boolean(previewDoc)}
        onClose={() => setPreviewDoc(null)}
        title="Document Preview"
        description={previewDoc ?? undefined}
      >
        <p className="font-body text-body-sm text-light-on-surface-variant">
          Verified admin document streaming via Supabase Storage signed URLs will be
          enabled in backend integration.
        </p>
      </Dialog>
    </div>
  );
}
