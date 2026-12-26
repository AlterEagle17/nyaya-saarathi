"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Paperclip, Send, X } from "lucide-react";
import {
  DEFAULT_MESSAGE_THREADS,
  type PortalMessageThread,
  loadMessageThreads,
  saveMessageThreads,
} from "@/features/individual/portal-store";

export default function MessageConversationPage() {
  const params = useParams<{ conversationId: string }>();
  const conversationId = decodeURIComponent(
    params.conversationId ?? "thread-1"
  );

  const [threads, setThreads] = React.useState<PortalMessageThread[]>(
    DEFAULT_MESSAGE_THREADS
  );
  const [draftText, setDraftText] = React.useState("");
  const [attachment, setAttachment] = React.useState<string | null>(null);
  const [demoNotice, setDemoNotice] = React.useState<string | null>(null);

  React.useEffect(() => {
    const loaded = loadMessageThreads();
    const markedRead = loaded.map((t) =>
      t.id === conversationId ? { ...t, unreadCount: 0 } : t
    );
    setThreads(markedRead);
    saveMessageThreads(markedRead);
  }, [conversationId]);

  const thread = React.useMemo(
    () => threads.find((t) => t.id === conversationId) ?? threads[0],
    [threads, conversationId]
  );

  if (!thread) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftText.trim();
    if (!trimmed && !attachment) return;

    const newMsg = {
      id: `m-${Date.now()}`,
      sender: "user" as const,
      senderName: "You",
      text: trimmed || `Attached file: ${attachment}`,
      timestamp: "Just now",
      attachment: attachment ?? undefined,
      readLabel: "Local Demo Only",
    };

    const updated = threads.map((t) =>
      t.id === thread.id
        ? {
            ...t,
            lastDate: "Just now",
            unreadCount: 0,
            messages: [...t.messages, newMsg],
          }
        : t
    );
    setThreads(updated);
    saveMessageThreads(updated);
    setDraftText("");
    setAttachment(null);
    setDemoNotice(
      "Frontend demo: Message recorded locally in your browser session. Remote delivery via Supabase Realtime is not connected."
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4 text-ink">
      <div>
        <Link
          href="/individual/messages"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cobalt hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Messages Inbox</span>
        </Link>
      </div>

      {/* Conversation Header */}
      <div className="bg-white border border-ink/15 rounded-sm p-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-sm bg-ink text-ivory font-display font-bold text-sm flex items-center justify-center shrink-0">
            {thread.advocateInitials}
          </div>
          <div>
            <h1 className="font-display font-bold text-sm text-ink">
              {thread.advocateName}
            </h1>
            <p className="text-xs text-ink/60">
              Related Request:{" "}
              <Link
                href={`/individual/requests/${encodeURIComponent(
                  thread.requestId
                )}`}
                className="text-cobalt font-semibold hover:underline"
              >
                {thread.requestId} — {thread.requestTitle}
              </Link>
            </p>
          </div>
        </div>
        <Link
          href={`/individual/requests/${encodeURIComponent(thread.requestId)}`}
          className="px-3 py-1.5 rounded-sm border border-ink/15 bg-ivory text-xs font-medium text-ink hover:border-cobalt"
        >
          View Request Details
        </Link>
      </div>

      {demoNotice ? (
        <p
          role="status"
          className="px-4 py-2.5 rounded-sm bg-lime/40 border border-ink/15 text-xs font-medium text-ink"
        >
          {demoNotice}
        </p>
      ) : null}

      {/* Message History */}
      <div className="bg-white border border-ink/15 rounded-sm p-5 sm:p-6 space-y-4">
        <div className="space-y-4">
          {thread.messages.map((msg) =>
            msg.sender === "advocate" ? (
              <div key={msg.id} className="flex justify-start">
                <div className="max-w-xl bg-ivory border border-ink/10 rounded-sm p-4 space-y-1">
                  <p className="text-xs font-semibold text-ink">
                    {msg.senderName}
                  </p>
                  <p className="text-sm text-ink/85 leading-relaxed">
                    {msg.text}
                  </p>
                  <p className="text-[11px] text-ink/45">{msg.timestamp}</p>
                </div>
              </div>
            ) : (
              <div key={msg.id} className="flex justify-end">
                <div className="max-w-xl bg-cobalt text-white rounded-sm p-4 space-y-1">
                  <p className="text-xs font-semibold text-white/80">
                    {msg.senderName}
                  </p>
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                  {msg.attachment ? (
                    <p className="text-xs text-white/90 underline">
                      Attachment: {msg.attachment}
                    </p>
                  ) : null}
                  <p className="text-[11px] text-white/75">
                    {msg.timestamp}
                    {msg.readLabel ? ` • ${msg.readLabel}` : ""}
                  </p>
                </div>
              </div>
            )
          )}
        </div>

        {attachment ? (
          <div className="flex items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-ivory border border-ink/15">
              <span>{attachment}</span>
              <button
                type="button"
                aria-label="Remove attachment"
                onClick={() => setAttachment(null)}
                className="text-ink/60 hover:text-ink cursor-pointer"
              >
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            </span>
          </div>
        ) : null}

        {/* Input Bar */}
        <form
          onSubmit={handleSend}
          className="pt-4 border-t border-ink/10 flex flex-col sm:flex-row gap-3"
        >
          <label
            className="inline-flex items-center justify-center px-3 py-2.5 rounded-sm border border-ink/15 bg-ivory text-ink/80 hover:border-cobalt cursor-pointer shrink-0"
            title="Attach file"
          >
            <Paperclip className="h-4 w-4" aria-hidden="true" />
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setAttachment(file.name);
                e.target.value = "";
              }}
              className="hidden"
            />
          </label>
          <input
            type="text"
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            placeholder={`Type your message to ${thread.advocateName}...`}
            aria-label={`Message ${thread.advocateName}`}
            className="flex-1 px-4 py-2.5 rounded-sm bg-ivory/40 border border-ink/20 text-sm text-ink focus:outline-none focus:border-cobalt focus:bg-white"
          />
          <button
            type="submit"
            disabled={!draftText.trim() && !attachment}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-sm bg-cobalt text-white text-sm font-semibold hover:bg-cobalt/90 disabled:opacity-40 disabled:cursor-not-allowed shrink-0 cursor-pointer"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
  );
}
