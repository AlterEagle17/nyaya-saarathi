"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  FileText,
  Paperclip,
  Scale,
  Send,
  Upload,
  X,
} from "lucide-react";
import {
  type AiConversation,
  formatCurrentTime,
  loadAiConversations,
  resolveActiveConversation,
  saveAiConversations,
} from "@/features/individual/ai-workflow-store";
import { AiWorkflowStepper } from "@/features/individual/AiWorkflowStepper";
import { GuidedIntakePanel } from "@/features/individual/GuidedIntakePanel";

function AiConsultationContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramConv = searchParams.get("conv");

  const [conversations, setConversations] = React.useState<AiConversation[]>(
    []
  );
  const [activeId, setActiveId] = React.useState<string>("conv-1");
  const [input, setInput] = React.useState("");
  const [pendingFiles, setPendingFiles] = React.useState<string[]>([]);
  const [isTyping, setIsTyping] = React.useState(false);

  const scrollRef = React.useRef<HTMLDivElement>(null);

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

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [activeConv?.messages.length, isTyping]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    setPendingFiles((prev) => [
      ...prev,
      ...files.map((f) => f.name).filter((name) => !prev.includes(name)),
    ]);
    e.target.value = "";
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConv || isTyping) return;
    const trimmed = input.trim();
    if (!trimmed && pendingFiles.length === 0) return;

    const userText =
      trimmed || `Attached ${pendingFiles.length} supporting document(s).`;
    const attached = [...pendingFiles];
    const nowTime = formatCurrentTime();

    const nextTitle =
      activeConv.title === "New Legal Consultation" && trimmed
        ? trimmed.slice(0, 46) + (trimmed.length > 46 ? "…" : "")
        : activeConv.title;

    const updatedWithUser = conversations.map((c) => {
      if (c.id !== activeConv.id) return c;
      const mergedFiles = Array.from(new Set([...c.files, ...attached]));
      return {
        ...c,
        title: nextTitle,
        timestamp: `Today · ${nowTime}`,
        files: mergedFiles,
        messages: [
          ...c.messages,
          {
            role: "user" as const,
            time: nowTime,
            text: userText,
            files: attached.length > 0 ? attached : undefined,
          },
        ],
      };
    });

    setConversations(updatedWithUser);
    saveAiConversations(updatedWithUser);
    setInput("");
    setPendingFiles([]);
    setIsTyping(true);

    const step = activeConv.followUpStep ?? 0;

    window.setTimeout(() => {
      const replyTime = formatCurrentTime();
      let aiReplyText = "";
      let nextStage = "Information Collection";
      let nextStep = step + 1;
      let kind: "ready_for_draft" | undefined;

      if (step === 0) {
        aiReplyText =
          "Thank you for sharing those details. To help structure your timeline, when did this issue occur, and have you sent any written notice, email, or complaint to the other party?";
      } else if (step === 1) {
        aiReplyText =
          "Got it. Do you have any supporting proofs (such as an invoice, agreement, receipt, or screenshots) to upload, and what exact resolution or relief are you seeking?";
      } else {
        nextStage = "Ready for Draft";
        nextStep = Math.max(step + 1, 3);
        kind = "ready_for_draft";
        aiReplyText =
          "Thank you—I have collected the key facts, dates, parties involved, and your requested resolution. You can now upload any remaining supporting proofs or proceed to review your AI Proof Analysis and Case Document Draft.";
      }

      setConversations((prev) => {
        const nextList = prev.map((c) => {
          if (c.id !== activeConv.id) return c;
          return {
            ...c,
            stage: c.approved ? "Approved" : nextStage,
            followUpStep: nextStep,
            messages: [
              ...c.messages,
              {
                role: "ai" as const,
                time: replyTime,
                text: aiReplyText,
                stage: nextStage,
                kind,
              },
            ],
          };
        });
        saveAiConversations(nextList);
        return nextList;
      });
      setIsTyping(false);
    }, 450);
  };

  if (!activeConv) return null;

  const convQuery = `?conv=${encodeURIComponent(activeConv.id)}`;
  const uploadHref = `/individual/ai/proof-upload${convQuery}`;
  const draftHref = `/individual/ai/document-draft${convQuery}`;
  const isReadyForDraft =
    activeConv.followUpStep >= 2 ||
    activeConv.stage === "Ready for Draft" ||
    activeConv.approved;

  return (
    <div className="flex-1 min-h-0 flex flex-col overflow-hidden text-ink">
      {/* Main Consultation Workspace (Full Width) */}
      <div className="flex-1 min-w-0 min-h-0 flex flex-col bg-ivory border border-ink/15 rounded-sm overflow-hidden">
        {/* Stepper */}
        <div className="p-3 bg-white border-b border-ink/10 shrink-0">
          <AiWorkflowStepper currentStep={1} convId={activeConv.id} />
        </div>

        {/* Custom/Predefined Guided Intake OR Legacy Chat Interface */}
        {activeConv.intakeMode === "custom" ||
        activeConv.intakeMode === "predefined" ? (
          <GuidedIntakePanel
            conv={activeConv}
            onSaveConv={(updated) => {
              const nextList = conversations.map((c) =>
                c.id === updated.id ? updated : c
              );
              setConversations(nextList);
              saveAiConversations(nextList);
            }}
            onContinueToProofs={(updated) => {
              const nextList = conversations.map((c) =>
                c.id === updated.id ? updated : c
              );
              setConversations(nextList);
              saveAiConversations(nextList);
              router.push(
                `/individual/ai/proof-upload?conv=${encodeURIComponent(updated.id)}`
              );
            }}
          />
        ) : (
          <>
            {/* Scrollable Chat Messages */}
            <div
              ref={scrollRef}
              className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 py-5"
            >
              <div className="max-w-3xl mx-auto space-y-5">
                {activeConv.messages.map((msg, idx) => {
                  if (msg.role === "user") {
                    return (
                      <div key={idx} className="flex items-start justify-end gap-3">
                        <div className="max-w-[85%] space-y-1.5 text-right">
                          <div className="flex items-center justify-end gap-2 text-[11px] text-ink/55">
                            <span>{msg.time}</span>
                            <span className="font-semibold text-ink">You</span>
                          </div>
                          <div className="inline-block text-left px-4 py-3 rounded-sm bg-ink text-ivory text-sm leading-relaxed whitespace-pre-line">
                            {msg.text}
                          </div>
                          {msg.files && msg.files.length > 0 ? (
                            <div className="flex flex-wrap justify-end gap-1.5">
                              {msg.files.map((fn) => (
                                <span
                                  key={fn}
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-white border border-ink/15 text-[11px] font-medium text-ink"
                                >
                                  <FileText
                                    className="h-3 w-3 text-cobalt"
                                    aria-hidden="true"
                                  />
                                  <span>{fn}</span>
                                </span>
                              ))}
                            </div>
                          ) : null}
                        </div>
                        <span className="w-7 h-7 rounded-sm bg-cobalt text-white font-display font-bold text-xs flex items-center justify-center shrink-0 mt-5">
                          A
                        </span>
                      </div>
                    );
                  }

                  return (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-sm bg-ink text-lime flex items-center justify-center shrink-0 mt-5">
                        <Scale className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="max-w-[88%] space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-ink/55">
                          <span className="font-semibold text-ink">
                            Nyaya Saarathi AI Assistant
                          </span>
                          {msg.stage ? (
                            <span className="px-1.5 py-0.5 rounded-sm bg-white border border-ink/15 text-[10px] font-medium text-ink/70">
                              {msg.stage}
                            </span>
                          ) : null}
                          <span>{msg.time}</span>
                        </div>
                        <div className="px-4 py-3 rounded-sm bg-white border border-ink/15 text-sm leading-relaxed text-ink whitespace-pre-line">
                          {msg.text}
                        </div>

                        {msg.kind === "ready_for_draft" ? (
                          <div className="p-3.5 rounded-sm bg-lime/35 border border-ink/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="text-xs text-ink">
                              <strong>Ready for next step:</strong> Upload supporting
                              proofs or generate your Case Document Draft.
                            </div>
                            <div className="flex flex-wrap gap-2 shrink-0">
                              <Link
                                href={uploadHref}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-ink/20 bg-white text-xs font-semibold text-ink hover:border-cobalt"
                              >
                                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Upload Proofs</span>
                              </Link>
                              <Link
                                href={draftHref}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-cobalt/90"
                              >
                                <span>Draft Case Document</span>
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  );
                })}

                {isTyping ? (
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-sm bg-ink text-lime flex items-center justify-center shrink-0">
                      <Scale className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="px-4 py-2.5 rounded-sm bg-white border border-ink/15 text-xs text-ink/60">
                      Nyaya Saarathi AI is reviewing your details…
                    </div>
                  </div>
                ) : null}
              </div>
            </div>

            {/* Anchored Bottom Input & Proof Upload Area */}
            <div className="p-3 sm:p-4 bg-white border-t border-ink/10 shrink-0">
              <div className="max-w-3xl mx-auto space-y-2">
                {pendingFiles.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {pendingFiles.map((fn) => (
                      <span
                        key={fn}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-ivory border border-ink/15 text-xs font-medium text-ink"
                      >
                        <FileText className="h-3 w-3 text-cobalt" aria-hidden="true" />
                        <span>{fn}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setPendingFiles((prev) => prev.filter((f) => f !== fn))
                          }
                          aria-label={`Remove ${fn}`}
                          className="text-ink/50 hover:text-ink cursor-pointer"
                        >
                          <X className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </span>
                    ))}
                  </div>
                ) : null}

                <form
                  onSubmit={handleSend}
                  className="flex items-end gap-2 bg-ivory/60 border border-ink/20 rounded-sm p-2 focus-within:border-cobalt focus-within:bg-white transition-colors"
                >
                  <label
                    htmlFor="chat-file-input"
                    title="Attach Supporting Proof"
                    className="w-9 h-9 rounded-sm border border-ink/15 bg-white flex items-center justify-center text-ink/70 hover:text-cobalt hover:border-cobalt cursor-pointer shrink-0"
                  >
                    <Paperclip className="h-4 w-4" aria-hidden="true" />
                    <input
                      id="chat-file-input"
                      type="file"
                      multiple
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                  <textarea
                    rows={2}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSend(e);
                      }
                    }}
                    placeholder="Describe your legal issue or answer the follow-up question..."
                    className="flex-1 min-h-[36px] resize-none bg-transparent text-sm text-ink placeholder:text-ink/45 focus:outline-none py-1.5 px-1 leading-relaxed max-h-28"
                  />
                  <button
                    type="submit"
                    disabled={
                      isTyping || (!input.trim() && pendingFiles.length === 0)
                    }
                    className="h-9 px-3.5 rounded-sm bg-cobalt text-white text-xs font-semibold flex items-center gap-1.5 hover:bg-cobalt/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0 cursor-pointer"
                  >
                    <span>Send</span>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </form>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink/55">
                  <span>Press Enter to send, Shift + Enter for a new line.</span>
                  {isReadyForDraft ? (
                    <Link
                      href={uploadHref}
                      className="font-medium text-cobalt hover:underline"
                    >
                      Continue to Upload Proofs →
                    </Link>
                  ) : null}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function IndividualAiConsultationPage() {
  return (
    <React.Suspense
      fallback={
        <div className="p-6 text-sm text-ink/70">
          Loading AI Legal Consultation…
        </div>
      }
    >
      <AiConsultationContent />
    </React.Suspense>
  );
}
