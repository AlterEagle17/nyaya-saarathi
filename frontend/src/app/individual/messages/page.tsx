"use client";

import * as React from "react";
import Link from "next/link";
import { MessageSquare, Search } from "lucide-react";
import {
  DEFAULT_MESSAGE_THREADS,
  type PortalMessageThread,
  loadMessageThreads,
} from "@/features/individual/portal-store";

export default function MessagesInboxPage() {
  const [threads, setThreads] = React.useState<PortalMessageThread[]>(
    DEFAULT_MESSAGE_THREADS
  );
  const [query, setQuery] = React.useState("");
  const [previewEmpty, setPreviewEmpty] = React.useState(false);

  React.useEffect(() => {
    setThreads(loadMessageThreads());
  }, []);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return threads.filter(
      (t) =>
        !q ||
        t.advocateName.toLowerCase().includes(q) ||
        t.requestId.toLowerCase().includes(q) ||
        t.requestTitle.toLowerCase().includes(q)
    );
  }, [threads, query]);

  return (
    <div className="space-y-5 text-ink">
      <div className="bg-white border border-ink/15 rounded-sm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            className="h-4 w-4 text-ink/45 absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search conversations by advocate or request..."
            aria-label="Search conversations"
            className="w-full pl-9 pr-3 py-2 rounded-sm bg-ivory/40 border border-ink/15 text-sm text-ink focus:outline-none focus:border-cobalt"
          />
        </div>
        <button
          type="button"
          onClick={() => setPreviewEmpty((prev) => !prev)}
          className="px-3 py-1.5 rounded-sm border border-ink/15 bg-ivory text-xs font-medium text-ink hover:border-cobalt cursor-pointer shrink-0"
        >
          {previewEmpty ? "Show Conversations" : "Preview Empty State"}
        </button>
      </div>

      {previewEmpty || filtered.length === 0 ? (
        <div className="bg-white border border-ink/15 rounded-sm p-12 text-center space-y-3">
          <MessageSquare
            className="h-8 w-8 text-ink/40 mx-auto"
            aria-hidden="true"
          />
          <h1 className="font-display font-bold text-lg text-ink">
            No conversations yet
          </h1>
          <p className="text-xs text-ink/65 max-w-md mx-auto">
            Messages appear here once you send a legal request to an advocate
            and Stage 1 communication begins.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-ink/15 rounded-sm divide-y divide-ink/10">
          {filtered.map((thread) => {
            const lastMsg =
              thread.messages[thread.messages.length - 1]?.text ?? "";
            return (
              <Link
                key={thread.id}
                href={`/individual/messages/${encodeURIComponent(thread.id)}`}
                className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-ivory/40 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-11 h-11 rounded-sm font-display font-bold text-sm flex items-center justify-center shrink-0 ${
                      thread.unreadCount > 0
                        ? "bg-ink text-ivory"
                        : "bg-ivory border border-ink/15 text-ink"
                    }`}
                  >
                    {thread.advocateInitials}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-display font-bold text-sm text-ink truncate">
                        {thread.advocateName}
                      </p>
                      <span className="text-[11px] text-ink/55 tabular-nums shrink-0">
                        {thread.requestId}
                      </span>
                    </div>
                    <p
                      className={`text-xs truncate mt-0.5 ${
                        thread.unreadCount > 0
                          ? "text-ink/80 font-medium"
                          : "text-ink/60"
                      }`}
                    >
                      {lastMsg}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0 space-y-1">
                  <p className="text-[11px] text-ink/55">{thread.lastDate}</p>
                  {thread.unreadCount > 0 ? (
                    <span className="inline-flex px-1.5 py-0.5 rounded-sm bg-cobalt text-white text-[10px] font-bold tabular-nums">
                      {thread.unreadCount}
                    </span>
                  ) : null}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
