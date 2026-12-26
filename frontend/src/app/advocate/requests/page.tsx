"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Inbox, Search } from "lucide-react";
import {
  DEFAULT_ADVOCATE_REQUESTS,
  loadAdvocateRequests,
  type AdvocateRequestItem,
  type AdvocateRequestStatus,
} from "@/features/advocate/portal-store";

type FilterGroup = "all" | "new" | "conv-acc" | "case-acc" | "closed";

function getStatusPillClass(status: AdvocateRequestStatus): string {
  switch (status) {
    case "New Conversation Request":
      return "bg-amber-100 text-amber-900";
    case "Conversation Accepted (Stage 1)":
      return "bg-[#315CFF]/15 text-[#315CFF]";
    case "Case Accepted (Stage 2)":
      return "bg-[#C8E6A0] text-[#17212B]";
    default:
      return "bg-red-100 text-red-900";
  }
}

function matchesGroup(status: AdvocateRequestStatus, group: FilterGroup): boolean {
  if (group === "all") return true;
  if (group === "new") return status === "New Conversation Request";
  if (group === "conv-acc") return status === "Conversation Accepted (Stage 1)";
  if (group === "case-acc") return status === "Case Accepted (Stage 2)";
  return status === "Conversation Declined (Stage 1)" || status === "Case Declined (Stage 2)";
}

export default function AdvocateIncomingRequestsPage() {
  const [requests, setRequests] = useState<AdvocateRequestItem[]>(DEFAULT_ADVOCATE_REQUESTS);
  const [activeGroup, setActiveGroup] = useState<FilterGroup>("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    setRequests(loadAdvocateRequests());
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return requests.filter((req) => {
      if (!matchesGroup(req.status, activeGroup)) return false;
      if (!q) return true;
      return (
        req.title.toLowerCase().includes(q) ||
        req.clientName.toLowerCase().includes(q) ||
        req.id.toLowerCase().includes(q) ||
        req.category.toLowerCase().includes(q)
      );
    });
  }, [requests, activeGroup, query]);

  const tabs: { key: FilterGroup; label: string; count: number }[] = [
    { key: "all", label: "All Requests", count: requests.length },
    {
      key: "new",
      label: "New Conversation Request",
      count: requests.filter((r) => matchesGroup(r.status, "new")).length,
    },
    {
      key: "conv-acc",
      label: "Stage 1 Accepted",
      count: requests.filter((r) => matchesGroup(r.status, "conv-acc")).length,
    },
    {
      key: "case-acc",
      label: "Stage 2 Case Accepted",
      count: requests.filter((r) => matchesGroup(r.status, "case-acc")).length,
    },
    {
      key: "closed",
      label: "Declined",
      count: requests.filter((r) => matchesGroup(r.status, "closed")).length,
    },
  ];

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold text-[#17212B]">Incoming Requests</h1>
            <p className="text-sm text-slate-600 mt-1">
              Review client-approved Case Documents. Stage 1 (Conversation) and Stage 2 (Formal Case)
              decisions are handled separately.
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search client, title, or ID..."
              aria-label="Search incoming requests"
              className="w-full pl-9 pr-3 py-2 rounded border border-slate-200 bg-white text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const active = activeGroup === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveGroup(tab.key)}
                className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#315CFF] text-white"
                    : "border border-slate-200 bg-white text-[#17212B] hover:border-[#315CFF]"
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>
      </section>

      <section className="bg-white border border-slate-200 rounded-md divide-y divide-slate-200">
        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <Inbox className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="font-display text-base font-semibold text-[#17212B]">
              No matching requests
            </p>
            <p className="text-sm text-slate-500">
              Try clearing your search or switching stage filter tabs.
            </p>
          </div>
        ) : (
          filtered.map((req) => (
            <div
              key={req.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${getStatusPillClass(
                      req.status
                    )}`}
                  >
                    {req.status}
                  </span>
                  <span className="text-xs font-medium text-slate-500 tabular-nums">{req.id}</span>
                  <span className="text-xs text-slate-400">• {req.submittedDate}</span>
                </div>
                <h2 className="font-display text-base font-semibold text-[#17212B]">{req.title}</h2>
                <p className="text-sm text-slate-600">
                  Client: {req.clientName} ({req.clientCity}) • {req.category} • {req.docVersion} •{" "}
                  {req.evidenceCount} Evidence Files
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {req.status === "Conversation Accepted (Stage 1)" && req.conversationId ? (
                  <>
                    <Link
                      href={`/advocate/messages/${req.conversationId}`}
                      className="px-3.5 py-2 rounded border border-[#315CFF] text-[#315CFF] bg-white hover:bg-[#315CFF]/5 text-xs font-semibold text-center"
                    >
                      Open Chat
                    </Link>
                    <Link
                      href={`/advocate/requests/${req.id}`}
                      className="px-3.5 py-2 rounded bg-[#315CFF] text-white hover:bg-[#17212B] text-xs font-semibold inline-flex items-center gap-1"
                    >
                      Stage 2 Decision <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </>
                ) : req.status === "Case Accepted (Stage 2)" && req.caseId ? (
                  <Link
                    href={`/advocate/cases/${req.caseId}`}
                    className="px-4 py-2 rounded bg-[#17212B] text-white hover:bg-[#315CFF] text-xs font-semibold inline-flex items-center gap-1"
                  >
                    Open Case Workspace <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ) : (
                  <Link
                    href={`/advocate/requests/${req.id}`}
                    className="px-4 py-2 rounded bg-[#315CFF] text-white hover:bg-[#17212B] text-xs font-semibold inline-flex items-center gap-1"
                  >
                    Review &amp; Decide <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
