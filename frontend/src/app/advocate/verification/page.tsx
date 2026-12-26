"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FileText,
  ShieldCheck,
  Trash2,
  Upload,
  User,
  XCircle,
} from "lucide-react";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import {
  DEFAULT_VERIFICATION_STATE,
  loadVerificationState,
  saveVerificationState,
  type VerificationDocumentItem,
  type VerificationState,
  type VerificationStatusKey,
} from "@/features/advocate/portal-store";

interface StatusMeta {
  label: string;
  heading: string;
  explanation: string;
  pillClass: string;
  iconWrapClass: string;
}

const STATUS_META: Record<VerificationStatusKey, StatusMeta> = {
  verified: {
    label: "Verified",
    heading: "Verification Approved — Profile Discoverable",
    explanation:
      "Demo verification approved for Enrolment No. TN/1842/2018 (Bar Council of Tamil Nadu & Puducherry). You may upload updated credentials below.",
    pillClass: "bg-[#C8E6A0] text-[#17212B]",
    iconWrapClass: "bg-[#C8E6A0] text-[#17212B]",
  },
  under_review: {
    label: "Under Review",
    heading: "Credentials Submitted — Pending Administrative Review",
    explanation:
      "Your Bar Council enrolment and practice credentials are in the verification queue. Demo state only — no live Bar Council API is connected.",
    pillClass: "bg-[#315CFF]/15 text-[#315CFF]",
    iconWrapClass: "bg-[#315CFF]/15 text-[#315CFF]",
  },
  action_required: {
    label: "Action Required",
    heading: "Correction Requested on Uploaded Credentials",
    explanation:
      "Admin Note: Enrolment seal on the bottom-right corner is partially cropped. Please re-upload a full-page scan to proceed.",
    pillClass: "bg-amber-100 text-amber-900",
    iconWrapClass: "bg-amber-100 text-amber-900",
  },
  not_submitted: {
    label: "Not Submitted",
    heading: "Verification Not Yet Submitted",
    explanation:
      "Upload your mandatory professional photograph, State Bar Council Enrolment Certificate, and COP/AIBE proof to submit for review.",
    pillClass: "bg-[#17212B]/10 text-[#17212B]",
    iconWrapClass: "bg-[#17212B]/10 text-[#17212B]",
  },
  rejected: {
    label: "Rejected",
    heading: "Verification Declined — Re-submission Required",
    explanation:
      "One or more submitted documents could not be matched with State Bar Council records. Replace the flagged documents and re-submit.",
    pillClass: "bg-red-100 text-red-900",
    iconWrapClass: "bg-red-100 text-red-900",
  },
};

function getDocBadgeClass(status: VerificationDocumentItem["status"]): string {
  switch (status) {
    case "Verified (Demo)":
      return "bg-[#C8E6A0] text-[#17212B]";
    case "Pending Review":
      return "bg-[#315CFF]/15 text-[#315CFF]";
    case "Action Required":
      return "bg-amber-100 text-amber-900";
    default:
      return "bg-slate-100 text-slate-700";
  }
}

