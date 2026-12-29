import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

const PENDING_ATTENTION = [
  {
    id: "att-1",
    label: "Draft Ready for Approval",
    title: "Consumer Complaint — Case 001 (REQ-2026-0155)",
    detail: "Review and approve your structured Case Document before sharing with an advocate.",
    actionLabel: "Review & Approve",
    href: "/individual/ai/final-approval",
  },
  {
    id: "att-2",
    label: "Unread Advocate Message",
    title: "Adv. Meera Deshmukh • REQ-2026-0148",
    detail: "Sent a clarification regarding your Rental Security Deposit Recovery.",
    actionLabel: "Open Messages",
    href: "/individual/messages",
  },
];

const RECENT_REQUESTS = [
  {
    id: "REQ-2026-0155",
    caseName: "Consumer Complaint — Case 001",
    submittedDate: "16 Dec 2026",
    status: "Draft",
    statusClass: "bg-lime text-ink",
    advocate: "Not yet selected",
    advocateMuted: true,
    actionLabel: "Review & Approve",
    actionHref: "/individual/ai/final-approval",
  },
  {
    id: "REQ-2026-0148",
    caseName: "Rental Security Deposit Recovery",
    submittedDate: "12 Dec 2026",
    status: "Advocate Response Received",
    statusClass: "bg-cobalt/10 text-cobalt",
    advocate: "Adv. Meera Deshmukh",
    advocateMuted: false,
    actionLabel: "View Details",
    actionHref: "/individual/requests",
  },
  {
    id: "REQ-2026-0142",
    caseName: "Ancestral Land Partition Consultation",
    submittedDate: "08 Dec 2026",
    status: "Active Case",
    statusClass: "bg-ink text-ivory",
    advocate: "Adv. Rajesh Kulkarni",
    advocateMuted: false,
    actionLabel: "View Details",
    actionHref: "/individual/requests",
  },
];

const RECENT_ACTIVITY = [
  {
    title: "AI Proof Analysis completed",
    detail: "2 proofs analyzed for Consumer Complaint — Case 001",
    actionLabel: "Open",
    href: "/individual/ai/proof-analysis",
  },
  {
    title: "Uploaded Appliance_Warranty_Invoice.jpg",
    detail: "Saved to Proofs folder • Case 001",
    actionLabel: "View",
    href: "/individual/documents",
  },
  {
    title: "Approved Case Document v1",
    detail: "Rental Security Deposit Recovery • Shared with Adv. Meera",
    actionLabel: "Read",
    href: "/individual/ai/final-approval",
  },
];

const RECENT_NOTIFICATIONS = [
  {
    id: "n1",
    title: "AI Case Document ready for approval",
    meta: "18 Dec 2026 • Unread",
    unread: true,
  },
  {
    id: "n2",
    title: "Adv. Meera Deshmukh sent a clarification message",
    meta: "17 Dec 2026 • Unread",
    unread: true,
  },
  {
    id: "n3",
    title: "Stage 1 review accepted for REQ-2026-0142",
    meta: "10 Dec 2026 • Read",
    unread: false,
  },
];

