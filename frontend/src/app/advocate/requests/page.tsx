"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Inbox, Search } from "lucide-react";
import {
  DEFAULT_ADVOCATE_REQUESTS,
  loadAdvocateRequests,
  type AdvocateRequestItem,
} from "@/features/advocate/portal-store";
import {
  AdvocateCard,
  AdvocatePageHeader,
  AdvocateStatusPill,
} from "@/features/advocate/AdvocateUI";

export default function AdvocateIncomingRequestsPage() {
  const [requests, setRequests] = useState<AdvocateRequestItem[]>(
    DEFAULT_ADVOCATE_REQUESTS
  );
  const [query, setQuery] = useState("");

  useEffect(() => {
    setRequests(loadAdvocateRequests());
  }, []);

  const pendingRequests = useMemo(
    () => requests.filter((req) => req.status === "New Conversation Request"),
    [requests]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return pendingRequests;
    return pendingRequests.filter(
      (req) =>
        req.title.toLowerCase().includes(q) ||
        req.clientName.toLowerCase().includes(q) ||
        req.clientCity.toLowerCase().includes(q) ||
        req.id.toLowerCase().includes(q) ||
        req.category.toLowerCase().includes(q)
    );
  }, [pendingRequests, query]);

  return (
    <div className="space-y-5 text-ink">
      <AdvocatePageHeader
        title="Incoming Conversation Requests — Stage 1"
        description="Review client-approved Case Documents and supporting evidence before accepting a Stage 1 conversation."
        actions={
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-ink/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search client, title, or ID..."
              aria-label="Search pending conversation requests"
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-ink/12 bg-white text-sm text-ink placeholder:text-ink/45 focus:outline-none focus:border-cobalt"
            />
          </div>
        }
      />

      <div className="flex items-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-ivory">
          <span>New Conversation Requests</span>
          <span className="rounded-full bg-lime px-2 py-0.5 text-[11px] font-bold text-ink tabular-nums">
            {pendingRequests.length}
          </span>
        </span>
      </div>

      <AdvocateCard className="divide-y divide-ink/10 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <Inbox className="w-8 h-8 text-ink/35 mx-auto" />
            <p className="font-display text-base font-semibold text-ink">
              {pendingRequests.length === 0
                ? "No pending conversation requests"
                : "No matching pending requests"}
            </p>
            <p className="text-xs text-ink/60">
              {pendingRequests.length === 0
                ? "All Stage 1 conversation requests have been reviewed."
                : "Try clearing your search query."}
            </p>
          </div>
        ) : (
          filtered.map((req) => (
            <div
              key={req.id}
              className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-ivory/40 transition-colors"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <AdvocateStatusPill
                    label="New Conversation Request"
                    tone="amber"
                  />
                  <span className="font-mono text-xs text-ink/55 tabular-nums">
                    {req.id}
                  </span>
                  <span className="text-xs text-ink/45">
                    • {req.submittedDate}
                  </span>
                </div>
                <h2 className="font-display text-sm sm:text-base font-semibold text-ink truncate">
                  {req.title}
                </h2>
                <p className="text-xs text-ink/65">
                  {req.clientName} ({req.clientCity}) • {req.category} •{" "}
                  {req.evidenceCount} Supporting Evidence File
                  {req.evidenceCount === 1 ? "" : "s"}
                </p>
              </div>

              <Link
                href={`/advocate/requests/${req.id}`}
                className="px-4 py-2 rounded-full bg-cobalt text-white hover:bg-ink text-xs font-semibold inline-flex items-center gap-1.5 transition-colors shrink-0"
              >
                <span>Review</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))
        )}
      </AdvocateCard>
    </div>
  );
}
