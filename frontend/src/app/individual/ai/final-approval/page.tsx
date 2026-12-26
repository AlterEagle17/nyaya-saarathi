"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckSquare, FolderOpen, UserSearch } from "lucide-react";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import {
  type AiConversation,
  buildDraftFromConversation,
  loadAiConversations,
  resolveActiveConversation,
  saveAiConversations,
} from "@/features/individual/ai-workflow-store";

function FinalApprovalContent() {
  const searchParams = useSearchParams();
  const paramConv = searchParams.get("conv");

  const [conversations, setConversations] = React.useState<AiConversation[]>(
    []
  );
  const [activeId, setActiveId] = React.useState<string>("conv-1");
  const [confirmed, setConfirmed] = React.useState(false);
  const [validationError, setValidationError] = React.useState<string | null>(
    null
  );
  const [confirmDialogOpen, setConfirmDialogOpen] = React.useState(false);

  React.useEffect(() => {
    const loaded = loadAiConversations();
    const active = resolveActiveConversation(loaded, paramConv);
    setConversations(loaded);
    setActiveId(active.id);
    setConfirmed(Boolean(active.approved));
    saveAiConversations(loaded);
  }, [paramConv]);

  const activeConv = React.useMemo(
    () => conversations.find((c) => c.id === activeId) ?? conversations[0],
    [conversations, activeId]
  );

  if (!activeConv) return null;

  const draft = buildDraftFromConversation(activeConv);
  const isApproved = Boolean(activeConv.approved);
  const convQuery = `?conv=${encodeURIComponent(activeConv.id)}`;
  const draftHref = `/individual/ai/document-draft${convQuery}`;

  const handleRequestApproval = () => {
    if (!confirmed) {
      setValidationError(
        "Please check the confirmation box above before approving your Case Document."
      );
      return;
    }
    setValidationError(null);
    setConfirmDialogOpen(true);
  };

  const handleConfirmApproval = () => {
    const updated = conversations.map((c) => {
      if (c.id !== activeConv.id) return c;
      return {
        ...c,
        approved: true,
        stage: "Approved",
        timestamp: "Just now",
        draft,
      };
    });
    setConversations(updated);
    saveAiConversations(updated);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 text-ink">
      {/* Warning Banner */}
      <div className="bg-lime/40 border border-ink/20 rounded-sm p-4 sm:p-5 flex items-start gap-3">
        <CheckSquare
          className="h-5 w-5 text-ink shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div>
          <p className="font-display font-bold text-sm text-ink">
            Please review your case document carefully before approving it.
          </p>
          <p className="text-xs text-ink/75 mt-1">
            Approving finalizes your Case Document (keeping your original
            uploaded proofs separate) so it is ready to view in My Documents or
            share with an advocate.
          </p>
        </div>
      </div>

      {/* Full Document Preview */}
      <article className="bg-white border border-ink/15 rounded-sm p-6 sm:p-10 space-y-6">
        <div className="border-b border-ink/15 pb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-ink/55">
              Conversation ID: {activeConv.id} • {draft.category}
            </p>
            <h1 className="font-display font-bold text-xl sm:text-2xl text-ink mt-1">
              {draft.title}
            </h1>
          </div>
          <span
            className={`px-2.5 py-1 rounded-sm text-xs font-semibold ${
              isApproved
                ? "bg-lime text-ink"
                : "bg-ivory border border-ink/15 text-ink"
            }`}
          >
            {isApproved
              ? "User-Approved (Demo)"
              : "Pending User Approval"}
          </span>
        </div>

        <div className="space-y-4 text-sm text-ink/85 leading-relaxed">
          <div>
            <h2 className="font-display font-bold text-xs uppercase tracking-wider text-ink/55 mb-1">
              Parties Involved
            </h2>
            <p className="whitespace-pre-line">{draft.parties}</p>
          </div>
          <div>
            <h2 className="font-display font-bold text-xs uppercase tracking-wider text-ink/55 mb-1">
              Background &amp; Facts
            </h2>
            <p className="whitespace-pre-line">{draft.facts}</p>
          </div>
          <div>
            <h2 className="font-display font-bold text-xs uppercase tracking-wider text-ink/55 mb-1">
              Chronology &amp; Follow-up Details
            </h2>
            <p className="whitespace-pre-line">{draft.timeline}</p>
          </div>
          <div>
            <h2 className="font-display font-bold text-xs uppercase tracking-wider text-ink/55 mb-1">
              Supporting Proofs Referenced
            </h2>
            <p>
              {activeConv.files.length > 0
                ? activeConv.files
                    .map((f, idx) => `${idx + 1}. ${f}`)
                    .join(" • ")
                : "No supporting proofs attached."}
            </p>
          </div>
          <div>
            <h2 className="font-display font-bold text-xs uppercase tracking-wider text-ink/55 mb-1">
              Requested Resolution
            </h2>
            <p className="whitespace-pre-line">{draft.relief}</p>
          </div>
        </div>
      </article>

      {/* Approval Confirmation Box */}
      <section className="bg-white border border-ink/15 rounded-sm p-5 sm:p-6 space-y-4">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={confirmed}
            disabled={isApproved}
            onChange={(e) => {
              setConfirmed(e.target.checked);
              if (e.target.checked) setValidationError(null);
            }}
            className="mt-1 w-4 h-4 accent-cobalt"
          />
          <span className="text-sm text-ink">
            I confirm that I have reviewed this Case Document carefully and that
            the facts stated are accurate to the best of my knowledge.
          </span>
        </label>

        {validationError ? (
          <p role="alert" className="text-xs font-medium text-red-700">
            {validationError}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-ink/10">
          <Link
            href={draftHref}
            className="px-4 py-2.5 rounded-sm border border-ink/15 bg-white text-sm font-medium text-ink hover:border-cobalt"
          >
            Back &amp; Request Corrections
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={isApproved}
              onClick={handleRequestApproval}
              className="px-5 py-2.5 rounded-sm bg-cobalt text-white text-sm font-semibold hover:bg-cobalt/90 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {isApproved ? "Approved ✓" : "Approve and Confirm"}
            </button>

            {isApproved ? (
              <>
                <Link
                  href="/individual/documents"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-sm bg-ink text-ivory text-sm font-semibold hover:bg-ink/90"
                >
                  <FolderOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Go to My Documents</span>
                </Link>
                <Link
                  href="/individual/find-advocate"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm border border-ink/15 bg-ivory text-sm font-semibold text-ink hover:border-cobalt"
                >
                  <UserSearch className="h-4 w-4" aria-hidden="true" />
                  <span>Find an Advocate</span>
                </Link>
              </>
            ) : null}
          </div>
        </div>

        {isApproved ? (
          <p
            role="status"
            className="text-xs font-medium text-ink bg-lime/50 border border-ink/15 px-3 py-2.5 rounded-sm"
          >
            <strong>Frontend Demo:</strong> Case Document approved locally in
            this prototype session. Backend persistence to Supabase Storage / My
            Documents is not connected.
          </p>
        ) : null}
      </section>

      <ConfirmDialog
        open={confirmDialogOpen}
        onClose={() => setConfirmDialogOpen(false)}
        onConfirm={handleConfirmApproval}
        title="Confirm Final Document Approval"
        description="Approving marks this Case Document version as final in your demo session. You can still return to edit a new draft later if needed."
        confirmLabel="Approve Document"
        cancelLabel="Review Again"
      />
    </div>
  );
}

export default function FinalApprovalPage() {
  return (
    <React.Suspense
      fallback={
        <div className="p-6 text-sm text-ink/70">
          Loading Final Case Document Approval…
        </div>
      }
    >
      <FinalApprovalContent />
    </React.Suspense>
  );
}
