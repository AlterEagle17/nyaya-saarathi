import Link from "next/link";
import {
  Bot,
  ClipboardList,
  Clock,
  FolderOpen,
  MessageSquare,
  Plus,
} from "lucide-react";

const RECENT_NOTIFICATIONS = [
  {
    id: "n1",
    title: "AI Case Document ready for approval",
    detail:
      "Review Consumer Complaint — Case 001 before saving to My Documents.",
    meta: "18 Dec 2026 • 1 hour ago",
    unread: true,
  },
  {
    id: "n2",
    title: "Adv. Meera Deshmukh sent a clarification message",
    detail: "Regarding Rental Security Deposit Recovery (REQ-2026-0148).",
    meta: "17 Dec 2026 • Yesterday",
    unread: true,
  },
  {
    id: "n3",
    title: "Stage 1 review accepted",
    detail: "Adv. Rajesh Kulkarni accepted consultation for REQ-2026-0142.",
    meta: "10 Dec 2026 • Read",
    unread: false,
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

export default function IndividualDashboardPage() {
  return (
    <div className="space-y-8 text-ink">
      {/* A. Welcome Section */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-ink/15">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-white border border-ink/15 text-[11px] font-medium text-ink/70">
            <span className="w-1.5 h-1.5 rounded-full bg-lime" />
            <span>Illustrative Sample Data</span>
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-ink">
            Good morning, Aarav
          </h1>
          <p className="text-sm text-ink/70 max-w-xl">
            Here is an overview of your legal requests, prepared case documents,
            and advocate responses.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            href="/individual/ai/assistant"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-cobalt text-white text-sm font-medium hover:bg-cobalt/90 transition-colors"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New Legal Request</span>
          </Link>
          <Link
            href="/individual/ai/assistant"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-sm border border-ink/15 bg-white text-ink text-sm font-medium hover:border-cobalt/50 transition-colors"
          >
            <Bot className="h-4 w-4 text-cobalt" aria-hidden="true" />
            <span>Ask AI Assistant</span>
          </Link>
        </div>
      </section>

      {/* B. Workspace Summary */}
      <section
        aria-label="Workspace Summary"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
      >
        <Link
          href="/individual/requests"
          className="group bg-white border border-ink/15 rounded-sm p-5 hover:border-cobalt/60 transition-colors flex flex-col justify-between gap-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink/55">
              Active Legal Requests
            </span>
            <ClipboardList
              className="h-4 w-4 text-ink/50 group-hover:text-cobalt"
              aria-hidden="true"
            />
          </div>
          <div>
            <p className="font-display font-bold text-3xl text-ink tabular-nums">
              3
            </p>
            <p className="text-xs text-ink/65 mt-1">
              1 draft, 1 under review, 1 active case
            </p>
          </div>
        </Link>

        <Link
          href="/individual/requests"
          className="group bg-white border border-ink/15 rounded-sm p-5 hover:border-cobalt/60 transition-colors flex flex-col justify-between gap-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink/55">
              Pending Advocate Responses
            </span>
            <span className="w-6 h-6 rounded-sm bg-lime flex items-center justify-center">
              <Clock className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
            </span>
          </div>
          <div>
            <p className="font-display font-bold text-3xl text-ink tabular-nums">
              2
            </p>
            <p className="text-xs text-ink/65 mt-1">
              Awaiting Stage 1 review decision
            </p>
          </div>
        </Link>

        <Link
          href="/individual/messages"
          className="group bg-white border border-ink/15 rounded-sm p-5 hover:border-cobalt/60 transition-colors flex flex-col justify-between gap-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink/55">
              Unread Messages
            </span>
            <MessageSquare
              className="h-4 w-4 text-cobalt"
              aria-hidden="true"
            />
          </div>
          <div>
            <p className="font-display font-bold text-3xl text-ink tabular-nums">
              2
            </p>
            <p className="text-xs text-ink/65 mt-1">
              From Adv. Meera Deshmukh
            </p>
          </div>
        </Link>

        <Link
          href="/individual/documents"
          className="group bg-white border border-ink/15 rounded-sm p-5 hover:border-cobalt/60 transition-colors flex flex-col justify-between gap-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink/55">
              Total Documents
            </span>
            <FolderOpen
              className="h-4 w-4 text-ink/50 group-hover:text-cobalt"
              aria-hidden="true"
            />
          </div>
          <div>
            <p className="font-display font-bold text-3xl text-ink tabular-nums">
              8
            </p>
            <p className="text-xs text-ink/65 mt-1">
              3 case documents, 5 uploaded proofs
            </p>
          </div>
        </Link>
      </section>

      {/* C. Recent Legal Requests */}
      <section className="bg-white border border-ink/15 rounded-sm overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-ink/10 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-base sm:text-lg text-ink">
              Recent Legal Requests
            </h2>
            <p className="text-xs text-ink/60 mt-0.5">
              Track your submitted matters and advocate review status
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

        {/* Mobile Stacked Cards */}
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

      {/* D. Recent Notifications & E. Recent Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <article className="bg-white border border-ink/15 rounded-sm p-5 sm:p-6">
          <div className="flex items-center justify-between pb-4 border-b border-ink/10">
            <h2 className="font-display font-bold text-base sm:text-lg text-ink">
              Recent Notifications
            </h2>
            <Link
              href="/individual/notifications"
              className="text-xs font-semibold text-cobalt hover:underline"
            >
              View All
            </Link>
          </div>
          <ul className="divide-y divide-ink/10 mt-1">
            {RECENT_NOTIFICATIONS.map((item) => (
              <li key={item.id} className="py-3.5 flex items-start gap-3">
                <span
                  className={`w-2 h-2 rounded-full mt-2 shrink-0 ${
                    item.unread ? "bg-cobalt" : "bg-ink/20"
                  }`}
                />
                <div>
                  <p
                    className={`text-sm font-medium ${
                      item.unread ? "text-ink" : "text-ink/80"
                    }`}
                  >
                    {item.title}
                  </p>
                  <p className="text-xs text-ink/65 mt-0.5">{item.detail}</p>
                  <p className="text-[11px] text-ink/45 mt-1">{item.meta}</p>
                </div>
              </li>
            ))}
          </ul>
        </article>

        <article className="bg-white border border-ink/15 rounded-sm p-5 sm:p-6">
          <div className="flex items-center justify-between pb-4 border-b border-ink/10">
            <h2 className="font-display font-bold text-base sm:text-lg text-ink">
              Recent Activity
            </h2>
            <Link
              href="/individual/documents"
              className="text-xs font-semibold text-cobalt hover:underline"
            >
              My Documents
            </Link>
          </div>
          <ul className="divide-y divide-ink/10 mt-1">
            {RECENT_ACTIVITY.map((activity) => (
              <li
                key={activity.title}
                className="py-3.5 flex items-center justify-between gap-3"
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
        </article>
      </section>
    </div>
  );
}
