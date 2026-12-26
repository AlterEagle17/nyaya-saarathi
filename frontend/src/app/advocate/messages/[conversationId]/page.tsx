"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Briefcase, CheckCircle2, Paperclip, Send } from "lucide-react";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import {
  DEFAULT_ADVOCATE_THREADS,
  loadAdvocateCases,
  loadAdvocateRequests,
  loadAdvocateThreads,
  saveAdvocateCases,
  saveAdvocateRequests,
  saveAdvocateThreads,
  type AdvocateCaseItem,
  type AdvocateChatMessage,
  type AdvocateMessageThread,
} from "@/features/advocate/portal-store";

export default function AdvocateMessageConversationPage() {
  const params = useParams<{ conversationId: string }>();
  const conversationId = params?.conversationId ?? "";

  const [threads, setThreads] = useState<AdvocateMessageThread[]>(DEFAULT_ADVOCATE_THREADS);
  const [replyText, setReplyText] = useState("");
  const [conflictConfirmed, setConflictConfirmed] = useState(false);
  const [rejectConfirmOpen, setRejectConfirmOpen] = useState(false);
  const [stage2Rejected, setStage2Rejected] = useState(false);

  useEffect(() => {
    const loaded = loadAdvocateThreads();
    const markedRead = loaded.map((t) =>
      t.id === conversationId && t.unreadCount > 0 ? { ...t, unreadCount: 0 } : t
    );
    setThreads(markedRead);
    saveAdvocateThreads(markedRead);
  }, [conversationId]);

  const thread = threads.find((t) => t.id === conversationId) ?? threads[0];

  if (!thread) {
    return (
      <div className="bg-white border border-slate-200 rounded-md p-8 text-center space-y-3">
        <p className="font-display text-lg font-semibold text-[#17212B]">Conversation not found</p>
        <Link
          href="/advocate/messages"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#315CFF]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Messages Inbox
        </Link>
      </div>
    );
  }

  const isStage2Case = thread.stageLabel === "Stage 2 Active Case";

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = replyText.trim();
    if (!trimmed) return;

    const newMsg: AdvocateChatMessage = {
      id: `am-${Date.now()}`,
      sender: "advocate",
      senderName: "Adv. Meera Deshmukh",
      text: trimmed,
      timestamp: "Just now",
    };

    const nextThreads = threads.map((t) =>
      t.id === thread.id
        ? { ...t, lastUpdated: "Just now", messages: [...t.messages, newMsg] }
        : t
    );
    setThreads(nextThreads);
    saveAdvocateThreads(nextThreads);
    setReplyText("");
  };

  const handleAcceptFormalCase = () => {
    if (!conflictConfirmed || isStage2Case) return;
    const cases = loadAdvocateCases();
    const requests = loadAdvocateRequests();
    const linkedReq = requests.find((r) => r.id === thread.relatedId || r.conversationId === thread.id);
    const newCaseId = linkedReq?.caseId || `CASE-2026-${String(100 + cases.length + 1)}`;

    if (!cases.some((c) => c.id === newCaseId)) {
      const newCase: AdvocateCaseItem = {
        id: newCaseId,
        title: thread.relatedTitle,
        clientName: thread.clientName,
        forum: "District / Appropriate Forum",
        category: linkedReq?.category ?? "General Civil / Consumer",
        status: "Active",
        nextHearing: "TBD (Initial Filing)",
        summary:
          linkedReq?.summary ??
          `Formal case engagement accepted from conversation ${thread.id}.`,
        conversationId: thread.id,
        documents: linkedReq
          ? [
              {
                id: `doc-${linkedReq.id}`,
                title: linkedReq.docTitle,
                fileName: linkedReq.docTitle,
                version: linkedReq.docVersion,
                status: "Client Approved",
                lockedDate: linkedReq.submittedDate,
                sections: [
                  {
                    title: "01. Client Summary [Confirmed]",
                    content: linkedReq.summary,
                  },
                ],
              },
            ]
          : [],
        evidence: (linkedReq?.evidenceFiles ?? []).map((fileName, idx) => ({
          id: `ev-${thread.id}-${idx + 1}`,
          fileName,
          fileType: fileName.endsWith(".pdf") ? "PDF" : "Image",
          meta: "Shared via Request Package",
          status: "Pending Review",
          exhibitLabel: `Exhibit P-${idx + 1}`,
          previewText: "Demo OCR excerpt — uploaded by client.",
        })),
        tasks: [
          {
            id: `t-${Date.now()}`,
            title: "Verify evidence & draft initial notice",
            due: "Within 5 days",
            done: false,
          },
        ],
        hearings: [],
      };
      saveAdvocateCases([newCase, ...cases]);
    }

    if (linkedReq) {
      saveAdvocateRequests(
        requests.map((r) =>
          r.id === linkedReq.id
            ? { ...r, status: "Case Accepted (Stage 2)", caseId: newCaseId }
            : r
        )
      );
    }

    const nextThreads = threads.map((t) =>
      t.id === thread.id
        ? {
            ...t,
            stageLabel: "Stage 2 Active Case" as const,
            relatedId: newCaseId,
            lastUpdated: "Just now",
          }
        : t
    );
    setThreads(nextThreads);
    saveAdvocateThreads(nextThreads);
  };

  const handleRejectStage2 = () => {
    const requests = loadAdvocateRequests();
    saveAdvocateRequests(
      requests.map((r) =>
        r.id === thread.relatedId || r.conversationId === thread.id
          ? { ...r, status: "Case Declined (Stage 2)" }
          : r
      )
    );
    setStage2Rejected(true);
    setRejectConfirmOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-2">
        <Link
          href="/advocate/messages"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#17212B]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Messages Inbox
        </Link>
        <span className="text-xs font-medium text-slate-500 tabular-nums">{thread.relatedId}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 8 Cols: Client Chat Thread */}
        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-md flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-200 bg-[#F6F5F0] flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="font-display text-lg font-semibold text-[#17212B]">
                {thread.clientName} • {thread.relatedId}
              </h1>
              <p className="text-xs text-slate-600">{thread.relatedTitle}</p>
            </div>
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                isStage2Case
                  ? "bg-[#C8E6A0] text-[#17212B]"
                  : "bg-[#315CFF]/15 text-[#315CFF]"
              }`}
            >
              {thread.stageLabel}
            </span>
          </div>

          <div className="p-5 flex flex-col gap-4 bg-[#F6F5F0]/40 min-h-[360px] max-h-[480px] overflow-y-auto">
            {thread.messages.map((msg) => {
              const isAdv = msg.sender === "advocate";
              return (
                <div
                  key={msg.id}
                  className={`max-w-[82%] p-3.5 rounded-md ${
                    isAdv
                      ? "self-end bg-[#17212B] text-white"
                      : "self-start bg-white border border-slate-200 text-[#17212B]"
                  }`}
                >
                  <p
                    className={`text-xs font-semibold ${
                      isAdv ? "text-[#C8E6A0]" : "text-[#315CFF]"
                    }`}
                  >
                    {msg.senderName} • {msg.timestamp}
                  </p>
                  <p className="text-sm mt-1 leading-relaxed">{msg.text}</p>
                  {msg.attachment && (
                    <div
                      className={`mt-2 px-2.5 py-1.5 rounded text-xs inline-flex items-center gap-1.5 ${
                        isAdv ? "bg-white/10 text-white" : "bg-[#F6F5F0] text-[#17212B]"
                      }`}
                    >
                      <Paperclip className="w-3.5 h-3.5" />
                      {msg.attachment}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <form
            onSubmit={handleSendMessage}
            className="p-4 border-t border-slate-200 flex items-center gap-2 bg-white"
          >
            <input
              type="text"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder={`Reply to ${thread.clientName}...`}
              className="flex-1 px-3.5 py-2.5 rounded bg-[#F6F5F0] border border-slate-200 text-sm"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded bg-[#315CFF] text-white hover:bg-[#17212B] text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <Send className="w-4 h-4" />
              Send
            </button>
          </form>
        </section>

        {/* Right 4 Cols: Separate Stage 2 Formal Case Decision */}
        <aside className="lg:col-span-4 bg-white border-2 border-[#315CFF]/30 rounded-md p-5 space-y-4">
          <div>
            <span className="text-xs font-semibold text-[#315CFF]">
              Stage 2 Decision (Separate from Chat)
            </span>
            <h2 className="font-display text-lg font-semibold text-[#17212B] mt-0.5">
              Formal Case Engagement
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Accepting this matter creates a formal <strong>Active Case Workspace</strong> under
              My Cases.
            </p>
          </div>

          {!isStage2Case && !stage2Rejected && (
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
              <button
                type="button"
                disabled={!conflictConfirmed}
                onClick={handleAcceptFormalCase}
                className="w-full py-2.5 px-4 rounded bg-[#315CFF] text-white text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#17212B] transition-colors"
              >
                Accept Formal Case
              </button>
              <button
                type="button"
                onClick={() => setRejectConfirmOpen(true)}
                className="w-full py-2 px-4 rounded border border-red-200 bg-red-50 text-red-700 hover:bg-red-600 hover:text-white text-sm font-semibold transition-colors"
              >
                Reject Case (Stage 2)
              </button>
            </>
          )}

          {isStage2Case && (
            <div className="p-3.5 rounded bg-[#C8E6A0]/35 border border-[#C8E6A0] space-y-2.5">
              <p className="text-xs font-semibold text-[#17212B] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Active Case Workspace Linked ({thread.relatedId})
              </p>
              <Link
                href={`/advocate/cases/${thread.relatedId}`}
                className="block w-full py-2 px-3 rounded bg-[#17212B] text-white hover:bg-[#315CFF] text-center text-xs font-semibold"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5" /> Open Case Workspace
                </span>
              </Link>
            </div>
          )}

          {stage2Rejected && (
            <div className="p-3 rounded bg-red-50 border border-red-200 text-xs text-red-900">
              Formal case engagement declined at Stage 2.
            </div>
          )}
        </aside>
      </div>

      <ConfirmDialog
        open={rejectConfirmOpen}
        onClose={() => setRejectConfirmOpen(false)}
        onConfirm={handleRejectStage2}
        title="Reject Formal Case (Stage 2)?"
        description="This declines formal representation for this matter without creating an Active Case Workspace."
        confirmLabel="Reject Case"
        danger
      />
    </div>
  );
}
