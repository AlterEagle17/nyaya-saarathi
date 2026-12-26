"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Search } from "lucide-react";
import {
  DEFAULT_ADVOCATE_CASES,
  loadAdvocateCases,
  type AdvocateCaseItem,
} from "@/features/advocate/portal-store";

type CaseFilter = "all" | "pending_evidence" | "active";

export default function AdvocateMyCasesPage() {
  const [cases, setCases] = useState<AdvocateCaseItem[]>(DEFAULT_ADVOCATE_CASES);
  const [filter, setFilter] = useState<CaseFilter>("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    setCases(loadAdvocateCases());
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cases.filter((c) => {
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
        c.forum.toLowerCase().includes(q)
      );
    });
  }, [cases, filter, query]);

  const pendingEvidenceCount = cases.filter((c) =>
    c.evidence.some((e) => e.status === "Pending Review")
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#17212B]">My Cases</h1>
          <p className="text-sm text-slate-600 mt-1">
            Formally accepted Active Case Workspaces with case documents, evidence, tasks, and AI
            Case Assistant.
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search case ID, client, or forum..."
            aria-label="Search cases"
            className="w-full pl-9 pr-3 py-2 rounded border border-slate-200 bg-white text-sm"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ["all", `All Cases (${cases.length})`],
            ["active", `Active (${cases.filter((c) => c.status === "Active").length})`],
            ["pending_evidence", `Evidence Review Pending (${pendingEvidenceCount})`],
          ] as const
        ).map(([key, label]) => {
          const active = filter === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#315CFF] text-white"
                  : "border border-slate-200 bg-white text-[#17212B] hover:border-[#315CFF]"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <section className="bg-white border border-slate-200 rounded-md divide-y divide-slate-200">
        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <Briefcase className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="font-display text-base font-semibold text-[#17212B]">
              No matching cases
            </p>
            <p className="text-sm text-slate-500">
              Accept a formal case at Stage 2 to create a new Active Case Workspace.
            </p>
          </div>
        ) : (
          filtered.map((c, idx) => {
            const pendingEv = c.evidence.filter((e) => e.status === "Pending Review").length;
            return (
              <div
                key={c.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#C8E6A0] text-[#17212B] text-xs font-semibold">
                      {c.status}
                    </span>
                    <span className="text-xs font-medium text-slate-500 tabular-nums">{c.id}</span>
                  </div>
                  <h2 className="font-display text-base font-semibold text-[#17212B]">
                    {c.title} – {c.clientName}
                  </h2>
                  <p className="text-sm text-slate-600">
                    Forum: {c.forum} • Next Hearing: {c.nextHearing}
                    {pendingEv > 0 ? ` • Evidence: ${pendingEv} Pending Review` : ""}
                  </p>
                </div>

                <Link
                  href={`/advocate/cases/${c.id}`}
                  className={`px-4 py-2 rounded text-xs font-semibold shrink-0 text-center inline-flex items-center justify-center gap-1.5 transition-colors ${
                    idx === 0
                      ? "bg-[#315CFF] text-white hover:bg-[#17212B]"
                      : "border border-slate-200 bg-[#F6F5F0] hover:border-[#315CFF] text-[#17212B]"
                  }`}
                >
                  Open Case Workspace <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })
        )}
      </section>
    </div>
  );
}
