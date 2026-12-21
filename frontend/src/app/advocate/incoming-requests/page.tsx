"use client";

import * as React from "react";
import Link from "next/link";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { EmptyState } from "@/components/common/EmptyState";
import { Tabs } from "@/components/ui/tabs";
import { ADVOCATE_INCOMING_REQUESTS } from "@/features/advocate/mock-data";

const GROUPS = [
  { id: "All", label: "All", count: 7 },
  { id: "New Conversation Request", label: "New Conversation Request" },
  { id: "Conversation Accepted", label: "Conversation Accepted" },
  { id: "Conversation Rejected", label: "Conversation Rejected" },
  { id: "Awaiting Stage 2 Decision", label: "Awaiting Stage 2 Decision" },
  { id: "Case Accepted", label: "Case Accepted" },
  { id: "Case Rejected", label: "Case Rejected" },
  { id: "Withdrawn / Expired", label: "Withdrawn / Expired" },
];

export default function AdvocateIncomingRequestsPage() {
  const [group, setGroup] = React.useState("All");

  const filtered =
    group === "All"
      ? ADVOCATE_INCOMING_REQUESTS
      : ADVOCATE_INCOMING_REQUESTS.filter((r) => r.statusGroup === group);

  return (
    <div className="space-y-gutter-lg">
      <PageHeader
        title="Incoming Requests (7 Status Groups)"
        description="Stage 1 conversation decisions and Stage 2 case decisions remain strictly separate."
        badge={<StatusBadge label="Stage 1 Conversation vs Stage 2 Case" tone="gold" />}
      />

      <Tabs items={GROUPS} activeId={group} onChange={setGroup} />

      {filtered.length === 0 ? (
        <EmptyState
          title={`No requests in "${group}"`}
          description="Sample requests for this status group will appear here once submitted."
        />
      ) : (
        <div className="space-y-gutter-md">
          {filtered.map((req) => (
            <article
              key={req.id}
              className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md"
            >
              <div className="space-y-1">
                <StatusBadge
                  label={req.statusGroup}
                  tone={
                    req.statusGroup === "Case Accepted"
                      ? "success"
                      : req.statusGroup === "New Conversation Request"
                      ? "warning"
                      : "primary"
                  }
                />
                <h2 className="font-title text-title-md">{req.title}</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {req.id} • {req.client} • {req.summary}
                </p>
              </div>
              <Link
                href={req.href}
                className="px-4 py-2 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-sm hover:bg-light-secondary transition-colors shrink-0"
              >
                {req.actionLabel}
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
