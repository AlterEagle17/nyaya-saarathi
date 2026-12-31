"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  CheckSquare,
  Download,
  ExternalLink,
  FileText,
  LayoutGrid,
  MessageSquare,
  Paperclip,
  Pencil,
  Plus,
  Send,
  Sparkles,
  Trash2,
  XCircle,
} from "lucide-react";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  DEFAULT_ADVOCATE_CASES,
  loadAdvocateCases,
  saveAdvocateCases,
  type AdvocateCaseItem,
  type AdvocateEvidenceItem,
} from "@/features/advocate/portal-store";

type WorkspaceTab = "overview" | "documents" | "evidence" | "ai-assistant" | "tasks";

interface CaseAiMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  sources?: string[];
}

function getEvidenceBadgeClass(status: AdvocateEvidenceItem["status"]): string {
  if (status === "Verified") return "bg-[#C8E6A0] text-[#17212B]";
  if (status === "Flagged") return "bg-red-100 text-red-900";
  return "bg-amber-100 text-amber-900";
}

function parseHearingTimestamp(dateStr: string): number {
  const normalized = dateStr.replace("•", " ").replace(/\s+/g, " ").trim();
  const parsed = Date.parse(normalized);
  return Number.isNaN(parsed) ? Number.MAX_SAFE_INTEGER : parsed;
}

function formatHearingDateTime(isoDate: string, time24: string): string {
  const dateObj = new Date(`${isoDate}T${time24}`);
  if (Number.isNaN(dateObj.getTime())) return `${isoDate} • ${time24}`;
  const datePart = dateObj.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const timePart = dateObj.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  return `${datePart} • ${timePart}`;
}

function parseHearingInputs(dateStr: string): { date: string; time: string } {
  const normalized = dateStr.replace("•", " ").replace(/\s+/g, " ").trim();
  const parsed = new Date(normalized);
  if (Number.isNaN(parsed.getTime())) return { date: "", time: "" };
  const yyyy = parsed.getFullYear();
  const mm = String(parsed.getMonth() + 1).padStart(2, "0");
  const dd = String(parsed.getDate()).padStart(2, "0");
  const hh = String(parsed.getHours()).padStart(2, "0");
  const min = String(parsed.getMinutes()).padStart(2, "0");
  return { date: `${yyyy}-${mm}-${dd}`, time: `${hh}:${min}` };
}

