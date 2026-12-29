"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MessageSquare, Trash2 } from "lucide-react";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import {
  type AiConversation,
  type ConversationPreparationStatus,
  deleteAiConversation,
  getConversationPreparationStatus,
  getConversationResumeHref,
  loadAiConversations,
  setActiveConversationId,
} from "@/features/individual/ai-workflow-store";

function getCaseTypeLabel(conv: AiConversation): string {
  if (conv.intakeMode === "predefined") return "Predefined";
  if (conv.intakeMode === "custom") return "Custom";
  return "Consultation";
}

function getStatusBadgeClass(status: ConversationPreparationStatus): string {
  if (status === "Approved") {
    return "bg-lime text-ink";
  }
  if (status === "Document Ready") {
    return "bg-cobalt/10 text-cobalt border border-cobalt/20";
  }
  return "bg-ivory border border-ink/15 text-ink/80";
}

export default function IndividualAiConversationHistoryPage() {
  const [conversations, setConversations] = React.useState<AiConversation[]>([]);
  const [hydrated, setHydrated] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<{
    id: string;
    title: string;
  } | null>(null);

  React.useEffect(() => {
    setConversations(loadAiConversations());
    setHydrated(true);
  }, []);

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const updated = deleteAiConversation(deleteTarget.id);
    setConversations(updated);
    setDeleteTarget(null);
  };

  if (!hydrated) {
    return null;
  }

  return (
    <div className="max-w-5xl mx-auto space-y-5 text-ink">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/15 pb-4">
        <div className="space-y-1">
          <Link
            href="/individual/ai/assistant"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cobalt hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to AI Legal Assistant
          </Link>
          <h1 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-ink">
            All Case Preparation Conversations
          </h1>
          <p className="text-xs sm:text-sm text-ink/70">
            Resume any saved Custom Case or Predefined Case preparation from where you left off.
          </p>
        </div>

        <Link
          href="/individual/ai/assistant"
          className="inline-flex items-center gap-1.5 rounded-sm bg-cobalt px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-ink"
        >
          <span>New Case</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Conversation List */}
      {conversations.length === 0 ? (
        <div className="rounded-sm border border-ink/15 bg-white px-6 py-12 text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-sm bg-ivory text-ink">
            <MessageSquare className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-base font-bold text-ink">
            No saved case preparation conversations
          </h2>
          <p className="mx-auto mt-1 max-w-md text-xs sm:text-sm text-ink/65">
            Start a Custom Case or Predefined Case in the AI Legal Assistant to prepare your legal issue and supporting proofs.
          </p>
          <Link
            href="/individual/ai/assistant"
            className="mt-5 inline-flex items-center gap-2 rounded-sm bg-cobalt px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-ink"
          >
            <span>Start a Case</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="overflow-hidden rounded-sm border border-ink/15 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ink/10 bg-ivory/70 text-[11px] font-semibold uppercase tracking-wider text-ink/65">
                  <th className="px-4 py-3">Case ID</th>
                  <th className="px-4 py-3">Case Title</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Legal Category</th>
                  <th className="px-4 py-3">Last Updated</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {conversations.map((conv) => {
                  const title = conv.draft?.title || conv.title;
                  const caseType = getCaseTypeLabel(conv);
                  const category =
                    conv.intakeCategory ??
                    conv.draft?.category ??
                    "General Legal";
                  const status = getConversationPreparationStatus(conv);

                  return (
                    <tr
                      key={conv.id}
                      className="transition-colors hover:bg-ivory/45"
                    >
                      <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-ink/70">
                        {conv.id}
                      </td>
                      <td className="px-4 py-3.5 text-xs sm:text-sm font-semibold text-ink">
                        {title}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-xs text-ink/80">
                        {caseType}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-ink/75">
                        {category}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-xs text-ink/65">
                        {conv.timestamp}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5">
                        <span
                          className={`inline-flex items-center rounded-sm px-2 py-0.5 text-[11px] font-semibold ${getStatusBadgeClass(status)}`}
                        >
                          {status}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-right">
                        <div className="inline-flex items-center justify-end gap-3">
                          <Link
                            href={getConversationResumeHref(conv)}
                            onClick={() => setActiveConversationId(conv.id)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-cobalt hover:underline"
                          >
                            <span>Continue</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                          <button
                            type="button"
                            onClick={() =>
                              setDeleteTarget({
                                id: conv.id,
                                title,
                              })
                            }
                            title="Delete conversation"
                            aria-label={`Delete conversation ${title}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-sm text-ink/45 transition-colors hover:bg-red-50 hover:text-red-600 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Conversation"
        description={
          deleteTarget
            ? `"${deleteTarget.title}" — Are you sure you want to delete this conversation?`
            : ""
        }
        confirmLabel="Delete"
        cancelLabel="Cancel"
        danger
      />
    </div>
  );
}
