"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Download,
  Edit3,
  Eye,
  FileText,
  Paperclip,
  Save,
} from "lucide-react";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { FilePreviewModal } from "@/components/common/FilePreviewModal";
import {
  type AiConversation,
  type AiDraft,
  buildDraftFromConversation,
  loadAiConversations,
  saveAiConversations,
} from "@/features/individual/ai-workflow-store";
import { generateApprovedCasePdfBlob } from "@/features/individual/pdf-generator";
import { approveCaseAndCreateFolder } from "@/features/individual/portal-store";

interface CaseDocumentWorkspaceProps {
  conversation: AiConversation;
  caseCode: string;
  onApproved?: () => void;
}

type ReviewStage = 1 | 2 | 3 | 4;

type SectionKey =
  | "title"
  | "parties"
  | "facts"
  | "timeline"
  | "legalGrounds"
  | "evidenceSummary"
  | "relief"
  | "declaration";

const STAGES: { stage: ReviewStage; label: string }[] = [
  { stage: 1, label: "AI Summary" },
  { stage: 2, label: "Key Facts" },
  { stage: 3, label: "Document Review" },
  { stage: 4, label: "Final Approval" },
];

function computeDraftHash(draft: AiDraft): string {
  return JSON.stringify([
    draft.title,
    draft.category,
    draft.parties,
    draft.facts,
    draft.timeline,
    draft.legalGrounds ?? "",
    draft.evidenceSummary ?? "",
    draft.relief,
    draft.declaration ?? "",
  ]);
}

function extractDatesAndAmounts(text: string): {
  summary: string;
  hasMissingInfo: boolean;
} {
  const amounts = text.match(/₹\s?[\d,]+(?:\.\d{1,2})?/g) ?? [];
  const dates =
    text.match(
      /\b(?:\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{4}|\d{4}-\d{2}-\d{2})\b/gi
    ) ?? [];
  const parts: string[] = [];
  if (dates.length > 0) parts.push(`Dates: ${Array.from(new Set(dates)).join(", ")}`);
  if (amounts.length > 0) parts.push(`Amounts: ${Array.from(new Set(amounts)).join(", ")}`);
  if (parts.length === 0) {
    return {
      summary: "Not specified — user input needed if applicable.",
      hasMissingInfo: true,
    };
  }
  return { summary: parts.join(" • "), hasMissingInfo: false };
}

function buildInitialExtendedDraft(conv: AiConversation): AiDraft {
  const base = buildDraftFromConversation(conv);
  const evidenceDefault =
    conv.files.length > 0
      ? conv.files.map((f, i) => `${i + 1}. ${f}`).join("\n")
      : "No supporting evidence files attached yet.";

  return {
    ...base,
    legalGrounds:
      base.legalGrounds ??
      `Applicable provisions under ${base.category} (Demo AI suggestion — verify exact statutory sections with an advocate before formal filing).`,
    evidenceSummary: base.evidenceSummary ?? evidenceDefault,
    declaration:
      base.declaration ??
      "I confirm that the facts, dates, amounts, and supporting document references stated above are true and accurate to the best of my knowledge.",
  };
}

function getFileExtensionLabel(fileName: string): string {
  const ext = fileName.split(".").pop()?.toUpperCase();
  return ext && ext.length <= 5 ? ext : "FILE";
}

