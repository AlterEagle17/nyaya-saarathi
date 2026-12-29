"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Eye, FileText, Trash2 } from "lucide-react";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { CaseDocumentWorkspace } from "@/features/individual/CaseDocumentWorkspace";
import {
  type AiConversation,
  loadAiConversations,
  saveAiConversations,
  setActiveConversationId,
} from "@/features/individual/ai-workflow-store";

function formatCaseCode(index: number): string {
  return `Case-${String(index + 1).padStart(3, "0")}`;
}

function CaseDocumentReviewContent() {
  const searchParams = useSearchParams();
  const selectedId = searchParams.get("conv");

  const [conversations, setConversations] = React.useState<AiConversation[]>([]);
  const [hydrated, setHydrated] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<{
    id: string;
    caseCode: string;
    title: string;
  } | null>(null);

  React.useEffect(() => {
    setConversations(loadAiConversations());
    setHydrated(true);
  }, [selectedId]);

  const selectedIndex = React.useMemo(() => {
    if (!selectedId) return -1;
    return conversations.findIndex((c) => c.id === selectedId);
  }, [conversations, selectedId]);

  const selectedConversation =
    selectedIndex >= 0 ? conversations[selectedIndex] : undefined;

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const updated = conversations.filter((c) => c.id !== deleteTarget.id);
    saveAiConversations(updated);
    setConversations(updated);
    setDeleteTarget(null);
  };

  if (!hydrated) {
    return null;
  }

  if (selectedId && selectedConversation) {
    return (
      <CaseDocumentWorkspace
        conversation={selectedConversation}
        caseCode={selectedConversation.caseId ?? formatCaseCode(selectedIndex)}
        onApproved={() => {
          setConversations(loadAiConversations());
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#17212B]">
            Case Document Review
          </h1>
          <p className="mt-1 text-sm text-[#17212B]/70">
            Review prepared case documents, refine drafts with the Demo AI Document Assistant, and approve final versions.
          </p>
        </div>
        {selectedId && !selectedConversation ? (
          <Link
            href="/individual/ai/final-approval"
            className="text-sm font-medium text-[#315CFF] hover:underline"
          >
            View all case documents
          </Link>
        ) : null}
      </div>

      {conversations.length === 0 ? (
        <div className="rounded-xl border border-[#17212B]/12 bg-white px-6 py-12 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#F6F5F0] text-[#17212B]">
            <FileText className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-[#17212B]">
            No prepared case documents yet
          </h2>
          <p className="mx-auto mt-1 max-w-md text-sm text-[#17212B]/65">
            Prepare a case in the AI Legal Assistant to review, edit, and approve your structured case document here.
          </p>
          <Link
            href="/individual/ai/assistant"
            className="mt-5 inline-flex items-center rounded-lg bg-[#315CFF] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#2549d8]"
          >
            Open AI Legal Assistant
          </Link>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-[#17212B]/12 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#17212B]/10 bg-[#F6F5F0]/70 text-xs font-semibold uppercase tracking-wider text-[#17212B]/65">
                  <th className="px-5 py-3.5">Case ID</th>
                  <th className="px-5 py-3.5">Case Title</th>
                  <th className="px-5 py-3.5">Last Updated</th>
                  <th className="px-5 py-3.5">Approval Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#17212B]/10">
                {conversations.map((conv, idx) => {
                  const caseCode = conv.caseId ?? formatCaseCode(idx);
                  const title = conv.draft?.title || conv.title;
                  const isApproved = Boolean(conv.approved);

                  return (
                    <tr
                      key={conv.id}
                      className="transition-colors hover:bg-[#F6F5F0]/45"
                    >
                      <td className="whitespace-nowrap px-5 py-4 font-semibold text-[#315CFF]">
                        {caseCode}
                      </td>
                      <td className="px-5 py-4 font-medium text-[#17212B]">
                        {title}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-[#17212B]/65">
                        {conv.timestamp}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            isApproved
                              ? "bg-[#C8E6A0] text-[#17212B]"
                              : "bg-[#17212B]/8 text-[#17212B]"
                          }`}
                        >
                          {isApproved ? "Approved" : "Pending Approval"}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right">
                        <div className="inline-flex items-center justify-end gap-2">
                          <Link
                            href={`/individual/ai/final-approval?conv=${encodeURIComponent(conv.id)}`}
                            onClick={() => setActiveConversationId(conv.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#17212B]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#17212B] transition-colors hover:border-[#315CFF]/40 hover:text-[#315CFF]"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            View
                          </Link>
                          <button
                            type="button"
                            onClick={() =>
                              setDeleteTarget({
                                id: conv.id,
                                caseCode,
                                title,
                              })
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#17212B]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#17212B]/75 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete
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
        title="Delete Case Document"
        description={
          deleteTarget
            ? `Are you sure you want to delete ${deleteTarget.caseCode} ("${deleteTarget.title}")? This will remove the prepared case document from your local list.`
            : ""
        }
        confirmLabel="Delete"
        cancelLabel="Cancel"
        danger
      />
    </div>
  );
}

export default function FinalCaseDocumentApprovalPage() {
  return (
    <React.Suspense fallback={null}>
      <CaseDocumentReviewContent />
    </React.Suspense>
  );
}
