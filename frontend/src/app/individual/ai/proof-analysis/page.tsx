"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import {
  type AiConversation,
  loadAiConversations,
  resolveActiveConversation,
  saveAiConversations,
} from "@/features/individual/ai-workflow-store";
import { AiWorkflowStepper } from "@/features/individual/AiWorkflowStepper";

function ProofAnalysisContent() {
  const searchParams = useSearchParams();
  const paramConv = searchParams.get("conv");

  const [conversations, setConversations] = React.useState<AiConversation[]>(
    []
  );
  const [activeId, setActiveId] = React.useState<string>("conv-1");

  React.useEffect(() => {
    const loaded = loadAiConversations();
    const active = resolveActiveConversation(loaded, paramConv);
    setConversations(loaded);
    setActiveId(active.id);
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

  return (
    <div className="max-w-4xl mx-auto space-y-6 text-ink">
      <AiWorkflowStepper currentStep={3} convId={activeConv.id} />

      {/* Preliminary AI Analysis Notice */}
      <section className="bg-ink text-ivory rounded-sm p-4 sm:p-5 flex items-start gap-3">
        <Info
          className="h-5 w-5 text-lime shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="text-xs leading-relaxed text-ivory/85">
          <strong className="text-ivory">
            Preliminary AI Analysis Notice (Illustrative Demo):
          </strong>{" "}
          Live AI proof analysis is not connected in this frontend preview.
          Sample observations below demonstrate readability and relevance checks
          only—they do <strong>not</strong> establish document authenticity or
          legal evidentiary weight.
        </div>
      </section>

      {/* Proof Analysis Cards */}
      <div className="space-y-4">
        {activeConv.files.length === 0 ? (
          <article className="bg-white border border-ink/15 rounded-sm p-6 text-center space-y-3">
            <h1 className="font-display font-bold text-base text-ink">
              No Supporting Proofs Uploaded Yet
            </h1>
            <p className="text-xs text-ink/65 max-w-md mx-auto">
              You can upload supporting documents in Step 2 for preliminary
              analysis, or continue directly to draft your Case Document using
              your consultation statements.
            </p>
            <Link
              href={uploadHref}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm border border-ink/20 bg-ivory text-xs font-semibold text-ink hover:border-cobalt"
            >
              Upload Supporting Proofs
            </Link>
          </article>
        ) : (
          activeConv.files.map((fn, idx) => {
            const isPrimary = idx === 0;
            return (
              <article
                key={`${fn}-${idx}`}
                className="bg-white border border-ink/15 rounded-sm p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-ink/10 pb-4">
                  <div>
                    <h2 className="font-display font-bold text-base text-ink">
                      {fn}
                    </h2>
                    <p className="text-xs text-ink/60 mt-0.5">
                      Consultation: {activeConv.title} • Readability: Clear &amp;
                      Legible (Demo)
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-sm text-xs font-semibold ${
                      isPrimary
                        ? "bg-lime text-ink"
                        : "bg-cobalt/10 text-cobalt"
                    }`}
                  >
                    {isPrimary ? "Relevant (Demo)" : "Reviewed (Demo)"}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 rounded-sm bg-ivory/60 border border-ink/10 space-y-1">
                    <p className="font-semibold text-ink">AI Observations</p>
                    <p className="text-ink/75 leading-relaxed">
                      Illustrative finding: Document is legible and aligns with
                      the timeline and facts described in your AI Legal
                      Consultation.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-sm bg-ivory/60 border border-ink/10 space-y-1">
                    <p className="font-semibold text-ink">
                      Missing Info / Inconsistencies
                    </p>
                    <p className="text-ink/75 leading-relaxed">
                      No formatting issues flagged in demo preview. Keep the
                      original file available for advocate verification.
                    </p>
                  </div>
                </div>

                <p className="text-xs text-ink/75">
                  <strong>Recommended Next Action:</strong> Include in your Case
                  Document Draft and proceed when ready.
                </p>
              </article>
            );
          })
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={uploadHref}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm border border-ink/15 bg-white text-sm font-medium text-ink hover:border-ink/40"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Proof Upload</span>
        </Link>
        <Link
          href={draftHref}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-sm bg-cobalt text-white text-sm font-semibold hover:bg-cobalt/90"
        >
          <span>Continue to Draft Document</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export default function IndividualAiProofAnalysisPage() {
  return (
    <React.Suspense
      fallback={
        <div className="p-6 text-sm text-ink/70">
          Loading AI Proof Analysis…
        </div>
      }
    >
      <ProofAnalysisContent />
    </React.Suspense>
  );
}
