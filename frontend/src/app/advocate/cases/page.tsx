"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Search } from "lucide-react";
import {
  DEFAULT_ADVOCATE_CASES,
  DEFAULT_ADVOCATE_REQUESTS,
  loadAdvocateCases,
  loadAdvocateRequests,
  type AdvocateCaseItem,
  type AdvocateRequestItem,
} from "@/features/advocate/portal-store";
import {
  AdvocateCard,
  AdvocatePageHeader,
  AdvocateStatusPill,
} from "@/features/advocate/AdvocateUI";

type CaseFilter = "all" | "pending_evidence" | "active";

export default function AdvocateMyCasesPage() {
  const [cases, setCases] = useState<AdvocateCaseItem[]>(DEFAULT_ADVOCATE_CASES);
  const [requests, setRequests] = useState<AdvocateRequestItem[]>(
    DEFAULT_ADVOCATE_REQUESTS
  );
  const [filter, setFilter] = useState<CaseFilter>("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    setCases(loadAdvocateCases());
    setRequests(loadAdvocateRequests());
  }, []);

  const stage2Cases = useMemo(() => {
    return cases.filter((c) => {
      if (c.status !== "Active" && c.status !== "Closed") return false;
      const linkedReq = requests.find((r) => r.caseId === c.id);
      if (linkedReq && linkedReq.status !== "Case Accepted (Stage 2)") {
        return false;
      }
      return true;
    });
  }, [cases, requests]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stage2Cases.filter((c) => {
      if (
        filter === "pending_evidence" &&
        !c.evidence.some((e) => e.status === "Pending Review")
      ) {
        return false;
      }
      if (filter === "active" && c.status !== "Active") return false;
      if (!q) return true;
      return (
        c.id.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.clientName.toLowerCase().includes(q) ||
        c.forum.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
      );
    });
  }, [stage2Cases, filter, query]);

  const pendingEvidenceCount = stage2Cases.filter((c) =>
    c.evidence.some((e) => e.status === "Pending Review")
  ).length;

  return (
    <div className="space-y-5 text-ink">
      <AdvocatePageHeader
        title="My Cases"
        description="Formally accepted Stage 2 case workspaces, documents, and evidence."
        actions={
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-ink/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search case ID, client, or forum..."
              aria-label="Search cases"
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-ink/12 bg-white text-sm text-ink placeholder:text-ink/45 focus:outline-none focus:border-cobalt"
            />
          </div>
        }
      />

      <div className="flex flex-wrap gap-1.5">
        {(
          [
            ["all", `All Cases (${stage2Cases.length})`],
            ["active", `Active (${stage2Cases.filter((c) => c.status === "Active").length})`],
            ["pending_evidence", `Evidence Review Pending (${pendingEvidenceCount})`],
          ] as const
        ).map(([key, label]) => {
          const active = filter === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? "bg-ink text-ivory"
                  : "border border-ink/12 bg-white text-ink/75 hover:border-cobalt hover:text-ink"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <AdvocateCard className="divide-y divide-ink/10 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <Briefcase className="w-8 h-8 text-ink/35 mx-auto" />
            <p className="font-display text-base font-semibold text-ink">
              No matching cases
            </p>
            <p className="text-xs text-ink/60">
              Accept a formal case at Stage 2 to create a new Active Case Workspace.
            </p>
          </div>
        ) : (
          filtered.map((c) => {
            const pendingEv = c.evidence.filter((e) => e.status === "Pending Review").length;
            return (
              <div
                key={c.id}
                className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-ivory/40 transition-colors"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <AdvocateStatusPill label={c.status} tone="lime" />
                    <span className="font-mono text-xs text-ink/55 tabular-nums">
                      {c.id}
                    </span>
                  </div>
                  <h2 className="font-display text-sm sm:text-base font-semibold text-ink truncate">
                    {c.title} – {c.clientName}
                  </h2>
                  <p className="text-xs text-ink/65">
                    {c.category} • {c.forum}
                    {c.nextHearing ? ` • Next Hearing: ${c.nextHearing}` : ""}
                    {pendingEv > 0 ? ` • ${pendingEv} Evidence Pending` : ""}
                  </p>
                </div>

                <Link
                  href={`/advocate/cases/${c.id}`}
                  className="px-3.5 py-2 rounded-lg bg-cobalt text-white hover:bg-ink text-xs font-semibold shrink-0 inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Open Workspace</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })
        )}
      </AdvocateCard>
    </div>
  );
}
