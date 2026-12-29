"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, FileText, Send } from "lucide-react";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import {
  type AiConversation,
  type AiDraft,
  buildDraftFromConversation,
  formatCurrentTime,
  loadAiConversations,
  saveAiConversations,
} from "@/features/individual/ai-workflow-store";
import { approveCaseAndCreateFolder } from "@/features/individual/portal-store";

interface WorkspaceMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
  time: string;
}

function applyDemoDocumentInstruction(
  instruction: string,
  currentDraft: AiDraft,
  files: string[]
): { nextDraft: AiDraft; reply: string } {
  const trimmed = instruction.trim();
  const lower = trimmed.toLowerCase();
  const nextDraft: AiDraft = { ...currentDraft };

  const stripPrefix = (text: string, patterns: RegExp[]) => {
    let result = text;
    for (const pattern of patterns) {
      result = result.replace(pattern, "");
    }
    return result.trim();
  };

  if (lower.includes("title")) {
    const updatedTitle = stripPrefix(trimmed, [
      /^(please\s+)?(change|update|rename|set|edit)\s+(the\s+)?(case\s+)?title\s*(to|as|:)?\s*/i,
    ]);
    if (updatedTitle) {
      nextDraft.title = updatedTitle;
      return {
        nextDraft,
        reply: `Demo AI Assistant: Updated the document title to "${updatedTitle}". The Document Preview on the right now reflects this change.`,
      };
    }
  }

  if (lower.includes("part")) {
    if (lower.includes("remove") || lower.includes("delete")) {
      const target = stripPrefix(trimmed, [
        /^(please\s+)?(remove|delete)\s+(from\s+)?(the\s+)?parties(\s+involved)?\s*(:|from)?\s*/i,
      ]);
      if (target && nextDraft.parties.toLowerCase().includes(target.toLowerCase())) {
        nextDraft.parties = nextDraft.parties
          .replace(new RegExp(target.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), "")
          .replace(/\s{2,}/g, " ")
          .replace(/\s*,\s*,/g, ",")
          .trim();
        return {
          nextDraft,
          reply: `Demo AI Assistant: Removed "${target}" from Parties Involved and updated the Document Preview.`,
        };
      }
    }
    const detail = stripPrefix(trimmed, [
      /^(please\s+)?(add|update|change|correct|edit|set)\s+(to\s+)?(the\s+)?parties(\s+involved)?\s*(to|with|as|:)?\s*/i,
    ]);
    if (detail) {
      nextDraft.parties = lower.includes("add")
        ? `${nextDraft.parties}; ${detail}`
        : detail;
      return {
        nextDraft,
        reply: `Demo AI Assistant: Updated the Parties Involved section to "${nextDraft.parties}". Please review the updated preview on the right.`,
      };
    }
  }

  if (
    lower.includes("chronology") ||
    lower.includes("timeline") ||
    lower.includes("date")
  ) {
    const detail = stripPrefix(trimmed, [
      /^(please\s+)?(add|update|change|correct|edit|rewrite)\s+(to\s+)?(the\s+)?(chronology|timeline|dates?)\s*(to|with|as|:)?\s*/i,
    ]);
    if (detail) {
      nextDraft.timeline =
        lower.includes("add") || lower.includes("append")
          ? `${nextDraft.timeline} • ${detail}`
          : detail;
      return {
        nextDraft,
        reply: `Demo AI Assistant: Updated the Chronology section in the Document Preview with "${detail}".`,
      };
    }
  }

  if (
    lower.includes("resolution") ||
    lower.includes("relief") ||
    lower.includes("refund") ||
    lower.includes("compensation")
  ) {
    const detail = stripPrefix(trimmed, [
      /^(please\s+)?(add|update|change|correct|edit|rewrite)\s+(to\s+)?(the\s+)?(requested\s+)?(resolution|relief)\s*(to|with|as|:)?\s*/i,
    ]);
    if (detail) {
      nextDraft.relief = lower.includes("add")
        ? `${nextDraft.relief} ${detail}`
        : detail;
      return {
        nextDraft,
        reply: `Demo AI Assistant: Revised the Requested Resolution section to reflect: "${detail}".`,
      };
    }
  }

  if (lower.includes("remove") || lower.includes("delete")) {
    const target = stripPrefix(trimmed, [
      /^(please\s+)?(remove|delete)\s+(the\s+)?(detail|sentence|line|phrase|mention\s+of)?\s*/i,
    ]);
    if (target && nextDraft.facts.toLowerCase().includes(target.toLowerCase())) {
      nextDraft.facts = nextDraft.facts
        .replace(new RegExp(target.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), "")
        .replace(/\s{2,}/g, " ")
        .trim();
      return {
        nextDraft,
        reply: `Demo AI Assistant: Removed "${target}" from Background & Facts and updated the Document Preview.`,
      };
    }
    return {
      nextDraft,
      reply: `Demo AI Assistant: Tell me the exact phrase or section (Parties, Background & Facts, Chronology, or Requested Resolution) you want removed so I can update the preview accurately.`,
    };
  }

  if (lower.includes("rewrite") || lower.includes("formal") || lower.includes("polish")) {
    const focusText = stripPrefix(trimmed, [
      /^(please\s+)?(rewrite|rephrase|polish|improve)\s+(the\s+)?(background\s*&?\s*facts|facts|document)?\s*(to|as|:)?\s*/i,
    ]);
    nextDraft.facts = focusText
      ? `${focusText}${focusText.endsWith(".") ? "" : "."}`
      : `Formal Statement of Facts: ${nextDraft.facts} All referenced records (${files.length > 0 ? files.join(", ") : "pending supporting attachments"}) are preserved for advocate verification.`;
    return {
      nextDraft,
      reply: `Demo AI Assistant: Rewrote the Background & Facts section for formal legal clarity. You can inspect the updated wording in the Document Preview.`,
    };
  }

  const cleanedFact = stripPrefix(trimmed, [
    /^(please\s+)?(add|include|note|correct|update)\s+(that\s+|in\s+facts\s*:?\s*)?/i,
  ]);
  nextDraft.facts = `${nextDraft.facts}${nextDraft.facts.endsWith(".") ? "" : "."} ${cleanedFact || trimmed}`;
  return {
    nextDraft,
    reply: `Demo AI Assistant: Added your instruction to Background & Facts and updated the Document Preview. You can request further refinements or approve the document below when ready.`,
  };
}

