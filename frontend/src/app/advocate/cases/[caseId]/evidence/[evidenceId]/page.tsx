"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Flag, Paperclip } from "lucide-react";
import {
  DEFAULT_ADVOCATE_CASES,
  loadAdvocateCases,
  saveAdvocateCases,
  type AdvocateCaseItem,
  type AdvocateEvidenceItem,
} from "@/features/advocate/portal-store";

export default function AdvocateEvidenceViewerPage() {
  const params = useParams<{ caseId: string; evidenceId: string }>();
  const caseId = params?.caseId ?? "";
  const evidenceId = params?.evidenceId ?? "";

  const [cases, setCases] = useState<AdvocateCaseItem[]>(DEFAULT_ADVOCATE_CASES);

  useEffect(() => {
    setCases(loadAdvocateCases());
  }, []);

  const currentCase = cases.find((c) => c.id === caseId) ?? cases[0];
  const currentEvidence =
    currentCase?.evidence.find((e) => e.id === evidenceId) ?? currentCase?.evidence[0];

  if (!currentCase || !currentEvidence) {
    return (
      <div className="bg-white border border-slate-200 rounded-md p-8 text-center space-y-3">
        <p className="font-display text-lg font-semibold text-[#17212B]">Evidence item not found</p>
        <Link
          href={`/advocate/cases/${caseId || "CASE-2026-0089"}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#315CFF]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Case Workspace
        </Link>
      </div>
    );
  }

  const updateEvidenceStatus = (nextStatus: AdvocateEvidenceItem["status"]) => {
    const nextCases = cases.map((c) =>
      c.id === currentCase.id
        ? {
            ...c,
            evidence: c.evidence.map((e) =>
              e.id === currentEvidence.id ? { ...e, status: nextStatus } : e
            ),
          }
        : c
    );
    setCases(nextCases);
    saveAdvocateCases(nextCases);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-2">
        <Link
          href={`/advocate/cases/${currentCase.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#17212B]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Case Workspace
        </Link>
        <span className="text-xs font-medium text-slate-500 tabular-nums">{currentCase.id}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 4 Cols: Exhibit List & Verification Controls */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-md p-5 space-y-4">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Case Exhibits ({currentCase.evidence.length})
            </p>
            <div className="mt-2 space-y-1.5">
              {currentCase.evidence.map((ev) => {
                const active = ev.id === currentEvidence.id;
                return (
                  <Link
                    key={ev.id}
                    href={`/advocate/cases/${currentCase.id}/evidence/${ev.id}`}
                    className={`block p-2.5 rounded border text-xs transition-colors ${
                      active
                        ? "bg-[#315CFF]/10 border-[#315CFF] text-[#17212B]"
                        : "bg-[#F6F5F0] border-slate-200 text-[#17212B] hover:border-[#315CFF]"
                    }`}
                  >
                    <p className="font-semibold truncate flex items-center gap-1.5">
                      <Paperclip className="w-3.5 h-3.5 text-[#315CFF] shrink-0" />
                      {ev.fileName}
                    </p>
                    <p className="text-slate-500 mt-0.5">
                      {ev.exhibitLabel} • {ev.status}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4 space-y-2.5">
            <p className="text-xs font-semibold text-[#17212B]">
              Exhibit Verification Status:{" "}
              <span className="text-[#315CFF]">{currentEvidence.status}</span>
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => updateEvidenceStatus("Verified")}
                className="flex-1 py-2 px-3 rounded bg-[#C8E6A0] text-[#17212B] hover:opacity-90 text-xs font-semibold inline-flex items-center justify-center gap-1"
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Mark Verified
              </button>
              <button
                type="button"
                onClick={() => updateEvidenceStatus("Flagged")}
                className="flex-1 py-2 px-3 rounded bg-red-50 border border-red-200 text-red-700 hover:bg-red-600 hover:text-white text-xs font-semibold inline-flex items-center justify-center gap-1"
              >
                <Flag className="w-3.5 h-3.5" /> Flag Issue
              </button>
            </div>
          </div>
        </aside>

        {/* Right 8 Cols: Visual Inspector */}
        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-md overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 bg-[#F6F5F0] flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-[#17212B] truncate">
              {currentEvidence.fileName} ({currentEvidence.meta})
            </span>
            <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-xs font-medium text-[#17212B] shrink-0">
              {currentEvidence.fileType}
            </span>
          </div>

          <div className="p-6 bg-[#F6F5F0]/70 min-h-[380px] flex items-center justify-center">
            <article className="w-full max-w-2xl bg-white border border-slate-200 rounded p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="text-xs font-semibold text-slate-500 uppercase">
                  {currentEvidence.exhibitLabel} — DEMO PREVIEW
                </span>
                <span className="text-xs font-semibold text-[#315CFF]">
                  {currentEvidence.status}
                </span>
              </div>

              <p className="text-sm text-[#17212B] leading-relaxed">
                {currentEvidence.previewText}
              </p>

              {currentEvidence.clauseNote && (
                <div className="p-3 rounded bg-amber-50 border border-amber-200 text-xs text-amber-900">
                  <strong>Flagged Clause Note (Demo):</strong> {currentEvidence.clauseNote}
                </div>
              )}

              <p className="text-xs text-slate-500">
                Note: This is a frontend demo OCR/exhibit preview; no live document storage or
                server-side OCR is connected.
              </p>
            </article>
          </div>
        </section>
      </div>
    </div>
  );
}
