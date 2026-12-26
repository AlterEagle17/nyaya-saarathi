import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PRACTICE_METRICS = [
  {
    label: "Stage 1: New Requests",
    value: "4",
    valueClass: "text-cobalt",
    description: "Awaiting conversation decision",
    href: "/advocate/requests",
  },
  {
    label: "Stage 1: Active Chats",
    value: "3",
    valueClass: "text-ink",
    description: "Pending Stage 2 case decision",
    href: "/advocate/messages",
  },
  {
    label: "Stage 2: Active Cases",
    value: "7",
    valueClass: "text-ink",
    description: "Formal legal engagements",
    href: "/advocate/cases",
  },
  {
    label: "Upcoming Hearings",
    value: "2",
    valueClass: "text-ink",
    description: "Next: 28 Dec 2026 (TNRERA)",
    href: "/advocate/availability",
  },
];

export default function AdvocateDashboardPage() {
  return (
    <div className="space-y-6 text-ink">
      {/* Advocate Practice Summary Banner */}
      <section className="bg-white border border-ink/15 rounded-md p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-lime text-ink font-label text-xs font-semibold">
              Verification Approved (Demo)
            </span>
            <span className="font-label text-xs text-ink/60 tabular-nums">
              Bar Council Enrolment: TN/1842/2018 • Chennai, Tamil Nadu
            </span>
          </div>
          <h1 className="font-display font-bold text-xl sm:text-2xl text-ink">
            Welcome back, Adv. Aarav Sharma
          </h1>
          <p className="font-body text-sm text-ink/70">
            Stage 1 conversation requests are triaged separately from your
            formally accepted Stage 2 active cases.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            href="/advocate/requests"
            className="px-4 py-2.5 rounded-sm bg-cobalt text-white hover:bg-ink font-label text-xs sm:text-sm font-semibold transition-colors"
          >
            Review 4 Requests
          </Link>
          <Link
            href="/advocate/ai/workspace"
            className="px-4 py-2.5 rounded-sm border border-ink/15 bg-ivory hover:border-cobalt font-label text-xs sm:text-sm font-semibold text-ink transition-colors"
          >
            Open AI Workspace
          </Link>
        </div>
      </section>

      {/* KPI Metrics Row */}
      <section
        aria-label="Practice Metrics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {PRACTICE_METRICS.map((metric) => (
          <Link
            key={metric.label}
            href={metric.href}
            className="bg-white border border-ink/15 hover:border-cobalt rounded-md p-5 sm:p-6 flex flex-col gap-1 transition-colors"
          >
            <span className="font-label text-xs text-ink/60">
              {metric.label}
            </span>
            <span
              className={`font-display font-bold text-3xl tabular-nums ${metric.valueClass}`}
            >
              {metric.value}
            </span>
            <span className="font-body text-xs text-ink/65">
              {metric.description}
            </span>
          </Link>
        ))}
      </section>

      {/* Two-Column Split: Stage 1 Requests vs Stage 2 Active Cases */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Stage 1: Incoming Conversation Requests */}
        <section className="bg-white border border-ink/15 rounded-md p-5 sm:p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-ink/10 gap-3">
            <div>
              <h2 className="font-display font-bold text-base sm:text-lg text-ink">
                Stage 1: Incoming Requests
              </h2>
              <p className="font-body text-xs text-ink/60">
                Review client-approved Case Documents before accepting a
                conversation.
              </p>
            </div>
            <Link
              href="/advocate/requests"
              className="font-label text-xs font-semibold text-cobalt hover:underline shrink-0"
            >
              View All
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            <div className="p-4 rounded-sm bg-ivory border border-ink/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="inline-block px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-label text-[11px] font-semibold">
                  New Conversation Request
                </span>
                <h3 className="font-display font-semibold text-sm text-ink mt-1.5">
                  Defective Home Appliance &amp; Warranty Refusal
                </h3>
                <p className="font-body text-xs text-ink/65 mt-0.5">
                  NS-2026-0148 • Priya Nair • Approved Doc v1.2 • 3 Evidence
                  Files
                </p>
              </div>
              <Link
                href="/advocate/requests/NS-2026-0148"
                className="px-3.5 py-2 rounded-sm bg-cobalt text-white font-label text-xs font-semibold hover:bg-cobalt/90 shrink-0 text-center"
              >
                Review Request
              </Link>
            </div>

            <div className="p-4 rounded-sm bg-ivory border border-ink/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="inline-block px-2 py-0.5 rounded-full bg-cobalt/10 text-cobalt font-label text-[11px] font-semibold">
                  Conversation Accepted (Stage 1)
                </span>
                <h3 className="font-display font-semibold text-sm text-ink mt-1.5">
                  Security Deposit Refund &amp; Notice
                </h3>
                <p className="font-body text-xs text-ink/65 mt-0.5">
                  NS-2026-0145 • Vikram Mehta • Awaiting Stage 2 Decision
                </p>
              </div>
              <Link
                href="/advocate/messages/NS-2026-0145"
                className="px-3.5 py-2 rounded-sm border border-cobalt text-cobalt bg-white font-label text-xs font-semibold hover:bg-cobalt/5 shrink-0 text-center"
              >
                Open Chat
              </Link>
            </div>
          </div>
        </section>

        {/* Stage 2: Active Case Workspaces */}
        <section className="bg-white border border-ink/15 rounded-md p-5 sm:p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-ink/10 gap-3">
            <div>
              <h2 className="font-display font-bold text-base sm:text-lg text-ink">
                Stage 2: Active Case Workspaces
              </h2>
              <p className="font-body text-xs text-ink/60">
                Matters formally accepted after initial client conversation.
              </p>
            </div>
            <Link
              href="/advocate/cases"
              className="font-label text-xs font-semibold text-cobalt hover:underline shrink-0"
            >
              My Cases
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            <div className="p-4 rounded-sm bg-ivory border border-ink/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-lime text-ink font-label text-[11px] font-semibold">
                    Active
                  </span>
                  <span className="font-label text-xs text-ink/60 tabular-nums">
                    CASE-2026-0089
                  </span>
                </div>
                <h3 className="font-display font-semibold text-sm text-ink mt-1.5">
                  RERA Possession Delay Claim
                </h3>
                <p className="font-body text-xs text-ink/65 mt-0.5">
                  Rohan Kulkarni • Tamil Nadu RERA • Hearing: 28 Dec 2026
                </p>
              </div>
              <Link
                href="/advocate/cases/CASE-2026-0089"
                className="px-3.5 py-2 rounded-sm bg-ink text-ivory font-label text-xs font-semibold hover:bg-ink/90 shrink-0 text-center"
              >
                Open Workspace
              </Link>
            </div>

            <div className="p-4 rounded-sm bg-ivory border border-ink/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-lime text-ink font-label text-[11px] font-semibold">
                    Active
                  </span>
                  <span className="font-label text-xs text-ink/60 tabular-nums">
                    CASE-2026-0084
                  </span>
                </div>
                <h3 className="font-display font-semibold text-sm text-ink mt-1.5">
                  Wrongful Termination &amp; Gratuity
                </h3>
                <p className="font-body text-xs text-ink/65 mt-0.5">
                  Kavita Rao • Labour Court, Chennai • Draft Notice Ready
                </p>
              </div>
              <Link
                href="/advocate/cases/CASE-2026-0084"
                className="px-3.5 py-2 rounded-sm border border-ink/15 bg-white font-label text-xs font-semibold text-ink hover:border-cobalt shrink-0 text-center"
              >
                Open Workspace
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Upcoming Hearings & AI Research */}
      <section className="bg-white border border-ink/15 rounded-md p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between pb-3 border-b border-ink/10 gap-3">
          <div>
            <h2 className="font-display font-bold text-base sm:text-lg text-ink">
              Upcoming Hearings &amp; AI Research
            </h2>
            <p className="font-body text-xs text-ink/60">
              Today&apos;s schedule and general statutory research tools
              (Illustrative Demo Data).
            </p>
          </div>
          <Link
            href="/advocate/availability"
            className="font-label text-xs font-semibold text-cobalt hover:underline shrink-0"
          >
            Manage Schedule
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-sm bg-ivory border border-ink/15 flex flex-col justify-between gap-3">
            <div>
              <span className="font-label text-xs font-semibold text-cobalt tabular-nums">
                28 Dec 2026 • 11:30 AM
              </span>
              <h3 className="font-display font-semibold text-sm text-ink mt-1">
                TNRERA Admission Hearing
              </h3>
              <p className="font-body text-xs text-ink/65 mt-0.5">
                CASE-2026-0089 • RERA Possession Delay Claim
              </p>
            </div>
            <Link
              href="/advocate/cases/CASE-2026-0089"
              className="inline-flex items-center gap-1 font-label text-xs font-semibold text-cobalt hover:underline"
            >
              <span>Open Case Workspace</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="p-4 rounded-sm bg-ivory border border-ink/15 flex flex-col justify-between gap-3">
            <div>
              <span className="font-label text-xs font-semibold text-ink/65 tabular-nums">
                29 Dec 2026 • 04:00 PM
              </span>
              <h3 className="font-display font-semibold text-sm text-ink mt-1">
                Client Video Consultation
              </h3>
              <p className="font-body text-xs text-ink/65 mt-0.5">
                NS-2026-0145 • Vikram Mehta (Stage 1)
              </p>
            </div>
            <Link
              href="/advocate/messages/NS-2026-0145"
              className="inline-flex items-center gap-1 font-label text-xs font-semibold text-cobalt hover:underline"
            >
              <span>Open Conversation</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="p-4 rounded-sm bg-cobalt/10 border border-cobalt/20 flex flex-col justify-between gap-3">
            <div>
              <span className="font-label text-xs font-semibold text-cobalt">
                General AI Legal Workspace
              </span>
              <h3 className="font-display font-semibold text-sm text-ink mt-1">
                Drafting &amp; Statutory Research
              </h3>
              <p className="font-body text-xs text-ink/70 mt-0.5">
                Cross-check RERA Section 18, Consumer Act 2019, or draft
                notices.
              </p>
            </div>
            <Link
              href="/advocate/ai/workspace"
              className="inline-flex items-center gap-1 font-label text-xs font-semibold text-cobalt hover:underline"
            >
              <span>Launch AI Workspace</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
