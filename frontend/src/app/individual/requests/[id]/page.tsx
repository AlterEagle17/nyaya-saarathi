import Link from "next/link";
import { MessageSquare } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";

const TIMELINE = [
  { step: "1. AI Intake", status: "Completed 06 Dec 2026" },
  { step: "2. User Approval", status: "Doc v2.1 Approved 07 Dec" },
  { step: "3. Stage 1 Conversation", status: "Accepted 08 Dec 2026" },
  { step: "4. Stage 2 Case Decision", status: "Case Accepted 10 Dec" },
  { step: "5. Active Case Workspace", status: "In Progress • Next: 21 Dec" },
];

export default async function RequestDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="space-y-gutter-lg">
      <PageHeader
        breadcrumbs={[
          { label: "My Legal Requests", href: "/individual/requests" },
          { label: id },
        ]}
        title="Builder Delay & RERA Compensation Claim"
        badge={<StatusBadge label="Active Case Workspace (Stage 2)" tone="success" />}
        actions={
          <Link
            href="/individual/messages"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-sm hover:bg-light-secondary transition-colors"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>Message Advocate</span>
          </Link>
        }
      />

      <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
        <h2 className="font-title text-title-md">Chronological Workflow Progress</h2>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-sm">
          {TIMELINE.map((item) => (
            <li
              key={item.step}
              className="p-3 rounded bg-light-background dark:bg-dark-surface-container border border-light-border dark:border-dark-border space-y-1"
            >
              <p className="font-label text-label-sm">{item.step}</p>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                {item.status}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
        <section className="lg:col-span-2 p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
          <h3 className="font-title text-title-md">Approved Case Document &amp; Filings</h3>
          <p className="font-label text-label-sm text-light-primary dark:text-dark-primary">
            Case Document: DOC-NS-2026-0142 (Version 2.1 – Approved &amp; Locked)
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Claim under Section 18 of RERA Act, 2016 for 18-month possession delay in
            Bengaluru Urban project. Draft RERA complaint uploaded by advocate on 14 Dec
            2026.
          </p>
          <div className="flex flex-wrap gap-gutter-sm">
            <Link
              href="/individual/ai/case-document-review"
              className="px-4 py-2 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-sm hover:bg-light-secondary transition-colors"
            >
              View Approved Case Doc
            </Link>
            <Link
              href="/individual/documents"
              className="px-4 py-2 rounded border border-light-border dark:border-dark-border font-label text-label-sm hover:bg-light-surface-container"
            >
              View Case Documents
            </Link>
          </div>
        </section>

        <aside className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-sm">
          <h3 className="font-title text-title-md">Assigned Advocate</h3>
          <p className="font-title text-title-md">Sample Advocate Profile</p>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Property &amp; RERA • example content; credentials not verified
          </p>
          <p className="font-body text-body-sm">
            Next Video Hearing Prep: Tomorrow, 11:00 AM
          </p>
          <Link
            href="/individual/messages"
            className="inline-block pt-2 font-label text-label-sm text-light-primary hover:underline"
          >
            Open Case Messages →
          </Link>
        </aside>
      </div>
    </div>
  );
}
