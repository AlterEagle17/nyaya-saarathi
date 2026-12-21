import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";

export default function AdminAiMonitoringPage() {
  return (
    <div className="space-y-gutter-lg">
      <PageHeader
        title="AI Intake & Guardrail Monitoring"
        description="Sample governance telemetry for disclaimer enforcement, fact classification tags, and intake completion (backend AI monitoring integration pending)."
      />

      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
        <div className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-1">
          <p className="font-label text-label-sm text-light-on-surface-variant">
            Disclaimer Enforcement
          </p>
          <p className="font-headline text-headline-md">100%</p>
          <p className="font-body text-label-sm text-light-on-surface-variant">
            No outcome/merit claims emitted
          </p>
        </div>

        <div className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-1">
          <p className="font-label text-label-sm text-light-on-surface-variant">
            Fact Attribution Rate
          </p>
          <p className="font-headline text-headline-md">98.7%</p>
          <p className="font-body text-label-sm text-light-on-surface-variant">
            Confirmed / Inferred / Unverified tagged
          </p>
        </div>

        <div className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-1">
          <p className="font-label text-label-sm text-light-on-surface-variant">
            Avg. Intake Completion
          </p>
          <p className="font-headline text-headline-md">6.4 min</p>
          <p className="font-body text-label-sm text-light-on-surface-variant">
            Across 5 guided stages
          </p>
        </div>
      </section>

      <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
        <h2 className="font-title text-title-md">Recent AI Guardrail Checks</h2>
        <div className="p-gutter-md rounded bg-light-background dark:bg-dark-surface-container border border-light-border dark:border-dark-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <p className="font-title text-label-lg">
              Session NS-INT-0148 (Consumer Dispute)
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Missing job-sheet correctly classified as Unverified; advisory
              disclaimer present.
            </p>
          </div>
          <StatusBadge label="Passed" tone="success" />
        </div>
      </section>
    </div>
  );
}
