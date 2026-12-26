"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileEdit,
  FileText,
  HelpCircle,
  Info,
  PlusCircle,
  Scale,
  Upload,
} from "lucide-react";
import {
  type AiConversation,
  createNewAiConversation,
  loadAiConversations,
  saveAiConversations,
  setActiveConversationId,
} from "@/features/individual/ai-workflow-store";

const WORKFLOW_STEPS = [
  {
    step: "Step 1",
    title: "Describe Your Issue",
    desc: "Explain what happened in your own words without needing legal terminology.",
    href: "/individual/ai/consultation",
    icon: FileEdit,
    badgeClass: "bg-cobalt/10 text-cobalt",
  },
  {
    step: "Step 2",
    title: "AI Follow-up Questions",
    desc: "Answer targeted questions on dates, parties involved, and prior communication.",
    href: "/individual/ai/consultation",
    icon: HelpCircle,
    badgeClass: "bg-cobalt/10 text-cobalt",
  },
  {
    step: "Step 3",
    title: "Supporting Proof Upload",
    desc: "Attach invoices, contracts, job sheets, or screenshots for preliminary check.",
    href: "/individual/ai/proof-upload",
    icon: Upload,
    badgeClass: "bg-cobalt/10 text-cobalt",
  },
  {
    step: "Step 4",
    title: "AI Proof Analysis",
    desc: "Review preliminary readability and relevance findings for your uploaded proofs.",
    href: "/individual/ai/proof-analysis",
    icon: ClipboardCheck,
    badgeClass: "bg-cobalt/10 text-cobalt",
  },
  {
    step: "Step 5",
    title: "Case Document Draft",
    desc: "Inspect and edit the structured summary of facts, dates, and relief sought.",
    href: "/individual/ai/document-draft",
    icon: FileText,
    badgeClass: "bg-cobalt/10 text-cobalt",
  },
  {
    step: "Step 6",
    title: "Final Approval",
    desc: "Approve and save your Case Document to My Documents, then find an advocate.",
    href: "/individual/ai/final-approval",
    icon: CheckCircle2,
    badgeClass: "bg-lime text-ink",
  },
];

export default function IndividualAiAssistantPage() {
  const router = useRouter();
  const [conversations, setConversations] = React.useState<AiConversation[]>([]);

  React.useEffect(() => {
    setConversations(loadAiConversations());
  }, []);

  const handleStartNewRequest = () => {
    const current = loadAiConversations();
    const fresh = createNewAiConversation();
    const updated = [fresh, ...current];
    saveAiConversations(updated);
    setActiveConversationId(fresh.id);
    router.push(`/individual/ai/consultation?conv=${encodeURIComponent(fresh.id)}`);
  };

  return (
    <div className="space-y-8 text-ink">
      {/* Start New Case Preparation Banner */}
      <section className="bg-ink text-ivory rounded-sm p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-white/10 text-lime text-xs font-semibold">
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Guided AI Case Preparation</span>
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
            Prepare your legal case step by step in plain language.
          </h1>
          <p className="text-sm text-ivory/75 leading-relaxed">
            Describe what happened, answer a few contextual follow-up questions,
            upload supporting proofs, and generate a structured Case Document
            ready for advocate review.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
          <button
            type="button"
            onClick={handleStartNewRequest}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-cobalt text-white text-sm font-semibold hover:bg-cobalt/90 transition-colors cursor-pointer"
          >
            <PlusCircle className="h-4 w-4" aria-hidden="true" />
            <span>Start New Legal Request</span>
          </button>
          <Link
            href="/individual/ai/final-approval?conv=conv-1"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm border border-white/20 bg-white/5 text-ivory text-xs font-medium hover:bg-white/10 transition-colors"
          >
            <span>Resume Case 001 Draft</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 6-Step Preparation Workflow */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display font-bold text-lg text-ink">
            Case Preparation Workflow
          </h2>
          <p className="text-xs text-ink/65 mt-0.5">
            Complete these steps to create an approved Case Document before
            contacting an advocate.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WORKFLOW_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.step}
                href={item.href}
                className="bg-white border border-ink/15 hover:border-cobalt rounded-sm p-5 space-y-2.5 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`px-2 py-0.5 rounded-sm text-[11px] font-semibold ${item.badgeClass}`}
                  >
                    {item.step}
                  </span>
                  <Icon
                    className="h-[18px] w-[18px] text-ink/50"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display font-bold text-sm text-ink">
                  {item.title}
                </h3>
                <p className="text-xs text-ink/65 leading-relaxed">
                  {item.desc}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Active & Recent AI Case Preparations */}
      <section className="bg-white border border-ink/15 rounded-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-ink/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="font-display font-bold text-base text-ink">
              Your AI Case Preparations
            </h2>
            <p className="text-xs text-ink/60">
              Continue an in-progress draft or review completed case documents
              (Illustrative Demo Data).
            </p>
          </div>
          <Link
            href="/individual/documents"
            className="text-xs font-semibold text-cobalt hover:underline"
          >
            Open My Documents
          </Link>
        </div>

        <div className="divide-y divide-ink/10">
          {conversations.map((conv) => {
            const isApproved = Boolean(conv.approved || conv.stage === "Approved");
            return (
              <div
                key={conv.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display font-bold text-sm text-ink">
                      {conv.title}
                    </h3>
                    <span
                      className={`px-2 py-0.5 rounded-sm text-[11px] font-semibold ${
                        isApproved
                          ? "bg-lime text-ink"
                          : "bg-cobalt/10 text-cobalt"
                      }`}
                    >
                      {conv.stage}
                    </span>
                  </div>
                  <p className="text-xs text-ink/65">
                    {conv.files.length} proof(s) attached • {conv.timestamp}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {isApproved ? (
                    <>
                      <Link
                        href="/individual/documents"
                        className="px-3.5 py-2 rounded-sm border border-ink/15 bg-white text-xs font-medium text-ink hover:border-cobalt"
                      >
                        Open Folder
                      </Link>
                      <Link
                        href="/individual/find-advocate"
                        className="px-3.5 py-2 rounded-sm border border-ink/15 bg-ivory text-xs font-medium text-ink hover:border-cobalt"
                      >
                        Find an Advocate
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link
                        href={`/individual/ai/consultation?conv=${encodeURIComponent(
                          conv.id
                        )}`}
                        className="px-3.5 py-2 rounded-sm border border-ink/15 bg-white text-xs font-medium text-ink hover:border-cobalt"
                      >
                        Continue Consultation
                      </Link>
                      <Link
                        href={`/individual/ai/document-draft?conv=${encodeURIComponent(
                          conv.id
                        )}`}
                        className="px-3.5 py-2 rounded-sm border border-ink/15 bg-ivory text-xs font-medium text-ink hover:border-cobalt"
                      >
                        Review Draft
                      </Link>
                      <Link
                        href={`/individual/ai/final-approval?conv=${encodeURIComponent(
                          conv.id
                        )}`}
                        className="px-3.5 py-2 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-cobalt/90"
                      >
                        Final Approval
                      </Link>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* AI Preparation Notice */}
      <div className="bg-ivory border border-ink/15 rounded-sm p-4 flex items-start gap-3">
        <Info
          className="h-[18px] w-[18px] text-cobalt shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p className="text-xs text-ink/75 leading-relaxed">
          <strong>Preparation Aid Only:</strong> Nyaya Saarathi AI helps
          organize facts and check uploaded documents for preliminary relevance
          and readability. It does not provide legal advice, authenticate
          documents, or establish forgery.
        </p>
      </div>
    </div>
  );
}
