import Link from "next/link";
import { BadgeCheck, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { ADVOCATE_ACTIVE_CASES } from "@/features/advocate/mock-data";

export default function AdvocateDashboardPage() {
  return (
    <div className="space-y-gutter-xl">
      <PageHeader
        title="Advocate Practice Dashboard"
        description="Manage Stage 1 conversation requests separately from Stage 2 active cases."
        badge={<StatusBadge label="Verification: Under Review" tone="warning" />}
      />

      {/* Verification Status Banner */}
      <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-amber-300 dark:border-amber-800 flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-md">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <BadgeCheck className="h-5 w-5 text-amber-700 dark:text-amber-300" aria-hidden="true" />
            <h2 className="font-title text-title-md">
              Professional Verification Under Admin Review
            </h2>
          </div>
          <p className="font-label text-label-sm text-amber-800 dark:text-amber-300">
            Status: Under Review • Unavailable for Client Requests
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Your Bar Council documents have been submitted and Admin review is pending.
            Until Admin approves your verification, your profile is unavailable for
            client requests and hidden from Advocate Search.
          </p>
        </div>
        <Link
          href="/advocate/professional-verification"
          className="px-4 py-2 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-sm hover:bg-light-secondary transition-colors shrink-0"
        >
          View Verification Status
        </Link>
      </section>

      {/* Metrics */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        {[
          {
            label: "Stage 1: New Requests",
            value: "4",
            sub: "Awaiting conversation decision",
            href: "/advocate/incoming-requests",
          },
          {
            label: "Stage 1: Active Conversations",
            value: "3",
            sub: "Awaiting Stage 2 case decision",
            href: "/advocate/messages",
          },
          {
            label: "Stage 2: Active Cases",
            value: "7",
            sub: "Formal case workspaces",
            href: "/advocate/cases",
          },
          {
            label: "AI Legal Workspace",
            value: "Ready",
            sub: "Case research & drafting",
            href: "/advocate/ai/workspace",
          },
        ].map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border hover:border-light-primary transition-colors space-y-1"
          >
            <p className="font-label text-label-sm text-light-on-surface-variant">
              {stat.label}
            </p>
            <p className="font-headline text-headline-md">{stat.value}</p>
            <p className="font-body text-label-sm text-light-on-surface-variant">
              {stat.sub}
            </p>
          </Link>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
        {/* Stage 1 */}
        <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-title text-title-md">Stage 1: Incoming Requests</h2>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                Review approved Case Documents to accept or reject a conversation.
              </p>
            </div>
            <Link
              href="/advocate/incoming-requests"
              className="font-label text-label-sm text-light-primary hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="space-y-gutter-sm">
            <div className="p-gutter-md rounded bg-light-background dark:bg-dark-surface-container border border-light-border dark:border-dark-border flex items-center justify-between gap-2">
              <div>
                <StatusBadge label="New Conversation Request" tone="warning" />
                <h3 className="mt-1 font-title text-label-lg">
                  Defective Home Appliance &amp; Warranty Refusal
                </h3>
                <p className="font-body text-label-sm text-light-on-surface-variant">
                  NS-2026-0148 • Aarav Sharma • Approved Doc v1.2
                </p>
              </div>
              <Link
                href="/advocate/incoming-requests/NS-2026-0148"
                className="px-3 py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-sm shrink-0"
              >
                Review
              </Link>
            </div>

            <div className="p-gutter-md rounded bg-light-background dark:bg-dark-surface-container border border-light-border dark:border-dark-border flex items-center justify-between gap-2">
              <div>
                <StatusBadge label="Conversation Accepted (Stage 1)" tone="primary" />
                <h3 className="mt-1 font-title text-label-lg">
                  Security Deposit Refund &amp; Notice
                </h3>
                <p className="font-body text-label-sm text-light-on-surface-variant">
                  NS-2026-0145 • Awaiting Stage 2 Case Decision
                </p>
              </div>
              <Link
                href="/advocate/messages"
                className="px-3 py-1.5 rounded border border-light-border font-label text-label-sm shrink-0"
              >
                Decide Case
              </Link>
            </div>
          </div>
        </section>

        {/* Stage 2 */}
        <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-title text-title-md">
                Stage 2: Active Case Workspaces
              </h2>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                Matters formally accepted after initial conversation.
              </p>
            </div>
            <Link
              href="/advocate/cases"
              className="font-label text-label-sm text-light-primary hover:underline"
            >
              My Cases
            </Link>
          </div>

          <div className="space-y-gutter-sm">
            {ADVOCATE_ACTIVE_CASES.map((c) => (
              <div
                key={c.id}
                className="p-gutter-md rounded bg-light-background dark:bg-dark-surface-container border border-light-border dark:border-dark-border flex items-center justify-between gap-2"
              >
                <div>
                  <StatusBadge label="Active Case" tone="success" />
                  <h3 className="mt-1 font-title text-label-lg">{c.title}</h3>
                  <p className="font-body text-label-sm text-light-on-surface-variant">
                    {c.id} • {c.nextMilestone}
                  </p>
                </div>
                <Link
                  href={`/advocate/cases/${c.id}`}
                  className="inline-flex items-center gap-1 font-label text-label-sm text-light-primary hover:underline shrink-0"
                >
                  <span>Open Workspace</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Tasks & Schedule */}
      <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-title text-title-md">Tasks &amp; Schedule</h2>
            <p className="font-body text-label-sm text-light-on-surface-variant">
              Upcoming hearings, consultation slots, and active case tasks.
            </p>
          </div>
          <Link
            href="/advocate/availability"
            className="font-label text-label-sm text-light-primary hover:underline"
          >
            Availability &amp; Schedule
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          <div className="p-gutter-md rounded bg-light-background dark:bg-dark-surface-container border border-light-border dark:border-dark-border flex items-center justify-between gap-2">
            <div>
              <p className="font-title text-label-lg">
                Finalize RERA Section 18 Calculation Sheet
              </p>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                CASE-2026-0089 • Due 22 Dec 2026
              </p>
            </div>
            <Link
              href="/advocate/cases/CASE-2026-0089"
              className="font-label text-label-sm text-light-primary hover:underline"
            >
              Open Task
            </Link>
          </div>
          <div className="p-gutter-md rounded bg-light-background dark:bg-dark-surface-container border border-light-border dark:border-dark-border flex items-center justify-between gap-2">
            <div>
              <p className="font-title text-label-lg">
                Preliminary Admission Hearing – Karnataka RERA
              </p>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                CASE-2026-0089 • 24 Dec 2026, 11:30 AM
              </p>
            </div>
            <Link
              href="/advocate/availability"
              className="font-label text-label-sm text-light-primary hover:underline"
            >
              View Schedule
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
