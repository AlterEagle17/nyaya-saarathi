"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Briefcase, FileText, Lock, Paperclip } from "lucide-react";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { FilePreviewModal } from "@/components/common/FilePreviewModal";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  loadAdvocateCases,
  loadAdvocateRequests,
  loadAdvocateThreads,
  saveAdvocateCases,
  saveAdvocateRequests,
  saveAdvocateThreads,
  type AdvocateCaseItem,
  type AdvocateRequestItem,
} from "@/features/advocate/portal-store";

interface CaseReviewPanelProps {
  request: AdvocateRequestItem;
  onRequestUpdated: (updated: AdvocateRequestItem) => void;
  onCaseAccepted?: (newCaseId: string) => void;
  onCaseRejected?: () => void;
  /** When true, renders compact single-column drawer spacing instead of 2-column page spacing. */
  compact?: boolean;
}

export function CaseReviewPanel({
  request,
  onRequestUpdated,
  onCaseAccepted,
  onCaseRejected,
  compact = false,
}: CaseReviewPanelProps) {
  const [conflictConfirmed, setConflictConfirmed] = useState(false);
  const [stage2RejectReason, setStage2RejectReason] = useState("");
  const [previewDocOpen, setPreviewDocOpen] = useState(false);
  const [selectedEvidenceFile, setSelectedEvidenceFile] = useState<string | null>(null);
  const [confirmAction, setConfirmAction] = useState<"accept-stage2" | "reject-stage2" | null>(
    null
  );

  const isStage1Accepted =
    request.status === "Conversation Accepted (Stage 1)" ||
    request.status === "Case Accepted (Stage 2)" ||
    request.status === "Case Declined (Stage 2)";
  const isStage2Accepted = request.status === "Case Accepted (Stage 2)";
  const isStage2Declined = request.status === "Case Declined (Stage 2)";

  const persistRequestPatch = (patch: Partial<AdvocateRequestItem>): AdvocateRequestItem => {
    const all = loadAdvocateRequests();
    const updatedItem = { ...request, ...patch };
    const next = all.map((item) => (item.id === request.id ? updatedItem : item));
    saveAdvocateRequests(next);
    onRequestUpdated(updatedItem);
    return updatedItem;
  };

  const handleConfirmAcceptCase = () => {
    if (!conflictConfirmed || !isStage1Accepted) return;
    const existingCases = loadAdvocateCases();
    const newCaseId = request.caseId || `CASE-2026-${String(100 + existingCases.length + 1)}`;

    if (!existingCases.some((c) => c.id === newCaseId)) {
      const convId = request.conversationId || request.id;
      const newCase: AdvocateCaseItem = {
        id: newCaseId,
        title: request.title,
        clientName: request.clientName,
        forum: "District / Appropriate Forum",
        category: request.category,
        status: "Active",
        nextHearing: "TBD (Initial Filing)",
        summary: request.summary,
        conversationId: convId,
        documents: [
          {
            id: `doc-${request.id}`,
            title: request.docTitle,
            fileName: request.docTitle,
            version: request.docVersion,
            status: "Client Approved",
            lockedDate: request.submittedDate,
            sections: [
              {
                title: "01. Client Summary [Confirmed]",
                content: request.summary,
              },
            ],
          },
        ],
        evidence: request.evidenceFiles.map((fileName, idx) => ({
          id: `ev-${request.id}-${idx + 1}`,
          fileName,
          fileType: fileName.endsWith(".pdf") ? "PDF" : "Image",
          meta: `Uploaded ${request.submittedDate}`,
          status: "Pending Review",
          exhibitLabel: `Exhibit P-${idx + 1}`,
          previewText: "Demo OCR excerpt — uploaded from client request package.",
          clauseNote: "Requires advocate verification inside Case Workspace.",
        })),
        tasks: [
          {
            id: `t-${Date.now()}`,
            title: "Verify supporting evidence and issue initial legal notice",
            due: "Within 5 days",
            done: false,
          },
        ],
        hearings: [],
      };
      saveAdvocateCases([newCase, ...existingCases]);
    }

    const threads = loadAdvocateThreads();
    const convId = request.conversationId || request.id;
    saveAdvocateThreads(
      threads.map((t) =>
        t.id === convId || t.relatedId === request.id
          ? {
              ...t,
              stageLabel: "Stage 2 Active Case",
              relatedId: newCaseId,
              lastUpdated: "Just now",
            }
          : t
      )
    );

    persistRequestPatch({
      status: "Case Accepted (Stage 2)",
      caseId: newCaseId,
    });

    setConfirmAction(null);
    onCaseAccepted?.(newCaseId);
  };

  const handleConfirmRejectCase = () => {
    persistRequestPatch({ status: "Case Declined (Stage 2)" });
    setConfirmAction(null);
    onCaseRejected?.();
  };

  return (
    <div className={compact ? "space-y-5" : "space-y-5"}>
      {/* Case Overview & Client Details */}
      <section className="bg-white border border-slate-200 rounded-md p-4 sm:p-5 space-y-4">
        <div className="pb-3 border-b border-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#315CFF]/15 text-[#315CFF] text-xs font-semibold">
              Client-Approved Case Document • {request.docVersion}
            </span>
            <span className="font-mono text-xs text-slate-500">{request.id}</span>
          </div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#17212B] mt-2">
            {request.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Client: <span className="font-medium text-[#17212B]">{request.clientName}</span> (
            {request.clientCity}) • {request.category} • Submitted {request.submittedDate}
          </p>
        </div>

        <div className="space-y-4 text-sm text-[#17212B]">
          <div>
            <h4 className="font-semibold text-[#315CFF] text-xs uppercase tracking-wide">
              01. Parties &amp; Matter Overview [Confirmed]
            </h4>
            <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-700">
              {request.summary}
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-[#315CFF] text-xs uppercase tracking-wide">
              02. Approved Document Reference
            </h4>
            <div className="mt-1.5 p-3 rounded bg-[#F6F5F0] border border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="w-4 h-4 text-[#315CFF] shrink-0" />
                <span className="text-xs sm:text-sm font-medium truncate">{request.docTitle}</span>
                <span className="text-xs text-slate-500 shrink-0">({request.docVersion})</span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDocOpen(true)}
                className="px-2.5 py-1 rounded bg-white border border-slate-200 hover:border-[#315CFF] text-xs font-semibold text-[#315CFF] transition-colors cursor-pointer"
              >
                Preview Document
              </button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-[#315CFF] text-xs uppercase tracking-wide">
              03. Supporting Evidence Shared ({request.evidenceFiles.length} Files)
            </h4>
            <div
              className={`mt-2 grid gap-2.5 ${
                compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-3"
              }`}
            >
              {request.evidenceFiles.map((file) => (
                <button
                  key={file}
                  type="button"
                  onClick={() => setSelectedEvidenceFile(file)}
                  className="p-3 rounded bg-[#F6F5F0] border border-slate-200 hover:border-[#315CFF] text-left flex items-center justify-between gap-2 transition-colors cursor-pointer"
                >
                  <span className="text-xs font-semibold text-[#17212B] truncate flex items-center gap-1.5 min-w-0">
                    <Paperclip className="w-3.5 h-3.5 text-[#315CFF] shrink-0" />
                    <span className="truncate">{file}</span>
                  </span>
                  <span className="text-xs text-[#315CFF] font-medium shrink-0">
                    Preview →
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stage 2 Formal Case Decision */}
      <section className="bg-white border border-slate-200 rounded-md p-4 sm:p-5 space-y-4">
        <div>
          <p className="text-xs font-semibold text-[#315CFF]">Stage 2 – Formal Case Decision</p>
          <h4 className="font-display text-base font-semibold text-[#17212B] mt-0.5">
            Accept or Reject Formal Case
          </h4>
          {!isStage1Accepted && (
            <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              Available only after Stage 1 conversation acceptance.
            </p>
          )}
        </div>

        {isStage1Accepted && !isStage2Accepted && !isStage2Declined && (
          <>
            <label className="flex items-start gap-2.5 p-3 rounded bg-[#F6F5F0] border border-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={conflictConfirmed}
                onChange={(e) => setConflictConfirmed(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 text-[#315CFF] focus:ring-[#315CFF]"
              />
              <span className="text-xs text-[#17212B]">
                I confirm conflict-of-interest check is clear and agree to formally accept this
                matter as an Active Case.
              </span>
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                disabled={!conflictConfirmed}
                onClick={() => setConfirmAction("accept-stage2")}
                className="flex-1 py-2.5 px-4 rounded bg-[#17212B] text-white hover:bg-[#315CFF] text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                Accept Case
              </button>
              <button
                type="button"
                onClick={() => setConfirmAction("reject-stage2")}
                className="flex-1 py-2.5 px-4 rounded border border-red-200 bg-red-50 text-red-700 hover:bg-red-600 hover:text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Reject Case
              </button>
            </div>
          </>
        )}

        {isStage2Accepted && request.caseId && (
          <div className="p-3 rounded bg-[#C8E6A0]/35 border border-[#C8E6A0] space-y-2">
            <p className="text-xs font-semibold text-[#17212B] flex items-center gap-1.5">
              <Briefcase className="w-4 h-4" />
              Active Case Workspace Created ({request.caseId})
            </p>
            <Link
              href={`/advocate/cases/${request.caseId}`}
              className="block w-full py-2 px-3 rounded bg-[#17212B] text-white hover:bg-[#315CFF] text-center text-xs font-semibold"
            >
              Open Case Workspace
            </Link>
          </div>
        )}

        {isStage2Declined && (
          <div className="p-3 rounded bg-red-50 border border-red-200 text-xs text-red-900">
            Formal case engagement was declined at Stage 2.
            {stage2RejectReason.trim() ? ` Reason: ${stage2RejectReason.trim()}` : ""}
          </div>
        )}
      </section>

      <ConfirmDialog
        open={confirmAction === "accept-stage2"}
        onClose={() => setConfirmAction(null)}
        onConfirm={handleConfirmAcceptCase}
        title="Accept Formal Case?"
        description="This moves the matter to Stage 2: Active Cases, creates a dedicated Case Workspace under My Cases, and updates this conversation while preserving all existing messages."
        confirmLabel="Confirm Accept Case"
      />

      <Dialog
        open={confirmAction === "reject-stage2"}
        onClose={() => setConfirmAction(null)}
        title="Reject Formal Case?"
        description="This declines formal case representation without creating an active case. Your Stage 1 communication history will remain intact."
      >
        <div className="space-y-4">
          <textarea
            value={stage2RejectReason}
            onChange={(e) => setStage2RejectReason(e.target.value)}
            rows={3}
            placeholder="Optional rejection reason (e.g., jurisdiction conflict or insufficient documentation)..."
            className="w-full rounded border border-slate-200 bg-white px-3 py-2 text-sm text-[#17212B] focus:outline-none focus:ring-2 focus:ring-[#315CFF]/30"
          />
          <div className="flex items-center justify-end gap-gutter-sm">
            <Button variant="outline" onClick={() => setConfirmAction(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleConfirmRejectCase}>
              Confirm Reject
            </Button>
          </div>
        </div>
      </Dialog>

      <FilePreviewModal
        open={previewDocOpen}
        onClose={() => setPreviewDocOpen(false)}
        fileName={request.docTitle}
        fileUrl={request.docUrl}
        subtitle={`${request.docVersion} • Client-Approved Case Document`}
      />

      <FilePreviewModal
        open={Boolean(selectedEvidenceFile)}
        onClose={() => setSelectedEvidenceFile(null)}
        fileName={selectedEvidenceFile ?? ""}
        fileUrl={
          selectedEvidenceFile ? request.evidenceUrls?.[selectedEvidenceFile] : undefined
        }
        subtitle={`Shared by ${request.clientName} • ${request.submittedDate}`}
      />
    </div>
  );
}
