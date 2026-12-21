import { PageHeader } from "@/components/common/PageHeader";
import { ADMIN_AUDIT_EVENTS } from "@/features/admin/mock-data";

export default function AdminAuditLogPage() {
  return (
    <div className="space-y-gutter-lg">
      <PageHeader
        title="Immutable Workflow & Consent Audit Log"
        description="Chronological record of document approvals, Stage 1/Stage 2 transitions, and verification actions (demonstration records)."
      />

      <div className="overflow-x-auto rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-light-border dark:border-dark-border bg-light-surface-container dark:bg-dark-surface-container font-label text-label-sm text-light-on-surface-variant">
              <th className="p-3">Timestamp</th>
              <th className="p-3">Actor</th>
              <th className="p-3">Event</th>
              <th className="p-3">Matter / Entity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-border dark:divide-dark-border font-body text-body-sm">
            {ADMIN_AUDIT_EVENTS.map((row) => (
              <tr key={`${row.timestamp}-${row.entity}`}>
                <td className="p-3 whitespace-nowrap text-light-on-surface-variant">
                  {row.timestamp}
                </td>
                <td className="p-3 font-medium">{row.actor}</td>
                <td className="p-3">{row.event}</td>
                <td className="p-3 font-label text-label-sm">{row.entity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
