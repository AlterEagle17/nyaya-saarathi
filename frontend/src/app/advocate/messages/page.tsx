"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  MessageSquare,
  Paperclip,
  Search,
  Send,
  X,
} from "lucide-react";
import {
  DEFAULT_ADVOCATE_REQUESTS,
  DEFAULT_ADVOCATE_THREADS,
  loadAdvocateRequests,
  loadAdvocateThreads,
  saveAdvocateThreads,
  type AdvocateChatMessage,
  type AdvocateMessageThread,
  type AdvocateRequestItem,
} from "@/features/advocate/portal-store";
import { CaseReviewPanel } from "@/features/advocate/CaseReviewPanel";

type StageFilter = "stage1" | "stage2";

function getAttachmentType(fileName: string): string {
  const ext = fileName.split(".").pop()?.toUpperCase();
  return ext && ext.length <= 5 ? ext : "FILE";
}

function AdvocateMessagesInboxContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const targetConversationId = searchParams.get("conversationId")?.trim() ?? "";
  const targetCaseId = searchParams.get("caseId")?.trim() ?? "";
  const hasSelectionParam = Boolean(targetConversationId || targetCaseId);

  const [threads, setThreads] = useState<AdvocateMessageThread[]>(
    DEFAULT_ADVOCATE_THREADS
  );
  const [requests, setRequests] = useState<AdvocateRequestItem[]>(
    DEFAULT_ADVOCATE_REQUESTS
  );
  const [filter, setFilter] = useState<StageFilter>("stage1");
  const [query, setQuery] = useState("");
  const [selectedByStage, setSelectedByStage] = useState<Record<StageFilter, string>>({
    stage1: "",
    stage2: "",
  });
  const [mobileShowDetail, setMobileShowDetail] = useState(false);
  const [reviewDrawerOpen, setReviewDrawerOpen] = useState(false);
  const [missingTarget, setMissingTarget] = useState(false);

  const [replyText, setReplyText] = useState("");
  const [attachmentName, setAttachmentName] = useState<string | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const prevThreadIdRef = useRef<string>("");
  const prevMsgCountRef = useRef<number>(0);

  const selectedId = selectedByStage[filter];
  const setSelectedIdForStage = (stage: StageFilter, id: string) => {
    setSelectedByStage((prev) => ({ ...prev, [stage]: id }));
  };

  useEffect(() => {
    const loadedThreads = loadAdvocateThreads();
    setThreads(loadedThreads);
    setRequests(loadAdvocateRequests());

    if (hasSelectionParam) {
      const matched = loadedThreads.find(
        (t) =>
          (targetConversationId && t.id === targetConversationId) ||
          (targetCaseId &&
            (t.relatedId === targetCaseId || t.id === targetCaseId))
      );
      if (matched) {
        const targetStage: StageFilter =
          matched.stageLabel === "Stage 2 Active Case" ? "stage2" : "stage1";
        setMissingTarget(false);
        setFilter(targetStage);
        setSelectedIdForStage(targetStage, matched.id);
        setMobileShowDetail(true);
      } else {
        setMissingTarget(true);
        setSelectedIdForStage(filter, "");
        setMobileShowDetail(true);
      }
    } else {
      setMissingTarget(false);
    }
  }, [hasSelectionParam, targetConversationId, targetCaseId]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return threads.filter((t) => {
      if (filter === "stage1" && t.stageLabel !== "Stage 1 Conversation") {
        return false;
      }
      if (filter === "stage2" && t.stageLabel !== "Stage 2 Active Case") {
        return false;
      }
      if (!q) return true;
      return (
        t.clientName.toLowerCase().includes(q) ||
        t.relatedId.toLowerCase().includes(q) ||
        t.relatedTitle.toLowerCase().includes(q)
      );
    });
  }, [threads, filter, query]);

  const selectedThread = useMemo(() => {
    if (missingTarget) return null;
    return filtered.find((t) => t.id === selectedId) ?? filtered[0] ?? null;
  }, [filtered, selectedId, missingTarget]);

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container || !selectedThread) return;

    const currentId = selectedThread.id;
    const currentCount = selectedThread.messages.length;
    const threadChanged = prevThreadIdRef.current !== currentId;
    const countIncreased = currentCount > prevMsgCountRef.current;

    if (threadChanged) {
      container.scrollTop = container.scrollHeight;
    } else if (countIncreased) {
      const distanceFromBottom =
        container.scrollHeight - container.scrollTop - container.clientHeight;
      if (distanceFromBottom < 140) {
        container.scrollTo({
          top: container.scrollHeight,
          behavior: "smooth",
        });
      }
    }

    prevThreadIdRef.current = currentId;
    prevMsgCountRef.current = currentCount;
  }, [selectedThread?.id, selectedThread?.messages.length]);

  const handleSelectThread = (thread: AdvocateMessageThread) => {
    setMissingTarget(false);
    const stage: StageFilter =
      thread.stageLabel === "Stage 2 Active Case" ? "stage2" : "stage1";
    setSelectedIdForStage(stage, thread.id);
    setMobileShowDetail(true);
    setReviewDrawerOpen(false);
    setReplyText("");
    setAttachmentName(null);
    if (thread.unreadCount > 0) {
      const next = threads.map((t) =>
        t.id === thread.id ? { ...t, unreadCount: 0 } : t
      );
      setThreads(next);
      saveAdvocateThreads(next);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedThread) return;
    const trimmed = replyText.trim();
    if (!trimmed && !attachmentName) return;

    const newMsg: AdvocateChatMessage = {
      id: `am-${Date.now()}`,
      sender: "advocate",
      senderName: "Adv. Meera Deshmukh",
      text: trimmed || `Attached file: ${attachmentName}`,
      timestamp: "Just now",
      attachment: attachmentName ?? undefined,
    };

    const nextThreads = threads.map((t) =>
      t.id === selectedThread.id
        ? {
            ...t,
            unreadCount: 0,
            lastUpdated: "Just now",
            messages: [...t.messages, newMsg],
          }
        : t
    );
    setThreads(nextThreads);
    saveAdvocateThreads(nextThreads);
    setReplyText("");
    setAttachmentName(null);
  };

  const stage1Count = threads.filter(
    (t) => t.stageLabel === "Stage 1 Conversation"
  ).length;
  const stage2Count = threads.filter(
    (t) => t.stageLabel === "Stage 2 Active Case"
  ).length;

  const tabs: { key: StageFilter; label: string; count: number }[] = [
    { key: "stage1", label: "Stage 1: Pre-Engagement", count: stage1Count },
    { key: "stage2", label: "Stage 2: Active Cases", count: stage2Count },
  ];

  return (
    <div className="text-ink flex flex-col h-[calc(100dvh-4rem)] overflow-hidden">
      {/* Unified Primary Ink Header */}
      <div className="shrink-0 bg-ink text-white border-b border-white/10 px-gutter-md sm:px-gutter-lg">
        {/* Row 1: Title, Subtitle & Search */}
        <div className="py-3 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="font-display text-lg sm:text-xl font-semibold tracking-tight text-white">
              Messages Inbox
            </h1>
            <p className="text-xs text-white/70 mt-0.5">
              Manage client conversations across both engagement stages.
            </p>
          </div>

          <div className="relative w-full sm:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-white/50 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search client or case ID..."
              aria-label="Search conversations"
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-white/15 bg-white/10 text-xs sm:text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#315CFF] focus:bg-white/15 transition-colors"
            />
          </div>
        </div>

        {/* Row 2: Horizontal Conversation Navigation Tabs */}
        <nav
          aria-label="Conversation Stage Filters"
          className="py-2 flex flex-wrap items-center gap-1.5"
        >
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setFilter(tab.key);
                  setMobileShowDetail(false);
                }}
                aria-current={active ? "page" : undefined}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-150 inline-flex items-center gap-2 cursor-pointer ${
                  active
                    ? "bg-[#315CFF] text-white"
                    : "bg-transparent text-white/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[11px] tabular-nums ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-white/10 text-white/80"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Full-Workspace Two-Panel Messaging Layout (~32% Left / Remaining Right) */}
      <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-1 md:grid-cols-[34%_1fr] lg:grid-cols-[32%_1fr]">
        {/* Left Panel (~32%): Conversation List */}
        <section
          aria-label="Conversations"
          className={`bg-white border-r border-ink/10 flex flex-col min-h-0 overflow-hidden ${
            mobileShowDetail ? "hidden md:flex" : "flex"
          }`}
        >
          <div className="shrink-0 px-4 py-3 border-b border-ink/10 bg-[#F6F5F0]/55 flex items-center justify-between gap-2">
            <h2 className="font-display text-sm font-semibold text-ink">
              Conversations
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-white border border-ink/10 text-xs font-semibold text-ink/70 tabular-nums">
              {filtered.length}
            </span>
          </div>

          <div className="sidebar-scroll-container flex-1 min-h-0 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="p-8 text-center space-y-2">
                <MessageSquare className="w-7 h-7 text-ink/35 mx-auto" />
                <p className="font-display text-sm font-semibold text-ink">
                  No conversations found
                </p>
                <p className="text-xs text-ink/60">
                  No threads match this stage or search filter.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-ink/10">
                {filtered.map((thread) => {
                  const isSelected = selectedThread?.id === thread.id;
                  const lastMsg = thread.messages[thread.messages.length - 1];
                  const isStage2 = thread.stageLabel === "Stage 2 Active Case";

                  return (
                    <li key={thread.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectThread(thread)}
                        className={`w-full text-left p-4 flex items-start gap-3 transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-[#315CFF]/[0.06] border-l-2 border-l-[#315CFF]"
                            : "hover:bg-[#F6F5F0]/60"
                        }`}
                      >
                        <span
                          className={`w-9 h-9 rounded-full text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 ${
                            isStage2
                              ? "bg-[#C8E6A0] text-[#17212B]"
                              : "bg-[#315CFF]/15 text-[#315CFF]"
                          }`}
                        >
                          {thread.clientInitials}
                        </span>

                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span className="font-display text-sm font-semibold text-ink truncate">
                                {thread.clientName}
                              </span>
                              {thread.unreadCount > 0 ? (
                                <span
                                  className="w-2 h-2 rounded-full bg-[#315CFF] shrink-0"
                                  aria-label="Unread message"
                                />
                              ) : null}
                            </div>
                            <span className="text-[11px] text-ink/50 tabular-nums shrink-0">
                              {thread.lastUpdated}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                                isStage2
                                  ? "bg-[#C8E6A0] text-[#17212B]"
                                  : "bg-[#315CFF]/12 text-[#315CFF]"
                              }`}
                            >
                              {thread.stageLabel}
                            </span>
                            <span className="font-mono text-[11px] text-ink/55">
                              {thread.relatedId}
                            </span>
                          </div>

                          <p className="text-xs font-medium text-ink/85 truncate">
                            {thread.relatedTitle}
                          </p>
                          <p className="text-xs text-ink/60 line-clamp-2 leading-relaxed">
                            {lastMsg ? lastMsg.text : "No messages yet."}
                          </p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>

        {/* Right Panel (Remaining Width): Full Conversation Interface */}
        <section
          aria-label="Full Conversation"
          className={`bg-white flex flex-col min-h-0 overflow-hidden ${
            mobileShowDetail ? "flex" : "hidden md:flex"
          }`}
        >
            {!selectedThread ? (
              <div className="p-10 text-center space-y-3 my-auto max-w-md mx-auto">
                <MessageSquare className="w-8 h-8 text-ink/30 mx-auto" />
                <p className="font-display text-sm font-semibold text-ink">
                  {missingTarget
                    ? "No matching conversation found"
                    : "No conversation selected"}
                </p>
                <p className="text-xs text-ink/60 leading-relaxed">
                  {missingTarget
                    ? `We could not find an existing conversation for ${
                        targetCaseId || targetConversationId
                      }. Select a conversation from the left panel or clear the selection.`
                    : "Select a conversation from the left panel or adjust your stage filter."}
                </p>
                {missingTarget && (
                  <button
                    type="button"
                    onClick={() => {
                      setMissingTarget(false);
                      setMobileShowDetail(false);
                      router.replace("/advocate/messages");
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-[#315CFF] text-white text-xs font-semibold hover:bg-[#17212B] transition-colors cursor-pointer"
                  >
                    View Available Conversations
                  </button>
                )}
              </div>
            ) : (
              (() => {
                const isStage2 =
                  selectedThread.stageLabel === "Stage 2 Active Case";
                const matchedRequest = requests.find(
                  (r) =>
                    r.id === selectedThread.relatedId ||
                    r.conversationId === selectedThread.id ||
                    r.caseId === selectedThread.relatedId
                );

                return (
                  <>
                    {/* Mobile Back */}
                    <div className="md:hidden shrink-0 px-4 py-2.5 border-b border-ink/10 bg-[#F6F5F0]/50">
                      <button
                        type="button"
                        onClick={() => setMobileShowDetail(false)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#315CFF]"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Back to Conversations</span>
                      </button>
                    </div>

                    {/* Fixed Conversation Header */}
                    <header className="shrink-0 px-5 py-3.5 border-b border-ink/10 bg-white flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-10 h-10 rounded-full text-sm font-semibold flex items-center justify-center shrink-0 ${
                            isStage2
                              ? "bg-[#C8E6A0] text-[#17212B]"
                              : "bg-[#315CFF]/15 text-[#315CFF]"
                          }`}
                        >
                          {selectedThread.clientInitials}
                        </span>
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="font-display text-base font-semibold text-ink truncate">
                              {selectedThread.clientName}
                            </h2>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                                isStage2
                                  ? "bg-[#C8E6A0] text-[#17212B]"
                                  : "bg-[#315CFF]/12 text-[#315CFF]"
                              }`}
                            >
                              {selectedThread.stageLabel}
                            </span>
                          </div>
                          <p className="text-xs text-ink/65 truncate">
                            <span className="font-mono font-semibold text-ink/80">
                              {selectedThread.relatedId}
                            </span>
                            {matchedRequest ? ` • ${matchedRequest.category}` : ""} •{" "}
                            {selectedThread.relatedTitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-xs shrink-0">
                        <span className="inline-flex items-center gap-1.5 text-ink/60">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isStage2 ? "bg-[#C8E6A0]" : "bg-[#315CFF]"
                            }`}
                          />
                          <span>
                            {isStage2 ? "Active Case Thread" : "Pre-Engagement"}
                          </span>
                        </span>
                        {isStage2 ? (
                          <Link
                            href={`/advocate/cases/${selectedThread.relatedId}`}
                            className="font-semibold text-[#315CFF] hover:underline"
                          >
                            Case Workspace →
                          </Link>
                        ) : matchedRequest ? (
                          <button
                            type="button"
                            onClick={() => setReviewDrawerOpen(true)}
                            className="px-3 py-1.5 rounded-lg bg-[#315CFF] text-white hover:bg-[#17212B] font-semibold transition-colors cursor-pointer"
                          >
                            Proceed to Case Review →
                          </button>
                        ) : null}
                      </div>
                    </header>

                    {/* Independently Scrollable Full Message History */}
                    <div
                      ref={messagesContainerRef}
                      className="flex-1 min-h-0 overflow-y-auto p-5 bg-[#F6F5F0]/55 space-y-3.5"
                    >
                      {selectedThread.messages.length === 0 ? (
                        <p className="text-xs text-ink/60 text-center py-6">
                          No messages recorded in this thread yet.
                        </p>
                      ) : (
                        selectedThread.messages.map((msg) => {
                          const isAdv = msg.sender === "advocate";
                          return (
                            <div
                              key={msg.id}
                              className={`max-w-[82%] rounded-xl px-4 py-3 text-sm space-y-1.5 ${
                                isAdv
                                  ? "ml-auto bg-[#17212B] text-white"
                                  : "bg-white border border-ink/10 text-ink"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-4 text-[11px]">
                                <span
                                  className={`font-semibold ${
                                    isAdv ? "text-[#C8E6A0]" : "text-[#315CFF]"
                                  }`}
                                >
                                  {msg.senderName}
                                </span>
                                <span
                                  className={`tabular-nums ${
                                    isAdv ? "text-white/60" : "text-ink/50"
                                  }`}
                                >
                                  {msg.timestamp}
                                </span>
                              </div>
                              <p className="text-xs sm:text-sm leading-relaxed">
                                {msg.text}
                              </p>
                              {msg.attachment ? (
                                <div
                                  className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-lg text-[11px] font-medium ${
                                    isAdv
                                      ? "bg-white/10 text-white/90"
                                      : "bg-[#F6F5F0] border border-ink/10 text-ink/80"
                                  }`}
                                >
                                  <Paperclip className="w-3 h-3 shrink-0" />
                                  <span className="truncate">{msg.attachment}</span>
                                  <span
                                    className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                                      isAdv
                                        ? "bg-white/15 text-white"
                                        : "bg-white border border-ink/10 text-ink/65"
                                    }`}
                                  >
                                    {getAttachmentType(msg.attachment)}
                                  </span>
                                </div>
                              ) : null}
                            </div>
                          );
                        })
                      )}
                    </div>

                    {/* Anchored Message Composer */}
                    <form
                      onSubmit={handleSendMessage}
                      className="shrink-0 p-3.5 border-t border-ink/10 bg-white space-y-2"
                    >
                      {attachmentName ? (
                        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#F6F5F0] border border-ink/10 text-xs text-ink">
                          <Paperclip className="w-3 h-3 text-[#315CFF]" />
                          <span className="truncate max-w-[260px]">{attachmentName}</span>
                          <button
                            type="button"
                            onClick={() => setAttachmentName(null)}
                            aria-label="Remove attachment"
                            className="text-ink/50 hover:text-ink cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : null}

                      <div className="flex items-center gap-2">
                        <label
                          title="Attach file (Demo)"
                          className="w-9 h-9 rounded-xl border border-ink/12 bg-[#F6F5F0]/70 hover:border-[#315CFF] flex items-center justify-center text-ink/70 hover:text-[#315CFF] transition-colors cursor-pointer shrink-0"
                        >
                          <Paperclip className="w-4 h-4" />
                          <input
                            type="file"
                            className="hidden"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (f) setAttachmentName(f.name);
                              e.target.value = "";
                            }}
                          />
                        </label>

                        <input
                          type="text"
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder={`Reply to ${selectedThread.clientName} (local demo only)...`}
                          aria-label="Write a message"
                          className="flex-1 px-3.5 py-2 rounded-xl bg-[#F6F5F0]/70 border border-ink/12 text-sm text-ink placeholder:text-ink/45 focus:outline-none focus:border-[#315CFF] focus:bg-white transition-colors"
                        />

                        <button
                          type="submit"
                          disabled={!replyText.trim() && !attachmentName}
                          className="px-4 py-2 rounded-xl bg-[#315CFF] text-white hover:bg-ink disabled:opacity-45 disabled:cursor-not-allowed text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Send</span>
                        </button>
                      </div>
                      <p className="text-[11px] text-ink/50">
                        Demo UI: Messages and attachments are stored locally in this browser session only.
                      </p>
                    </form>
                  </>
                );
              })()
            )}
          </section>
        </div>

      {/* In-Message Case Review Right-Side Drawer */}
      {reviewDrawerOpen &&
        selectedThread &&
        (() => {
          const matchedRequest = requests.find(
            (r) =>
              r.id === selectedThread.relatedId ||
              r.conversationId === selectedThread.id ||
              r.caseId === selectedThread.relatedId
          );
          if (!matchedRequest) return null;

          return (
            <div
              className="fixed inset-0 z-40 flex justify-end bg-ink/20"
              role="dialog"
              aria-modal="true"
              aria-label="Formal Case Review Drawer"
            >
              <div
                className="flex-1"
                onClick={() => setReviewDrawerOpen(false)}
                aria-hidden="true"
              />
              <aside className="w-full max-w-xl bg-[#F6F5F0] border-l border-ink/15 shadow-2xl flex flex-col h-full">
                <div className="shrink-0 px-5 py-4 bg-[#17212B] text-white flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C8E6A0]">
                      Formal Case Review
                    </p>
                    <h2 className="font-display text-base font-semibold truncate">
                      {matchedRequest.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReviewDrawerOpen(false)}
                    aria-label="Close Case Review drawer"
                    className="p-1.5 rounded-lg text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex-1 min-h-0 overflow-y-auto p-5">
                  <CaseReviewPanel
                    compact
                    request={matchedRequest}
                    onRequestUpdated={(updated) => {
                      setRequests((prev) =>
                        prev.map((item) => (item.id === updated.id ? updated : item))
                      );
                    }}
                    onCaseAccepted={() => {
                      setThreads(loadAdvocateThreads());
                      setRequests(loadAdvocateRequests());
                      setReviewDrawerOpen(false);
                      setFilter("stage2");
                      setSelectedIdForStage("stage2", selectedThread.id);
                    }}
                    onCaseRejected={() => {
                      setRequests(loadAdvocateRequests());
                    }}
                  />
                </div>
              </aside>
            </div>
          );
        })()}
      </div>
  );
}

export default function AdvocateMessagesInboxPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-ink/60">Loading Messages Inbox...</div>}>
      <AdvocateMessagesInboxContent />
    </Suspense>
  );
}
