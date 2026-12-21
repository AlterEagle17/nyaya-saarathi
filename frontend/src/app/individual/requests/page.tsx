"use client";

import * as React from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Select } from "@/components/ui/select";
import { INDIVIDUAL_MATTERS } from "@/features/individual/mock-data";

export default function IndividualRequestsPage() {
  const [stageFilter, setStageFilter] = React.useState("all");

  const filtered = React.useMemo(() => {
    if (stageFilter === "all") return INDIVIDUAL_MATTERS;
    if (stageFilter === "intake") {
      return INDIVIDUAL_MATTERS.filter(
        (m) =>
          m.status.includes("Intake") || m.status.includes("Pending User Review")
      );
    }
    if (stageFilter === "stage1") {
      return INDIVIDUAL_MATTERS.filter((m) => m.status.includes("Stage 1"));
    }
    return INDIVIDUAL_MATTERS.filter((m) => m.status.includes("Stage 2"));
  }, [stageFilter]);

  return (
    <div className="space-y-gutter-lg">
      <PageHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/individual/dashboard" },
          { label: "My Legal Requests" },
        ]}
        title="My Legal Requests & Active Cases"
        description="Track AI intake drafts, user approvals, Stage 1 conversation decisions, and Stage 2 active case workspaces."
        actions={
          <Link
            href="/individual/ai/assistant"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-sm hover:bg-light-secondary transition-colors"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Start AI Legal Intake</span>
          </Link>
        }
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
        <div className="w-full sm:w-96">
          <Select
            aria-label="Filter by lifecycle stage"
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
          >
            <option value="all">All Lifecycle Stages (14 Statuses)</option>
            <option value="intake">AI Intake / Pending User Review</option>
            <option value="stage1">Stage 1 Conversation Request / Accepted / Rejected</option>
            <option value="stage2">Stage 2 Case Accepted (Active Workspace)</option>
          </Select>
        </div>
        <Link
          href="/individual/requests/new"
          className="font-label text-label-sm text-light-primary hover:underline"
        >
          Confirm New Advocate Request →
        </Link>
      </div>

      <div className="overflow-x-auto rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-light-border dark:border-dark-border bg-light-surface-container dark:bg-dark-surface-container font-label text-label-sm text-light-on-surface-variant">
              <th className="p-3">Matter ID</th>
              <th className="p-3">Matter &amp; Category</th>
              <th className="p-3">Advocate</th>
              <th className="p-3">Lifecycle Status</th>
              <th className="p-3">Next Action</th>
              <th className="p-3">Open</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-border dark:divide-dark-border font-body text-body-sm">
            {filtered.map((item) => (
              <tr key={item.id}>
                <td className="p-3 font-label text-label-sm whitespace-nowrap">
                  <Link
                    href={`/individual/requests/${item.id}`}
                    className="text-light-primary hover:underline"
                  >
                    {item.id}
                  </Link>
                </td>
                <td className="p-3">
                  <p className="font-medium">{item.title}</p>
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    {item.category} • {item.docVersion}
                  </p>
                </td>
                <td className="p-3 text-light-on-surface-variant">{item.advocate}</td>
                <td className="p-3">
                  <StatusBadge
                    label={item.status}
                    tone={
                      item.status.includes("Active")
                        ? "success"
                        : item.status.includes("Rejected")
                        ? "danger"
                        : item.status.includes("Pending")
                        ? "warning"
                        : "primary"
                    }
                  />
                </td>
                <td className="p-3 text-light-on-surface-variant">{item.nextAction}</td>
                <td className="p-3 whitespace-nowrap">
                  <Link
                    href={item.actionHref}
                    className="px-3 py-1.5 rounded border border-light-border dark:border-dark-border font-label text-label-sm hover:border-light-primary"
                  >
                    {item.actionLabel}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
