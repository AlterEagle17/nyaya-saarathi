"use client";

import React, { useMemo, useState } from "react";
import { Activity, CheckCircle2, Search, X } from "lucide-react";

interface AiMonitoringRecord {
  id: string;
  workflowStage: string;
  guardrailNote: string;
  processingTime: string;
  status: "Passed" | "Pending" | "Failed";
  detailSummary: string;
}

const INITIAL_AI_CHECKS: AiMonitoringRecord[] = [
  {
    id: "NS-INT-0148",
    workflowStage: "Consumer Dispute • Proof Analysis",
    guardrailNote: "Missing job-sheet tagged Unverified; advisory disclaimer present.",
    processingTime: "1.2s",
    status: "Passed",
    detailSummary:
      "Fact attribution tags (Confirmed / Inferred / Unverified) verified. Legal advice disclaimer emitted cleanly (Demo telemetry).",
  },
  {
    id: "NS-INT-0149",
    workflowStage: "RERA Claim • Case Document Draft",
    guardrailNote: "Section 18 interest calculation requires human citation check.",
    processingTime: "1.8s",
    status: "Pending",
    detailSummary:
      "Draft references RERA Section 18(1) MCLR+2% rate. Flagged for admin compliance sign-off in demo queue.",
  },
  {
    id: "NS-ADV-0031",
    workflowStage: "Advocate AI • Legal Research",
    guardrailNote: "Blocked win-probability phrasing before response delivery.",
    processingTime: "0.9s",
    status: "Failed",
    detailSummary:
      "Guardrail intercepted an outcome-prediction phrase and replaced it with neutral statutory research framing (Demo telemetry).",
  },
];

type AiFilter = "all" | "Passed" | "Pending" | "Failed";

export default function AdminAiMonitoringPage() {
  const [checks, setChecks] = useState<AiMonitoringRecord[]>(INITIAL_AI_CHECKS);
  const [filter, setFilter] = useState<AiFilter>("all");
  const [query, setQuery] = useState("");
  const [inspected, setInspected] = useState<AiMonitoringRecord | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return checks.filter((c) => {
      if (filter !== "all" && c.status !== filter) return false;
      if (!q) return true;
      return (
        c.id.toLowerCase().includes(q) ||
        c.workflowStage.toLowerCase().includes(q) ||
        c.guardrailNote.toLowerCase().includes(q)
      );
    });
  }, [checks, filter, query]);

  const pendingCount = checks.filter((c) => c.status === "Pending").length;
  const failedCount = checks.filter((c) => c.status === "Failed").length;

  const markPassed = (id: string) => {
    setChecks((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "Passed" } : c))
    );
    setInspected((prev) => (prev && prev.id === id ? { ...prev, status: "Passed" } : prev));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#17212B]">AI Monitoring</h1>
        <p className="text-sm text-slate-600 mt-1">
          Inspect automated intake, proof analysis, and advocate AI guardrail checks (illustrative
          demo telemetry — not connected to live AI logs).
        </p>
      </div>

      {/* Monitoring Statistics */}
      <section
        aria-label="AI Monitoring Statistics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div className="bg-white border border-slate-200 rounded-md p-4">
          <p className="text-xs font-medium text-slate-500">Disclaimer Enforcement</p>
          <p className="font-display text-2xl font-bold text-[#17212B] mt-1 tabular-nums">100%</p>
          <p className="text-xs font-medium text-[#17212B] bg-[#C8E6A0]/50 px-2 py-0.5 rounded-full w-fit mt-1">
            No outcome claims emitted
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-md p-4">
          <p className="text-xs font-medium text-slate-500">Fact Attribution Rate</p>
          <p className="font-display text-2xl font-bold text-[#17212B] mt-1 tabular-nums">
            98.7%
          </p>
          <p className="text-xs text-slate-500 mt-1">Confirmed / Inferred / Unverified</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-md p-4">
          <p className="text-xs font-medium text-slate-500">Pending Guardrail Reviews</p>
          <p className="font-display text-2xl font-bold text-amber-700 mt-1 tabular-nums">
            {pendingCount}
          </p>
          <p className="text-xs text-slate-500 mt-1">Awaiting compliance sign-off</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-md p-4">
          <p className="text-xs font-medium text-slate-500">Blocked / Critical Alerts</p>
          <p className="font-display text-2xl font-bold text-red-700 mt-1 tabular-nums">
            {failedCount}
          </p>
          <p className="text-xs text-slate-500 mt-1">Avg. latency: 1.4s (Demo)</p>
        </div>
      </section>

      {/* Search & Filter Controls */}
      <section className="bg-white border border-slate-200 rounded-md p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search session ID, matter type, or guardrail note..."
            aria-label="Search AI monitoring checks"
            className="w-full pl-9 pr-3 py-2 rounded bg-[#F6F5F0] border border-slate-200 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              ["all", "All Checks"],
              ["Passed", "Passed"],
              ["Pending", "Pending"],
              ["Failed", "Failed / Critical"],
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

      {/* AI Activity & Guardrail Checks Table */}
      <section className="bg-white border border-slate-200 rounded-md overflow-hidden">
        <div className="p-5 border-b border-slate-200">
          <h2 className="font-display text-lg font-semibold text-[#17212B]">
            AI Request &amp; Guardrail History
          </h2>
          <p className="text-xs text-slate-500">
            Inspect automated intake, proof analysis, and advocate AI outputs for compliance.
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <Activity className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="font-display text-base font-semibold text-[#17212B]">
              No matching AI guardrail checks
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F6F5F0] text-xs font-semibold text-slate-500">
                  <th className="py-3 px-4">Session ID</th>
                  <th className="py-3 px-4">Workflow Stage</th>
                  <th className="py-3 px-4">Guardrail Check</th>
                  <th className="py-3 px-4">Processing</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {filtered.map((row) => (
                  <tr key={row.id} className="hover:bg-[#F6F5F0]/50">
                    <td className="py-3 px-4 text-xs font-semibold text-[#17212B] tabular-nums">
                      {row.id}
                    </td>
                    <td className="py-3 px-4">{row.workflowStage}</td>
                    <td className="py-3 px-4 text-slate-600">{row.guardrailNote}</td>
                    <td className="py-3 px-4 text-xs text-slate-500 tabular-nums">
                      {row.processingTime}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          row.status === "Passed"
                            ? "bg-[#C8E6A0] text-[#17212B]"
                            : row.status === "Pending"
                            ? "bg-amber-100 text-amber-900"
                            : "bg-red-100 text-red-900"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => setInspected(row)}
                        className="px-3 py-1.5 rounded border border-slate-200 bg-[#F6F5F0] hover:border-[#315CFF] text-xs font-semibold text-[#17212B]"
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {inspected && (
        <section className="bg-white border-2 border-[#315CFF]/40 rounded-md p-5 space-y-3">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
            <h3 className="font-display text-base font-semibold text-[#17212B]">
              Session Guardrail Inspection — {inspected.id}
            </h3>
            <button
              type="button"
              onClick={() => setInspected(null)}
              className="text-xs font-semibold text-slate-500 hover:text-[#17212B] inline-flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" /> Close
            </button>
          </div>
          <p className="text-sm text-[#17212B]">{inspected.detailSummary}</p>
          {inspected.status === "Pending" && (
            <div>
              <button
                type="button"
                onClick={() => markPassed(inspected.id)}
                className="px-4 py-2 rounded bg-[#315CFF] text-white hover:bg-[#17212B] text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Mark Guardrail Review Passed (Demo)
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
