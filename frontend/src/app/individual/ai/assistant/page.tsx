"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ChevronRight,
  ClipboardList,
  FileEdit,
  Info,
} from "lucide-react";
import {
  type AiConversation,
  createNewAiConversation,
  getConversationResumeHref,
  loadAiConversations,
  saveAiConversations,
  setActiveConversationId,
} from "@/features/individual/ai-workflow-store";
import { PREDEFINED_CATEGORIES } from "@/features/individual/predefined-questionnaires";

export default function IndividualAiAssistantPage() {
  const router = useRouter();
  const [conversations, setConversations] = React.useState<AiConversation[]>([]);
  const [selectedCategory, setSelectedCategory] = React.useState<string>(
    PREDEFINED_CATEGORIES[0]?.label ?? "Payment and Financial Disputes"
  );

  React.useEffect(() => {
    setConversations(loadAiConversations());
  }, []);

  const recentConversations = React.useMemo(
    () => conversations.slice(0, 5),
    [conversations]
  );

  const handleStartCustomCase = () => {
    const current = loadAiConversations();
    const fresh = createNewAiConversation({
      intakeMode: "custom",
      title: "New Custom Legal Case",
    });
    saveAiConversations([fresh, ...current]);
    setActiveConversationId(fresh.id);
    router.push(`/individual/ai/consultation?conv=${encodeURIComponent(fresh.id)}`);
  };

  const handleStartPredefinedCase = (categoryLabel: string) => {
    const current = loadAiConversations();
    const fresh = createNewAiConversation({
      intakeMode: "predefined",
      intakeCategory: categoryLabel,
      title: `${categoryLabel} Case`,
    });
    saveAiConversations([fresh, ...current]);
    setActiveConversationId(fresh.id);
    router.push(`/individual/ai/consultation?conv=${encodeURIComponent(fresh.id)}`);
  };

  return (
    <div className="w-full flex flex-col gap-3 text-ink lg:flex-1 lg:min-h-0">
      {/* Compact Header */}
      <section className="shrink-0 space-y-0.5 pb-2 border-b border-ink/15">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-cobalt">
          AI Legal Assistant • Step 1
        </p>
        <h1 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-ink">
          Choose How to Prepare Your Case
        </h1>
        <p className="text-xs sm:text-sm text-ink/70 max-w-3xl">
          Start with a free-form Custom Case description or answer a guided
          category-specific questionnaire, or resume a recent conversation.
        </p>
      </section>

      {/* Two-Column Dashboard Layout: 65% Left / 35% Right */}
      <div className="grid grid-cols-1 lg:grid-cols-[13fr_7fr] gap-3.5 min-h-0 flex-1 items-stretch">
        {/* Left Section (65%): Custom Case & Predefined Case side by side */}
        <section
          aria-label="Case Creation Methods"
          className="grid grid-cols-1 md:grid-cols-2 gap-3.5 min-h-0 items-stretch"
        >
          {/* Option A — Custom Case */}
          <article className="bg-white border border-ink/15 rounded-sm p-3.5 flex flex-col justify-between gap-2.5 h-full">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="w-8 h-8 rounded-sm bg-cobalt/10 text-cobalt flex items-center justify-center">
                  <FileEdit className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="px-2 py-0.5 rounded-sm bg-ivory border border-ink/15 text-[11px] font-semibold text-ink">
                  Option A · Free-Form
                </span>
              </div>

              <div className="space-y-1">
                <h2 className="font-display font-bold text-base sm:text-lg text-ink">
                  Custom Case
                </h2>
                <p className="text-xs text-ink/70 leading-relaxed">
                  Best if you want to explain your legal issue in your own words
                  with custom dates, parties, and supporting documents.
                </p>
              </div>

              <ul className="pt-2 border-t border-ink/10 space-y-1 text-xs text-ink/75">
                <li>• Case title &amp; legal category selection</li>
                <li>• Detailed incident description in plain language</li>
                <li>• Relevant dates, parties involved, &amp; proof upload</li>
              </ul>
            </div>

            <button
              type="button"
              onClick={handleStartCustomCase}
              className="w-full h-9 shrink-0 inline-flex items-center justify-center gap-2 px-4 rounded-sm bg-cobalt text-white text-xs sm:text-sm font-semibold hover:bg-ink transition-colors cursor-pointer"
            >
              <span>Start Custom Case</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </article>

          {/* Option B — Predefined Case */}
          <article className="bg-white border border-ink/15 rounded-sm p-3.5 flex flex-col justify-between gap-2.5 h-full">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="w-8 h-8 rounded-sm bg-lime text-ink flex items-center justify-center">
                  <ClipboardList className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="px-2 py-0.5 rounded-sm bg-lime text-ink text-[11px] font-semibold">
                  Option B · Guided
                </span>
              </div>

              <div className="space-y-1">
                <h2 className="font-display font-bold text-base sm:text-lg text-ink">
                  Predefined Case
                </h2>
                <p className="text-xs text-ink/70 leading-relaxed">
                  Select a legal category to answer step-by-step guided questions
                  tailored to your situation.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-0.5">
                {PREDEFINED_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat.label;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.label)}
                      aria-pressed={active}
                      className={`px-2 py-1.5 rounded-sm border text-left text-[11px] font-medium leading-tight transition-colors cursor-pointer ${
                        active
                          ? "bg-ink text-ivory border-ink"
                          : "bg-ivory/60 text-ink border-ink/15 hover:border-cobalt"
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleStartPredefinedCase(selectedCategory)}
              className="w-full h-9 shrink-0 inline-flex items-center justify-center gap-2 px-4 rounded-sm bg-ink text-ivory text-xs sm:text-sm font-semibold hover:bg-cobalt transition-colors cursor-pointer"
            >
              <span>Start Guided Questionnaire</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </article>
        </section>

        {/* Right Section (35%): Recent Conversations Panel (Latest 5, no scroll) */}
        <aside
          aria-label="Recent Conversations"
          className="bg-white border border-ink/15 rounded-sm flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-ink/10 bg-ivory/50">
              <h2 className="font-display font-bold text-sm text-ink">
                Recent Conversations
              </h2>
              <Link
                href="/individual/ai/history"
                className="text-xs font-semibold text-cobalt hover:underline"
              >
                Show All
              </Link>
            </div>

            {recentConversations.length === 0 ? (
              <div className="px-4 py-8 text-center">
                <p className="text-xs text-ink/65">
                  No recent conversations yet. Start by creating your first legal
                  case.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-ink/10">
                {recentConversations.map((item) => {
                  const title = item.draft?.title || item.title;
                  const caseType =
                    item.intakeMode === "predefined"
                      ? "Predefined"
                      : item.intakeMode === "custom"
                      ? "Custom"
                      : "Consultation";

                  return (
                    <li key={item.id}>
                      <Link
                        href={getConversationResumeHref(item)}
                        onClick={() => setActiveConversationId(item.id)}
                        className="px-3.5 py-2.5 flex items-center justify-between gap-2.5 hover:bg-ivory/60 transition-colors group"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-ink truncate group-hover:text-cobalt transition-colors">
                            {title}
                          </p>
                          <p className="mt-0.5 text-[11px] text-ink/60 truncate">
                            {caseType} • {item.timestamp}
                          </p>
                        </div>
                        <ChevronRight
                          className="h-4 w-4 shrink-0 text-ink/40 group-hover:text-cobalt transition-colors"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </aside>
      </div>

      {/* Compact Informational Notice */}
      <div className="shrink-0 flex items-center gap-2 text-[11px] text-ink/65">
        <Info className="h-3.5 w-3.5 text-ink/50 shrink-0" aria-hidden="true" />
        <p>
          <strong>Important:</strong> Nyaya Saarathi organizes your facts into a
          structured Case Document. It does not provide legal advice or replace
          a qualified advocate.
        </p>
      </div>
    </div>
  );
}