export function CaseDocumentWorkspace({
  conversation,
  caseCode,
  onApproved,
}: CaseDocumentWorkspaceProps) {
  const [stage, setStage] = React.useState<ReviewStage>(1);
  const [draft, setDraft] = React.useState<AiDraft>(() =>
    buildInitialExtendedDraft(conversation)
  );
  const [editingCaseInfo, setEditingCaseInfo] = React.useState(false);
  const [caseInfoBuffer, setCaseInfoBuffer] = React.useState<AiDraft>(() =>
    buildInitialExtendedDraft(conversation)
  );

  const [docViewMode, setDocViewMode] = React.useState<"edit" | "preview">("edit");
  const [editingSection, setEditingSection] = React.useState<SectionKey | null>(null);
  const [sectionBuffer, setSectionBuffer] = React.useState("");

  const [accuracyConfirmed, setAccuracyConfirmed] = React.useState(false);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = React.useState(false);

  const [approvedHash, setApprovedHash] = React.useState<string | null>(
    conversation.approvedContentHash ??
      (conversation.approved
        ? computeDraftHash(buildInitialExtendedDraft(conversation))
        : null)
  );
  const [assignedCaseId, setAssignedCaseId] = React.useState<string | undefined>(
    conversation.caseId
  );
  const [pdfUrl, setPdfUrl] = React.useState<string | null>(null);
  const [pdfPreviewOpen, setPdfPreviewOpen] = React.useState(false);
  const [evidencePreviewFile, setEvidencePreviewFile] = React.useState<string | null>(
    null
  );
  const [statusNotice, setStatusNotice] = React.useState<string | null>(null);

  React.useEffect(() => {
    const nextDraft = buildInitialExtendedDraft(conversation);
    setDraft(nextDraft);
    setCaseInfoBuffer(nextDraft);
    setEditingCaseInfo(false);
    setEditingSection(null);
    setAssignedCaseId(conversation.caseId);
    setApprovedHash(
      conversation.approvedContentHash ??
        (conversation.approved ? computeDraftHash(nextDraft) : null)
    );
    setPdfUrl(null);
    setStatusNotice(null);
  }, [conversation]);

  React.useEffect(() => {
    return () => {
      if (pdfUrl?.startsWith("blob:")) {
        URL.revokeObjectURL(pdfUrl);
      }
    };
  }, [pdfUrl]);

  const currentHash = React.useMemo(() => computeDraftHash(draft), [draft]);
  const hasGeneratedCurrentVersion =
    Boolean(conversation.approved) &&
    approvedHash !== null &&
    approvedHash === currentHash;
  const needsReapproval =
    Boolean(conversation.approved) &&
    approvedHash !== null &&
    approvedHash !== currentHash;

  const hasUnsavedSectionEdits =
    editingSection !== null && sectionBuffer !== (draft[editingSection] ?? "");
  const hasUnsavedCaseInfo =
    editingCaseInfo && computeDraftHash(caseInfoBuffer) !== currentHash;

  const displayCaseCode = assignedCaseId || caseCode;
  const pdfFileName = `${displayCaseCode}_Case_Document.pdf`;

  const persistDraftOnly = (nextDraft: AiDraft, message?: string) => {
    setDraft(nextDraft);
    setCaseInfoBuffer(nextDraft);
    const list = loadAiConversations();
    const updated = list.map((item) =>
      item.id === conversation.id
        ? {
            ...item,
            title: nextDraft.title || item.title,
            draft: nextDraft,
            timestamp: "Just now",
          }
        : item
    );
    saveAiConversations(updated);
    if (message) setStatusNotice(message);
  };

  const handleSaveCaseInfo = () => {
    persistDraftOnly(
      caseInfoBuffer,
      "Case information saved to your local draft. No PDF was generated."
    );
    setEditingCaseInfo(false);
  };

  const handleSaveSection = (key: SectionKey) => {
    const trimmed = sectionBuffer.trim();
    if (!trimmed) return;
    const nextDraft = { ...draft, [key]: trimmed };
    persistDraftOnly(
      nextDraft,
      "Section saved to your local draft. No PDF was generated."
    );
    setEditingSection(null);
  };

  const buildPdfSections = (d: AiDraft) => [
    { heading: "1. Document Title", body: d.title },
    { heading: "2. Parties Involved", body: d.parties },
    { heading: "3. Background and Facts", body: d.facts },
    { heading: "4. Chronology of Events", body: d.timeline },
    {
      heading: "5. Legal Grounds / Relevant Provisions (Verify)",
      body: d.legalGrounds ?? "",
    },
    {
      heading: "6. Supporting Evidence References",
      body: d.evidenceSummary ?? "",
    },
    { heading: "7. Relief / Resolution Requested", body: d.relief },
    { heading: "8. Declaration / Closing Section", body: d.declaration ?? "" },
  ];

  const handleApproveAndGeneratePdf = () => {
    if (isGeneratingPdf) return;
    setConfirmOpen(false);

    if (pdfUrl && hasGeneratedCurrentVersion) {
      setPdfPreviewOpen(true);
      return;
    }

    setIsGeneratingPdf(true);
    try {
      const approvedAt = new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });

      const blob = generateApprovedCasePdfBlob({
        caseCode: displayCaseCode,
        title: draft.title,
        category: draft.category,
        approvedAt,
        sections: buildPdfSections(draft),
      });

      if (pdfUrl?.startsWith("blob:")) {
        URL.revokeObjectURL(pdfUrl);
      }
      const nextUrl = URL.createObjectURL(blob);
      setPdfUrl(nextUrl);

      const newHash = computeDraftHash(draft);
      setApprovedHash(newHash);

      const approvalResult = approveCaseAndCreateFolder(conversation.id, draft);
      const finalCaseId =
        approvalResult?.caseId ?? assignedCaseId ?? displayCaseCode;
      setAssignedCaseId(finalCaseId);

      const list = loadAiConversations();
      saveAiConversations(
        list.map((c) =>
          c.id === conversation.id ? { ...c, approvedContentHash: newHash } : c
        )
      );

      setStatusNotice(
        `Approved and generated final PDF (${finalCaseId}_Case_Document.pdf).`
      );
      setPdfPreviewOpen(true);
      onApproved?.();
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const ensurePdfUrl = (): string => {
    if (pdfUrl) return pdfUrl;
    const blob = generateApprovedCasePdfBlob({
      caseCode: displayCaseCode,
      title: draft.title,
      category: draft.category,
      approvedAt: conversation.timestamp || "Approved",
      sections: buildPdfSections(draft),
    });
    const url = URL.createObjectURL(blob);
    setPdfUrl(url);
    return url;
  };

  const handleDownloadPdf = () => {
    const targetUrl = ensurePdfUrl();
    const a = document.createElement("a");
    a.href = targetUrl;
    a.download = pdfFileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const combinedUserText = [
    draft.facts,
    draft.timeline,
    draft.relief,
    ...conversation.messages.filter((m) => m.role === "user").map((m) => m.text),
  ].join("\n");
  const datesInfo = extractDatesAndAmounts(combinedUserText);

  const documentSections: {
    key: SectionKey;
    title: string;
    source: string;
    multiline: boolean;
  }[] = [
    { key: "title", title: "1. Document Title", source: "User-provided", multiline: false },
    { key: "parties", title: "2. Parties Involved", source: "User-provided", multiline: true },
    { key: "facts", title: "3. Background and Facts", source: "User-provided", multiline: true },
    { key: "timeline", title: "4. Chronology of Events", source: "User-provided", multiline: true },
    {
      key: "legalGrounds",
      title: "5. Legal Grounds",
      source: "AI suggestion — verify",
      multiline: true,
    },
    {
      key: "evidenceSummary",
      title: "6. Supporting Evidence References",
      source: "User-provided",
      multiline: true,
    },
    { key: "relief", title: "7. Relief Requested", source: "User-provided", multiline: true },
    { key: "declaration", title: "8. Closing Section", source: "AI suggestion — verify", multiline: true },
  ];

  const statusLabel = hasGeneratedCurrentVersion
    ? "Approved / Generated"
    : needsReapproval
    ? "Revision Pending Approval"
    : "Pending Review";

  const statusPillClass = hasGeneratedCurrentVersion
    ? "bg-[#C8E6A0] text-[#17212B]"
    : needsReapproval
    ? "bg-amber-100 text-amber-900"
    : "bg-[#315CFF]/12 text-[#315CFF]";

  return (
    <div className="w-full space-y-5 pb-6">
      {/* Top Header */}
      <header className="flex flex-col gap-3 pb-4 border-b border-[#17212B]/12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-[13px] text-[#17212B]/70">
            <Link
              href="/individual/requests"
              className="inline-flex items-center gap-1.5 font-medium hover:text-[#315CFF]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to My Legal Requests
            </Link>
            <span aria-hidden="true">•</span>
            <Link
              href="/individual/ai/final-approval"
              className="font-medium text-[#315CFF] hover:underline"
            >
              All Case Documents
            </Link>
          </div>
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-[13px] font-semibold ${statusPillClass}`}
          >
            {statusLabel}
          </span>
        </div>

        <div>
          <p className="text-[13px] font-semibold uppercase tracking-wider text-[#315CFF]">
            Case Document Review • {displayCaseCode}
          </p>
          <h1 className="mt-1 text-2xl sm:text-[28px] font-semibold tracking-tight text-[#17212B]">
            {draft.title}
          </h1>
        </div>
      </header>

      {/* Compact Horizontal 4-Stage Navigation */}
      <nav
        aria-label="Document Review Stages"
        className="grid grid-cols-2 md:grid-cols-4 gap-2"
      >
        {STAGES.map((item) => {
          const isActive = stage === item.stage;
          const isDone = stage > item.stage || hasGeneratedCurrentVersion;
          return (
            <button
              key={item.stage}
              type="button"
              onClick={() => setStage(item.stage)}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-left transition-colors cursor-pointer ${
                isActive
                  ? "bg-[#17212B] border-[#17212B] text-white"
                  : "bg-white border-[#17212B]/12 text-[#17212B] hover:border-[#315CFF]"
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                  isActive
                    ? "bg-[#315CFF] text-white"
                    : isDone
                    ? "bg-[#C8E6A0] text-[#17212B]"
                    : "bg-[#F6F5F0] text-[#17212B]/70"
                }`}
              >
                {isDone && !isActive ? <Check className="w-3.5 h-3.5" /> : item.stage}
              </span>
              <span className="text-[14px] font-semibold truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {statusNotice && (
        <div className="px-4 py-3 rounded-xl bg-[#315CFF]/10 border border-[#315CFF]/25 text-[14px] font-medium text-[#17212B] flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-[#315CFF] shrink-0" />
          <span>{statusNotice}</span>
        </div>
      )}

      {needsReapproval && (
        <div
          role="alert"
          className="px-4 py-3 rounded-xl bg-amber-50 border border-amber-200 text-[14px] font-medium text-amber-950 flex items-center gap-2"
        >
          <AlertCircle className="h-4 w-4 text-amber-700 shrink-0" />
          <span>
            You edited the document after your previous approval. Proceed to{" "}
            <strong>Final Approval</strong> to generate a revised PDF.
          </span>
        </div>
      )}

      {/* Main Document Surface */}
      <div className="bg-white border border-[#17212B]/12 rounded-2xl overflow-hidden">
        {/* ================================================================ */}
        {/* STAGE 1 – AI CASE SUMMARY                                        */}
        {/* ================================================================ */}
        {stage === 1 && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#17212B]/10">
              <div>
                <h2 className="text-xl font-semibold text-[#17212B]">AI Case Summary</h2>
                <p className="text-[14px] text-[#17212B]/65 mt-0.5">
                  Readable overview of your matter prepared from your submitted intake (demo AI
                  analysis).
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCaseInfoBuffer(draft);
                  setEditingCaseInfo((v) => !v);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#17212B]/15 bg-[#F6F5F0] px-4 py-2 text-[13px] font-semibold text-[#17212B] hover:border-[#315CFF] cursor-pointer"
              >
                <Edit3 className="h-4 w-4 text-[#315CFF]" />
                {editingCaseInfo ? "Cancel Editing" : "Edit Case Information"}
              </button>
            </div>

            {editingCaseInfo ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-medium text-[#17212B]/75 mb-1.5">
                    Case Title
                  </label>
                  <input
                    type="text"
                    value={caseInfoBuffer.title}
                    onChange={(e) =>
                      setCaseInfoBuffer({ ...caseInfoBuffer, title: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#17212B]/20 bg-[#F6F5F0]/50 px-3.5 py-2.5 text-[15px] text-[#17212B]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#17212B]/75 mb-1.5">
                    Main Issue / Category
                  </label>
                  <input
                    type="text"
                    value={caseInfoBuffer.category}
                    onChange={(e) =>
                      setCaseInfoBuffer({ ...caseInfoBuffer, category: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#17212B]/20 bg-[#F6F5F0]/50 px-3.5 py-2.5 text-[15px] text-[#17212B]"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[13px] font-medium text-[#17212B]/75 mb-1.5">
                    Parties Involved
                  </label>
                  <textarea
                    rows={2}
                    value={caseInfoBuffer.parties}
                    onChange={(e) =>
                      setCaseInfoBuffer({ ...caseInfoBuffer, parties: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#17212B]/20 bg-[#F6F5F0]/50 px-3.5 py-2.5 text-[15px] text-[#17212B]"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[13px] font-medium text-[#17212B]/75 mb-1.5">
                    Important Facts
                  </label>
                  <textarea
                    rows={3}
                    value={caseInfoBuffer.facts}
                    onChange={(e) =>
                      setCaseInfoBuffer({ ...caseInfoBuffer, facts: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#17212B]/20 bg-[#F6F5F0]/50 px-3.5 py-2.5 text-[15px] text-[#17212B]"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[13px] font-medium text-[#17212B]/75 mb-1.5">
                    Requested Resolution
                  </label>
                  <textarea
                    rows={2}
                    value={caseInfoBuffer.relief}
                    onChange={(e) =>
                      setCaseInfoBuffer({ ...caseInfoBuffer, relief: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#17212B]/20 bg-[#F6F5F0]/50 px-3.5 py-2.5 text-[15px] text-[#17212B]"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 pb-6 border-b border-[#17212B]/10">
                  <div>
                    <dt className="text-[13px] font-medium text-[#17212B]/55">
                      Case Overview &amp; Main Issue
                    </dt>
                    <dd className="mt-1 text-[15px] sm:text-base font-medium text-[#17212B]">
                      {draft.title} — {draft.category}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[13px] font-medium text-[#17212B]/55">
                      Important Dates &amp; Amounts
                    </dt>
                    <dd className="mt-1 text-[15px] sm:text-base text-[#17212B]">
                      {datesInfo.summary}
                    </dd>
                  </div>
                  <div className="md:col-span-2">
                    <dt className="text-[13px] font-medium text-[#17212B]/55">
                      Parties Involved
                    </dt>
                    <dd className="mt-1 text-[15px] sm:text-base whitespace-pre-line text-[#17212B]/90 leading-relaxed">
                      {draft.parties}
                    </dd>
                  </div>
                </dl>

                <div className="space-y-5">
                  <div>
                    <h3 className="text-[14px] font-semibold text-[#17212B]">
                      Important Facts
                    </h3>
                    <p className="mt-1.5 text-[15px] sm:text-base whitespace-pre-line text-[#17212B]/90 leading-relaxed">
                      {draft.facts}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[14px] font-semibold text-[#17212B]">
                      Requested Resolution
                    </h3>
                    <p className="mt-1.5 text-[15px] sm:text-base whitespace-pre-line text-[#17212B]/90 leading-relaxed">
                      {draft.relief}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* STAGE 2 – KEY FACTS                                              */}
        {/* ================================================================ */}
        {stage === 2 && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="pb-4 border-b border-[#17212B]/10">
              <h2 className="text-xl font-semibold text-[#17212B]">
                Key Facts Identified
              </h2>
              <p className="text-[14px] text-[#17212B]/65 mt-0.5">
                Review extracted facts by group. Correct any details below without duplicating
                information.
              </p>
            </div>

            <div className="divide-y divide-[#17212B]/10">
              {/* Incident Details */}
              <FactRow
                title="Incident Details"
                source="User-provided fact"
                content={draft.facts}
                onSave={(val) =>
                  persistDraftOnly(
                    { ...draft, facts: val },
                    "Incident details updated in draft."
                  )
                }
              />

              {/* Purchase / Payment & Important Dates */}
              <FactRow
                title="Purchase, Payment & Important Dates"
                source={
                  datesInfo.hasMissingInfo
                    ? "Missing information — user input needed"
                    : "AI-extracted from intake — verify"
                }
                warning={datesInfo.hasMissingInfo}
                content={datesInfo.summary}
              />

              {/* Communication & Previous Actions */}
              <FactRow
                title="Communication & Previous Actions"
                source="User-provided fact"
                content={draft.timeline}
                onSave={(val) =>
                  persistDraftOnly(
                    { ...draft, timeline: val },
                    "Communication & chronology updated in draft."
                  )
                }
              />

              {/* Relief Requested */}
              <FactRow
                title="Relief Requested"
                source="User-provided fact"
                content={draft.relief}
                onSave={(val) =>
                  persistDraftOnly(
                    { ...draft, relief: val },
                    "Requested relief updated in draft."
                  )
                }
              />

              {/* Supporting Evidence */}
              <div className="py-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[15px] font-semibold text-[#17212B]">
                    Supporting Evidence ({conversation.files.length})
                  </h3>
                  <span className="text-[13px] text-[#17212B]/55">
                    {conversation.files.length === 0
                      ? "Missing information — optional/recommended"
                      : "User-uploaded files"}
                  </span>
                </div>
                {conversation.files.length === 0 ? (
                  <p className="text-[15px] text-[#17212B]/65">
                    No supporting evidence files attached.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {conversation.files.map((file) => (
                      <li
                        key={file}
                        className="flex flex-wrap items-center justify-between gap-3 py-2 px-3 rounded-lg bg-[#F6F5F0]/70"
                      >
                        <span className="inline-flex items-center gap-2 text-[14px] font-medium text-[#17212B] min-w-0">
                          <Paperclip className="h-4 w-4 text-[#315CFF] shrink-0" />
                          <span className="truncate">{file}</span>
                          <span className="text-[13px] text-[#17212B]/55 shrink-0">
                            ({getFileExtensionLabel(file)} • {conversation.timestamp})
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setEvidencePreviewFile(file)}
                          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#315CFF] hover:underline cursor-pointer shrink-0"
                        >
                          <Eye className="h-4 w-4" /> Preview
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* STAGE 3 – DOCUMENT REVIEW (LEGAL DOCUMENT EDITOR)                */}
        {/* ================================================================ */}
        {stage === 3 && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#17212B]/10">
              <div>
                <h2 className="text-xl font-semibold text-[#17212B]">Document Review</h2>
                <p className="text-[14px] text-[#17212B]/65 mt-0.5">
                  Edit any section directly or switch to Document Preview mode. No PDF is
                  generated until Final Approval.
                </p>
              </div>

              <div
                className="inline-flex rounded-lg border border-[#17212B]/15 bg-[#F6F5F0] p-1"
                role="group"
                aria-label="Document view mode"
              >
                <button
                  type="button"
                  onClick={() => setDocViewMode("edit")}
                  className={`px-3.5 py-1.5 rounded-md text-[13px] font-semibold transition-colors cursor-pointer ${
                    docViewMode === "edit"
                      ? "bg-white text-[#17212B] shadow-xs"
                      : "text-[#17212B]/65 hover:text-[#17212B]"
                  }`}
                >
                  Edit Sections
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingSection(null);
                    setDocViewMode("preview");
                  }}
                  className={`px-3.5 py-1.5 rounded-md text-[13px] font-semibold transition-colors cursor-pointer ${
                    docViewMode === "preview"
                      ? "bg-white text-[#17212B] shadow-xs"
                      : "text-[#17212B]/65 hover:text-[#17212B]"
                  }`}
                >
                  Document Preview
                </button>
              </div>
            </div>

            {docViewMode === "preview" ? (
              <article className="max-w-4xl space-y-6 text-[15px] sm:text-base leading-7 text-[#17212B]">
                <div className="pb-4 border-b border-[#17212B]/10">
                  <p className="text-[13px] font-semibold uppercase tracking-wider text-[#315CFF]">
                    {displayCaseCode} • {draft.category}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-[#17212B]">
                    {draft.title}
                  </h3>
                </div>

                {documentSections.slice(1).map((sec) => (
                  <div key={sec.key} className="space-y-1.5">
                    <h4 className="text-[14px] font-semibold uppercase tracking-wide text-[#17212B]/70">
                      {sec.title}
                    </h4>
                    <p className="whitespace-pre-line text-[#17212B]/90">
                      {draft[sec.key] || "Not provided."}
                    </p>
                  </div>
                ))}
              </article>
            ) : (
              <div className="divide-y divide-[#17212B]/10">
                {documentSections.map((sec) => {
                  const isEditing = editingSection === sec.key;
                  const savedValue = draft[sec.key] ?? "";
                  const isDirty = isEditing && sectionBuffer !== savedValue;

                  return (
                    <div key={sec.key} className="py-5 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-[15px] sm:text-base font-semibold text-[#17212B]">
                            {sec.title}
                          </h3>
                          <span className="text-[13px] text-[#17212B]/55">
                            ({sec.source})
                          </span>
                          {isDirty && (
                            <span className="text-[13px] font-semibold text-amber-700">
                              • Unsaved changes
                            </span>
                          )}
                        </div>

                        {!isEditing && (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingSection(sec.key);
                              setSectionBuffer(savedValue);
                            }}
                            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#315CFF] hover:underline cursor-pointer"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                            Edit
                          </button>
                        )}
                      </div>

                      {isEditing ? (
                        <div className="space-y-3">
                          {sec.multiline ? (
                            <textarea
                              rows={4}
                              value={sectionBuffer}
                              onChange={(e) => setSectionBuffer(e.target.value)}
                              className="w-full rounded-lg border border-[#315CFF] bg-white px-4 py-3 text-[15px] leading-relaxed text-[#17212B] focus:outline-none"
                            />
                          ) : (
                            <input
                              type="text"
                              value={sectionBuffer}
                              onChange={(e) => setSectionBuffer(e.target.value)}
                              className="w-full rounded-lg border border-[#315CFF] bg-white px-4 py-2.5 text-[15px] text-[#17212B] focus:outline-none"
                            />
                          )}
                          <div className="flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => handleSaveSection(sec.key)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#315CFF] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#2549d8] cursor-pointer"
                            >
                              <Save className="h-3.5 w-3.5" />
                              Save
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingSection(null)}
                              className="rounded-lg border border-[#17212B]/15 bg-white px-4 py-2 text-[13px] font-medium text-[#17212B] cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="whitespace-pre-line text-[15px] sm:text-base leading-relaxed text-[#17212B]/85">
                          {savedValue || "Not provided."}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* STAGE 4 – FINAL APPROVAL                                         */}
        {/* ================================================================ */}
        {stage === 4 && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="pb-4 border-b border-[#17212B]/10">
              <h2 className="text-xl font-semibold text-[#17212B]">
                Final Approval &amp; PDF Generation
              </h2>
              <p className="text-[14px] text-[#17212B]/65 mt-0.5">
                Confirm your final case document below. Only clicking{" "}
                <strong>Approve &amp; Generate PDF</strong> creates the final PDF.
              </p>
            </div>

            {datesInfo.hasMissingInfo && (
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-[14px] text-amber-950 flex items-start gap-2.5">
                <AlertCircle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Missing Information Notice:</strong> Specific incident dates or
                  monetary amounts were not detected in your intake. You can still proceed or
                  return to <strong>Document Review</strong> to add them.
                </span>
              </div>
            )}

            <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 p-5 rounded-xl bg-[#F6F5F0]/70 border border-[#17212B]/10">
              <div>
                <dt className="text-[13px] text-[#17212B]/60">Complete Document Title</dt>
                <dd className="mt-0.5 text-[15px] font-semibold text-[#17212B]">
                  {draft.title}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-[#17212B]/60">Category &amp; Evidence</dt>
                <dd className="mt-0.5 text-[15px] text-[#17212B]">
                  {draft.category} • {conversation.files.length} Evidence File(s)
                </dd>
              </div>
              <div className="md:col-span-2">
                <dt className="text-[13px] text-[#17212B]/60">Parties Involved</dt>
                <dd className="mt-0.5 text-[15px] text-[#17212B]/90 whitespace-pre-line">
                  {draft.parties}
                </dd>
              </div>
              <div className="md:col-span-2">
                <dt className="text-[13px] text-[#17212B]/60">Requested Resolution</dt>
                <dd className="mt-0.5 text-[15px] text-[#17212B]/90 whitespace-pre-line">
                  {draft.relief}
                </dd>
              </div>
            </dl>

            {hasGeneratedCurrentVersion ? (
              <div className="p-5 rounded-xl bg-[#C8E6A0]/30 border border-[#C8E6A0] flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <p className="text-[15px] font-semibold text-[#17212B] flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5" />
                    Final PDF Generated ({pdfFileName})
                  </p>
                  <p className="text-[13px] text-[#17212B]/75">
                    Saved to My Documents ({assignedCaseId}). Editing any section later will
                    require re-approval.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      ensurePdfUrl();
                      setPdfPreviewOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#17212B]/15 bg-white px-4 py-2 text-[13px] font-semibold text-[#315CFF] hover:border-[#315CFF] cursor-pointer"
                  >
                    <FileText className="h-4 w-4" />
                    Preview PDF
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#315CFF] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#2549d8] cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                    Download PDF
                  </button>
                  {assignedCaseId && (
                    <Link
                      href={`/individual/find-advocate?caseId=${encodeURIComponent(
                        assignedCaseId
                      )}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#17212B] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#315CFF]"
                    >
                      Find an Advocate
                    </Link>
                  )}
                </div>
              </div>
            ) : (
              <label className="flex items-start gap-3 p-4 rounded-xl bg-[#F6F5F0] border border-[#17212B]/12 cursor-pointer">
                <input
                  type="checkbox"
                  checked={accuracyConfirmed}
                  onChange={(e) => setAccuracyConfirmed(e.target.checked)}
                  className="mt-1 rounded border-[#17212B]/30 text-[#315CFF]"
                />
                <span className="text-[14px] sm:text-[15px] text-[#17212B]">
                  I confirm that the case summary, key facts, and all document sections are
                  accurate and ready for final PDF generation.
                </span>
              </label>
            )}
          </div>
        )}

        {/* Sticky Bottom Action Bar */}
        <div className="sticky bottom-0 z-10 bg-white/95 backdrop-blur-sm border-t border-[#17212B]/12 px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div>
            {stage > 1 && (
              <button
                type="button"
                onClick={() => setStage((s) => (s > 1 ? ((s - 1) as ReviewStage) : s))}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#17212B]/15 bg-white px-4 py-2 text-[13px] sm:text-[14px] font-semibold text-[#17212B] hover:border-[#315CFF] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {stage === 1 && editingCaseInfo && hasUnsavedCaseInfo && (
              <button
                type="button"
                onClick={handleSaveCaseInfo}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#17212B] px-4 py-2 text-[13px] sm:text-[14px] font-semibold text-white hover:bg-[#315CFF] cursor-pointer"
              >
                <Save className="h-4 w-4" />
                Save Changes
              </button>
            )}

            {stage === 3 && editingSection && hasUnsavedSectionEdits && (
              <button
                type="button"
                onClick={() => handleSaveSection(editingSection)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#17212B] px-4 py-2 text-[13px] sm:text-[14px] font-semibold text-white hover:bg-[#315CFF] cursor-pointer"
              >
                <Save className="h-4 w-4" />
                Save Changes
              </button>
            )}

            {stage < 4 ? (
              <button
                type="button"
                onClick={() => {
                  if (stage === 1 && editingCaseInfo) {
                    handleSaveCaseInfo();
                  }
                  setStage((s) => (s < 4 ? ((s + 1) as ReviewStage) : s));
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#315CFF] px-5 py-2 text-[13px] sm:text-[14px] font-semibold text-white hover:bg-[#2549d8] cursor-pointer"
              >
                <span>{stage === 3 ? "Review Final Content" : "Continue"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : !hasGeneratedCurrentVersion ? (
              <button
                type="button"
                disabled={!accuracyConfirmed || isGeneratingPdf}
                onClick={() => setConfirmOpen(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#315CFF] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#2549d8] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" />
                {isGeneratingPdf
                  ? "Generating PDF..."
                  : needsReapproval
                  ? "APPROVE & GENERATE REVISED PDF"
                  : "APPROVE & GENERATE PDF"}
              </button>
            ) : null}
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleApproveAndGeneratePdf}
        title="Approve & Generate Final PDF"
        description={`Confirm final approval of ${displayCaseCode} ("${draft.title}")? This will generate one final PDF from your latest edited content and save it to My Documents.`}
        confirmLabel="Approve & Generate PDF"
        cancelLabel="Cancel"
      />

      <FilePreviewModal
        open={pdfPreviewOpen}
        onClose={() => setPdfPreviewOpen(false)}
        fileName={pdfFileName}
        fileUrl={pdfUrl ?? undefined}
        mimeType="application/pdf"
        subtitle={`${displayCaseCode} • Approved Case Document PDF`}
      />

      <FilePreviewModal
        open={Boolean(evidencePreviewFile)}
        onClose={() => setEvidencePreviewFile(null)}
        fileName={evidencePreviewFile ?? ""}
        subtitle={`Supporting Evidence • Uploaded ${conversation.timestamp}`}
      />
    </div>
  );
}

function FactRow({
  title,
  source,
  content,
  warning = false,
  onSave,
}: {
  title: string;
  source: string;
  content: string;
  warning?: boolean;
  onSave?: (nextValue: string) => void;
}) {
  const [editing, setEditing] = React.useState(false);
  const [value, setValue] = React.useState(content);

  React.useEffect(() => {
    setValue(content);
  }, [content]);

  return (
    <div className="py-5 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2.5">
          <h3 className="text-[15px] font-semibold text-[#17212B]">{title}</h3>
          <span
            className={`text-[13px] ${
              warning ? "font-medium text-amber-700" : "text-[#17212B]/55"
            }`}
          >
            ({source})
          </span>
        </div>
        {onSave && !editing && (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#315CFF] hover:underline cursor-pointer"
          >
            <Edit3 className="h-3.5 w-3.5" /> Edit
          </button>
        )}
      </div>

      {editing && onSave ? (
        <div className="space-y-2.5">
          <textarea
            rows={3}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full rounded-lg border border-[#315CFF] bg-white px-3.5 py-2.5 text-[15px] text-[#17212B] focus:outline-none"
          />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onSave(value.trim() || content);
                setEditing(false);
              }}
              className="inline-flex items-center gap-1 rounded-lg bg-[#315CFF] px-3.5 py-1.5 text-[13px] font-semibold text-white hover:bg-[#2549d8] cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" /> Save
            </button>
            <button
              type="button"
              onClick={() => {
                setValue(content);
                setEditing(false);
              }}
              className="rounded-lg border border-[#17212B]/15 bg-white px-3.5 py-1.5 text-[13px] font-medium text-[#17212B] cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <p className="whitespace-pre-line text-[15px] sm:text-base leading-relaxed text-[#17212B]/85">
          {content}
        </p>
      )}
    </div>
  );
}
