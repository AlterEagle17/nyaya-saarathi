"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Edit3,
  Info,
  Plus,
  X,
} from "lucide-react";
import {
  type AiAnalysisVerification,
  type AiConversation,
  type ExtractedFactItem,
  buildDraftFromConversation,
  loadAiConversations,
  resolveActiveConversation,
  saveAiConversations,
} from "@/features/individual/ai-workflow-store";
import { AiWorkflowStepper } from "@/features/individual/AiWorkflowStepper";

function deriveInitialVerification(conv: AiConversation): AiAnalysisVerification {
  if (conv.analysisVerification) return conv.analysisVerification;
  const draft = buildDraftFromConversation(conv);
  const facts: ExtractedFactItem[] = [
    {
      id: "fact-title",
      label: "Matter Subject",
      value: draft.title,
      status: "pending",
    },
    {
      id: "fact-cat",
      label: "Legal Category",
      value: draft.category,
      status: "pending",
    },
    {
      id: "fact-parties",
      label: "Parties Involved",
      value: draft.parties.replace(/\n/g, " · "),
      status: "pending",
    },
    {
      id: "fact-relief",
      label: "Requested Resolution",
      value: draft.relief,
      status: "pending",
    },
  ];
  return {
    facts,
    missingInfoNote: "",
    verifiedConfirmed: false,
  };
}

function ProofAnalysisContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramConv = searchParams.get("conv");

  const [conversations, setConversations] = React.useState<AiConversation[]>([]);
  const [activeId, setActiveId] = React.useState<string>("conv-1");
  const [verification, setVerification] = React.useState<AiAnalysisVerification>({
    facts: [],
    missingInfoNote: "",
    verifiedConfirmed: false,
  });
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [editValue, setEditValue] = React.useState("");
  const [newFactLabel, setNewFactLabel] = React.useState("");
  const [newFactValue, setNewFactValue] = React.useState("");
  const [validationError, setValidationError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const loaded = loadAiConversations();
    const active = resolveActiveConversation(loaded, paramConv);
    setConversations(loaded);
    setActiveId(active.id);
    setVerification(deriveInitialVerification(active));
    saveAiConversations(loaded);
  }, [paramConv]);

  const activeConv = React.useMemo(
    () => conversations.find((c) => c.id === activeId) ?? conversations[0],
    [conversations, activeId]
  );

  if (!activeConv) return null;

  const convQuery = `?conv=${encodeURIComponent(activeConv.id)}`;
  const uploadHref = `/individual/ai/proof-upload${convQuery}`;
  const draftHref = `/individual/ai/document-draft${convQuery}`;

  const persistVerification = (next: AiAnalysisVerification) => {
    setVerification(next);
    const updated = conversations.map((c) =>
      c.id === activeConv.id
        ? { ...c, analysisVerification: next, timestamp: "Just now" }
        : c
    );
    setConversations(updated);
    saveAiConversations(updated);
  };

  const setFactStatus = (id: string, status: ExtractedFactItem["status"]) => {
    persistVerification({
      ...verification,
      facts: verification.facts.map((f) => (f.id === id ? { ...f, status } : f)),
    });
  };

  const saveFactEdit = (id: string) => {
    const trimmed = editValue.trim();
    if (!trimmed) return;
    persistVerification({
      ...verification,
      facts: verification.facts.map((f) =>
        f.id === id ? { ...f, value: trimmed, status: "approved" } : f
      ),
    });
    setEditingId(null);
  };

  const handleAddFact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFactLabel.trim() || !newFactValue.trim()) return;
    const item: ExtractedFactItem = {
      id: `fact-${Date.now()}`,
      label: newFactLabel.trim(),
      value: newFactValue.trim(),
      status: "approved",
    };
    persistVerification({
      ...verification,
      facts: [...verification.facts, item],
    });
    setNewFactLabel("");
    setNewFactValue("");
  };

  const handleProceedToDraft = () => {
    if (!verification.verifiedConfirmed) {
      setValidationError(
        "Please confirm that you have reviewed the extracted facts before generating the Case Draft."
      );
      return;
    }
    setValidationError(null);
    router.push(draftHref);
  };

  const draftPreview = buildDraftFromConversation(activeConv);

  return (
    <div className="max-w-4xl mx-auto space-y-6 text-ink">
      <AiWorkflowStepper currentStep={3} convId={activeConv.id} />

      {/* Illustrative AI Analysis Notice */}
      <section className="bg-ink text-ivory rounded-sm p-4 sm:p-5 flex items-start gap-3">
        <Info className="h-5 w-5 text-lime shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-xs leading-relaxed text-ivory/85">
          <strong className="text-ivory">
            AI Case Analysis &amp; Verification (Illustrative Demo):
          </strong>{" "}
          Live LLM extraction and OCR are not connected in this frontend preview.
          Review, approve, edit, or reject extracted items below—AI suggestions do
          not become verified facts without your confirmation.
        </div>
      </section>

      {/* Section 1: Extracted Facts — Verify & Refine */}
      <section className="bg-white border border-ink/15 rounded-sm p-5 sm:p-6 space-y-5">
        <div className="border-b border-ink/10 pb-3">
          <h1 className="font-display font-bold text-lg text-ink">
            Verify &amp; Refine Extracted Facts
          </h1>
          <p className="text-xs text-ink/65 mt-0.5">
            Approve accurate facts, edit corrections, or reject items before
            generating your Case Document Draft.
          </p>
        </div>

        <div className="divide-y divide-ink/10">
          {verification.facts.map((fact) => (
            <div
              key={fact.id}
              className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-ink/60">
                    {fact.label}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-sm text-[10px] font-semibold ${
                      fact.status === "approved"
                        ? "bg-lime text-ink"
                        : fact.status === "rejected"
                        ? "bg-red-100 text-red-900"
                        : "bg-ivory border border-ink/15 text-ink/70"
                    }`}
                  >
                    {fact.status === "approved"
                      ? "User Verified"
                      : fact.status === "rejected"
                      ? "Rejected"
                      : "Pending Review"}
                  </span>
                </div>

                {editingId === fact.id ? (
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      className="flex-1 px-2.5 py-1.5 rounded-sm bg-ivory border border-cobalt text-xs text-ink"
                    />
                    <button
                      type="button"
                      onClick={() => saveFactEdit(fact.id)}
                      className="px-2.5 py-1.5 rounded-sm bg-cobalt text-white text-xs font-semibold cursor-pointer"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <p
                    className={`text-sm ${
                      fact.status === "rejected"
                        ? "line-through text-ink/45"
                        : "text-ink"
                    }`}
                  >
                    {fact.value}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setFactStatus(fact.id, "approved")}
                  aria-label={`Approve ${fact.label}`}
                  className="px-2.5 py-1.5 rounded-sm border border-ink/15 bg-ivory hover:border-cobalt text-xs font-medium text-ink inline-flex items-center gap-1 cursor-pointer"
                >
                  <Check className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
                  <span>Approve</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(fact.id);
                    setEditValue(fact.value);
                  }}
                  aria-label={`Edit ${fact.label}`}
                  className="p-1.5 rounded-sm border border-ink/15 bg-white hover:border-cobalt text-ink/70 cursor-pointer"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setFactStatus(fact.id, "rejected")}
                  aria-label={`Reject ${fact.label}`}
                  className="p-1.5 rounded-sm border border-ink/15 bg-white hover:border-red-500 text-red-700 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add Missing Detail */}
        <form
          onSubmit={handleAddFact}
          className="pt-3 border-t border-ink/10 grid grid-cols-1 sm:grid-cols-12 gap-2"
        >
          <input
            type="text"
            value={newFactLabel}
            onChange={(e) => setNewFactLabel(e.target.value)}
            placeholder="Detail label (e.g., Invoice No.)"
            className="sm:col-span-4 px-3 py-2 rounded-sm bg-ivory border border-ink/20 text-xs text-ink"
          />
          <input
            type="text"
            value={newFactValue}
            onChange={(e) => setNewFactValue(e.target.value)}
            placeholder="Add missing fact or detail..."
            className="sm:col-span-6 px-3 py-2 rounded-sm bg-ivory border border-ink/20 text-xs text-ink"
          />
          <button
            type="submit"
            className="sm:col-span-2 px-3 py-2 rounded-sm bg-ink text-ivory text-xs font-semibold inline-flex items-center justify-center gap-1 hover:bg-cobalt cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add</span>
          </button>
        </form>
      </section>

      {/* Section 2: Chronology & Supporting Documents */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white border border-ink/15 rounded-sm p-5 space-y-3">
          <h2 className="font-display font-bold text-sm text-ink">
            Chronological Timeline
          </h2>
          <p className="text-xs text-ink/75 whitespace-pre-line leading-relaxed">
            {draftPreview.timeline}
          </p>
        </div>

        <div className="bg-white border border-ink/15 rounded-sm p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-sm text-ink">
              Supporting Documents ({activeConv.files.length})
            </h2>
            <Link
              href={uploadHref}
              className="text-xs font-semibold text-cobalt hover:underline"
            >
              Manage Proofs
            </Link>
          </div>
          {activeConv.files.length === 0 ? (
            <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 p-3 rounded-sm flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                No supporting documents attached yet. You can upload proofs or
                continue with your statements.
              </span>
            </p>
          ) : (
            <ul className="space-y-1.5 text-xs text-ink/80">
              {activeConv.files.map((fn) => (
                <li
                  key={fn}
                  className="px-2.5 py-1.5 rounded-sm bg-ivory border border-ink/10 flex items-center justify-between"
                >
                  <span className="truncate">{fn}</span>
                  <span className="text-[10px] font-semibold text-cobalt shrink-0">
                    Attached (Demo)
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Verification Confirmation & Navigation */}
      <section className="bg-white border border-ink/15 rounded-sm p-5 space-y-4">
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={verification.verifiedConfirmed}
            onChange={(e) => {
              setValidationError(null);
              persistVerification({
                ...verification,
                verifiedConfirmed: e.target.checked,
              });
            }}
            className="mt-0.5 w-4 h-4 rounded-sm border-ink/30 text-cobalt"
          />
          <span className="text-xs text-ink leading-relaxed">
            I confirm that I have reviewed the extracted facts above and verified
            my case details before generating the structured Case Draft.
          </span>
        </label>

        {validationError ? (
          <p className="text-xs font-medium text-cobalt">{validationError}</p>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-ink/10">
          <Link
            href={uploadHref}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-cobalt"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Supporting Proofs</span>
          </Link>

          <button
            type="button"
            onClick={handleProceedToDraft}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-ink transition-colors cursor-pointer"
          >
            <span>Generate Case Draft</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}

export default function IndividualAiProofAnalysisPage() {
  return (
    <React.Suspense
      fallback={
        <div className="max-w-4xl mx-auto p-6 text-xs text-ink/60">
          Loading AI case analysis...
        </div>
      }
    >
      <ProofAnalysisContent />
    </React.Suspense>
  );
}
