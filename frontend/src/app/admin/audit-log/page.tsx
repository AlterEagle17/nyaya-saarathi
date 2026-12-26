"use client";

import React, { useMemo, useState } from "react";
import { ScrollText, Search, X } from "lucide-react";

interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  category: "Consent" | "Stage" | "Verification";
  actionDetails: string;
  relatedEntity: string;
  status: "Verified" | "Recorded" | "Approved";
  metadataNote: string;
}

const DEMO_AUDIT_ENTRIES: AuditLogEntry[] = [
  {
    id: "EVT-90421",
    timestamp: "18 Dec 2026, 16:18",
    actor: "Aarav Sharma (Individual)",
    category: "Consent",
    actionDetails: "Case Document Approved & Locked (v1.2)",
    relatedEntity: "DOC-NS-2026-0148",
    status: "Verified",
    metadataNote:
      "Explicit user approval checkbox confirmed before advocate sharing. Illustrative demo audit record.",
  },
  {
    id: "EVT-90418",
    timestamp: "18 Dec 2026, 14:05",
    actor: "Adv. Meera Deshmukh",
    category: "Stage",
    actionDetails: "Stage 1 Conversation Accepted",
    relatedEntity: "NS-2026-0145",
    status: "Recorded",
    metadataNote:
      "Opened Stage 1 pre-engagement messaging without creating an Active Case Workspace. Illustrative demo record.",
  },
  {
    id: "EVT-90390",
    timestamp: "10 Dec 2026, 11:42",
    actor: "Adv. Rajesh Kulkarni",
    category: "Stage",
    actionDetails: "Stage 2 Case Accepted (Workspace Created)",
    relatedEntity: "CASE-2026-0089",
    status: "Approved",
    metadataNote:
      "Conflict-of-interest check confirmed; Active Case Workspace initialized. Illustrative demo record.",
  },
  {
    id: "EVT-90375",
    timestamp: "09 Dec 2026, 09:30",
    actor: "Platform Admin (Demo)",
    category: "Verification",
    actionDetails: "Bar Council Credentials Approved",
    relatedEntity: "TN/1842/2018",
    status: "Approved",
    metadataNote:
      "Bar Council enrolment and Certificate of Practice verified in demo governance queue.",
  },
];

type CategoryFilter = "all" | AuditLogEntry["category"];

export default function AdminAuditLogPage() {
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");
  const [selectedEvent, setSelectedEvent] = useState<AuditLogEntry | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEMO_AUDIT_ENTRIES.filter((evt) => {
      if (filter !== "all" && evt.category !== filter) return false;
      if (!q) return true;
      return (
        evt.actor.toLowerCase().includes(q) ||
        evt.actionDetails.toLowerCase().includes(q) ||
        evt.relatedEntity.toLowerCase().includes(q) ||
        evt.id.toLowerCase().includes(q)
      );
    });
  }, [filter, query]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#17212B]">Audit Log</h1>
        <p className="text-sm text-slate-600 mt-1">
          Chronological record of document approvals, stage transitions, and verification actions
          (illustrative demo records — not live security logs).
        </p>
      </div>

      {/* Search & Filter Controls */}
      <section className="bg-white border border-slate-200 rounded-md p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search actor, event description, or matter ID..."
            aria-label="Search audit log"
            className="w-full pl-9 pr-3 py-2 rounded bg-[#F6F5F0] border border-slate-200 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              ["all", "All Events"],
              ["Consent", "Document Consent"],
              ["Stage", "Stage Transitions"],
              ["Verification", "Verifications"],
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

      {/* Audit Log Table */}
      <section className="bg-white border border-slate-200 rounded-md overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#17212B]">
              Audit Event History
            </h2>
            <p className="text-xs text-slate-500">
              Chronological record of document approvals, stage transitions, and verification
              actions.
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            {filtered.length} shown (Demo)
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <ScrollText className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="font-display text-base font-semibold text-[#17212B]">
              No matching audit events
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F6F5F0] text-xs font-semibold text-slate-500">
                  <th className="py-3 px-4">Timestamp</th>
                  <th className="py-3 px-4">Actor</th>
                  <th className="py-3 px-4">Action Details</th>
                  <th className="py-3 px-4">Related Entity</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Inspect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {filtered.map((evt) => (
                  <tr key={evt.id} className="hover:bg-[#F6F5F0]/50">
                    <td className="py-3 px-4 text-xs text-slate-500 tabular-nums whitespace-nowrap">
                      {evt.timestamp}
                    </td>
                    <td className="py-3 px-4 font-medium text-[#17212B]">{evt.actor}</td>
                    <td className="py-3 px-4 text-slate-700">{evt.actionDetails}</td>
                    <td className="py-3 px-4 text-xs font-semibold text-[#315CFF] tabular-nums">
                      {evt.relatedEntity}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          evt.status === "Verified" || evt.status === "Approved"
                            ? "bg-[#C8E6A0] text-[#17212B]"
                            : "bg-[#315CFF]/15 text-[#315CFF]"
                        }`}
                      >
                        {evt.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedEvent(evt)}
                        className="px-3 py-1 rounded border border-slate-200 bg-[#F6F5F0] hover:border-[#315CFF] text-xs font-semibold text-[#17212B]"
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Event Inspection Panel */}
      {selectedEvent && (
        <section className="bg-white border-2 border-[#315CFF]/40 rounded-md p-5 space-y-2">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
            <h3 className="font-display text-base font-semibold text-[#17212B]">
              Audit Event Metadata — {selectedEvent.id}
            </h3>
            <button
              type="button"
              onClick={() => setSelectedEvent(null)}
              className="text-xs font-semibold text-slate-500 hover:text-[#17212B] inline-flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" /> Close
            </button>
          </div>
          <p className="text-xs text-slate-600">
            <strong>Actor:</strong> {selectedEvent.actor} • <strong>Entity:</strong>{" "}
            {selectedEvent.relatedEntity} • <strong>Time:</strong> {selectedEvent.timestamp}
          </p>
          <p className="text-sm text-[#17212B]">{selectedEvent.metadataNote}</p>
        </section>
      )}
    </div>
  );
}
