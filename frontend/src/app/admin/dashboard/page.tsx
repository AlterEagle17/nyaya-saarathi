import Link from "next/link";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-gutter-xl">
      <PageHeader
        title="Platform Governance & Operations"
        badge={<StatusBadge label="Admin Console" tone="gold" />}
      />

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <Link
          href="/admin/verification-queue"
          className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border hover:border-light-primary transition-colors space-y-1"
        >
          <p className="font-label text-label-sm text-light-on-surface-variant">
            Pending Advocate KYC
          </p>
          <p className="font-headline text-headline-md">6</p>
          <p className="font-body text-label-sm text-light-on-surface-variant">
            Bar Council verification queue
          </p>
        </Link>

        <Link
          href="/admin/users"
          className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border hover:border-light-primary transition-colors space-y-1"
        >
          <p className="font-label text-label-sm text-light-on-surface-variant">
            Verified Advocates
          </p>
          <p className="font-headline text-headline-md">142</p>
          <p className="font-body text-label-sm text-light-on-surface-variant">
            Active across 14 states (Demo)
          </p>
        </Link>

        <Link
          href="/admin/ai-monitoring"
          className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border hover:border-light-primary transition-colors space-y-1"
        >
          <p className="font-label text-label-sm text-light-on-surface-variant">
            AI Intake Compliance
          </p>
          <p className="font-headline text-headline-md">99.4%</p>
          <p className="font-body text-label-sm text-light-on-surface-variant">
            2 flagged disclaimers reviewed
          </p>
        </Link>

        <Link
          href="/admin/audit-log"
          className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border hover:border-light-primary transition-colors space-y-1"
        >
          <p className="font-label text-label-sm text-light-on-surface-variant">
            Audit Events (24h)
          </p>
          <p className="font-headline text-headline-md">318</p>
          <p className="font-body text-label-sm text-light-on-surface-variant">
            Doc approvals &amp; stage transitions
          </p>
        </Link>
      </section>

      <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
        <div className="flex items-center justify-between">
          <h2 className="font-title text-title-md">Priority Governance Actions</h2>
          <Link
            href="/admin/verification-queue"
            className="font-label text-label-sm text-light-primary hover:underline"
          >
            Open Queue
          </Link>
        </div>

        <div className="space-y-gutter-sm">
          <div className="p-gutter-md rounded bg-light-background dark:bg-dark-surface-container border border-light-border dark:border-dark-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <p className="font-title text-label-lg">
                Adv. Rohan Deshpande – Bar Council of Maharashtra &amp; Goa
              </p>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                Enrolment ID: MAH/4412/2018 • Submitted 18 Dec 2026
              </p>
            </div>
            <Link
              href="/admin/verification-queue"
              className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-sm shrink-0"
            >
              Verify Credentials
            </Link>
          </div>

          <div className="p-gutter-md rounded bg-light-background dark:bg-dark-surface-container border border-light-border dark:border-dark-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <p className="font-title text-label-lg">
                AI Guardrail Alert: Unverified Fact Flag Check
              </p>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                Session NS-INT-0148 • Verified disclaimer &amp; source attribution intact
              </p>
            </div>
            <Link
              href="/admin/ai-monitoring"
              className="px-4 py-2 rounded border border-light-border font-label text-label-sm shrink-0"
            >
              Inspect Log
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
