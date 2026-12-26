"use client";

import React, { useState } from "react";
import { RotateCcw, Scale, Send, Sparkles } from "lucide-react";

interface WorkspaceMsg {
  id: string;
  role: "assistant" | "user";
  text: string;
}

const INITIAL_MESSAGES: WorkspaceMsg[] = [
  {
    id: "g-1",
    role: "assistant",
    text: "Welcome to the AI Legal Workspace (General Practice Mode — independent of any client case). Ask an Indian statutory research question or request a legal notice template. (Frontend Demo AI — verify all citations independently.)",
  },
];

const QUICK_PROMPTS = [
  "Draft Section 138 NI Act Legal Notice",
  "Compare Consumer Protection Act 2019 Sec 35",
  "Summarize RERA Sec 18 Interest Rules",
];

export default function AdvocateAiLegalWorkspacePage() {
  const [messages, setMessages] = useState<WorkspaceMsg[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");

  const sendPrompt = (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed) return;
    const userMsg: WorkspaceMsg = {
      id: `gu-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    const replyMsg: WorkspaceMsg = {
      id: `ga-${Date.now() + 1}`,
      role: "assistant",
      text: `[Demo General Legal AI] Regarding "${trimmed}":\n1. Statutory Framework: Identify the governing Indian enactment, limitation period, and pecuniary/territorial jurisdiction.\n2. Procedural Checklist: Verify statutory pre-suit notice requirements (e.g., 15-day demand under Sec 138(b) NI Act or RERA Sec 18 interest computation).\n3. Next Step: Review and adapt before issuing on chambers letterhead (illustrative demo response only).`,
    };
    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setInput("");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#17212B] flex items-center gap-2">
            <Scale className="w-6 h-6 text-[#315CFF]" /> AI Legal Workspace
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Independent general Indian legal research and drafting assistant (separate from Case
            Workspaces).
          </p>
        </div>
        <button
          type="button"
          onClick={() => setMessages(INITIAL_MESSAGES)}
          className="px-3.5 py-2 rounded border border-slate-200 bg-white hover:border-[#315CFF] text-xs font-semibold text-[#17212B] inline-flex items-center gap-1.5 shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset Session
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-md p-5 space-y-4">
          <div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#315CFF]/15 text-[#315CFF] text-xs font-semibold">
              General Practice Mode
            </span>
            <h2 className="font-display text-lg font-semibold text-[#17212B] mt-2">
              Research &amp; Drafting Tools
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Not tied to any specific client case. For case-scoped evidence analysis, open a Case
              Workspace under My Cases.
            </p>
          </div>

          <div className="border-t border-slate-200 pt-3 space-y-2">
            {QUICK_PROMPTS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => sendPrompt(chip)}
                className="w-full text-left p-3 rounded bg-[#F6F5F0] border border-slate-200 hover:border-[#315CFF] text-xs font-semibold text-[#17212B] transition-colors flex items-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#315CFF] shrink-0" />
                <span>{chip}</span>
              </button>
            ))}
          </div>
        </aside>

        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-md flex flex-col overflow-hidden">
          <div className="p-5 flex flex-col gap-3 min-h-[400px] max-h-[520px] overflow-y-auto bg-[#F6F5F0]/40">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`max-w-[85%] p-3.5 rounded-md text-sm whitespace-pre-line ${
                  m.role === "user"
                    ? "self-end bg-[#17212B] text-white"
                    : "self-start bg-white border border-slate-200 text-[#17212B]"
                }`}
              >
                <p
                  className={`text-xs font-semibold mb-1 ${
                    m.role === "user" ? "text-[#C8E6A0]" : "text-[#315CFF]"
                  }`}
                >
                  {m.role === "user" ? "You" : "Nyaya Saarathi General AI"}
                </p>
                <p className="leading-relaxed">{m.text}</p>
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendPrompt(input);
            }}
            className="p-4 border-t border-slate-200 flex items-center gap-2 bg-white"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a statutory question or request a legal draft..."
              className="flex-1 px-3.5 py-2.5 rounded bg-[#F6F5F0] border border-slate-200 text-sm"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded bg-[#315CFF] text-white hover:bg-[#17212B] text-sm font-semibold inline-flex items-center gap-1.5"
            >
              <Send className="w-4 h-4" /> Send
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