export default function AdvocateVerificationPage() {
  const [state, setState] = useState<VerificationState>(DEFAULT_VERIFICATION_STATE);
  const [aibeAlternative, setAibeAlternative] = useState(false);
  const [declarationChecked, setDeclarationChecked] = useState(true);
  const [removeTargetId, setRemoveTargetId] = useState<string | null>(null);
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  useEffect(() => {
    setState(loadVerificationState());
  }, []);

  const persist = (next: VerificationState) => {
    setState(next);
    saveVerificationState(next);
  };

  const handleStatusSwitch = (nextStatus: VerificationStatusKey) => {
    const mappedDocStatus: VerificationDocumentItem["status"] =
      nextStatus === "verified"
        ? "Verified (Demo)"
        : nextStatus === "under_review"
        ? "Pending Review"
        : nextStatus === "action_required" || nextStatus === "rejected"
        ? "Action Required"
        : "Not Uploaded";

    const nextDocs = state.documents.map((doc) => ({
      ...doc,
      status: doc.fileName ? mappedDocStatus : "Not Uploaded",
    }));

    persist({
      ...state,
      status: nextStatus,
      documents: nextDocs,
    });
    setFeedbackBanner(null);
  };

  const handleFileUpload = (docId: string, fileList: FileList | null) => {
    const file = fileList?.[0];
    if (!file) return;
    const today = "26 Dec 2026";
    const nextDocs = state.documents.map((doc) =>
      doc.id === docId
        ? {
            ...doc,
            fileName: file.name,
            uploadedDate: today,
            status: "Pending Review" as const,
          }
        : doc
    );
    persist({ ...state, documents: nextDocs });
    setFeedbackBanner(`Updated "${file.name}" in local demo storage.`);
  };

  const confirmRemoveDoc = () => {
    if (!removeTargetId) return;
    const nextDocs = state.documents.map((doc) =>
      doc.id === removeTargetId
        ? {
            ...doc,
            fileName: "",
            uploadedDate: "—",
            status: "Not Uploaded" as const,
          }
        : doc
    );
    persist({ ...state, documents: nextDocs });
    setRemoveTargetId(null);
    setFeedbackBanner("Document removed from demo draft.");
  };

  const handleSubmitVerification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!declarationChecked) return;
    const nextDocs = state.documents.map((doc) =>
      doc.fileName ? { ...doc, status: "Pending Review" as const } : doc
    );
    persist({
      ...state,
      status: "under_review",
      documents: nextDocs,
    });
    setFeedbackBanner(
      "Verification package submitted to demo review queue (localStorage only; no live Bar Council verification)."
    );
  };

  const meta = STATUS_META[state.status];
  const uploadedCount = state.documents.filter((d) => Boolean(d.fileName)).length;
  const verifiedCount = state.documents.filter((d) => d.status === "Verified (Demo)").length;
  const pendingCount = state.documents.filter((d) => d.status === "Pending Review").length;
  const actionCount = state.documents.filter((d) => d.status === "Action Required").length;

  const photoDoc = state.documents.find((d) => d.id === "v-photo");
  const enrolmentDoc = state.documents.find((d) => d.id === "v-enrolment");
  const copDoc = state.documents.find((d) => d.id === "v-cop");
  const idDoc = state.documents.find((d) => d.id === "v-id");

  return (
    <div className="space-y-6">
      {/* Page Header & Status Banner */}
      <section className="bg-white border border-slate-200 rounded-md p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-[#17212B]">
              Professional Verification
            </h1>
            <p className="font-body text-sm text-slate-600 mt-1 max-w-3xl">
              Submit your professional credentials to verify your identity and eligibility as an
              advocate on Nyaya Saarathi.
            </p>
          </div>
          <div
            className="flex flex-wrap items-center gap-1.5 shrink-0"
            role="group"
            aria-label="Preview verification status"
          >
            <span className="text-xs font-medium text-slate-500 mr-1">Demo Status View:</span>
            {(
              [
                ["verified", "Verified"],
                ["under_review", "Under Review"],
                ["action_required", "Action Required"],
                ["not_submitted", "Not Submitted"],
                ["rejected", "Rejected"],
              ] as const
            ).map(([key, label]) => {
              const active = state.status === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleStatusSwitch(key)}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
                    active
                      ? "bg-[#C8E6A0] text-[#17212B] border-transparent"
                      : "bg-[#F6F5F0] text-[#17212B] border-slate-200 hover:border-[#315CFF]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-4 rounded border border-slate-200 bg-[#F6F5F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span
              className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${meta.iconWrapClass}`}
            >
              {state.status === "verified" ? (
                <ShieldCheck className="w-5 h-5" />
              ) : state.status === "under_review" ? (
                <Clock className="w-5 h-5" />
              ) : state.status === "action_required" ? (
                <AlertCircle className="w-5 h-5" />
              ) : state.status === "rejected" ? (
                <XCircle className="w-5 h-5" />
              ) : (
                <FileText className="w-5 h-5" />
              )}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${meta.pillClass}`}>
                  {meta.label}
                </span>
                <h2 className="font-display text-base font-semibold text-[#17212B]">
                  {meta.heading}
                </h2>
              </div>
              <p className="text-sm text-slate-600 mt-1">{meta.explanation}</p>
            </div>
          </div>
          <Link
            href="/advocate/profile"
            className="px-4 py-2 rounded border border-slate-200 bg-white hover:border-[#315CFF] text-xs font-semibold text-[#17212B] shrink-0 text-center"
          >
            View Public Profile
          </Link>
        </div>

        {feedbackBanner && (
          <div className="px-3.5 py-2.5 rounded bg-[#315CFF]/10 border border-[#315CFF]/25 text-xs font-medium text-[#17212B] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#315CFF] shrink-0" />
            <span>{feedbackBanner}</span>
          </div>
        )}
      </section>

      {/* Summary Cards */}
      <section
        aria-label="Verification Status Summary"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div className="bg-white border border-slate-200 rounded-md p-4">
          <p className="text-xs font-medium text-slate-500">Documents Uploaded</p>
          <p className="font-display text-2xl font-bold text-[#17212B] mt-1 tabular-nums">
            {uploadedCount} / {state.documents.length}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">3 mandatory • 1 optional</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-md p-4">
          <p className="text-xs font-medium text-slate-500">Documents Verified (Demo)</p>
          <p className="font-display text-2xl font-bold text-[#17212B] mt-1 tabular-nums">
            {verifiedCount}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">Illustrative status</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-md p-4">
          <p className="text-xs font-medium text-slate-500">Awaiting Review</p>
          <p className="font-display text-2xl font-bold text-[#315CFF] mt-1 tabular-nums">
            {pendingCount}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">Demo admin queue</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-md p-4">
          <p className="text-xs font-medium text-slate-500">Requiring Correction</p>
          <p className="font-display text-2xl font-bold text-[#17212B] mt-1 tabular-nums">
            {actionCount}
          </p>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            {state.enrolmentNo} • TNPBC
          </p>
        </div>
      </section>

      <form onSubmit={handleSubmitVerification} className="space-y-6">
        {/* Section 1: Required Documents */}
        <section className="bg-white border border-slate-200 rounded-md overflow-hidden">
          <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#17212B]">
                Required Documents
              </h2>
              <p className="text-sm text-slate-600">
                Mandatory identity and State Bar Council credentials required before verification.
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#315CFF]/10 text-[#315CFF] text-xs font-semibold">
              Mandatory Credentials
            </span>
          </div>

          <div className="divide-y divide-slate-200">
            {/* Document 1: Professional Photograph */}
            {photoDoc && (
              <div className="p-5 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-base font-semibold text-[#17212B]">
                    Document 1: {photoDoc.label}
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-[#17212B] text-white text-xs font-medium">
                    Mandatory
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${getDocBadgeClass(
                      photoDoc.status
                    )}`}
                  >
                    {photoDoc.status}
                  </span>
                </div>
                <p className="text-sm text-slate-600">
                  Upload a recent passport-size photograph in formal advocate attire (JPG, PNG • Max 5 MB).
                </p>
                <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-4 items-center">
                  <div className="w-20 h-24 rounded border border-slate-200 bg-[#F6F5F0] flex items-center justify-center shrink-0">
                    <User className="w-8 h-8 text-slate-400" />
                  </div>
                  <DocumentUploadBar
                    doc={photoDoc}
                    accept=".jpg,.jpeg,.png"
                    onUpload={(files) => handleFileUpload(photoDoc.id, files)}
                    onRemove={() => setRemoveTargetId(photoDoc.id)}
                  />
                </div>
              </div>
            )}

            {/* Document 2: State Bar Council Enrolment Certificate */}
            {enrolmentDoc && (
              <div className="p-5 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-base font-semibold text-[#17212B]">
                    Document 2: {enrolmentDoc.label}
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-[#17212B] text-white text-xs font-medium">
                    Mandatory
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${getDocBadgeClass(
                      enrolmentDoc.status
                    )}`}
                  >
                    {enrolmentDoc.status}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="enrol-number"
                      className="block text-xs font-medium text-[#17212B] mb-1"
                    >
                      Enrolment Number
                    </label>
                    <input
                      id="enrol-number"
                      type="text"
                      value={state.enrolmentNo}
                      onChange={(e) => persist({ ...state, enrolmentNo: e.target.value })}
                      className="w-full px-3 py-2 rounded bg-[#F6F5F0] border border-slate-200 text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enrol-council"
                      className="block text-xs font-medium text-[#17212B] mb-1"
                    >
                      State Bar Council
                    </label>
                    <input
                      id="enrol-council"
                      type="text"
                      value={state.barCouncil}
                      onChange={(e) => persist({ ...state, barCouncil: e.target.value })}
                      className="w-full px-3 py-2 rounded bg-[#F6F5F0] border border-slate-200 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enrol-year"
                      className="block text-xs font-medium text-[#17212B] mb-1"
                    >
                      Year of Enrolment
                    </label>
                    <input
                      id="enrol-year"
                      type="text"
                      value={state.enrolmentYear}
                      onChange={(e) => persist({ ...state, enrolmentYear: e.target.value })}
                      className="w-full px-3 py-2 rounded bg-[#F6F5F0] border border-slate-200 text-sm tabular-nums"
                    />
                  </div>
                </div>
                <DocumentUploadBar
                  doc={enrolmentDoc}
                  accept=".pdf,.jpg,.jpeg,.png"
                  onUpload={(files) => handleFileUpload(enrolmentDoc.id, files)}
                  onRemove={() => setRemoveTargetId(enrolmentDoc.id)}
                />
                {(state.status === "action_required" || state.status === "rejected") && (
                  <div className="p-3 rounded bg-red-50 border border-red-200 flex items-start gap-2 text-xs text-red-900">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" />
                    <span>
                      <strong>Admin Note (Demo):</strong> Enrolment seal on the bottom-right corner
                      is partially cropped. Please re-upload a full-page scan.
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Section 2: Practice Eligibility */}
        {copDoc && (
          <section className="bg-white border border-slate-200 rounded-md overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#17212B]">
                  Practice Eligibility
                </h2>
                <p className="text-sm text-slate-600">
                  Submit your Certificate of Practice (COP), or provide AIBE / provisional enrolment proof.
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#F6F5F0] border border-slate-200 text-xs font-medium text-[#17212B]">
                COP or AIBE Review
              </span>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-base font-semibold text-[#17212B]">
                  Document 3: {copDoc.label}
                </h3>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${getDocBadgeClass(
                    copDoc.status
                  )}`}
                >
                  {copDoc.status}
                </span>
              </div>
              <div>
                <label
                  htmlFor="aibe-status-input"
                  className="block text-xs font-medium text-[#17212B] mb-1"
                >
                  COP / AIBE Qualification Details
                </label>
                <input
                  id="aibe-status-input"
                  type="text"
                  value={state.aibeStatus}
                  onChange={(e) => persist({ ...state, aibeStatus: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-[#F6F5F0] border border-slate-200 text-sm"
                />
              </div>
              <DocumentUploadBar
                doc={copDoc}
                accept=".pdf,.jpg,.png"
                onUpload={(files) => handleFileUpload(copDoc.id, files)}
                onRemove={() => setRemoveTargetId(copDoc.id)}
              />
              <div className="p-4 rounded bg-[#F6F5F0] border border-slate-200 space-y-2">
                <label className="inline-flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={aibeAlternative}
                    onChange={(e) => setAibeAlternative(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-[#315CFF] focus:ring-[#315CFF]"
                  />
                  <span className="text-sm text-[#17212B]">
                    <span className="font-semibold block">
                      COP not yet available — submit AIBE qualification or provisional enrolment proof
                    </span>
                    <span className="text-xs text-slate-600 block mt-0.5">
                      Missing COP does not trigger automatic rejection; provisional proof is routed for
                      administrative review.
                    </span>
                  </span>
                </label>
                {aibeAlternative && (
                  <p className="text-xs text-[#315CFF] font-medium pl-6">
                    Provisional / AIBE review flag enabled for this demo submission.
                  </p>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Section 3: Optional Supporting ID & Submit */}
        <section className="bg-white border border-slate-200 rounded-md p-5 space-y-4">
          {idDoc && (
            <div className="space-y-3 pb-4 border-b border-slate-200">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-base font-semibold text-[#17212B]">
                  Document 4: {idDoc.label}
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-medium">
                  Optional
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${getDocBadgeClass(
                    idDoc.status
                  )}`}
                >
                  {idDoc.status}
                </span>
              </div>
              <DocumentUploadBar
                doc={idDoc}
                accept=".pdf,.jpg,.jpeg,.png"
                onUpload={(files) => handleFileUpload(idDoc.id, files)}
                onRemove={() => setRemoveTargetId(idDoc.id)}
              />
            </div>
          )}

          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={declarationChecked}
              onChange={(e) => setDeclarationChecked(e.target.checked)}
              className="mt-0.5 rounded border-slate-300 text-[#315CFF] focus:ring-[#315CFF]"
            />
            <span className="text-sm text-slate-700">
              I declare that the uploaded Bar Council enrolment and practice details are accurate
              (Frontend Demo UI — saved locally only).
            </span>
          </label>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              type="submit"
              disabled={!declarationChecked}
              className="px-5 py-2.5 rounded bg-[#315CFF] hover:bg-[#17212B] disabled:opacity-40 text-white text-sm font-semibold transition-colors"
            >
              Submit for Verification
            </button>
          </div>
        </section>
      </form>

      <ConfirmDialog
        open={Boolean(removeTargetId)}
        onClose={() => setRemoveTargetId(null)}
        onConfirm={confirmRemoveDoc}
        title="Remove uploaded document?"
        description="This clears the file reference from your local verification draft. You can re-upload a replacement anytime."
        confirmLabel="Remove Document"
        danger
      />
    </div>
  );
}

function DocumentUploadBar({
  doc,
  accept,
  onUpload,
  onRemove,
}: {
  doc: VerificationDocumentItem;
  accept: string;
  onUpload: (files: FileList | null) => void;
  onRemove: () => void;
}) {
  return (
    <div className="p-4 rounded border border-dashed border-slate-300 bg-[#F6F5F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-start gap-3 min-w-0">
        <span className="w-9 h-9 rounded bg-white border border-slate-200 flex items-center justify-center text-[#315CFF] shrink-0">
          <Upload className="w-4 h-4" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#17212B] truncate">
            {doc.fileName || "No file uploaded"}
          </p>
          <p className="text-xs text-slate-500">
            {doc.fileName ? `Uploaded ${doc.uploadedDate} • ${doc.status}` : "Select a file to upload"}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <label className="px-3.5 py-1.5 rounded border border-slate-200 bg-white hover:border-[#315CFF] text-xs font-semibold text-[#17212B] cursor-pointer">
          {doc.fileName ? "Replace" : "Upload"}
          <input
            type="file"
            accept={accept}
            className="sr-only"
            onChange={(e) => onUpload(e.target.files)}
          />
        </label>
        {doc.fileName && (
          <button
            type="button"
            onClick={onRemove}
            className="px-3 py-1.5 rounded border border-slate-200 bg-white hover:border-red-500 text-xs font-semibold text-red-600 inline-flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Remove
          </button>
        )}
      </div>
    </div>
  );
}
