"use client";

import * as React from "react";
import { AlertTriangle, BadgeCheck, FileText } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";

type VerificationState =
  | "Not Submitted"
  | "Pending"
  | "Under Review"
  | "Approved"
  | "Rejected";

const STATES: VerificationState[] = [
  "Not Submitted",
  "Pending",
  "Under Review",
  "Approved",
  "Rejected",
];

const INITIAL_DOCS = [
  {
    id: "1",
    label: "1. Bar Council Enrollment Certificate *",
    file: "KAR_1842_2015_Enrollment_Cert.pdf",
    meta: "PDF • 840 KB",
  },
  {
    id: "2",
    label: "2. Advocate Identity Proof (Bar ID / Govt. ID) *",
    file: "Bar_Council_ID_Meera_Deshmukh.pdf",
    meta: "PDF • 620 KB",
  },
  {
    id: "3",
    label: "3. Certificate of Practice (where applicable)",
    file: "AIBE_Certificate_of_Practice.pdf",
    meta: "PDF • 510 KB",
  },
];

export default function ProfessionalVerificationPage() {
  const [status, setStatus] = React.useState<VerificationState>("Under Review");
  const [previewDoc, setPreviewDoc] = React.useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = React.useState(false);

  return (
    <div className="space-y-gutter-lg max-w-5xl">
      <PageHeader
        title="Professional Verification"
        description="Complete document verification to appear in client Advocate Search and receive legal requests. Approval strictly requires Admin review."
        badge={<StatusBadge label="Demonstration Data" tone="gold" />}
      />

      {/* Preview state switcher from Stitch screen */}
      <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-title text-title-md">Verification Status</h2>
          <StatusBadge
            label={status}
            tone={
              status === "Approved"
                ? "success"
                : status === "Rejected"
                ? "danger"
                : status === "Under Review" || status === "Pending"
                ? "warning"
                : "neutral"
            }
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {STATES.map((s) => (
            <Button
              key={s}
              size="sm"
              variant={status === s ? "primary" : "outline"}
              onClick={() => setStatus(s)}
            >
              Preview: {s}
            </Button>
          ))}
        </div>

        {status === "Rejected" ? (
          <div className="p-gutter-md rounded bg-red-50 border border-red-200 text-red-900 flex items-start gap-2.5">
            <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 font-body text-body-sm">
              <p className="font-title text-label-lg">
                Verification Rejected by Admin
              </p>
              <p>
                Bar Council Enrollment Certificate scan is blurry and enrollment year is
                illegible. Please upload a clear PDF or high-resolution image and
                resubmit.
              </p>
            </div>
          </div>
        ) : null}

        {status === "Approved" ? (
          <div className="p-gutter-md rounded bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-2.5">
            <BadgeCheck className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 font-body text-body-sm">
              <p className="font-title text-label-lg">
                Professional Verification Approved (Sample Admin Decision Preview)
              </p>
              <p>
                Once approved by Nyaya Saarathi Admin, your Advocate profile becomes
                active in client Advocate Search.
              </p>
            </div>
          </div>
        ) : null}
      </section>

      <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-2">
        <h3 className="font-title text-title-md">Registration Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md font-body text-body-sm">
          <div>
            <p className="font-label text-label-sm text-light-on-surface-variant">
              Advocate Name
            </p>
            <p className="font-medium">Adv. Meera Deshmukh</p>
          </div>
          <div>
            <p className="font-label text-label-sm text-light-on-surface-variant">
              Bar Council Enrollment No.
            </p>
            <p className="font-medium">KAR/1842/2015</p>
          </div>
          <div>
            <p className="font-label text-label-sm text-light-on-surface-variant">
              Practice &amp; Location
            </p>
            <p className="font-medium">Consumer &amp; Civil • Bengaluru, Karnataka</p>
          </div>
        </div>
      </section>

      <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
        <div>
          <h3 className="font-title text-title-md">Verification Documents</h3>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Client requests remain unavailable until an Admin approves your submitted
            Bar Council documents.
          </p>
        </div>

        <div className="space-y-gutter-sm">
          {INITIAL_DOCS.map((doc) => (
            <div
              key={doc.id}
              className="p-gutter-md rounded bg-light-background dark:bg-dark-surface-container border border-light-border dark:border-dark-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
            >
              <div className="space-y-0.5">
                <p className="font-label text-label-sm">{doc.label}</p>
                <p className="font-body text-body-sm text-light-on-surface-variant flex items-center gap-1.5">
                  <FileText className="h-4 w-4 text-light-primary" aria-hidden="true" />
                  <span>
                    {doc.file} ({doc.meta})
                  </span>
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setPreviewDoc(doc.file)}
                >
                  Preview
                </Button>
              </div>
            </div>
          ))}
        </div>

        {submittedNotice ? (
          <p role="status" className="font-body text-body-sm text-emerald-800">
            Demo preview: Submission recorded locally with status set to Under Review.
            Real document upload &amp; Admin verification will use Supabase Storage.
          </p>
        ) : null}

        <Button
          onClick={() => {
            setStatus("Under Review");
            setSubmittedNotice(true);
          }}
        >
          Submit for Admin Review (Demo)
        </Button>
      </section>

      <Dialog
        open={Boolean(previewDoc)}
        onClose={() => setPreviewDoc(null)}
        title="Document Preview"
        description={previewDoc ?? undefined}
      >
        <p className="font-body text-body-sm text-light-on-surface-variant">
          Private Bar Council document preview will stream via short-lived Supabase
          Storage signed URLs once backend storage integration is enabled.
        </p>
      </Dialog>
    </div>
  );
}
