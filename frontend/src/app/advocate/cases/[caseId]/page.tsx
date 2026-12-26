"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckSquare,
  FileText,
  MessageSquare,
  Paperclip,
  Plus,
  Send,
  Sparkles,
} from "lucide-react";
import {
  DEFAULT_ADVOCATE_CASES,
  loadAdvocateCases,
  saveAdvocateCases,
  type AdvocateCaseItem,
} from "@/features/advocate/portal-store";

type WorkspaceTab = "overview" | "documents" | "evidence" | "ai-assistant" | "tasks";

interface CaseAiMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
}

export default function AdvocateCaseWorkspacePage() {
  const params = useParams<{ caseId: string }>();
  const caseId = params?.caseId ?? "";

  const [cases, setCases] = useState<AdvocateCaseItem[]>(DEFAULT_ADVOCATE_CASES);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("overview");
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [aiInput, setAiInput] = useState("");
  const [aiMessages, setAiMessages] = useState<CaseAiMessage[]>([]);

  useEffect(() => {
    setCases(loadAdvocateCases());
  }, []);

  const currentCase = cases.find((c) => c.id === caseId) ?? cases[0];

  useEffect(() => {
    if (!currentCase) return;
    setAiMessages([
      {
        id: "init-1",
        role: "assistant",
        text: `Scoped to ${currentCase.id} (${currentCase.title}). Loaded ${currentCase.documents.length} case document(s) and ${currentCase.evidence.length} evidence exhibit(s). Ask about clause conflicts, missing annexures, or hearing preparation. (Demo AI output — not legal advice.)`,
      },
    ]);
  }, [currentCase?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!currentCase) {
    return (
      <div className="bg-white border border-slate-200 rounded-md p-8 text-center space-y-3">
        <p className="font-display text-lg font-semibold text-[#17212B]">Case not found</p>
        <Link
          href="/advocate/cases"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#315CFF]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to My Cases
        </Link>
      </div>
    );
  }

  const primaryDoc = currentCase.documents[0];
  const primaryEvidence = currentCase.evidence[0];

  const updateCase = (updater: (c: AdvocateCaseItem) => AdvocateCaseItem) => {
    const next = cases.map((item) => (item.id === currentCase.id ? updater(item) : item));
    setCases(next);
    saveAdvocateCases(next);
  };

  const handleToggleTask = (taskId: string) => {
    updateCase((c) => ({
      ...c,
      tasks: c.tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t)),
    }));
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTaskTitle.trim();
    if (!trimmed) return;
    updateCase((c) => ({
      ...c,
      tasks: [
        ...c.tasks,
        { id: `t-${Date.now()}`, title: trimmed, due: "Upcoming", done: false },
      ],
    }));
    setNewTaskTitle("");
  };

  const handleAskCaseAi = (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed) return;
    const userMsg: CaseAiMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    const pendingCount = currentCase.evidence.filter((e) => e.status !== "Verified").length;
    const replyText = `[Demo Case AI • ${currentCase.id}] Based on "${
      primaryDoc?.fileName ?? "Case Document"
    }" and ${currentCase.evidence.length} exhibits (${pendingCount} awaiting verification): Focus on ${currentCase.forum} jurisdiction, verify all exhibits before "${currentCase.nextHearing}", and cross-check statutory relief against client-confirmed dates.`;

    setAiMessages((prev) => [
      ...prev,
      userMsg,
      { id: `a-${Date.now() + 1}`, role: "assistant", text: replyText },
    ]);
    setAiInput("");
  };

  const tabs: { key: WorkspaceTab; label: string }[] = [
    { key: "overview", label: "Overview" },
    { key: "documents", label: `Documents (${currentCase.documents.length})` },
    { key: "evidence", label: `Evidence (${currentCase.evidence.length})` },
    { key: "ai-assistant", label: "AI Case Assistant" },
    { key: "tasks", label: `Tasks & Hearings (${currentCase.tasks.length})` },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-2">
        <Link
          href="/advocate/cases"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#17212B]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to My Cases
        </Link>
        <span className="text-xs font-medium text-slate-500 tabular-nums">{currentCase.id}</span>
      </div>

      {/* Case Header Banner */}
      <section className="bg-white border border-slate-200 rounded-md p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#C8E6A0] text-[#17212B] text-xs font-semibold">
              {currentCase.status} Case
            </span>
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              {currentCase.id} • {currentCase.forum}
            </span>
          </div>
          <h1 className="font-display text-2xl font-bold text-[#17212B] mt-1">
            {currentCase.title}
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            Client: {currentCase.clientName} • Category: {currentCase.category} • Next Hearing:{" "}
            {currentCase.nextHearing}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          {primaryDoc && (
            <Link
              href={`/advocate/cases/${currentCase.id}/documents/${primaryDoc.id}`}
              className="px-3.5 py-2 rounded border border-slate-200 bg-[#F6F5F0] hover:border-[#315CFF] text-xs font-semibold text-[#17212B]"
            >
              Case Document Viewer
            </Link>
          )}
          {primaryEvidence && (
            <Link
              href={`/advocate/cases/${currentCase.id}/evidence/${primaryEvidence.id}`}
              className="px-3.5 py-2 rounded border border-slate-200 bg-[#F6F5F0] hover:border-[#315CFF] text-xs font-semibold text-[#17212B]"
            >
              Evidence Viewer ({currentCase.evidence.length})
            </Link>
          )}
          <Link
            href={`/advocate/messages/${currentCase.conversationId}`}
            className="px-3.5 py-2 rounded bg-[#17212B] hover:bg-[#315CFF] text-white text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <MessageSquare className="w-3.5 h-3.5" /> Message Client
          </Link>
        </div>
      </section>

      {/* Workspace Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {tabs.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors inline-flex items-center gap-1.5 ${
                active
                  ? "bg-[#315CFF] text-white"
                  : "bg-white border border-slate-200 text-[#17212B] hover:border-[#315CFF]"
              }`}
            >
              {tab.key === "ai-assistant" && <Sparkles className="w-3.5 h-3.5" />}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-5">
            <section className="bg-white border border-slate-200 rounded-md p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <h2 className="font-display text-base font-semibold text-[#17212B]">
                  Case Summary &amp; Client-Approved Document
                </h2>
                {primaryDoc && (
                  <Link
                    href={`/advocate/cases/${currentCase.id}/documents/${primaryDoc.id}`}
                    className="text-xs font-semibold text-[#315CFF] hover:underline"
                  >
                    Open Full Viewer →
                  </Link>
                )}
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{currentCase.summary}</p>
            </section>

            <section className="bg-white border border-slate-200 rounded-md p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <h2 className="font-display text-base font-semibold text-[#17212B]">
                  Uploaded Evidence &amp; Verification
                </h2>
                {primaryEvidence && (
                  <Link
                    href={`/advocate/cases/${currentCase.id}/evidence/${primaryEvidence.id}`}
                    className="text-xs font-semibold text-[#315CFF] hover:underline"
                  >
                    Inspect All in Viewer →
                  </Link>
                )}
              </div>
              <div className="divide-y divide-slate-200">
                {currentCase.evidence.map((ev) => (
                  <Link
                    key={ev.id}
                    href={`/advocate/cases/${currentCase.id}/evidence/${ev.id}`}
                    className="py-2.5 flex items-center justify-between gap-2 hover:bg-[#F6F5F0]/50 px-1 rounded"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#17212B] truncate">{ev.fileName}</p>
                      <p className="text-xs text-slate-500">
                        {ev.exhibitLabel} • {ev.meta}
                      </p>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-semibold shrink-0 ${
                        ev.status === "Verified"
                          ? "bg-[#C8E6A0] text-[#17212B]"
                          : ev.status === "Flagged"
                          ? "bg-red-100 text-red-900"
                          : "bg-amber-100 text-amber-900"
                      }`}
                    >
                      {ev.status}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <section className="bg-white border border-slate-200 rounded-md p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <h2 className="font-display text-base font-semibold text-[#17212B]">
                  Upcoming Tasks &amp; Hearings
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab("tasks")}
                  className="text-xs font-semibold text-[#315CFF] hover:underline"
                >
                  Manage All
                </button>
              </div>
              <div className="space-y-2">
                {currentCase.tasks.slice(0, 3).map((t) => (
                  <label
                    key={t.id}
                    className="flex items-start gap-2.5 p-2.5 rounded bg-[#F6F5F0] border border-slate-200 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={t.done}
                      onChange={() => handleToggleTask(t.id)}
                      className="mt-0.5 rounded border-slate-300 text-[#315CFF]"
                    />
                    <span className="text-xs text-[#17212B]">
                      <span className={t.done ? "line-through text-slate-400" : "font-medium"}>
                        {t.title}
                      </span>
                      <span className="block text-slate-500 mt-0.5">Due: {t.due}</span>
                    </span>
                  </label>
                ))}
              </div>
            </section>

            <section className="bg-white border border-slate-200 rounded-md p-5 space-y-3">
              <h2 className="font-display text-base font-semibold text-[#17212B] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#315CFF]" /> Case-Scoped AI Assistant
              </h2>
              <p className="text-xs text-slate-600">
                Analyze clauses, inconsistencies, and missing exhibits specifically for{" "}
                {currentCase.id}.
              </p>
              <button
                type="button"
                onClick={() => setActiveTab("ai-assistant")}
                className="w-full py-2 px-3 rounded bg-[#315CFF] text-white hover:bg-[#17212B] text-xs font-semibold transition-colors"
              >
                Open AI Case Assistant Tab
              </button>
            </section>
          </div>
        </div>
      )}

      {activeTab === "documents" && (
        <section className="bg-white border border-slate-200 rounded-md divide-y divide-slate-200">
          {currentCase.documents.map((doc) => (
            <div
              key={doc.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#315CFF]" />
                  <h3 className="font-display text-base font-semibold text-[#17212B]">
                    {doc.fileName}
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-[#C8E6A0] text-[#17212B] text-xs font-semibold">
                    {doc.version}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  {doc.status} • {doc.sections.length} section(s)
                </p>
              </div>
              <Link
                href={`/advocate/cases/${currentCase.id}/documents/${doc.id}`}
                className="px-4 py-2 rounded bg-[#315CFF] text-white hover:bg-[#17212B] text-xs font-semibold text-center"
              >
                Open Document Viewer
              </Link>
            </div>
          ))}
        </section>
      )}

      {activeTab === "evidence" && (
        <section className="bg-white border border-slate-200 rounded-md divide-y divide-slate-200">
          {currentCase.evidence.map((ev) => (
            <div
              key={ev.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Paperclip className="w-4 h-4 text-[#315CFF]" />
                  <h3 className="font-display text-base font-semibold text-[#17212B]">
                    {ev.fileName}
                  </h3>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                      ev.status === "Verified"
                        ? "bg-[#C8E6A0] text-[#17212B]"
                        : ev.status === "Flagged"
                        ? "bg-red-100 text-red-900"
                        : "bg-amber-100 text-amber-900"
                    }`}
                  >
                    {ev.status}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  {ev.exhibitLabel} • {ev.fileType} • {ev.meta}
                </p>
              </div>
              <Link
                href={`/advocate/cases/${currentCase.id}/evidence/${ev.id}`}
                className="px-4 py-2 rounded border border-slate-200 bg-[#F6F5F0] hover:border-[#315CFF] text-xs font-semibold text-[#17212B] text-center"
              >
                Inspect in Evidence Viewer
              </Link>
            </div>
          ))}
        </section>
      )}

      {activeTab === "ai-assistant" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-md p-5 space-y-4">
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#C8E6A0] text-[#17212B] text-xs font-semibold">
                Scoped to {currentCase.id}
              </span>
              <h2 className="font-display text-lg font-semibold text-[#17212B] mt-2">
                AI Case Assistant
              </h2>
              <p className="text-xs text-slate-600 mt-1">
                Responses are grounded in {currentCase.clientName}&apos;s case documents and
                exhibits (Demo AI UI).
              </p>
            </div>

            <div className="border-t border-slate-200 pt-3 space-y-1.5">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Loaded Case Files
              </p>
              {currentCase.documents.map((d) => (
                <div
                  key={d.id}
                  className="p-2 rounded bg-[#F6F5F0] border border-slate-200 text-xs font-medium text-[#17212B] truncate"
                >
                  {d.fileName}
                </div>
              ))}
              {currentCase.evidence.map((e) => (
                <div
                  key={e.id}
                  className="p-2 rounded bg-[#F6F5F0] border border-slate-200 text-xs font-medium text-[#17212B] truncate"
                >
                  {e.fileName}
                </div>
              ))}
            </div>

            <div className="border-t border-slate-200 pt-3 space-y-2">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Quick Prompts
              </p>
              {[
                "Check clause conflicts & statutory relief",
                "List missing annexures for next hearing",
                "Summarize timeline & payment proof",
              ].map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleAskCaseAi(prompt)}
                  className="w-full text-left p-2.5 rounded bg-[#315CFF]/10 text-[#315CFF] hover:bg-[#315CFF] hover:text-white text-xs font-semibold transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </aside>

          <section className="lg:col-span-8 bg-white border border-slate-200 rounded-md flex flex-col overflow-hidden">
            <div className="p-5 flex flex-col gap-3 min-h-[380px] max-h-[480px] overflow-y-auto bg-[#F6F5F0]/40">
              {aiMessages.map((m) => (
                <div
                  key={m.id}
                  className={`max-w-[85%] p-3.5 rounded-md text-sm ${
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
                    {m.role === "user" ? "You" : `Nyaya Saarathi Case AI • ${currentCase.id}`}
                  </p>
                  <p className="leading-relaxed">{m.text}</p>
                </div>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAskCaseAi(aiInput);
              }}
              className="p-4 border-t border-slate-200 flex items-center gap-2 bg-white"
            >
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder={`Ask about ${currentCase.id} clauses, gaps, or drafting...`}
                className="flex-1 px-3.5 py-2.5 rounded bg-[#F6F5F0] border border-slate-200 text-sm"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded bg-[#315CFF] text-white hover:bg-[#17212B] text-sm font-semibold inline-flex items-center gap-1.5"
              >
                <Send className="w-4 h-4" /> Ask AI
              </button>
            </form>
          </section>
        </div>
      )}

      {activeTab === "tasks" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-white border border-slate-200 rounded-md p-5 space-y-4">
            <h2 className="font-display text-base font-semibold text-[#17212B] flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-[#315CFF]" /> Case Tasks
            </h2>
            <form onSubmit={handleAddTask} className="flex gap-2">
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Add new case task..."
                className="flex-1 px-3 py-2 rounded bg-[#F6F5F0] border border-slate-200 text-sm"
              />
              <button
                type="submit"
                className="px-3.5 py-2 rounded bg-[#315CFF] text-white text-xs font-semibold inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </form>
            <div className="space-y-2">
              {currentCase.tasks.map((t) => (
                <label
                  key={t.id}
                  className="flex items-start gap-2.5 p-3 rounded bg-[#F6F5F0] border border-slate-200 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={t.done}
                    onChange={() => handleToggleTask(t.id)}
                    className="mt-0.5 rounded border-slate-300 text-[#315CFF]"
                  />
                  <span className="text-sm text-[#17212B]">
                    <span className={t.done ? "line-through text-slate-400" : "font-medium"}>
                      {t.title}
                    </span>
                    <span className="block text-xs text-slate-500 mt-0.5">Due: {t.due}</span>
                  </span>
                </label>
              ))}
            </div>
          </section>

          <section className="bg-white border border-slate-200 rounded-md p-5 space-y-4">
            <h2 className="font-display text-base font-semibold text-[#17212B] flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#315CFF]" /> Hearings Schedule
            </h2>
            {currentCase.hearings.length === 0 ? (
              <p className="text-sm text-slate-500">No hearings scheduled yet.</p>
            ) : (
              <div className="space-y-3">
                {currentCase.hearings.map((h) => (
                  <div
                    key={`${h.date}-${h.title}`}
                    className="p-3.5 rounded bg-[#F6F5F0] border border-slate-200 space-y-1"
                  >
                    <p className="text-xs font-semibold text-[#315CFF] tabular-nums">{h.date}</p>
                    <p className="text-sm font-semibold text-[#17212B]">{h.title}</p>
                    <p className="text-xs text-slate-600">{h.forum}</p>
                    <p className="text-xs text-slate-500">{h.notes}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
