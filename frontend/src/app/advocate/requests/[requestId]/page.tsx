"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  FileText,
  Lock,
  MessageSquare,
  Paperclip,
} from "lucide-react";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  DEFAULT_ADVOCATE_REQUESTS,
  loadAdvocateCases,
  loadAdvocateRequests,
  loadAdvocateThreads,
  saveAdvocateCases,
  saveAdvocateRequests,
  saveAdvocateThreads,
  type AdvocateCaseItem,
  type AdvocateMessageThread,
  type AdvocateRequestItem,
} from "@/features/advocate/portal-store";

export default function AdvocateRequestDetailPage() {
  const params = useParams<{ requestId: string }>();
  const router = useRouter();
  const requestId = params?.requestId ?? "";

  const [requests, setRequests] = useState<AdvocateRequestItem[]>(DEFAULT_ADVOCATE_REQUESTS);
  const [rejectReason, setRejectReason] = useState("");
  const [stage2RejectReason, setStage2RejectReason] = useState("");
  const [conflictConfirmed, setConflictConfirmed] = useState(false);
  const [previewDocOpen, setPreviewDocOpen] = useState(false);
  const [selectedEvidenceFile, setSelectedEvidenceFile] = useState<string | null>(null);
  const [confirmAction, setConfirmAction] = useState<
    "reject-stage1" | "accept-stage2" | "reject-stage2" | null
  >(null);

  useEffect(() => {
    setRequests(loadAdvocateRequests());
  }, []);

  const request =
    requests.find((r) => r.id === requestId || r.conversationId === requestId) ?? requests[0];

  if (!request) {
    return (
      <div className="bg-white border border-slate-200 rounded-md p-8 text-center space-y-3">
        <p className="font-display text-lg font-semibold text-[#17212B]">Request not found</p>
        <Link
          href="/advocate/requests"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#315CFF]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Incoming Requests
        </Link>
      </div>
    );
  }

  const isStage1Accepted =
    request.status === "Conversation Accepted (Stage 1)" ||
    request.status === "Case Accepted (Stage 2)" ||
    request.status === "Case Declined (Stage 2)";
  const isStage1Declined = request.status === "Conversation Declined (Stage 1)";
  const isStage2Accepted = request.status === "Case Accepted (Stage 2)";
  const isStage2Declined = request.status === "Case Declined (Stage 2)";

  const updateRequest = (patch: Partial<AdvocateRequestItem>) => {
    const next = requests.map((item) => (item.id === request.id ? { ...item, ...patch } : item));
    setRequests(next);
    saveAdvocateRequests(next);
  };

  const handleAcceptStage1 = () => {
    const convId = request.conversationId || request.id;
    const threads = loadAdvocateThreads();
    if (!threads.some((t) => t.id === convId)) {
      const initials = request.clientName
        .split(" ")
        .map((p) => p[0] ?? "")
        .join("")
        .slice(0, 2)
        .toUpperCase();
      const newThread: AdvocateMessageThread = {
        id: convId,
        clientName: request.clientName,
        clientInitials: initials || "CL",
        stageLabel: "Stage 1 Conversation",
        relatedId: request.id,
        relatedTitle: request.title,
        unreadCount: 0,
        lastUpdated: "Just now",
        messages: [
          {
            id: `m-${Date.now()}`,
            sender: "advocate",
            senderName: "Adv. Meera Deshmukh",
            timestamp: "Just now",
            text: `Hello ${request.clientName}, I have accepted your Stage 1 conversation request for ${request.id}. Please share any additional clarifications before formal engagement.`,
          },
        ],
      };
      saveAdvocateThreads([newThread, ...threads]);
    }
    updateRequest({
      status: "Conversation Accepted (Stage 1)",
      conversationId: convId,
    });
  };

  const handleAcceptStage2 = () => {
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

    // Update linked thread stage if present
    const threads = loadAdvocateThreads();
    const convId = request.conversationId || request.id;
    saveAdvocateThreads(
      threads.map((t) =>
        t.id === convId
          ? {
              ...t,
              stageLabel: "Stage 2 Active Case",
              relatedId: newCaseId,
              lastUpdated: "Just now",
            }
          : t
      )
    );

    updateRequest({
      status: "Case Accepted (Stage 2)",
      caseId: newCaseId,
    });

    router.push(`/advocate/cases/${newCaseId}`);
  };

  const handleConfirmReject = () => {
    if (confirmAction === "reject-stage1") {
      updateRequest({ status: "Conversation Declined (Stage 1)" });
    } else if (confirmAction === "reject-stage2") {
      updateRequest({ status: "Case Declined (Stage 2)" });
    }
    setConfirmAction(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/advocate/requests"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#17212B]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Incoming Requests
        </Link>
        <span className="text-xs font-medium text-slate-500 tabular-nums">
          Request ID: {request.id}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 8 Cols: Client-Approved Case Document & Evidence */}
        <div className="lg:col-span-8 space-y-5">
          <section className="bg-white border border-slate-200 rounded-md p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-200">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#315CFF]/15 text-[#315CFF] text-xs font-semibold">
                  Client-Approved Case Document • {request.docVersion}
                </span>
                <h1 className="font-display text-2xl font-bold text-[#17212B] mt-2">
                  {request.title}
                </h1>
                <p className="text-sm text-slate-600 mt-1">
                  Client: {request.clientName} ({request.clientCity}) • {request.category} •
                  Submitted {request.submittedDate}
                </p>
              </div>
              {request.caseId && (
                <Link
                  href={`/advocate/cases/${request.caseId}/documents/doc-${request.id}`}
                  className="px-3.5 py-2 rounded border border-slate-200 bg-[#F6F5F0] hover:border-[#315CFF] text-xs font-semibold text-[#17212B] inline-flex items-center gap-1.5 shrink-0"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Open Full Document Viewer
                </Link>
              )}
            </div>

            <div className="space-y-4 text-sm text-[#17212B]">
              <div>
                <h2 className="font-semibold text-[#315CFF] text-xs uppercase tracking-wide">
                  01. Parties &amp; Matter Overview [Confirmed]
                </h2>
                <p className="mt-1.5 leading-relaxed text-slate-700">{request.summary}</p>
              </div>

              <div>
                <h2 className="font-semibold text-[#315CFF] text-xs uppercase tracking-wide">
                  02. Approved Document Reference
                </h2>
                <div className="mt-1.5 p-3 rounded bg-[#F6F5F0] border border-slate-200 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="w-4 h-4 text-[#315CFF] shrink-0" />
                    <span className="font-medium truncate">{request.docTitle}</span>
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
                <h2 className="font-semibold text-[#315CFF] text-xs uppercase tracking-wide">
                  03. Supporting Evidence Shared ({request.evidenceFiles.length} Files)
                </h2>
                <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {request.evidenceFiles.map((file) => (
                    <button
                      key={file}
                      type="button"
                      onClick={() => setSelectedEvidenceFile(file)}
                      className="p-3 rounded bg-[#F6F5F0] border border-slate-200 hover:border-[#315CFF] text-left flex flex-col gap-1 transition-colors cursor-pointer"
                    >
                      <span className="text-xs font-semibold text-[#17212B] truncate flex items-center gap-1.5 w-full">
                        <Paperclip className="w-3.5 h-3.5 text-[#315CFF] shrink-0" />
                        <span className="truncate">{file}</span>
                      </span>
                      <span className="text-xs text-[#315CFF] font-medium">
                        Preview evidence →
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right 4 Cols: Strict Two-Stage Decision Panels */}
        <aside className="lg:col-span-4 space-y-4">
          {/* Stage 1 Decision */}
          <section className="bg-white border-2 border-[#315CFF]/30 rounded-md p-5 space-y-4">
            <div className="p-3 rounded bg-[#315CFF]/10 border border-[#315CFF]/20">
              <p className="text-xs font-semibold text-[#315CFF]">Stage 1 – Conversation Decision</p>
              <p className="text-xs text-[#17212B] mt-1 leading-relaxed">
                Accepting opens secure messaging with {request.clientName}. It does{" "}
                <strong>not</strong> create an Active Case workspace.
              </p>
            </div>

            {!isStage1Accepted && !isStage1Declined && (
              <>
                <button
                  type="button"
                  onClick={handleAcceptStage1}
                  className="w-full py-2.5 px-4 rounded bg-[#315CFF] text-white hover:bg-[#17212B] text-sm font-semibold transition-colors"
                >
                  Accept Conversation
                </button>
                <div className="pt-3 border-t border-slate-200 space-y-2">
                  <label
                    htmlFor="reject-reason"
                    className="block text-xs font-medium text-slate-600"
                  >
                    Optional Rejection Reason
                  </label>
                  <textarea
                    id="reject-reason"
                    rows={2}
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    placeholder="e.g., Conflict of interest or outside practice focus..."
                    className="w-full px-3 py-2 rounded bg-[#F6F5F0] border border-slate-200 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => setConfirmAction("reject-stage1")}
                    className="w-full py-2 px-4 rounded border border-red-200 bg-red-50 text-red-700 hover:bg-red-600 hover:text-white text-sm font-semibold transition-colors"
                  >
                    Reject Conversation
                  </button>
                </div>
              </>
            )}

            {isStage1Accepted && (
              <div className="p-3 rounded bg-[#F6F5F0] border border-slate-200 space-y-2">
                <p className="text-xs font-semibold text-[#315CFF] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Stage 1 Conversation Accepted
                </p>
                <Link
                  href={`/advocate/messages?conversationId=${encodeURIComponent(
                    request.conversationId || request.id
                  )}`}
                  className="block w-full py-2 px-3 rounded bg-[#315CFF] text-white hover:bg-[#17212B] text-center text-xs font-semibold"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5" /> Open Message Conversation
                  </span>
                </Link>
              </div>
            )}

            {isStage1Declined && (
              <div className="p-3 rounded bg-red-50 border border-red-200 text-xs text-red-900">
                Stage 1 conversation was declined.
                {rejectReason ? ` Note: ${rejectReason}` : ""}
              </div>
            )}
          </section>

          {/* Stage 2 Formal Case Decision */}
          <section className="bg-white border border-slate-200 rounded-md p-5 space-y-4">
            <div>
              <p className="text-xs font-semibold text-[#315CFF]">Stage 2 – Formal Case Decision</p>
              <h2 className="font-display text-base font-semibold text-[#17212B] mt-0.5">
                Accept or Reject Formal Case
              </h2>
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
                <div className="space-y-2">
                  <button
                    type="button"
                    disabled={!conflictConfirmed}
                    onClick={() => setConfirmAction("accept-stage2")}
                    className="w-full py-2.5 px-4 rounded bg-[#17212B] text-white hover:bg-[#315CFF] text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Accept Case
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmAction("reject-stage2")}
                    className="w-full py-2 px-4 rounded border border-red-200 bg-red-50 text-red-700 hover:bg-red-600 hover:text-white text-sm font-semibold transition-colors"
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
        </aside>
      </div>

      <ConfirmDialog
        open={confirmAction === "accept-stage2" || confirmAction === "reject-stage1"}
        onClose={() => setConfirmAction(null)}
        onConfirm={() => {
          if (confirmAction === "accept-stage2") {
            handleAcceptStage2();
          } else {
            handleConfirmReject();
          }
        }}
        title={
          confirmAction === "accept-stage2"
            ? "Accept Formal Case?"
            : "Reject Stage 1 Conversation?"
        }
        description={
          confirmAction === "accept-stage2"
            ? "This moves the matter to Stage 2: Active Cases, creates a dedicated Case Workspace, and updates the linked conversation while preserving all existing messages."
            : "This closes the Stage 1 conversation request without opening messaging."
        }
        confirmLabel={confirmAction === "accept-stage2" ? "Confirm Accept Case" : "Confirm Reject"}
        danger={confirmAction === "reject-stage1"}
      />

      <Dialog
        open={confirmAction === "reject-stage2"}
        onClose={() => setConfirmAction(null)}
        title="Reject Formal Case?"
        description="This declines formal case representation without creating an active case. Your Stage 1 communication record will remain intact."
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
            <Button variant="danger" onClick={handleConfirmReject}>
              Confirm Reject
            </Button>
          </div>
        </div>
      </Dialog>

      <Dialog
        open={previewDocOpen}
        onClose={() => setPreviewDocOpen(false)}
        title={request.docTitle}
        description={`${request.docVersion} • Client-Approved Case Document`}
      >
        <div className="space-y-4 text-sm text-[#17212B]">
          <div className="p-3.5 rounded bg-[#F6F5F0] border border-slate-200 space-y-1.5">
            <p className="text-xs font-semibold text-[#315CFF] uppercase tracking-wide">
              Confirmed Client Summary
            </p>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-700">
              {request.summary}
            </p>
          </div>
          <div className="flex justify-end">
            <Button variant="outline" onClick={() => setPreviewDocOpen(false)}>
              Close Preview
            </Button>
          </div>
        </div>
      </Dialog>

      <Dialog
        open={Boolean(selectedEvidenceFile)}
        onClose={() => setSelectedEvidenceFile(null)}
        title={selectedEvidenceFile ?? "Supporting Evidence"}
        description={`Shared by ${request.clientName} • ${request.submittedDate}`}
      >
        <div className="space-y-4 text-sm text-[#17212B]">
          <div className="p-3.5 rounded bg-[#F6F5F0] border border-slate-200 space-y-1.5">
            <p className="text-xs font-semibold text-[#315CFF] uppercase tracking-wide">
              Evidence Preview (Demo)
            </p>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-700">
              File <span className="font-mono font-semibold">{selectedEvidenceFile}</span> was
              submitted with {request.id}. Once the formal case is accepted, this exhibit is
              indexed inside the Case Workspace Evidence tab for formal verification.
            </p>
          </div>
          <div className="flex justify-end">
            <Button variant="outline" onClick={() => setSelectedEvidenceFile(null)}>
              Close Preview
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
