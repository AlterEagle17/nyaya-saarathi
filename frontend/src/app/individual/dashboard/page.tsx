import Link from "next/link";
import {
  ArrowRight,
  Bot,
  FileCheck,
  FileText,
  FolderOpen,
  History,
} from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import {
  INDIVIDUAL_DOCUMENTS,
  INDIVIDUAL_MATTERS,
  INDIVIDUAL_NOTIFICATIONS,
} from "@/features/individual/mock-data";

export default function IndividualDashboardPage() {
  return (
    <div className="space-y-gutter-xl">
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Dashboard" }]}
        title="Dashboard"
        description="Start with AI-guided legal intake to prepare your structured case document before connecting with an advocate."
        actions={
          <>
            <Link
              href="/individual/ai/assistant?draft=NS-2026-0155"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface font-label text-label-sm hover:border-light-primary transition-colors"
            >
              <History className="h-4 w-4" aria-hidden="true" />
              <span>Continue Previous Intake</span>
            </Link>
            <Link
              href="/individual/ai/assistant"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-sm hover:bg-light-secondary transition-colors"
            >
              <Bot className="h-4 w-4" aria-hidden="true" />
              <span>Start Legal Assistance</span>
            </Link>
          </>
        }
      />

      {/* Next Action Required Banner */}
      <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-accent/60 flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-md">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <StatusBadge label="Next Action Required" tone="gold" />
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Intake Draft NS-2026-0155 • Stage 5 of 5
            </span>
          </div>
          <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
            Review &amp; Approve Your AI-Generated Case Document
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Your Consumer Protection draft is ready. Inspect facts, verify evidence,
            and approve it to unlock advocate recommendations.
          </p>
        </div>
        <Link
          href="/individual/ai/case-document-review"
          className="inline-flex items-center gap-1.5 px-gutter-lg py-2.5 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors shrink-0"
        >
          <span>Review Case Document</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>

      {/* Summary Stats */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <div className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-1">
          <p className="font-label text-label-sm text-light-on-surface-variant">
            Intake Progress
          </p>
          <p className="font-headline text-headline-md">4 / 5</p>
          <p className="font-body text-label-sm text-light-on-surface-variant">
            Draft generated for review
          </p>
        </div>
        <div className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-1">
          <p className="font-label text-label-sm text-light-on-surface-variant">
            Pending User Reviews
          </p>
          <p className="font-headline text-headline-md">1</p>
          <p className="font-body text-label-sm text-light-on-surface-variant">
            Awaiting your approval
          </p>
        </div>
        <div className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-1">
          <p className="font-label text-label-sm text-light-on-surface-variant">
            Advocate Requests
          </p>
          <p className="font-headline text-headline-md">3</p>
          <p className="font-body text-label-sm text-light-on-surface-variant">
            Stage 1 &amp; Stage 2 tracking
          </p>
        </div>
        <div className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-1">
          <p className="font-label text-label-sm text-light-on-surface-variant">
            Active Cases
          </p>
          <p className="font-headline text-headline-md">1</p>
          <p className="font-body text-label-sm text-light-on-surface-variant">
            Stage 2 accepted workspace
          </p>
        </div>
      </section>

      {/* Your Legal Intake Journey */}
      <section className="space-y-gutter-md">
        <h2 className="font-headline text-title-lg">Your Legal Intake Journey</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {[
            {
              icon: Bot,
              title: "1. AI Legal Intake",
              desc: "Explain your matter, upload evidence, and let AI prepare a structured draft.",
              cta: "Open AI Intake",
              href: "/individual/ai/assistant",
            },
            {
              icon: FileCheck,
              title: "2. Review & Approve Draft",
              desc: "Inspect Confirmed, Inferred, and Unverified facts before sharing with an advocate.",
              cta: "Review Document",
              href: "/individual/ai/case-document-review",
            },
            {
              icon: FileText,
              title: "3. Track Request Stages",
              desc: "Follow Stage 1 conversation approvals and Stage 2 final case decisions.",
              cta: "View Requests",
              href: "/individual/requests",
            },
            {
              icon: FolderOpen,
              title: "4. Evidence & Case Files",
              desc: "Manage uploaded evidence, approved drafts, and advocate-shared files.",
              cta: "Open Documents",
              href: "/individual/documents",
            },
          ].map((step) => {
            const Icon = step.icon;
            return (
              <article
                key={step.title}
                className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col justify-between gap-gutter-md"
              >
                <div className="space-y-2">
                  <Icon className="h-5 w-5 text-light-primary dark:text-dark-primary" aria-hidden="true" />
                  <h3 className="font-title text-title-md">{step.title}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {step.desc}
                  </p>
                </div>
                <Link
                  href={step.href}
                  className="inline-flex items-center gap-1 font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
                >
                  <span>{step.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* Requests Table */}
      <section className="space-y-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-headline text-title-lg">
              Advocate Requests &amp; Active Cases
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Track intake drafts, Stage 1 conversation approvals, Stage 2 case
              decisions, and active cases.
            </p>
          </div>
          <Link
            href="/individual/requests"
            className="inline-flex items-center gap-1 font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
          >
            <span>View All Requests</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="overflow-x-auto rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-light-border dark:border-dark-border bg-light-surface-container dark:bg-dark-surface-container font-label text-label-sm text-light-on-surface-variant">
                <th className="p-3">Request ID</th>
                <th className="p-3">Matter Title</th>
                <th className="p-3">Advocate</th>
                <th className="p-3">Current Status</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-border dark:divide-dark-border font-body text-body-sm">
              {INDIVIDUAL_MATTERS.slice(0, 4).map((m) => (
                <tr key={m.id}>
                  <td className="p-3 font-label text-label-sm whitespace-nowrap">
                    {m.id}
                  </td>
                  <td className="p-3 font-medium">{m.title}</td>
                  <td className="p-3 text-light-on-surface-variant">{m.advocate}</td>
                  <td className="p-3">
                    <StatusBadge
                      label={m.status}
                      tone={
                        m.status.includes("Active")
                          ? "success"
                          : m.status.includes("Pending")
                          ? "warning"
                          : "primary"
                      }
                    />
                  </td>
                  <td className="p-3 whitespace-nowrap">
                    <Link
                      href={m.actionHref}
                      className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
                    >
                      {m.actionLabel}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recent Notifications & Documents */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
        <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-md">Recent Notifications</h2>
            <Link
              href="/individual/notifications"
              className="font-label text-label-sm text-light-primary hover:underline"
            >
              View All
            </Link>
          </div>
          <ul className="space-y-gutter-sm">
            {INDIVIDUAL_NOTIFICATIONS.map((n) => (
              <li key={n.id} className="p-3 rounded bg-light-background dark:bg-dark-surface-container border border-light-border dark:border-dark-border">
                <Link href={n.href} className="block space-y-0.5">
                  <p className="font-title text-label-lg">{n.title}</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {n.body} • {n.time}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-md">Recent Documents</h2>
            <Link
              href="/individual/documents"
              className="font-label text-label-sm text-light-primary hover:underline"
            >
              Manage All
            </Link>
          </div>
          <ul className="space-y-gutter-sm">
            {INDIVIDUAL_DOCUMENTS.slice(0, 3).map((doc) => (
              <li
                key={doc.id}
                className="p-3 rounded bg-light-background dark:bg-dark-surface-container border border-light-border dark:border-dark-border flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="font-title text-label-lg truncate">{doc.name}</p>
                  <p className="font-body text-label-sm text-light-on-surface-variant">
                    {doc.meta}
                  </p>
                </div>
                <Link
                  href={doc.href}
                  className="font-label text-label-sm text-light-primary hover:underline shrink-0"
                >
                  {doc.actionLabel}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
