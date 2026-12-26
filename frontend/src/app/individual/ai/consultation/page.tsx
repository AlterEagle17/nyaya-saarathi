"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  MoreVertical,
  Paperclip,
  Pin,
  PinOff,
  Plus,
  Scale,
  Send,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import {
  type AiConversation,
  createNewAiConversation,
  formatCurrentTime,
  loadAiConversations,
  resolveActiveConversation,
  saveAiConversations,
  setActiveConversationId,
} from "@/features/individual/ai-workflow-store";
import { AiWorkflowStepper } from "@/features/individual/AiWorkflowStepper";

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
  const [historyOpen, setHistoryOpen] = React.useState(true);
  const [mobileHistoryOpen, setMobileHistoryOpen] = React.useState(false);
  const [openMenuConvId, setOpenMenuConvId] = React.useState<string | null>(
    null
  );
  const [deleteTarget, setDeleteTarget] = React.useState<AiConversation | null>(
    null
  );

  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const loaded = loadAiConversations();
    const active = resolveActiveConversation(loaded, paramConv);
    setConversations(loaded);
    setActiveId(active.id);
    saveAiConversations(loaded);
  }, [paramConv]);

  React.useEffect(() => {
    const handleOutsideClick = () => setOpenMenuConvId(null);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenuConvId(null);
    };
    document.addEventListener("click", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("click", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const activeConv = React.useMemo(
    () => conversations.find((c) => c.id === activeId) ?? conversations[0],
    [conversations, activeId]
  );

  const pinnedConversations = React.useMemo(
    () => conversations.filter((c) => Boolean(c.pinned)),
    [conversations]
  );

  const unpinnedConversations = React.useMemo(
    () => conversations.filter((c) => !c.pinned),
    [conversations]
  );

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [activeConv?.messages.length, isTyping]);

  const handleSelectConversation = (id: string) => {
    setActiveId(id);
    setActiveConversationId(id);
    setOpenMenuConvId(null);
    setMobileHistoryOpen(false);
    router.replace(`/individual/ai/consultation?conv=${encodeURIComponent(id)}`);
  };

  const handleNewConversation = () => {
    const fresh = createNewAiConversation();
    const updated = [fresh, ...conversations];
    setConversations(updated);
    setActiveId(fresh.id);
    setActiveConversationId(fresh.id);
    saveAiConversations(updated);
    setOpenMenuConvId(null);
    setMobileHistoryOpen(false);
    router.replace(
      `/individual/ai/consultation?conv=${encodeURIComponent(fresh.id)}`
    );
  };

  const handleTogglePin = (id: string) => {
    const updated = conversations.map((c) =>
      c.id === id ? { ...c, pinned: !c.pinned } : c
    );
    setConversations(updated);
    saveAiConversations(updated);
    setOpenMenuConvId(null);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const targetId = deleteTarget.id;
    const remaining = conversations.filter((c) => c.id !== targetId);

    if (remaining.length === 0) {
      const fresh = createNewAiConversation();
      const nextList = [fresh];
      setConversations(nextList);
      setActiveId(fresh.id);
      setActiveConversationId(fresh.id);
      saveAiConversations(nextList);
      router.replace(
        `/individual/ai/consultation?conv=${encodeURIComponent(fresh.id)}`
      );
    } else {
      setConversations(remaining);
      saveAiConversations(remaining);
      if (targetId === activeConv?.id) {
        const nextActive =
          remaining.find((c) => c.pinned) ?? remaining[0];
        if (nextActive) {
          setActiveId(nextActive.id);
          setActiveConversationId(nextActive.id);
          router.replace(
            `/individual/ai/consultation?conv=${encodeURIComponent(
              nextActive.id
            )}`
          );
        }
      }
    }
    setDeleteTarget(null);
    setOpenMenuConvId(null);
  };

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

  const renderConversationItem = (conv: AiConversation) => {
    const isSelected = conv.id === activeConv.id;
    const isMenuOpen = openMenuConvId === conv.id;

    return (
      <div
        key={conv.id}
        className={`relative rounded-sm border transition-colors ${
          isSelected
            ? "bg-cobalt/5 border-cobalt/40"
            : "bg-white border-transparent hover:bg-ivory"
        }`}
      >
        <div className="flex items-start justify-between gap-1.5 p-2.5">
          <button
            type="button"
            onClick={() => handleSelectConversation(conv.id)}
            className="flex-1 min-w-0 text-left cursor-pointer"
          >
            <div className="flex items-center gap-1.5 min-w-0">
              {conv.pinned ? (
                <Pin
                  className="h-3 w-3 text-cobalt shrink-0"
                  aria-label="Pinned"
                />
              ) : null}
              <p className="font-display font-semibold text-xs text-ink truncate">
                {conv.title}
              </p>
            </div>
            <div className="flex items-center justify-between gap-2 mt-1 text-[11px] text-ink/55">
              <span className="truncate">{conv.timestamp}</span>
              <span className="px-1.5 py-0.5 rounded-sm bg-ivory border border-ink/10 text-[10px] font-medium text-ink/75 shrink-0">
                {conv.stage}
              </span>
            </div>
          </button>

          <button
            type="button"
            aria-label={`Actions for ${conv.title}`}
            aria-expanded={isMenuOpen}
            onClick={(e) => {
              e.stopPropagation();
              setOpenMenuConvId((prev) => (prev === conv.id ? null : conv.id));
            }}
            className="w-6 h-6 rounded-sm flex items-center justify-center text-ink/55 hover:text-ink hover:bg-ink/5 shrink-0 cursor-pointer"
          >
            <MoreVertical className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {isMenuOpen ? (
          <div
            onClick={(e) => e.stopPropagation()}
            role="menu"
            className="absolute right-2 top-9 z-30 w-44 bg-white border border-ink/15 rounded-sm shadow-sm py-1"
          >
            <button
              type="button"
              role="menuitem"
              onClick={() => handleTogglePin(conv.id)}
              className="w-full flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-ink hover:bg-ivory text-left cursor-pointer"
            >
              {conv.pinned ? (
                <>
                  <PinOff className="h-3.5 w-3.5 text-ink/70" aria-hidden="true" />
                  <span>Unpin Conversation</span>
                </>
              ) : (
                <>
                  <Pin className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
                  <span>Pin Conversation</span>
                </>
              )}
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpenMenuConvId(null);
                setDeleteTarget(conv);
              }}
              className="w-full flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 text-left cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Delete Conversation</span>
            </button>
          </div>
        ) : null}
      </div>
    );
  };

  const renderConversationListBody = () => (
    <div className="flex-1 min-h-0 overflow-y-auto p-2.5 space-y-3">
      {pinnedConversations.length > 0 ? (
        <div className="space-y-1">
          <p className="px-2 text-[10px] font-semibold uppercase tracking-wider text-ink/45">
            Pinned
          </p>
          {pinnedConversations.map(renderConversationItem)}
        </div>
      ) : null}

      {unpinnedConversations.length > 0 ? (
        <div className="space-y-1">
          {pinnedConversations.length > 0 ? (
            <p className="px-2 pt-1 text-[10px] font-semibold uppercase tracking-wider text-ink/45 border-t border-ink/10">
              Recent
            </p>
          ) : null}
          {unpinnedConversations.map(renderConversationItem)}
        </div>
      ) : null}
    </div>
  );

  return (
    <div className="flex-1 min-h-0 flex flex-col lg:flex-row gap-4 overflow-hidden relative text-ink">
      {/* Main Conversation Column */}
      <div className="flex-1 min-w-0 min-h-0 flex flex-col bg-ivory border border-ink/15 rounded-sm overflow-hidden">
        {/* Stepper */}
        <div className="p-3 bg-white border-b border-ink/10 shrink-0">
          <AiWorkflowStepper currentStep={1} convId={activeConv.id} />
        </div>

        {/* Mobile Edge Toggle for Recent Conversations */}
        <div className="lg:hidden flex justify-end px-3 pt-2 shrink-0">
          <button
            type="button"
            onClick={() => setMobileHistoryOpen(true)}
            aria-label="Open recent conversations"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm bg-white border border-ink/20 text-xs font-medium text-ink/80 hover:border-cobalt"
          >
            <span>Recent Conversations</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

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
                    <div className="px-4 py-3 rounded-sm bg-white border border-ink/15 text-sm text-ink leading-relaxed whitespace-pre-line">
                      {msg.text}
                    </div>
                    {msg.kind === "ready_for_draft" ? (
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <Link
                          href={uploadHref}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm border border-ink/15 bg-white text-xs font-semibold text-ink hover:border-cobalt"
                        >
                          <Upload
                            className="h-3.5 w-3.5 text-cobalt"
                            aria-hidden="true"
                          />
                          <span>Upload Supporting Proofs</span>
                        </Link>
                        <Link
                          href={draftHref}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-cobalt/90"
                        >
                          <span>Proceed to Case Document Draft</span>
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </Link>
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
                <div className="px-3 py-2 rounded-sm bg-white border border-ink/15 text-xs text-ink/70">
                  Preparing follow-up question…
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {/* Anchored Bottom Composer */}
        <div className="bg-ivory/95 border-t border-ink/15 px-4 sm:px-6 py-3 shrink-0">
          <div className="max-w-3xl mx-auto space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-sm bg-white border border-ink/15">
              <p className="text-[11px] text-ink/70 leading-snug">
                Upload invoices, receipts, agreements, notices, screenshots and
                other relevant evidence.
              </p>
              <Link
                href={uploadHref}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-ink/20 bg-ivory text-xs font-semibold text-ink hover:border-cobalt hover:text-cobalt transition-colors shrink-0"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Upload Supporting Proofs</span>
              </Link>
            </div>

            {pendingFiles.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {pendingFiles.map((fn) => (
                  <span
                    key={fn}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-white border border-ink/15 text-xs text-ink"
                  >
                    <span className="truncate max-w-[180px]">{fn}</span>
                    <button
                      type="button"
                      aria-label={`Remove ${fn}`}
                      onClick={() =>
                        setPendingFiles((prev) => prev.filter((f) => f !== fn))
                      }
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
              className="bg-white border border-ink/20 focus-within:border-cobalt rounded-sm p-2 flex items-end gap-2"
            >
              <label
                htmlFor="chat-file-input"
                title="Attach supporting document or image (PDF, JPG, PNG)"
                className="w-9 h-9 rounded-sm border border-ink/15 bg-ivory/60 flex items-center justify-center text-ink/75 hover:text-cobalt hover:border-cobalt/50 cursor-pointer shrink-0 transition-colors"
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
      </div>

      {/* Desktop Collapsible Recent Conversations Panel */}
      {historyOpen ? (
        <aside
          aria-label="Recent Conversations"
          className="hidden lg:flex w-72 min-h-0 bg-white border border-ink/15 rounded-sm flex-col shrink-0 overflow-hidden"
        >
          <div className="h-12 px-3.5 flex items-center justify-between border-b border-ink/10 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setHistoryOpen(false)}
                aria-label="Collapse recent conversations"
                className="w-7 h-7 rounded-sm border border-ink/15 bg-ivory/60 flex items-center justify-center text-ink/75 hover:text-cobalt hover:border-cobalt/50 transition-colors shrink-0 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="font-display font-bold text-xs uppercase tracking-wider text-ink/75 truncate">
                Recent Conversations
              </span>
            </div>
          </div>

          <div className="p-3.5 border-b border-ink/10 shrink-0">
            <button
              type="button"
              onClick={handleNewConversation}
              className="w-full flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-cobalt/90 transition-colors cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>New Conversation</span>
            </button>
          </div>

          {renderConversationListBody()}

          <div className="p-3 border-t border-ink/10 bg-ivory/60 shrink-0 flex items-center justify-between text-[11px] text-ink/60">
            <Link
              href="/individual/ai/assistant"
              className="font-medium text-cobalt hover:underline"
            >
              Assistant Overview
            </Link>
            <Link
              href="/individual/documents"
              className="font-medium text-ink/75 hover:text-cobalt"
            >
              My Documents
            </Link>
          </div>
        </aside>
      ) : (
        <div className="hidden lg:flex items-start shrink-0">
          <button
            type="button"
            onClick={() => setHistoryOpen(true)}
            aria-label="Expand recent conversations"
            className="w-8 h-10 rounded-sm bg-white border border-ink/15 flex items-center justify-center text-ink/75 hover:text-cobalt hover:border-cobalt cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Mobile Recent Conversations Drawer */}
      {mobileHistoryOpen ? (
        <div className="fixed inset-0 z-50 flex justify-end lg:hidden">
          <div
            className="fixed inset-0 bg-ink/45"
            onClick={() => setMobileHistoryOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-white h-full flex flex-col border-l border-ink/15 overflow-hidden">
            <div className="h-12 px-3.5 flex items-center justify-between border-b border-ink/10 shrink-0">
              <span className="font-display font-bold text-xs uppercase tracking-wider text-ink/75">
                Recent Conversations
              </span>
              <button
                type="button"
                onClick={() => setMobileHistoryOpen(false)}
                aria-label="Close recent conversations"
                className="w-7 h-7 rounded-sm border border-ink/15 flex items-center justify-center"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-3 border-b border-ink/10 shrink-0">
              <button
                type="button"
                onClick={handleNewConversation}
                className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-sm bg-cobalt text-white text-xs font-semibold"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>New Conversation</span>
              </button>
            </div>
            {renderConversationListBody()}
          </aside>
        </div>
      ) : null}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Conversation"
        description={
          deleteTarget
            ? `Are you sure you want to delete "${deleteTarget.title}"? Deleting this conversation removes it and its local draft history from your Recent Conversations list.`
            : ""
        }
        confirmLabel="Delete Conversation"
        cancelLabel="Cancel"
        danger
      />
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