export function CaseDocumentWorkspace({
  conversation,
  caseCode,
  onApproved,
}: {
  conversation: AiConversation;
  caseCode: string;
  onApproved?: (caseId: string) => void;
}) {
  const [draft, setDraft] = React.useState<AiDraft>(() =>
    buildDraftFromConversation(conversation)
  );
  const [isApproved, setIsApproved] = React.useState<boolean>(
    Boolean(conversation.approved)
  );
  const [assignedCaseId, setAssignedCaseId] = React.useState<string | null>(
    conversation.caseId ?? null
  );
  const [justApproved, setJustApproved] = React.useState(false);
  const [messages, setMessages] = React.useState<WorkspaceMessage[]>(() => [
    {
      id: "ws-init",
      sender: "assistant",
      time: conversation.timestamp || "Ready",
      text: `Demo AI Document Assistant ready for ${caseCode} ("${buildDraftFromConversation(conversation).title}"). Ask me to correct facts, update parties, refine chronology, add details, or rewrite the requested resolution.`,
    },
  ]);
  const [input, setInput] = React.useState("");
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const chatEndRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const nextDraft = buildDraftFromConversation(conversation);
    setDraft(nextDraft);
    setIsApproved(Boolean(conversation.approved));
    setAssignedCaseId(conversation.caseId ?? null);
    setJustApproved(false);
    setMessages([
      {
        id: `ws-init-${conversation.id}`,
        sender: "assistant",
        time: conversation.timestamp || "Ready",
        text: `Demo AI Document Assistant ready for ${conversation.caseId ?? caseCode} ("${nextDraft.title}"). Ask me to correct facts, update parties, refine chronology, add details, or rewrite the requested resolution.`,
      },
    ]);
  }, [conversation, caseCode]);

  React.useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const persistDraftUpdate = (updatedDraft: AiDraft) => {
    const list = loadAiConversations();
    const updatedList = list.map((item) =>
      item.id === conversation.id
        ? {
            ...item,
            title: updatedDraft.title || item.title,
            timestamp: formatCurrentTime(),
            draft: updatedDraft,
          }
        : item
    );
    saveAiConversations(updatedList);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const now = formatCurrentTime();
    const userMessage: WorkspaceMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: trimmed,
      time: now,
    };

    const { nextDraft, reply } = applyDemoDocumentInstruction(
      trimmed,
      draft,
      conversation.files
    );

    setDraft(nextDraft);
    persistDraftUpdate(nextDraft);

    const assistantMessage: WorkspaceMessage = {
      id: `ai-${Date.now() + 1}`,
      sender: "assistant",
      text: reply,
      time: now,
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setInput("");
  };

  const handleConfirmApproval = () => {
    const { caseId } = approveCaseAndCreateFolder(conversation, draft);
    setAssignedCaseId(caseId);
    setIsApproved(true);
    setJustApproved(true);
    setConfirmOpen(false);
    onApproved?.(caseId);
  };

  const displayCaseCode = assignedCaseId ?? caseCode;

  return (
    <div className="flex flex-col gap-4 lg:h-[calc(100dvh-7.5rem)]">
      {/* Compact Workspace Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#17212B]/10 pb-3">
        <div className="flex items-center gap-3">
          <Link
            href="/individual/ai/final-approval"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#17212B]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#17212B] transition-colors hover:bg-[#F6F5F0]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to List
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#315CFF]">
                {displayCaseCode}
              </span>
              <span
                className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  isApproved
                    ? "bg-[#C8E6A0] text-[#17212B]"
                    : "bg-[#17212B]/8 text-[#17212B]"
                }`}
              >
                {isApproved ? "Approved" : "Pending Approval"}
              </span>
            </div>
            <h1 className="text-lg font-semibold text-[#17212B] sm:text-xl">
              {draft.title}
            </h1>
          </div>
        </div>
        <span className="rounded-md border border-[#17212B]/10 bg-white px-2.5 py-1 text-[11px] font-medium text-[#17212B]/70">
          Demo AI Document Editor
        </span>
      </div>

      {/* Two-Column 60% / 40% Workspace */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[3fr_2fr]">
        {/* Left Panel (60%): AI Document Assistant */}
        <section className="flex min-h-[420px] flex-col overflow-hidden rounded-xl border border-[#17212B]/12 bg-white lg:min-h-0">
          <div className="flex items-center justify-between border-b border-[#17212B]/10 px-4 py-3">
            <div>
              <h2 className="text-sm font-semibold text-[#17212B]">
                AI Document Assistant
              </h2>
              <p className="text-xs text-[#17212B]/60">
                Request corrections, additions, removals, or rewrites in plain language.
              </p>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#F6F5F0]/55 p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-[#315CFF] text-white"
                      : "border border-[#17212B]/10 bg-white text-[#17212B]"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="mt-1 px-1 text-[11px] text-[#17212B]/45">
                  {msg.sender === "user" ? "You" : "AI Assistant (Demo)"} • {msg.time}
                </span>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <form
            onSubmit={handleSend}
            className="border-t border-[#17212B]/10 bg-white p-3"
          >
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g., Update requested resolution to include a full refund and 12% interest..."
                className="flex-1 rounded-lg border border-[#17212B]/15 bg-[#F6F5F0]/50 px-3 py-2 text-sm text-[#17212B] placeholder:text-[#17212B]/45 focus:border-[#315CFF] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#315CFF] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#2549d8] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Send className="h-4 w-4" />
                Send
              </button>
            </div>
          </form>
        </section>

        {/* Right Panel (40%): Document Preview */}
        <section className="flex min-h-[420px] flex-col overflow-hidden rounded-xl border border-[#17212B]/12 bg-white lg:min-h-0">
          <div className="flex items-center justify-between border-b border-[#17212B]/10 px-4 py-3">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#315CFF]" />
              <h2 className="text-sm font-semibold text-[#17212B]">
                Document Preview
              </h2>
            </div>
            <span className="text-xs font-medium text-[#17212B]/55">
              {draft.category}
            </span>
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto p-5 text-sm text-[#17212B]">
            <div className="border-b border-[#17212B]/10 pb-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#315CFF]">
                {displayCaseCode}
              </p>
              <h3 className="mt-0.5 text-base font-semibold text-[#17212B]">
                {draft.title}
              </h3>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#17212B]/60">
                Parties Involved
              </h4>
              <p className="mt-1 leading-relaxed text-[#17212B]/90">
                {draft.parties}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#17212B]/60">
                Background &amp; Facts
              </h4>
              <p className="mt-1 whitespace-pre-line leading-relaxed text-[#17212B]/90">
                {draft.facts}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#17212B]/60">
                Chronology
              </h4>
              <p className="mt-1 whitespace-pre-line leading-relaxed text-[#17212B]/90">
                {draft.timeline}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#17212B]/60">
                Supporting Evidence
              </h4>
              {conversation.files.length > 0 ? (
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[#17212B]/90">
                  {conversation.files.map((file) => (
                    <li key={file}>{file}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1 text-[#17212B]/60">
                  No supporting evidence files attached yet.
                </p>
              )}
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#17212B]/60">
                Requested Resolution
              </h4>
              <p className="mt-1 whitespace-pre-line leading-relaxed text-[#17212B]/90">
                {draft.relief}
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Anchored Bottom Approval Action */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#17212B]/12 bg-white px-4 py-3">
        <div className="space-y-0.5">
          <p className="text-xs font-medium text-[#17212B]">
            {justApproved && assignedCaseId
              ? `Approved and saved to My Documents as ${assignedCaseId} (Demo localStorage).`
              : isApproved && assignedCaseId
              ? `This case document is approved and stored in My Documents (${assignedCaseId}).`
              : "Review the structured preview on the right before approving this case document."}
          </p>
        </div>
        {isApproved ? (
          <div className="flex flex-wrap items-center gap-2.5">
            {assignedCaseId ? (
              <Link
                href={`/individual/documents/${encodeURIComponent(assignedCaseId)}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#17212B]/15 bg-[#F6F5F0] px-3.5 py-2 text-xs font-semibold text-[#17212B] transition-colors hover:border-[#315CFF]/40 hover:text-[#315CFF]"
              >
                Open {assignedCaseId} in My Documents
              </Link>
            ) : null}
            <Link
              href={
                assignedCaseId
                  ? `/individual/find-advocate?caseId=${encodeURIComponent(assignedCaseId)}`
                  : "/individual/find-advocate"
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#315CFF] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2549d8]"
            >
              Find an Advocate
            </Link>
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#C8E6A0] px-3 py-2 text-xs font-semibold text-[#17212B]">
              <CheckCircle2 className="h-4 w-4" />
              Approved
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#315CFF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2549d8] cursor-pointer"
          >
            <CheckCircle2 className="h-4 w-4" />
            Approve and Confirm
          </button>
        )}
      </div>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirmApproval}
        title="Approve and Confirm Case Document"
        description={`Confirm approval of ${displayCaseCode} ("${draft.title}")? This will mark the document as Approved and save a case folder in My Documents with your original uploaded proofs.`}
        confirmLabel="Approve and Confirm"
        cancelLabel="Cancel"
      />
    </div>
  );
}