function getTodayIsoDate(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export default function AdvocateCaseWorkspacePage() {
  const params = useParams<{ caseId: string }>();
  const caseId = params?.caseId ?? "";

  const [cases, setCases] = useState<AdvocateCaseItem[]>(DEFAULT_ADVOCATE_CASES);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("overview");
  const [isStuck, setIsStuck] = useState(false);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const [selectedDocIndex, setSelectedDocIndex] = useState(0);
  const [selectedEvidenceId, setSelectedEvidenceId] = useState<string>("");
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [taskToDelete, setTaskToDelete] = useState<{ id: string; title: string } | null>(null);

  const [hearingModalOpen, setHearingModalOpen] = useState(false);
  const [editingHearingIdx, setEditingHearingIdx] = useState<number | null>(null);
  const [hearingTitle, setHearingTitle] = useState("");
  const [hearingDate, setHearingDate] = useState("");
  const [hearingTime, setHearingTime] = useState("");
  const [hearingForum, setHearingForum] = useState("");
  const [hearingLocation, setHearingLocation] = useState("");
  const [hearingNotes, setHearingNotes] = useState("");
  const [hearingError, setHearingError] = useState<string | null>(null);
  const [hearingIdxToDelete, setHearingIdxToDelete] = useState<number | null>(null);

  const [aiInput, setAiInput] = useState("");
  const [aiMessages, setAiMessages] = useState<CaseAiMessage[]>([]);
  const [pendingVerifyAction, setPendingVerifyAction] = useState<{
    evidenceId: string;
    fileName: string;
    nextStatus: AdvocateEvidenceItem["status"];
    title: string;
    description: string;
    confirmLabel: string;
    danger?: boolean;
  } | null>(null);

  useEffect(() => {
    setCases(loadAdvocateCases());
  }, []);

  useEffect(() => {
    const el = stickyRef.current;
    const scrollParent = el?.closest(".overflow-y-auto") ?? null;
    if (!scrollParent) return;
    const onScroll = () => {
      setIsStuck(scrollParent.scrollTop > 12);
    };
    onScroll();
    scrollParent.addEventListener("scroll", onScroll, { passive: true });
    return () => scrollParent.removeEventListener("scroll", onScroll);
  }, []);

  const currentCase = cases.find((c) => c.id === caseId) ?? cases[0];

  useEffect(() => {
    if (!currentCase) return;
    setSelectedDocIndex(0);
    setSelectedEvidenceId(currentCase.evidence[0]?.id ?? "");
    setDownloadNotice(null);
    setAiMessages([
      {
        id: "init-1",
        role: "assistant",
        text: `Case context loaded for ${currentCase.id} (${currentCase.title}). Ask about clause conflicts, missing annexures, or hearing preparation. (Demo AI suggestion — advocate review required.)`,
        sources: [
          ...currentCase.documents.map((d) => d.fileName),
          ...currentCase.evidence.slice(0, 2).map((e) => e.exhibitLabel),
        ],
      },
    ]);
  }, [currentCase?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!currentCase) {
    return (
      <div className="bg-white border border-ink/12 rounded-2xl p-8 text-center space-y-3">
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
  const selectedDoc = currentCase.documents[selectedDocIndex] ?? primaryDoc;
  const selectedEvidence =
    currentCase.evidence.find((e) => e.id === selectedEvidenceId) ??
    currentCase.evidence[0];
  const pendingEvidence = currentCase.evidence.filter(
    (e) => e.status === "Pending Review"
  );
  const outstandingTasks = currentCase.tasks.filter((t) => !t.done);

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

  const handleConfirmDeleteTask = () => {
    if (!taskToDelete) return;
    updateCase((c) => ({
      ...c,
      tasks: c.tasks.filter((t) => t.id !== taskToDelete.id),
    }));
    setTaskToDelete(null);
  };

  const openAddHearingModal = () => {
    setEditingHearingIdx(null);
    setHearingTitle("");
    setHearingDate("");
    setHearingTime("10:30");
    setHearingForum(currentCase.forum);
    setHearingLocation("");
    setHearingNotes("");
    setHearingError(null);
    setHearingModalOpen(true);
  };

  const openEditHearingModal = (idx: number) => {
    const target = currentCase.hearings[idx];
    if (!target) return;
    const { date, time } = parseHearingInputs(target.date);
    setEditingHearingIdx(idx);
    setHearingTitle(target.title);
    setHearingDate(date);
    setHearingTime(time || "10:30");
    setHearingForum(target.forum);
    setHearingLocation(target.location ?? "");
    setHearingNotes(target.notes);
    setHearingError(null);
    setHearingModalOpen(true);
  };

  const handleSaveHearing = (e: React.FormEvent) => {
    e.preventDefault();
    const title = hearingTitle.trim();
    const forum = hearingForum.trim();
    if (!title || !hearingDate || !hearingTime || !forum) {
      setHearingError("Please fill in Hearing Title, Date, Time, and Court / Forum.");
      return;
    }

    const todayIso = getTodayIsoDate();
    if (hearingDate < todayIso) {
      setHearingError("Hearing date cannot be in the past.");
      return;
    }

    const formattedDate = formatHearingDateTime(hearingDate, hearingTime);
    const nextEntry = {
      id:
        editingHearingIdx !== null
          ? currentCase.hearings[editingHearingIdx]?.id ?? `h-${Date.now()}`
          : `h-${Date.now()}`,
      date: formattedDate,
      title,
      forum,
      location: hearingLocation.trim() || undefined,
      notes: hearingNotes.trim(),
    };

    updateCase((c) => {
      const updatedList =
        editingHearingIdx !== null
          ? c.hearings.map((h, i) => (i === editingHearingIdx ? nextEntry : h))
          : [...c.hearings, nextEntry];

      const sorted = [...updatedList].sort(
        (a, b) => parseHearingTimestamp(a.date) - parseHearingTimestamp(b.date)
      );

      return {
        ...c,
        hearings: sorted,
      };
    });

    setHearingModalOpen(false);
    setEditingHearingIdx(null);
    setHearingError(null);
  };

  const handleConfirmDeleteHearing = () => {
    if (hearingIdxToDelete === null) return;
    updateCase((c) => ({
      ...c,
      hearings: c.hearings.filter((_, idx) => idx !== hearingIdxToDelete),
    }));
    setHearingIdxToDelete(null);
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
    const replyText = `Based on "${
      selectedDoc?.fileName ?? "Case Document"
    }" and ${currentCase.evidence.length} authorized exhibits (${pendingCount} awaiting verification): Focus on ${currentCase.forum} jurisdiction, verify pending exhibits before "${currentCase.nextHearing}", and cross-check statutory relief against client-confirmed dates.`;

    setAiMessages((prev) => [
      ...prev,
      userMsg,
      {
        id: `a-${Date.now() + 1}`,
        role: "assistant",
        text: replyText,
        sources: [
          selectedDoc?.fileName ?? "Case Document",
          ...currentCase.evidence.map((e) => `${e.exhibitLabel}: ${e.fileName}`),
        ],
      },
    ]);
    setAiInput("");
  };

  const handleConfirmEvidenceDecision = () => {
    if (!pendingVerifyAction) return;
    updateCase((c) => ({
      ...c,
      evidence: c.evidence.map((ev) =>
        ev.id === pendingVerifyAction.evidenceId
          ? { ...ev, status: pendingVerifyAction.nextStatus }
          : ev
      ),
    }));
    setPendingVerifyAction(null);
  };

  const tabs: {
    key: WorkspaceTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { key: "overview", label: "Overview", icon: LayoutGrid },
    { key: "documents", label: `Documents (${currentCase.documents.length})`, icon: FileText },
    { key: "evidence", label: `Evidence (${currentCase.evidence.length})`, icon: Paperclip },
    { key: "ai-assistant", label: "AI Case Assistant", icon: Sparkles },
    { key: "tasks", label: `Tasks & Hearings (${currentCase.tasks.length})`, icon: CheckSquare },
  ];

  return (
    <div className="text-ink">
      {/* Unified Primary Ink Sticky Case Identity & Navigation Header */}
      <div
        ref={stickyRef}
        className={`sticky top-0 z-20 bg-ink text-ivory border-b border-white/10 transition-shadow duration-150 ${
          isStuck ? "shadow-[0_8px_24px_rgba(23,33,43,0.22)]" : ""
        }`}
      >
        {/* Row 1: Case Identity (aligned 72px height & full-width border with Sidebar Brand Header) */}
        <div className="border-b border-white/10">
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
            <header className="py-3 lg:py-0 lg:h-[72px] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <Link
                    href="/advocate/cases"
                    className="inline-flex items-center gap-1 font-medium text-[#C8E6A0] hover:underline"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back to My Cases</span>
                  </Link>
                  <span className="text-white/25">•</span>
                  <span className="font-mono font-semibold text-white/80 tabular-nums">
                    {currentCase.id}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#C8E6A0] text-[#17212B] text-[11px] font-semibold">
                    {currentCase.status} Case
                  </span>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <h1 className="font-display text-lg sm:text-xl font-semibold tracking-tight text-white truncate">
                    {currentCase.title}
                  </h1>
                  <p className="text-xs text-white/70 truncate">
                    {currentCase.clientName} • {currentCase.category} • {currentCase.forum}
                    {currentCase.nextHearing ? ` • Next Hearing: ${currentCase.nextHearing}` : ""}
                  </p>
                </div>
              </div>

              <Link
                href={`/advocate/messages?conversationId=${encodeURIComponent(
                  currentCase.conversationId
                )}&caseId=${encodeURIComponent(currentCase.id)}`}
                className="px-3.5 py-2 rounded-xl border border-white/15 bg-white/10 hover:bg-[#315CFF] hover:border-[#315CFF] text-xs font-semibold text-white inline-flex items-center gap-2 transition-colors shrink-0 self-start lg:self-center"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Message Client</span>
              </Link>
            </header>
          </div>
        </div>

        {/* Row 2: Primary Case Navigation */}
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
          <nav
            aria-label="Case Workspace Navigation"
            className="py-2 flex flex-wrap items-center gap-1.5"
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.key;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  aria-current={active ? "page" : undefined}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-150 inline-flex items-center gap-2 cursor-pointer ${
                    active
                      ? "bg-[#315CFF] text-white shadow-sm shadow-[#315CFF]/30"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Case Workspace Content */}
      <div className="max-w-7xl mx-auto p-gutter-md sm:p-gutter-lg lg:p-gutter-xl space-y-5">

      {/* 3. Tab Content (Natural flow, zero nested scrollbars) */}
      {activeTab === "overview" && (
        <div className="bg-white border border-ink/10 rounded-2xl shadow-[0_1px_3px_rgba(23,33,43,0.04)] grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] divide-y lg:divide-y-0 lg:divide-x divide-ink/10">
          {/* LEFT — Main Case Information */}
          <div className="p-6 space-y-6">
            <section className="space-y-2">
              <h2 className="font-display text-sm font-semibold text-ink">
                Case summary
              </h2>
              <p className="text-sm text-ink/80 leading-relaxed">
                {currentCase.summary}
              </p>
            </section>

            <section className="pt-5 border-t border-ink/10 space-y-3">
              <h2 className="font-display text-sm font-semibold text-ink">
                Client-approved case document
              </h2>
              {primaryDoc ? (
                <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#F6F5F0]/75 border border-ink/10">
                  <div className="min-w-0 flex items-center gap-3">
                    <span className="w-9 h-9 rounded-lg bg-white border border-ink/10 text-cobalt flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink truncate">
                        {primaryDoc.fileName}
                      </p>
                      <p className="text-xs text-ink/60">
                        {primaryDoc.version} • {primaryDoc.status}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDocIndex(0);
                      setActiveTab("documents");
                    }}
                    className="px-3.5 py-2 rounded-lg bg-cobalt text-white text-xs font-semibold hover:bg-ink transition-colors cursor-pointer shrink-0"
                  >
                    View Document
                  </button>
                </div>
              ) : null}
            </section>

            <section className="pt-5 border-t border-ink/10 space-y-3">
              <h2 className="font-display text-sm font-semibold text-ink">
                Case details
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm">
                <div className="flex justify-between gap-3 py-1.5 border-b border-ink/8">
                  <dt className="text-ink/55">Client</dt>
                  <dd className="font-medium text-ink">{currentCase.clientName}</dd>
                </div>
                <div className="flex justify-between gap-3 py-1.5 border-b border-ink/8">
                  <dt className="text-ink/55">Legal category</dt>
                  <dd className="font-medium text-ink">{currentCase.category}</dd>
                </div>
                <div className="flex justify-between gap-3 py-1.5 border-b border-ink/8">
                  <dt className="text-ink/55">Court / Forum</dt>
                  <dd className="font-medium text-ink">{currentCase.forum}</dd>
                </div>
                <div className="flex justify-between gap-3 py-1.5 border-b border-ink/8">
                  <dt className="text-ink/55">Evidence</dt>
                  <dd className="font-medium text-ink">
                    {currentCase.evidence.length} files ({pendingEvidence.length} pending)
                  </dd>
                </div>
              </dl>
            </section>
          </div>

          {/* RIGHT — Actionable Case Updates */}
          <aside className="p-6 bg-[#F6F5F0]/45 space-y-6 rounded-b-2xl lg:rounded-bl-none lg:rounded-r-2xl">
            {/* Pending Evidence Reviews */}
            <section className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-sm font-semibold text-ink">
                  Pending evidence reviews
                </h2>
                {pendingEvidence.length > 0 ? (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold">
                    {pendingEvidence.length} pending
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#C8E6A0] text-[#17212B] text-xs font-semibold">
                    All verified
                  </span>
                )}
              </div>

              {pendingEvidence.length === 0 ? (
                <p className="text-xs text-ink/65">
                  No exhibits awaiting review.
                </p>
              ) : (
                <div className="space-y-2">
                  {pendingEvidence.map((ev) => (
                    <div
                      key={ev.id}
                      className="p-3.5 rounded-xl bg-amber-50/90 border border-amber-200 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-ink truncate">
                          {ev.fileName}
                        </p>
                        <p className="text-xs text-ink/65 mt-0.5">
                          {ev.exhibitLabel} • {ev.fileType}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedEvidenceId(ev.id);
                          setActiveTab("evidence");
                        }}
                        className="px-3 py-1.5 rounded-lg bg-cobalt text-white text-xs font-semibold hover:bg-ink transition-colors shrink-0 cursor-pointer"
                      >
                        Inspect
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Next Upcoming Hearing */}
            <section className="pt-5 border-t border-ink/10 space-y-2">
              <h2 className="font-display text-sm font-semibold text-ink">
                Next upcoming hearing
              </h2>
              {currentCase.hearings[0] ? (
                <div className="p-3.5 rounded-xl bg-white border border-ink/10 space-y-1">
                  <p className="text-xs font-semibold text-cobalt tabular-nums">
                    {currentCase.hearings[0].date}
                  </p>
                  <p className="text-sm font-semibold text-ink">
                    {currentCase.hearings[0].title}
                  </p>
                  <p className="text-xs text-ink/60">
                    {currentCase.hearings[0].forum}
                  </p>
                </div>
              ) : (
                <p className="text-xs text-ink/60">No hearing scheduled.</p>
              )}
            </section>

            {/* Outstanding Tasks */}
            <section className="pt-5 border-t border-ink/10 space-y-2.5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-sm font-semibold text-ink">
                  Outstanding tasks ({outstandingTasks.length})
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab("tasks")}
                  className="text-xs font-semibold text-cobalt hover:underline cursor-pointer"
                >
                  View all
                </button>
              </div>
              <div className="divide-y divide-ink/10 bg-white border border-ink/10 rounded-xl px-3.5">
                {currentCase.tasks.slice(0, 3).map((t) => (
                  <label
                    key={t.id}
                    className="flex items-start gap-2.5 py-2.5 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={t.done}
                      onChange={() => handleToggleTask(t.id)}
                      className="mt-0.5 rounded border-ink/30 text-[#315CFF]"
                    />
                    <span className="text-xs text-ink flex-1">
                      <span className={t.done ? "line-through text-ink/45" : "font-medium"}>
                        {t.title}
                      </span>
                      <span className="block text-[11px] text-ink/55 mt-0.5">
                        Due: {t.due}
                      </span>
                    </span>
                    {t.done ? (
                      <span className="px-2 py-0.5 rounded-full bg-[#C8E6A0] text-[#17212B] text-[10px] font-semibold">
                        Done
                      </span>
                    ) : null}
                  </label>
                ))}
              </div>
            </section>
          </aside>
        </div>
      )}

      {/* TAB 2: DOCUMENTS */}
      {activeTab === "documents" && (
        <div className="space-y-5">
          {/* Document List */}
          <section className="bg-white border border-ink/10 rounded-2xl shadow-[0_1px_3px_rgba(23,33,43,0.04)] overflow-hidden">
            <div className="px-5 py-3.5 border-b border-ink/10 flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold text-ink">
                Client-approved case documents
              </h2>
              <span className="text-xs text-ink/55">
                {currentCase.documents.length} document{currentCase.documents.length === 1 ? "" : "s"}
              </span>
            </div>

            <div className="divide-y divide-ink/10">
              {currentCase.documents.map((doc, idx) => {
                const isSelected = idx === selectedDocIndex;
                return (
                  <div
                    key={doc.id}
                    className={`px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                      isSelected ? "bg-[#F6F5F0]/70" : "hover:bg-[#F6F5F0]/40"
                    }`}
                  >
                    <div className="min-w-0 flex items-start gap-3">
                      <FileText className="w-4 h-4 text-cobalt mt-0.5 shrink-0" />
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-sm font-semibold text-ink truncate">
                          {doc.fileName}
                        </p>
                        <p className="text-xs text-ink/60">
                          Client-Approved Case Document • {doc.version} • Locked {doc.lockedDate}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#C8E6A0] text-[#17212B] text-xs font-semibold">
                        {doc.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedDocIndex(idx);
                          setDownloadNotice(null);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-cobalt text-white text-xs font-semibold hover:bg-ink transition-colors cursor-pointer"
                      >
                        {isSelected ? "Previewing" : "View"}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setDownloadNotice(
                            `Demo preview: "${doc.fileName}" download requires Supabase Storage.`
                          )
                        }
                        className="px-3 py-1.5 rounded-lg border border-ink/15 bg-white text-ink text-xs font-medium inline-flex items-center gap-1.5 hover:border-cobalt cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {downloadNotice ? (
            <p
              role="status"
              className="px-4 py-2.5 rounded-xl bg-[#F0F8E7] border border-[#C8E6A0] text-xs font-medium text-ink"
            >
              {downloadNotice}
            </p>
          ) : null}

          {/* Inline Document Preview */}
          {selectedDoc ? (
            <article className="bg-white border border-ink/10 rounded-2xl shadow-[0_1px_3px_rgba(23,33,43,0.04)] p-6 sm:p-8 space-y-5">
              <header className="border-b border-ink/10 pb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-cobalt">
                    {currentCase.id} • {selectedDoc.version}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-ink mt-0.5">
                    {selectedDoc.fileName}
                  </h3>
                </div>
                <Link
                  href={`/advocate/cases/${currentCase.id}/documents/${selectedDoc.id}`}
                  className="text-xs font-semibold text-cobalt hover:underline inline-flex items-center gap-1"
                >
                  <span>Open Full-Page Viewer</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </header>

              <div className="space-y-4">
                {selectedDoc.sections.map((sec) => (
                  <section key={sec.title} className="space-y-1.5">
                    <h4 className="font-display text-sm font-semibold text-ink">
                      {sec.title}
                    </h4>
                    <p className="text-sm text-ink/80 leading-relaxed">
                      {sec.content}
                    </p>
                    {sec.highlight ? (
                      <p className="text-xs text-ink/80 bg-[#F6F5F0] border-l-2 border-cobalt px-3.5 py-2.5 rounded-r-lg">
                        {sec.highlight}
                      </p>
                    ) : null}
                  </section>
                ))}
              </div>
            </article>
          ) : null}
        </div>
      )}

      {/* TAB 3: EVIDENCE */}
      {activeTab === "evidence" && (
        <div className="bg-white border border-ink/10 rounded-2xl shadow-[0_1px_3px_rgba(23,33,43,0.04)] grid grid-cols-1 lg:grid-cols-[340px_1fr] divide-y lg:divide-y-0 lg:divide-x divide-ink/10">
          {/* Evidence List */}
          <aside className="divide-y divide-ink/10">
            {currentCase.evidence.map((ev) => {
              const isSelected = selectedEvidence?.id === ev.id;
              const isPending = ev.status === "Pending Review";
              return (
                <div
                  key={ev.id}
                  className={`p-4 flex items-center justify-between gap-3 transition-colors ${
                    isSelected
                      ? "bg-[#F6F5F0] border-l-2 border-l-cobalt"
                      : isPending
                      ? "bg-amber-50/50 hover:bg-amber-50"
                      : "hover:bg-[#F6F5F0]/50"
                  }`}
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${getEvidenceBadgeClass(
                          ev.status
                        )}`}
                      >
                        {ev.status}
                      </span>
                      <span className="text-xs text-ink/55">{ev.exhibitLabel}</span>
                    </div>
                    <p className="text-xs font-semibold text-ink truncate">
                      {ev.fileName}
                    </p>
                    <p className="text-[11px] text-ink/55">
                      {ev.fileType} • {ev.meta}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedEvidenceId(ev.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 cursor-pointer transition-colors ${
                      isSelected
                        ? "bg-cobalt text-white"
                        : "border border-ink/15 bg-white text-ink hover:border-cobalt hover:text-cobalt"
                    }`}
                  >
                    {isSelected ? "Inspecting" : "Inspect"}
                  </button>
                </div>
              );
            })}
          </aside>

          {/* Single Selected Evidence Viewer */}
          <div className="p-6">
            {selectedEvidence ? (
              <div className="space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-ink/10 pb-4">
                  <div>
                    <p className="text-xs font-semibold text-cobalt">
                      {selectedEvidence.exhibitLabel} • {selectedEvidence.fileType}
                    </p>
                    <h2 className="font-display text-lg font-semibold text-ink mt-0.5">
                      {selectedEvidence.fileName}
                    </h2>
                    <p className="text-xs text-ink/60 mt-0.5">
                      {selectedEvidence.meta}
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${getEvidenceBadgeClass(
                      selectedEvidence.status
                    )}`}
                  >
                    {selectedEvidence.status}
                  </span>
                </div>

                <div className="h-56 rounded-xl border border-ink/10 bg-[#F6F5F0]/70 flex flex-col items-center justify-center text-ink/60 gap-2 px-4 text-center">
                  <Paperclip className="w-8 h-8" />
                  <p className="text-xs font-medium text-ink">
                    Preview: {selectedEvidence.fileName} (Demo Placeholder)
                  </p>
                  <Link
                    href={`/advocate/cases/${currentCase.id}/evidence/${selectedEvidence.id}`}
                    className="text-xs font-semibold text-cobalt hover:underline"
                  >
                    Open Full-Page Evidence Viewer →
                  </Link>
                </div>

                <div className="p-4 rounded-xl bg-[#F6F5F0]/60 border border-ink/10 text-xs text-ink/80 leading-relaxed space-y-1.5">
                  <p>
                    <strong>Summary:</strong> {selectedEvidence.previewText}
                  </p>
                  {selectedEvidence.clauseNote ? (
                    <p className="text-ink/70">
                      <strong>Clause note:</strong> {selectedEvidence.clauseNote}
                    </p>
                  ) : null}
                </div>

                <div className="pt-2 border-t border-ink/10 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setPendingVerifyAction({
                        evidenceId: selectedEvidence.id,
                        fileName: selectedEvidence.fileName,
                        nextStatus: "Verified",
                        title: "Mark Evidence as Verified",
                        description: `Confirm that "${selectedEvidence.fileName}" is legible and verified for ${currentCase.id}?`,
                        confirmLabel: "Mark as Verified",
                      })
                    }
                    className="px-3.5 py-2 rounded-lg bg-[#C8E6A0] text-[#17212B] hover:bg-[#b8db88] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Mark as Verified</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setPendingVerifyAction({
                        evidenceId: selectedEvidence.id,
                        fileName: selectedEvidence.fileName,
                        nextStatus: "Pending Review",
                        title: "Request More Information",
                        description: `Keep "${selectedEvidence.fileName}" in Pending Review until additional clarification is received?`,
                        confirmLabel: "Request More Info",
                      })
                    }
                    className="px-3.5 py-2 rounded-lg border border-ink/15 bg-white text-ink hover:border-cobalt text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                    <span>Request More Information</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setPendingVerifyAction({
                        evidenceId: selectedEvidence.id,
                        fileName: selectedEvidence.fileName,
                        nextStatus: "Flagged",
                        title: "Mark Evidence as Rejected",
                        description: `Mark "${selectedEvidence.fileName}" as rejected/insufficient for this case record?`,
                        confirmLabel: "Mark as Rejected",
                        danger: true,
                      })
                    }
                    className="px-3.5 py-2 rounded-lg border border-red-200 bg-red-50 text-red-800 hover:bg-red-100 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Mark as Rejected</span>
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-ink/60">Select an evidence item to inspect.</p>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: AI CASE ASSISTANT */}
      {activeTab === "ai-assistant" && (
        <div className="bg-white border border-ink/10 rounded-2xl shadow-[0_1px_3px_rgba(23,33,43,0.04)] grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] divide-y lg:divide-y-0 lg:divide-x divide-ink/10">
          {/* Chat Interface */}
          <section className="flex flex-col">
            <div className="px-5 py-3.5 border-b border-ink/10 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-sm font-semibold text-ink">
                Case-scoped AI assistant
              </h2>
              <span className="text-xs text-ink/55">
                Demo AI suggestions • Advocate decision required
              </span>
            </div>

            <div className="p-5 space-y-3.5 bg-[#F6F5F0]/35">
              {aiMessages.map((m) => (
                <div
                  key={m.id}
                  className={`max-w-[88%] p-4 rounded-xl text-sm ${
                    m.role === "user"
                      ? "ml-auto bg-[#17212B] text-white"
                      : "bg-white border border-ink/10 text-[#17212B]"
                  }`}
                >
                  <p
                    className={`text-xs font-semibold mb-1 ${
                      m.role === "user" ? "text-[#C8E6A0]" : "text-[#315CFF]"
                    }`}
                  >
                    {m.role === "user" ? "Advocate" : "Demo AI Suggestion"}
                  </p>
                  <p className="leading-relaxed">{m.text}</p>
                  {m.sources && m.sources.length > 0 ? (
                    <p className="mt-2 pt-2 border-t border-ink/10 text-[11px] text-ink/60">
                      Sources: {m.sources.join(" • ")}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAskCaseAi(aiInput);
              }}
              className="p-4 border-t border-ink/10 flex items-center gap-2 bg-white rounded-bl-2xl"
            >
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder={`Ask about ${currentCase.id} documents, gaps, or hearing prep...`}
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#F6F5F0]/70 border border-ink/12 text-sm focus:outline-none focus:border-cobalt"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-[#315CFF] text-white hover:bg-[#17212B] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" /> Ask AI
              </button>
            </form>
          </section>

          {/* Authorized Case Context */}
          <aside className="p-5 bg-[#F6F5F0]/45 space-y-5 rounded-b-2xl lg:rounded-bl-none lg:rounded-r-2xl">
            <div className="space-y-2.5">
              <h3 className="font-display text-sm font-semibold text-ink">
                Authorized case context
              </h3>
              <div className="divide-y divide-ink/10 border border-ink/10 rounded-xl bg-white">
                {currentCase.documents.map((d) => (
                  <div key={d.id} className="px-3.5 py-2.5 text-xs font-medium text-ink">
                    Document: {d.fileName}
                  </div>
                ))}
                {currentCase.evidence.map((e) => (
                  <div key={e.id} className="px-3.5 py-2.5 text-xs text-ink/75">
                    {e.exhibitLabel}: {e.fileName} ({e.status})
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-ink/10 space-y-2.5">
              <h3 className="font-display text-sm font-semibold text-ink">
                Quick analysis prompts
              </h3>
              <div className="space-y-2">
                {[
                  "Check clause conflicts & statutory relief",
                  "List missing annexures for next hearing",
                  "Summarize timeline & payment proof",
                ].map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => handleAskCaseAi(prompt)}
                    className="w-full text-left px-3.5 py-2.5 rounded-xl bg-white border border-ink/10 text-xs font-medium text-cobalt hover:border-cobalt transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* TAB 5: TASKS & HEARINGS */}
      {activeTab === "tasks" && (
        <div className="bg-white border border-ink/10 rounded-2xl shadow-[0_1px_3px_rgba(23,33,43,0.04)] grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-ink/10">
          {/* Case Tasks */}
          <section className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold text-ink flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-cobalt" /> Case tasks
              </h2>
              <span className="text-xs text-ink/55">
                {outstandingTasks.length} remaining
              </span>
            </div>

            <form onSubmit={handleAddTask} className="flex gap-2">
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Add new case task..."
                className="flex-1 px-3.5 py-2 rounded-xl bg-[#F6F5F0]/70 border border-ink/12 text-sm focus:outline-none focus:border-cobalt"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#315CFF] text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-ink cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </form>

            <div className="divide-y divide-ink/10">
              {currentCase.tasks.map((t) => (
                <div
                  key={t.id}
                  className="flex items-start justify-between gap-3 py-3 hover:bg-[#F6F5F0]/40 px-1 rounded"
                >
                  <label className="flex items-start gap-3 cursor-pointer min-w-0 flex-1">
                    <input
                      type="checkbox"
                      checked={t.done}
                      onChange={() => handleToggleTask(t.id)}
                      className="mt-0.5 rounded border-ink/30 text-[#315CFF]"
                    />
                    <span className="text-sm text-ink min-w-0">
                      <span className={t.done ? "line-through text-ink/45" : "font-medium"}>
                        {t.title}
                      </span>
                      <span className="block text-xs text-ink/55 mt-0.5">
                        Deadline: {t.due}
                      </span>
                    </span>
                  </label>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        t.done
                          ? "bg-[#C8E6A0] text-[#17212B]"
                          : "bg-amber-100 text-amber-900"
                      }`}
                    >
                      {t.done ? "Completed" : "Pending"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setTaskToDelete({ id: t.id, title: t.title })}
                      aria-label={`Delete task: ${t.title}`}
                      className="p-1.5 rounded-lg text-ink/45 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Upcoming Hearings */}
          <section className="p-6 bg-[#F6F5F0]/40 space-y-4 rounded-b-2xl lg:rounded-bl-none lg:rounded-r-2xl">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-sm font-semibold text-ink flex items-center gap-2">
                <Calendar className="w-4 h-4 text-cobalt" /> Upcoming hearings
              </h2>
              <button
                type="button"
                onClick={openAddHearingModal}
                className="px-3 py-1.5 rounded-xl bg-[#315CFF] text-white hover:bg-[#17212B] text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Hearing
              </button>
            </div>
            {currentCase.hearings.length === 0 ? (
              <p className="text-sm text-ink/60">No hearings scheduled yet.</p>
            ) : (
              <div className="divide-y divide-ink/10 border border-ink/10 rounded-xl bg-white">
                {currentCase.hearings.map((h, idx) => (
                  <div
                    key={h.id ?? `${h.date}-${h.title}-${idx}`}
                    className="p-4 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1 min-w-0">
                      <p className="text-xs font-semibold text-cobalt tabular-nums">
                        {h.date}
                      </p>
                      <p className="text-sm font-semibold text-ink">{h.title}</p>
                      <p className="text-xs text-ink/65">
                        {h.forum}
                        {h.location ? ` • ${h.location}` : ""}
                      </p>
                      {h.notes ? (
                        <p className="text-xs text-ink/55">{h.notes}</p>
                      ) : null}
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => openEditHearingModal(idx)}
                        aria-label={`Edit hearing: ${h.title}`}
                        className="p-1.5 rounded-lg text-ink/50 hover:text-[#315CFF] hover:bg-[#315CFF]/10 transition-colors cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setHearingIdxToDelete(idx)}
                        aria-label={`Delete hearing: ${h.title}`}
                        className="p-1.5 rounded-lg text-ink/50 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(pendingVerifyAction)}
        onClose={() => setPendingVerifyAction(null)}
        onConfirm={handleConfirmEvidenceDecision}
        title={pendingVerifyAction?.title ?? ""}
        description={pendingVerifyAction?.description ?? ""}
        confirmLabel={pendingVerifyAction?.confirmLabel ?? "Confirm"}
        cancelLabel="Cancel"
        danger={pendingVerifyAction?.danger}
      />

      <ConfirmDialog
        open={Boolean(taskToDelete)}
        onClose={() => setTaskToDelete(null)}
        onConfirm={handleConfirmDeleteTask}
        title="Delete Task?"
        description="Are you sure you want to delete this task?"
        confirmLabel="Delete"
        cancelLabel="Cancel"
        danger
      />

      <ConfirmDialog
        open={hearingIdxToDelete !== null}
        onClose={() => setHearingIdxToDelete(null)}
        onConfirm={handleConfirmDeleteHearing}
        title="Delete Hearing?"
        description="Are you sure you want to delete this hearing?"
        confirmLabel="Delete"
        cancelLabel="Cancel"
        danger
      />

      <Dialog
        open={hearingModalOpen}
        onClose={() => setHearingModalOpen(false)}
        title={editingHearingIdx !== null ? "Edit Hearing" : "Add Hearing"}
        description={`Schedule or update a hearing for ${currentCase.id} (saved locally in this browser demo).`}
      >
        <form onSubmit={handleSaveHearing} className="space-y-3.5 text-sm">
          <div>
            <label
              htmlFor="hearing-title"
              className="block text-xs font-semibold text-[#17212B] mb-1"
            >
              Hearing Title *
            </label>
            <input
              id="hearing-title"
              type="text"
              value={hearingTitle}
              onChange={(e) => setHearingTitle(e.target.value)}
              placeholder="e.g., Arguments on Interim Stay"
              required
              className="w-full px-3 py-2 rounded-lg border border-ink/15 bg-white text-sm text-[#17212B] focus:outline-none focus:border-[#315CFF]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="hearing-date"
                className="block text-xs font-semibold text-[#17212B] mb-1"
              >
                Hearing Date *
              </label>
              <input
                id="hearing-date"
                type="date"
                min={getTodayIsoDate()}
                value={hearingDate}
                onChange={(e) => setHearingDate(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-lg border border-ink/15 bg-white text-sm text-[#17212B] focus:outline-none focus:border-[#315CFF]"
              />
            </div>
            <div>
              <label
                htmlFor="hearing-time"
                className="block text-xs font-semibold text-[#17212B] mb-1"
              >
                Hearing Time *
              </label>
              <input
                id="hearing-time"
                type="time"
                value={hearingTime}
                onChange={(e) => setHearingTime(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-lg border border-ink/15 bg-white text-sm text-[#17212B] focus:outline-none focus:border-[#315CFF]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="hearing-forum"
              className="block text-xs font-semibold text-[#17212B] mb-1"
            >
              Court / Forum *
            </label>
            <input
              id="hearing-forum"
              type="text"
              value={hearingForum}
              onChange={(e) => setHearingForum(e.target.value)}
              placeholder="e.g., Tamil Nadu RERA, Chennai"
              required
              className="w-full px-3 py-2 rounded-lg border border-ink/15 bg-white text-sm text-[#17212B] focus:outline-none focus:border-[#315CFF]"
            />
          </div>

          <div>
            <label
              htmlFor="hearing-location"
              className="block text-xs font-semibold text-[#17212B] mb-1"
            >
              Location (Optional)
            </label>
            <input
              id="hearing-location"
              type="text"
              value={hearingLocation}
              onChange={(e) => setHearingLocation(e.target.value)}
              placeholder="e.g., Courtroom 3 / Hybrid VC Link"
              className="w-full px-3 py-2 rounded-lg border border-ink/15 bg-white text-sm text-[#17212B] focus:outline-none focus:border-[#315CFF]"
            />
          </div>

          <div>
            <label
              htmlFor="hearing-notes"
              className="block text-xs font-semibold text-[#17212B] mb-1"
            >
              Notes / Instructions (Optional)
            </label>
            <textarea
              id="hearing-notes"
              rows={2}
              value={hearingNotes}
              onChange={(e) => setHearingNotes(e.target.value)}
              placeholder="e.g., Carry original receipts and vakalatnama..."
              className="w-full px-3 py-2 rounded-lg border border-ink/15 bg-white text-sm text-[#17212B] focus:outline-none focus:border-[#315CFF]"
            />
          </div>

          {hearingError && (
            <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {hearingError}
            </p>
          )}

          <div className="flex items-center justify-end gap-gutter-sm pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setHearingModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Save Hearing</Button>
          </div>
        </form>
      </Dialog>
      </div>
    </div>
  );
}
