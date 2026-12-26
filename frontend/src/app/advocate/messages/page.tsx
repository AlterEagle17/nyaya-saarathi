"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { MessageSquare, Search } from "lucide-react";
import {
  DEFAULT_ADVOCATE_THREADS,
  loadAdvocateThreads,
  type AdvocateMessageThread,
} from "@/features/advocate/portal-store";

type StageFilter = "all" | "stage1" | "stage2";

export default function AdvocateMessagesInboxPage() {
  const [threads, setThreads] = useState<AdvocateMessageThread[]>(DEFAULT_ADVOCATE_THREADS);
  const [filter, setFilter] = useState<StageFilter>("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    setThreads(loadAdvocateThreads());
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return threads.filter((t) => {
      if (filter === "stage1" && t.stageLabel !== "Stage 1 Conversation") return false;
      if (filter === "stage2" && t.stageLabel !== "Stage 2 Active Case") return false;
      if (!q) return true;
      return (
        t.clientName.toLowerCase().includes(q) ||
        t.relatedId.toLowerCase().includes(q) ||
        t.relatedTitle.toLowerCase().includes(q)
      );
    });
  }, [threads, filter, query]);

  const stage1Count = threads.filter((t) => t.stageLabel === "Stage 1 Conversation").length;
  const stage2Count = threads.filter((t) => t.stageLabel === "Stage 2 Active Case").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#17212B]">Messages Inbox</h1>
          <p className="text-sm text-slate-600 mt-1">
            Client conversations grouped by Stage 1 (Pre-Engagement) and Stage 2 (Active Cases).
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search client or case ID..."
            aria-label="Search conversations"
            className="w-full pl-9 pr-3 py-2 rounded border border-slate-200 bg-white text-sm"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ["all", `All Conversations (${threads.length})`],
            ["stage1", `Stage 1: Pre-Engagement (${stage1Count})`],
            ["stage2", `Stage 2: Active Cases (${stage2Count})`],
          ] as const
        ).map(([key, label]) => {
          const active = filter === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#315CFF] text-white"
                  : "border border-slate-200 bg-white text-[#17212B] hover:border-[#315CFF]"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <section className="bg-white border border-slate-200 rounded-md divide-y divide-slate-200">
        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <MessageSquare className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="font-display text-base font-semibold text-[#17212B]">
              No conversations found
            </p>
            <p className="text-sm text-slate-500">
              Accept a Stage 1 request to start a client conversation.
            </p>
          </div>
        ) : (
          filtered.map((thread) => {
            const lastMsg = thread.messages[thread.messages.length - 1];
            const isStage2 = thread.stageLabel === "Stage 2 Active Case";
            return (
              <Link
                key={thread.id}
                href={`/advocate/messages/${thread.id}`}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F6F5F0]/60 transition-colors"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span
                    className={`w-10 h-10 rounded-full text-sm font-semibold flex items-center justify-center shrink-0 ${
                      isStage2
                        ? "bg-[#C8E6A0] text-[#17212B]"
                        : "bg-[#315CFF]/15 text-[#315CFF]"
                    }`}
                  >
                    {thread.clientInitials}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-base font-semibold text-[#17212B]">
                        {thread.clientName}
                      </h2>
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                          isStage2
                            ? "bg-[#C8E6A0] text-[#17212B]"
                            : "bg-[#315CFF]/15 text-[#315CFF]"
                        }`}
                      >
                        {thread.stageLabel}
                      </span>
                      {thread.unreadCount > 0 && (
                        <span
                          className="w-2 h-2 rounded-full bg-[#315CFF]"
                          aria-label="Unread message"
                        />
                      )}
                    </div>
                    <p className="text-xs font-medium text-slate-600 mt-0.5">
                      {thread.relatedId} • {thread.relatedTitle}
                    </p>
                    <p className="text-sm text-slate-500 truncate mt-1">
                      {lastMsg ? lastMsg.text : "No messages yet."}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-medium text-slate-500 shrink-0 tabular-nums">
                  {thread.lastUpdated}
                </span>
              </Link>
            );
          })
        )}
      </section>
    </div>
  );
}
