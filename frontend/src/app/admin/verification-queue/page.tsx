"use client";

import React, { useMemo, useState } from "react";
import {
  BadgeCheck,
  CheckCircle2,
  FileText,
  Search,
  XCircle,
} from "lucide-react";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import {
  INITIAL_VERIFICATION_QUEUE,
  type VerificationQueueItem,
} from "@/features/admin/mock-data";

type StatusFilter = "all" | "Under Review" | "Approved" | "Rejected";

interface DecisionRecord {
  id: string;
  advocateName: string;
  decision: "Approved" | "Rejected";
  timestamp: string;
  note?: string;
}

export default function AdminVerificationQueuePage() {
  const [queue, setQueue] = useState<VerificationQueueItem[]>(INITIAL_VERIFICATION_QUEUE);
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");
  const [decisions, setDecisions] = useState<DecisionRecord[]>([]);
  const [pendingAction, setPendingAction] = useState<{
    item: VerificationQueueItem;
    action: "Approved" | "Rejected";
  } | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return queue.filter((item) => {
      if (filter !== "all" && item.status !== filter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.enrollmentNo.toLowerCase().includes(q) ||
        item.barCouncil.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q)
      );
    });
  }, [queue, filter, query]);

  const underReviewCount = queue.filter((q) => q.status === "Under Review").length;
  const approvedCount = queue.filter((q) => q.status === "Approved").length;
  const rejectedCount = queue.filter((q) => q.status === "Rejected").length;

  const confirmDecision = () => {
    if (!pendingAction) return;
    const { item, action } = pendingAction;
    setQueue((prev) =>
      prev.map((q) => (q.id === item.id ? { ...q, status: action } : q))
    );
    setDecisions((prev) => [
      {
        id: `dec-${Date.now()}`,
        advocateName: item.name,
        decision: action,
        timestamp: "Just now (Demo Session)",
        note: action === "Rejected" && rejectReason.trim() ? rejectReason.trim() : undefined,
      },
      ...prev,
    ]);
    setPendingAction(null);
    setRejectReason("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#17212B]">
          Advocate Verification Queue
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Inspect Bar Council registration details and uploaded credentials before approving or
          rejecting (frontend demo state only; not persisted to backend).
        </p>
      </div>

      {/* Summary KPI Strip */}
      <section
        aria-label="Verification Queue Overview"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div className="bg-white border border-slate-200 rounded-md p-4">
          <span className="text-xs font-medium text-slate-500">Under Review</span>
          <p className="font-display text-2xl font-bold text-amber-700 tabular-nums mt-1">
            {underReviewCount}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-md p-4">
          <span className="text-xs font-medium text-slate-500">Approved (Session)</span>
          <p className="font-display text-2xl font-bold text-[#17212B] tabular-nums mt-1">
            {18 + approvedCount}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-md p-4">
          <span className="text-xs font-medium text-slate-500">Rejected / Resubmit</span>
          <p className="font-display text-2xl font-bold text-red-700 tabular-nums mt-1">
            {2 + rejectedCount}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-md p-4">
          <span className="text-xs font-medium text-slate-500">Access Policy</span>
          <p className="text-xs text-[#17212B] mt-1 font-medium">
            Only Approved advocates appear in client search
          </p>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="bg-white border border-slate-200 rounded-md p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search advocate name, enrolment no., or state..."
            aria-label="Search verification queue"
            className="w-full pl-9 pr-3 py-2 rounded bg-[#F6F5F0] border border-slate-200 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              ["all", "All Applications"],
              ["Under Review", "Pending / Review"],
              ["Approved", "Approved"],
              ["Rejected", "Rejected"],
            ] as const
          ).map(([key, label]) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#315CFF] text-white"
                    : "bg-[#F6F5F0] border border-slate-200 text-[#17212B] hover:border-[#315CFF]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Queue List */}
      <section className="bg-white border border-slate-200 rounded-md overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200">
          <h2 className="font-display text-lg font-semibold text-[#17212B]">
            Pending &amp; Submitted Verifications
          </h2>
          <p className="text-xs text-slate-500">
            Inspect registration details and uploaded Bar Council documents before approving or
            rejecting.
          </p>
        </div>

        <div className="divide-y divide-slate-200">
          {filtered.length === 0 ? (
            <div className="p-10 text-center space-y-2">
              <BadgeCheck className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="font-display text-base font-semibold text-[#17212B]">
                No matching verification applications
              </p>
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        item.status === "Approved"
                          ? "bg-[#C8E6A0] text-[#17212B]"
                          : item.status === "Rejected"
                          ? "bg-red-100 text-red-900"
                          : "bg-amber-100 text-amber-900"
                      }`}
                    >
                      {item.status}
                    </span>
                    <span className="text-xs font-semibold text-[#315CFF] tabular-nums">
                      {item.enrollmentNo}
                    </span>
                    <span className="text-xs text-slate-400">• Submitted {item.submittedAt}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-base font-semibold text-[#17212B]">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-600">
                      {item.barCouncil} • {item.practiceArea} • {item.location} • {item.email}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {item.documents.map((doc) => (
                      <span
                        key={doc.name}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#F6F5F0] border border-slate-200 text-xs text-[#17212B]"
                      >
                        <FileText className="w-3.5 h-3.5 text-[#315CFF]" />
                        <span>{doc.name}</span>
                        <span className="text-slate-400">({doc.size})</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={item.status === "Approved"}
                    onClick={() => setPendingAction({ item, action: "Approved" })}
                    className="px-3.5 py-2 rounded bg-[#315CFF] text-white hover:bg-[#17212B] disabled:opacity-40 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                  </button>
                  <button
                    type="button"
                    disabled={item.status === "Rejected"}
                    onClick={() => setPendingAction({ item, action: "Rejected" })}
                    className="px-3.5 py-2 rounded border border-red-200 bg-red-50 text-red-700 hover:bg-red-600 hover:text-white disabled:opacity-40 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <XCircle className="w-3.5 h-3.5" /> Reject
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Recorded Decisions Log */}
      <section className="bg-white border border-slate-200 rounded-md p-5 space-y-3">
        <h2 className="font-display text-base font-semibold text-[#17212B]">
          Recent Verification Decisions (Demo Session)
        </h2>
        {decisions.length === 0 ? (
          <p className="text-xs text-slate-500">
            No decisions recorded in this session yet. Approve or reject an application above to
            test.
          </p>
        ) : (
          <div className="space-y-2">
            {decisions.map((dec) => (
              <div
                key={dec.id}
                className="p-3 rounded bg-[#F6F5F0] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div>
                  <span className="font-semibold text-[#17212B]">{dec.advocateName}</span> —{" "}
                  <span
                    className={
                      dec.decision === "Approved" ? "text-emerald-700 font-semibold" : "text-red-700 font-semibold"
                    }
                  >
                    {dec.decision}
                  </span>
                  {dec.note ? <span className="text-slate-600"> ({dec.note})</span> : null}
                </div>
                <span className="text-slate-500">{dec.timestamp}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      <ConfirmDialog
        open={Boolean(pendingAction)}
        onClose={() => {
          setPendingAction(null);
          setRejectReason("");
        }}
        onConfirm={confirmDecision}
        title={
          pendingAction?.action === "Approved"
            ? `Approve ${pendingAction.item.name}?`
            : `Reject ${pendingAction?.item.name ?? "Applicant"}?`
        }
        description={
          pendingAction?.action === "Approved"
            ? "This marks the advocate as Approved in the frontend demo queue. Live Supabase persistence is not connected."
            : "This marks the application as Rejected in the frontend demo queue. Live notification is not connected."
        }
        confirmLabel={pendingAction?.action === "Approved" ? "Confirm Approve" : "Confirm Reject"}
        danger={pendingAction?.action === "Rejected"}
      />
    </div>
  );
}
