import Link from "next/link";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { ADVOCATE_ACTIVE_CASES } from "@/features/advocate/mock-data";

export default function AdvocateCasesPage() {
  return (
    <div className="space-y-gutter-lg">
      <PageHeader
        title="My Active Cases (Stage 2 Accepted Only)"
        description="Only matters with formal Stage 2 case acceptance and engagement confirmation appear here."
        actions={
          <Link
            href="/advocate/incoming-requests"
            className="px-4 py-2 rounded border border-light-border font-label text-label-sm hover:border-light-primary"
          >
            View Stage 1 Requests
          </Link>
        }
      />

      <div className="space-y-gutter-md">
        {ADVOCATE_ACTIVE_CASES.map((item) => (
          <article
            key={item.id}
            className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <StatusBadge label="Stage 2 Accepted • Active" tone="success" />
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {item.id}
                </span>
              </div>
              <h2 className="font-title text-title-md">{item.title}</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Forum: {item.forum} • {item.nextMilestone} • {item.evidenceNote}
              </p>
            </div>
            <Link
              href={`/advocate/cases/${item.id}`}
              className="px-4 py-2 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-sm hover:bg-light-secondary transition-colors shrink-0"
            >
              Open Case Workspace
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
