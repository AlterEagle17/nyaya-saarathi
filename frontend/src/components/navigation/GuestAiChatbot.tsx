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
      text: "Hello! I'm your Nyaya Saarathi AI assistant. Ask any general question about Indian law. (Guest text-only preview)",
    },
  ]);

  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleOpen = () => setOpen(true);
    window.addEventListener("nyaya:open-guest-chat", handleOpen);
    return () => window.removeEventListener("nyaya:open-guest-chat", handleOpen);
  }, []);

  React.useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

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
          className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 rounded-2xl bg-white border border-line shadow-lift flex flex-col overflow-hidden"
        >
          <div className="flex items-center justify-between gap-3 px-4 py-3.5 bg-ink text-white">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg ai-gradient flex items-center justify-center shrink-0">
                <Scale className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <span className="font-display font-bold text-sm leading-tight">
                  AI Legal Assistant
                </span>
                <span className="text-[11px] text-white/75">
                  Guest Mode • Text Only
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Minimize chatbot"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-4 flex flex-col gap-3 max-h-72 overflow-y-auto bg-canvas">
            {messages.map((msg) =>
              msg.sender === "user" ? (
                <div key={msg.id} className="flex justify-end">
                  <div className="max-w-[85%] p-3 rounded-2xl rounded-br-sm bg-electric text-white text-xs leading-relaxed">
                    {msg.text}
                  </div>
                </div>
              ) : (
                <div key={msg.id} className="flex items-start gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-lavender text-electric flex items-center justify-center shrink-0 mt-0.5">
                    <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div className="p-3 rounded-2xl rounded-tl-sm bg-white border border-line text-xs text-ink leading-relaxed">
                    {msg.text}
                  </div>
                </div>
              )
            )}

            <div className="grid grid-cols-2 gap-2 pt-1">
              {SUGGESTED_PROMPTS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => sendMessage(item.prompt, item.demoReply)}
                  className="text-left p-2 rounded-xl border border-line bg-white hover:border-electric/40 text-[11px] font-medium text-ink transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div ref={messagesEndRef} />
          </div>

          <div className="px-4 py-2.5 bg-lavender/70 border-t border-line flex items-center justify-between gap-2">
            <p className="text-[11px] text-muted">
              Sign in to unlock document review and full legal assistance.
            </p>
            <Link
              href="/login"
              className="px-3 py-1.5 rounded-full ai-gradient text-white text-[11px] font-semibold shrink-0 hover:opacity-95 transition-opacity"
            >
              Sign In
            </Link>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-3 bg-white border-t border-line flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a legal question..."
              aria-label="Type a legal question"
              className="flex-1 rounded-full bg-canvas border border-line px-4 py-2 text-xs text-ink placeholder:text-muted focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full ai-gradient text-white shrink-0 hover:opacity-95 transition-opacity cursor-pointer"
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
        className="fixed bottom-6 right-4 sm:right-6 z-50 inline-flex items-center gap-2 px-5 h-12 rounded-full ai-gradient text-white shadow-lift hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric transition-opacity cursor-pointer"
      >
        <MessageSquare className="h-5 w-5" aria-hidden="true" />
        <span className="text-sm font-semibold">Ask AI Assistant</span>
      </button>
    </div>
  );
}