export default function IndividualDashboardPage() {
  return (
    <div className="space-y-8 text-ink">
      {/* 1. Concise Welcome Header & Single Primary Action */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-ink/15">
        <div className="space-y-1">
          <p className="text-xs font-medium text-ink/55">
            Individual Workspace • Illustrative Sample Data
          </p>
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-ink">
            Good morning, Aarav
          </h1>
          <p className="text-sm text-ink/70">
            Track your legal requests, pending approvals, and advocate messages.
          </p>
        </div>

        <Link
          href="/individual/ai/assistant"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm bg-cobalt text-white text-sm font-semibold hover:bg-ink transition-colors shrink-0"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>New Legal Request</span>
        </Link>
      </section>

      {/* 2. Pending Actions Requiring Attention */}
      <section aria-label="Pending Attention" className="space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-ink/60">
          Needs Your Attention
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PENDING_ATTENTION.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-ink/15 rounded-sm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1 min-w-0">
                <span className="inline-block px-2 py-0.5 rounded-sm bg-lime text-ink text-[11px] font-semibold">
                  {item.label}
                </span>
                <p className="font-display font-semibold text-sm text-ink truncate">
                  {item.title}
                </p>
                <p className="text-xs text-ink/65">{item.detail}</p>
              </div>
              <Link
                href={item.href}
                className="inline-flex items-center gap-1 text-xs font-semibold text-cobalt hover:underline shrink-0"
              >
                <span>{item.actionLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Recent Legal Requests (Main Focus) */}
      <section className="bg-white border border-ink/15 rounded-sm overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-ink/10 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-base sm:text-lg text-ink">
              Recent Legal Requests
            </h2>
            <p className="text-xs text-ink/60 mt-0.5">
              Submitted matters, draft approvals, and active advocate reviews
            </p>
          </div>
          <Link
            href="/individual/requests"
            className="text-xs font-semibold text-cobalt hover:underline shrink-0"
          >
            View All Requests
          </Link>
        </div>

        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-ink/10 bg-ivory/60 text-[11px] font-semibold uppercase tracking-wider text-ink/55">
                <th className="py-3 pl-6 pr-3">Request ID</th>
                <th className="py-3 px-3">Case Name</th>
                <th className="py-3 px-3">Submitted Date</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">Selected Advocate</th>
                <th className="py-3 pl-3 pr-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10 text-sm">
              {RECENT_REQUESTS.map((req) => (
                <tr key={req.id} className="hover:bg-ivory/40">
                  <td className="py-3.5 pl-6 pr-3 font-medium tabular-nums">
                    {req.id}
                  </td>
                  <td className="py-3.5 px-3 font-medium">{req.caseName}</td>
                  <td className="py-3.5 px-3 text-ink/65">
                    {req.submittedDate}
                  </td>
                  <td className="py-3.5 px-3">
                    <span
                      className={`px-2 py-0.5 rounded-sm text-xs font-medium ${req.statusClass}`}
                    >
                      {req.status}
                    </span>
                  </td>
                  <td
                    className={`py-3.5 px-3 ${
                      req.advocateMuted ? "text-ink/55" : "text-ink/80"
                    }`}
                  >
                    {req.advocate}
                  </td>
                  <td className="py-3.5 pl-3 pr-6 text-right">
                    <Link
                      href={req.actionHref}
                      className="text-xs font-semibold text-cobalt hover:underline"
                    >
                      {req.actionLabel}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Rows */}
        <div className="md:hidden divide-y divide-ink/10">
          {RECENT_REQUESTS.map((req) => (
            <div key={req.id} className="p-4 space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="tabular-nums text-ink/60">{req.id}</span>
                <span
                  className={`px-2 py-0.5 rounded-sm font-medium ${req.statusClass}`}
                >
                  {req.status}
                </span>
              </div>
              <p className="font-display font-semibold text-sm text-ink">
                {req.caseName}
              </p>
              <p className="text-xs text-ink/65">
                {req.submittedDate} • {req.advocate}
              </p>
              <Link
                href={req.actionHref}
                className="inline-block text-xs font-semibold text-cobalt hover:underline"
              >
                {req.actionLabel}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Recent Activity & Compact Notifications Summary */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-2">
        <div>
          <div className="flex items-center justify-between pb-3 border-b border-ink/15">
            <h2 className="font-display font-bold text-base text-ink">
              Recent Activity
            </h2>
            <Link
              href="/individual/documents"
              className="text-xs font-semibold text-cobalt hover:underline"
            >
              My Documents
            </Link>
          </div>
          <ul className="divide-y divide-ink/10">
            {RECENT_ACTIVITY.map((activity) => (
              <li
                key={activity.title}
                className="py-3 flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-medium text-ink">
                    {activity.title}
                  </p>
                  <p className="text-xs text-ink/60 mt-0.5">
                    {activity.detail}
                  </p>
                </div>
                <Link
                  href={activity.href}
                  className="text-xs font-semibold text-cobalt hover:underline shrink-0"
                >
                  {activity.actionLabel}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="flex items-center justify-between pb-3 border-b border-ink/15">
            <h2 className="font-display font-bold text-base text-ink">
              Notifications
            </h2>
            <Link
              href="/individual/notifications"
              className="text-xs font-semibold text-cobalt hover:underline"
            >
              View All
            </Link>
          </div>
          <ul className="divide-y divide-ink/10">
            {RECENT_NOTIFICATIONS.map((item) => (
              <li key={item.id} className="py-3 flex items-start gap-2.5">
                <span
                  className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${
                    item.unread ? "bg-cobalt" : "bg-ink/20"
                  }`}
                />
                <div>
                  <p
                    className={`text-sm font-medium ${
                      item.unread ? "text-ink" : "text-ink/75"
                    }`}
                  >
                    {item.title}
                  </p>
                  <p className="text-[11px] text-ink/50 mt-0.5">{item.meta}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
