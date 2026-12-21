"use client";

import * as React from "react";
import Link from "next/link";
import { MessageSquare, Scale, Send, X } from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "ai" | "user";
  text: string;
}

const SUGGESTED_PROMPTS = [
  {
    label: "Consumer complaint steps?",
    prompt: "What basic steps are involved in filing a consumer complaint?",
    demoReply:
      "Demo preview: Typically you send a written notice to the seller, gather purchase receipts and correspondence, and submit a complaint to the appropriate Consumer Disputes Redressal Commission.",
  },
  {
    label: "Security deposit rights?",
    prompt: "What are my rights if a landlord withholds my security deposit?",
    demoReply:
      "Demo preview: Review your Leave & License or rental agreement notice/refund clauses, document property handover, and send a written demand before pursuing civil or rent-authority remedies.",
  },
  {
    label: "Reply to a legal notice?",
    prompt: "How do I reply to a legal notice for pending payment?",
    demoReply:
      "Demo preview: Do not ignore a legal notice. Verify the stated facts and invoices, preserve correspondence, and consult a verified advocate to draft a point-by-point reply within the stated timeline.",
  },
  {
    label: "Report cyber fraud?",
    prompt: "How do I file an e-FIR or cyber fraud complaint in India?",
    demoReply:
      "Demo preview: Preserve transaction IDs, screenshots, and bank alerts, report promptly on the National Cyber Crime Reporting Portal (cybercrime.gov.in) or helpline 1930, and notify your bank.",
  },
];

export function GuestAiChatbot() {
  const [open, setOpen] = React.useState(false);
  const [input, setInput] = React.useState("");
  const [messages, setMessages] = React.useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "ai",
      text: "Hello! I'm Nyaya Saarathi AI. Ask any general question about Indian law. (Guest text-only preview)",
    },
  ]);

  const sendMessage = (text: string, customDemoReply?: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply =
      customDemoReply ??
      "Frontend demo preview: Live AI responses will connect to backend/ai_service once deployed. Sign in for structured intake and document review.";
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text: trimmed },
      { id: `a-${Date.now() + 1}`, sender: "ai", text: reply },
    ]);
    setInput("");
  };

  return (
    <div id="guest-chatbot-root">
      {open ? (
        <section
          id="guest-chatbot-window"
          aria-label="Guest AI Legal Assistant"
          className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border shadow-md flex flex-col overflow-hidden"
        >
          <div className="flex items-center justify-between gap-gutter-sm px-gutter-md py-3 bg-light-primary dark:bg-dark-surface-container text-light-on-primary dark:text-dark-on-surface border-b border-light-border dark:border-dark-border">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-8 h-8 rounded bg-light-on-primary/15 dark:bg-dark-surface flex items-center justify-center shrink-0">
                <Scale className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <span className="font-title text-title-md leading-tight">
                  AI Legal Assistant
                </span>
                <span className="font-label text-label-sm opacity-85">
                  Guest Mode • Text Only
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Minimize chatbot"
              className="inline-flex items-center justify-center w-8 h-8 rounded hover:bg-light-on-primary/15 transition-colors duration-state-change cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-gutter-md flex flex-col gap-gutter-md max-h-72 overflow-y-auto bg-light-background dark:bg-dark-background">
            {messages.map((msg) =>
              msg.sender === "user" ? (
                <div key={msg.id} className="flex justify-end">
                  <div className="max-w-[85%] p-3 rounded-md bg-light-primary dark:bg-cta text-light-on-primary">
                    <p className="font-body text-body-sm">{msg.text}</p>
                  </div>
                </div>
              ) : (
                <div key={msg.id} className="flex items-start gap-gutter-sm">
                  <span className="w-7 h-7 rounded bg-light-primary dark:bg-cta text-light-on-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div className="p-3 rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border">
                    <p className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                      {msg.text}
                    </p>
                  </div>
                </div>
              )
            )}

            <div className="grid grid-cols-2 gap-2">
              {SUGGESTED_PROMPTS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => sendMessage(item.prompt, item.demoReply)}
                  className="text-left p-2 rounded border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface hover:border-light-primary font-label text-label-sm text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="px-gutter-md py-2.5 bg-light-surface-container dark:bg-dark-surface-container border-t border-light-border dark:border-dark-border flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-gutter-sm">
              <p className="font-body text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Sign in to unlock document review and full legal assistance.
              </p>
              <Link
                href="/login"
                className="inline-flex items-center justify-center px-3 py-1.5 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-sm hover:bg-light-secondary transition-colors duration-state-change shrink-0"
              >
                Sign In
              </Link>
            </div>
            <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant border-t border-light-border dark:border-dark-border pt-1.5">
              AI-generated general legal information. Not formal legal advice.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-3 bg-light-surface dark:bg-dark-surface border-t border-light-border dark:border-dark-border flex items-center gap-gutter-sm"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a legal question..."
              aria-label="Type a legal question"
              className="flex-1 rounded bg-light-background dark:bg-dark-surface-container border border-light-border dark:border-dark-border px-3 py-2 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-primary dark:bg-cta text-light-on-primary hover:bg-light-secondary transition-colors duration-state-change shrink-0 cursor-pointer"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Minimize AI Legal Assistant" : "Open AI Legal Assistant"}
        aria-expanded={open}
        aria-controls="guest-chatbot-window"
        className="fixed bottom-6 right-4 sm:right-6 z-50 inline-flex items-center gap-gutter-sm px-gutter-md h-12 rounded-full bg-light-primary dark:bg-cta text-light-on-primary border border-accent/40 hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors duration-state-change shadow-sm cursor-pointer"
      >
        <MessageSquare className="h-5 w-5" aria-hidden="true" />
        <span className="font-label text-label-lg">Ask AI Assistant</span>
      </button>
    </div>
  );
}
