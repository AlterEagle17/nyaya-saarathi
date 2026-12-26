"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AlertTriangle, ArrowLeft, FileText, Printer, ZoomIn, ZoomOut } from "lucide-react";
import {
  DEFAULT_ADVOCATE_CASES,
  loadAdvocateCases,
  type AdvocateCaseItem,
} from "@/features/advocate/portal-store";

export default function AdvocateCaseDocumentViewerPage() {
  const params = useParams<{ caseId: string; documentId: string }>();
  const caseId = params?.caseId ?? "";
  const documentId = params?.documentId ?? "";

  const [cases, setCases] = useState<AdvocateCaseItem[]>(DEFAULT_ADVOCATE_CASES);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [zoom, setZoom] = useState(100);

  useEffect(() => {
    setCases(loadAdvocateCases());
  }, []);

  const currentCase = cases.find((c) => c.id === caseId) ?? cases[0];
  const doc =
    currentCase?.documents.find((d) => d.id === documentId) ?? currentCase?.documents[0];

  if (!currentCase || !doc) {
    return (
      <div className="bg-white border border-slate-200 rounded-md p-8 text-center space-y-3">
        <p className="font-display text-lg font-semibold text-[#17212B]">Document not found</p>
        <Link
          href={`/advocate/cases/${caseId || "CASE-2026-0089"}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#315CFF]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Case Workspace
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/advocate/cases/${currentCase.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#17212B]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Case Workspace
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(85, z - 10))}
            className="p-2 rounded border border-slate-200 bg-white hover:border-[#315CFF]"
            aria-label="Zoom out"
          >
            <ZoomOut className="w-4 h-4 text-[#17212B]" />
          </button>
          <span className="text-xs font-semibold text-[#17212B] tabular-nums w-12 text-center">
            {zoom}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(125, z + 10))}
            className="p-2 rounded border border-slate-200 bg-white hover:border-[#315CFF]"
            aria-label="Zoom in"
          >
            <ZoomIn className="w-4 h-4 text-[#17212B]" />
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded bg-[#17212B] text-white hover:bg-[#315CFF] text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" /> Print / PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-md p-5 space-y-4">
          <div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#C8E6A0] text-[#17212B] text-xs font-semibold">
              {doc.version}
            </span>
            <h1 className="font-display text-lg font-semibold text-[#17212B] mt-2 break-all">
              {doc.fileName}
            </h1>
            <p className="text-xs text-slate-600 mt-0.5">
              {currentCase.id} • {currentCase.clientName} • {doc.status}
            </p>
          </div>

          <div className="border-t border-slate-200 pt-3 space-y-1.5">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Document Sections
            </p>
            {doc.sections.map((sec, idx) => (
              <button
                key={sec.title}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`w-full text-left px-3 py-2 rounded text-xs font-medium transition-colors ${
                  selectedIdx === idx
                    ? "bg-[#315CFF] text-white"
                    : "bg-[#F6F5F0] text-[#17212B] hover:border-[#315CFF]"
                }`}
              >
                {sec.title}
              </button>
            ))}
          </div>
        </aside>

        <section className="lg:col-span-8 bg-[#F6F5F0] border border-slate-200 rounded-md p-5 sm:p-8">
          <article
            className="bg-white border border-slate-200 rounded p-6 sm:p-8 space-y-6 mx-auto max-w-3xl"
            style={{ fontSize: `${zoom}%` }}
          >
            <header className="border-b border-slate-200 pb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#315CFF]" />
                <span className="font-display font-bold text-[#17212B]">
                  {currentCase.title}
                </span>
              </div>
              <span className="text-xs text-slate-500">Locked: {doc.lockedDate}</span>
            </header>

            {doc.sections.map((sec, idx) => (
              <div
                key={sec.title}
                className={`space-y-2 p-3 rounded transition-colors ${
                  selectedIdx === idx ? "bg-[#315CFF]/5 ring-1 ring-[#315CFF]/30" : ""
                }`}
              >
                <h2 className="font-display text-base font-semibold text-[#315CFF]">
                  {sec.title}
                </h2>
                <p className="text-sm text-[#17212B] leading-relaxed">{sec.content}</p>
                {sec.highlight && (
                  <div className="p-3 rounded bg-amber-50 border border-amber-200 flex items-start gap-2 text-xs text-amber-900">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
                    <span>{sec.highlight}</span>
                  </div>
                )}
              </div>
            ))}
          </article>
        </section>
      </div>
    </div>
  );
}
