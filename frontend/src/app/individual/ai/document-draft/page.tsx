"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Info } from "lucide-react";
import {
  type AiConversation,
  buildDraftFromConversation,
  loadAiConversations,
  resolveActiveConversation,
  saveAiConversations,
} from "@/features/individual/ai-workflow-store";
import { AiWorkflowStepper } from "@/features/individual/AiWorkflowStepper";

function DocumentDraftContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramConv = searchParams.get("conv");

  const [conversations, setConversations] = React.useState<AiConversation[]>(
    []
  );
  const [activeId, setActiveId] = React.useState<string>("conv-1");
  const [title, setTitle] = React.useState("");
  const [category, setCategory] = React.useState("");
  const [parties, setParties] = React.useState("");
  const [facts, setFacts] = React.useState("");
  const [timeline, setTimeline] = React.useState("");
  const [relief, setRelief] = React.useState("");
  const [savedFlag, setSavedFlag] = React.useState(false);

  React.useEffect(() => {
    const loaded = loadAiConversations();
    const active = resolveActiveConversation(loaded, paramConv);
    setConversations(loaded);
    setActiveId(active.id);
    saveAiConversations(loaded);

    const draft = buildDraftFromConversation(active);
    setTitle(draft.title);
    setCategory(draft.category);
    setParties(draft.parties);
    setFacts(draft.facts);
    setTimeline(draft.timeline);
    setRelief(draft.relief);
  }, [paramConv]);

  const activeConv = React.useMemo(
    () => conversations.find((c) => c.id === activeId) ?? conversations[0],
    [conversations, activeId]
  );

  if (!activeConv) return null;

  const userMsgs = activeConv.messages.filter((m) => m.role === "user");
  const hasIntakeData =
    userMsgs.length > 0 ||
    Boolean(activeConv.customIntake?.description?.trim()) ||
    Boolean(
      activeConv.questionnaireAnswers &&
        Object.keys(activeConv.questionnaireAnswers).length > 0
    );
  const convQuery = `?conv=${encodeURIComponent(activeConv.id)}`;
  const consultationHref = `/individual/ai/consultation${convQuery}`;
  const approvalHref = `/individual/ai/final-approval${convQuery}`;

  if (!hasIntakeData) {
    return (
      <div className="max-w-3xl mx-auto space-y-6 text-ink">
        <AiWorkflowStepper currentStep={4} convId={activeConv.id} />
        <div className="bg-white border border-ink/15 rounded-sm p-6 sm:p-8 space-y-4">
          <div className="flex items-start gap-3">
            <span className="w-9 h-9 rounded-sm bg-lime text-ink flex items-center justify-center shrink-0">
              <Info className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="font-display font-bold text-lg text-ink">
                More Information Needed Before Drafting
              </h1>
              <p className="text-sm text-ink/75 mt-1 leading-relaxed">
                A structured Case Document Draft can only be generated after you
                describe your legal issue and answer the AI follow-up questions
                in the Legal Consultation.
              </p>
            </div>
          </div>
          <div className="pt-2">
            <Link
              href={consultationHref}
              className="inline-flex px-4 py-2 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-cobalt/90"
            >
              Go to Legal Consultation
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const persistDraft = () => {
    const nextTitle = title.trim() || activeConv.title;
    const updated = conversations.map((c) => {
      if (c.id !== activeConv.id) return c;
      return {
        ...c,
        title: nextTitle,
        stage: c.approved ? "Approved" : "Case Document Draft",
        draft: {
          title: nextTitle,
          category: category || "Civil / Legal Preparation",
          parties,
          facts,
          timeline,
          relief,
        },
      };
    });
    setConversations(updated);
    saveAiConversations(updated);
  };

  const handleSave = () => {
    persistDraft();
    setSavedFlag(true);
    window.setTimeout(() => setSavedFlag(false), 1800);
  };

  const handleProceed = () => {
    persistDraft();
    router.push(approvalHref);
  };

  return (
    <div className="space-y-6 text-ink">
      <AiWorkflowStepper currentStep={4} convId={activeConv.id} />

      {/* Top Action Bar */}
      <div className="bg-white border border-ink/15 rounded-sm px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="px-2 py-0.5 rounded-sm bg-lime text-ink text-xs font-semibold">
            Draft v1
          </span>
          <span className="text-xs text-ink/65">
            Generated from {userMsgs.length} supplied statement(s) and{" "}
            {activeConv.files.length} attached proof(s)
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={consultationHref}
            className="px-3 py-1.5 rounded-sm border border-ink/15 bg-ivory text-xs font-medium text-ink hover:border-cobalt"
          >
            Back to Consultation
          </Link>
          <button
            type="button"
            onClick={handleSave}
            className="px-3 py-1.5 rounded-sm border border-ink/15 bg-white text-xs font-semibold text-ink hover:border-cobalt cursor-pointer"
          >
            {savedFlag ? "Saved ✓" : "Save Draft"}
          </button>
          <button
            type="button"
            onClick={handleProceed}
            className="px-4 py-1.5 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-cobalt/90 cursor-pointer"
          >
            Proceed to Final Approval
          </button>
        </div>
      </div>

      {/* Document Editor & Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-ink/15 rounded-sm p-6 sm:p-8 space-y-6">
          <div className="border-b border-ink/10 pb-4 space-y-2">
            <label
              htmlFor="draft-title"
              className="block text-[11px] font-semibold uppercase tracking-wider text-ink/50"
            >
              Case Title
            </label>
            <input
              id="draft-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full font-display font-bold text-xl text-ink border-b border-transparent focus:border-cobalt focus:outline-none pb-1"
            />
            <p className="text-xs text-ink/60">
              Matter Category: <strong>{category}</strong> • Conversation ID:{" "}
              <span className="tabular-nums">{activeConv.id}</span>
            </p>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="draft-parties"
              className="block text-xs font-semibold uppercase tracking-wider text-ink/60"
            >
              Parties Involved
            </label>
            <textarea
              id="draft-parties"
              rows={2}
              value={parties}
              onChange={(e) => setParties(e.target.value)}
              className="w-full p-3 rounded-sm bg-ivory/40 border border-ink/15 text-sm text-ink focus:outline-none focus:border-cobalt focus:bg-white"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="draft-facts"
              className="block text-xs font-semibold uppercase tracking-wider text-ink/60"
            >
              Background &amp; Facts Provided
            </label>
            <textarea
              id="draft-facts"
              rows={4}
              value={facts}
              onChange={(e) => setFacts(e.target.value)}
              className="w-full p-3 rounded-sm bg-ivory/40 border border-ink/15 text-sm text-ink leading-relaxed focus:outline-none focus:border-cobalt focus:bg-white"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="draft-timeline"
              className="block text-xs font-semibold uppercase tracking-wider text-ink/60"
            >
              Chronology &amp; Follow-up Details
            </label>
            <textarea
              id="draft-timeline"
              rows={3}
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className="w-full p-3 rounded-sm bg-ivory/40 border border-ink/15 text-sm text-ink leading-relaxed focus:outline-none focus:border-cobalt focus:bg-white"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="draft-relief"
              className="block text-xs font-semibold uppercase tracking-wider text-ink/60"
            >
              Requested Resolution / Relief
            </label>
            <textarea
              id="draft-relief"
              rows={2}
              value={relief}
              onChange={(e) => setRelief(e.target.value)}
              className="w-full p-3 rounded-sm bg-ivory/40 border border-ink/15 text-sm text-ink focus:outline-none focus:border-cobalt focus:bg-white"
            />
          </div>
        </div>

        {/* Right Sidebar: Case Summary & Evidence References */}
        <aside className="space-y-4">
          <div className="bg-white border border-ink/15 rounded-sm p-5 space-y-3">
            <h2 className="font-display font-bold text-sm text-ink">
              Case Summary
            </h2>
            <div className="p-3 rounded-sm bg-ivory border border-ink/15 text-xs text-ink/80 leading-relaxed space-y-1.5">
              <p>
                Prepared from your initial issue description and follow-up
                responses. Review and edit any section on the left before Final
                Approval. This draft is not legally verified until reviewed by
                an advocate.
              </p>
            </div>
          </div>

          <div className="bg-white border border-ink/15 rounded-sm p-5 space-y-3">
            <h2 className="font-display font-bold text-sm text-ink">
              Supporting Evidence References
            </h2>
            <ul className="space-y-2 text-xs">
              {activeConv.files.length > 0 ? (
                activeConv.files.map((fn) => (
                  <li
                    key={fn}
                    className="p-2.5 rounded-sm bg-ivory/60 border border-ink/10 flex justify-between gap-2"
                  >
                    <span className="truncate">{fn}</span>
                    <span className="text-cobalt font-medium shrink-0">
                      Attached
                    </span>
                  </li>
                ))
              ) : (
                <li className="p-2.5 rounded-sm bg-ivory/60 border border-ink/10 text-ink/60">
                  No supporting documents attached yet.
                </li>
              )}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function IndividualAiDocumentDraftPage() {
  return (
    <React.Suspense
      fallback={
        <div className="p-6 text-sm text-ink/70">
          Loading AI Case Document Draft…
        </div>
      }
    >
      <DocumentDraftContent />
    </React.Suspense>
  );
}
