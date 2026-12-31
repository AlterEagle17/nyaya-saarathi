"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Briefcase,
  CheckCircle2,
  Download,
  Edit3,
  Eye,
  History,
  Trash2,
  Upload,
  User,
} from "lucide-react";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { FilePreviewModal } from "@/components/common/FilePreviewModal";
import {
  DEFAULT_VERIFICATION_STATE,
  loadVerificationState,
  saveVerificationState,
  type VerificationDocumentItem,
  type VerificationState,
  type VerificationStatusKey,
} from "@/features/advocate/portal-store";

type VerificationTab = "personal" | "professional" | "documents" | "review";

interface StatusMeta {
  label: string;
  pillClass: string;
}

const STATUS_META: Record<VerificationStatusKey, StatusMeta> = {
  verified: {
    label: "Verified",
    pillClass: "bg-[#C8E6A0] text-[#17212B]",
  },
  under_review: {
    label: "Under Review",
    pillClass: "bg-[#315CFF]/15 text-[#315CFF]",
  },
  action_required: {
    label: "Action Required",
    pillClass: "bg-amber-100 text-amber-900",
  },
  not_submitted: {
    label: "Not Submitted",
    pillClass: "bg-slate-200 text-slate-700",
  },
  rejected: {
    label: "Rejected",
    pillClass: "bg-red-100 text-red-900",
  },
};

function getDocBadgeClass(status: VerificationDocumentItem["status"]): string {
  if (status === "Verified (Demo)") return "bg-[#C8E6A0] text-[#17212B]";
  if (status === "Pending Review") return "bg-[#315CFF]/15 text-[#315CFF]";
  if (status === "Action Required") return "bg-amber-100 text-amber-900";
  return "bg-slate-200 text-slate-700";
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

function formatTodayDisplay(): string {
  return new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function AdvocateVerificationPage() {
  const [state, setState] = useState<VerificationState>(DEFAULT_VERIFICATION_STATE);
  const [activeTab, setActiveTab] = useState<VerificationTab>("personal");
  const [editingPersonal, setEditingPersonal] = useState(true);
  const [editingProfessional, setEditingProfessional] = useState(true);
  const [declarationChecked, setDeclarationChecked] = useState(false);
  const [removeTargetId, setRemoveTargetId] = useState<string | null>(null);
  const [previewDoc, setPreviewDoc] = useState<VerificationDocumentItem | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  useEffect(() => {
    const loaded = loadVerificationState();
    setState(loaded);
    const editable = loaded.status === "not_submitted";
    setEditingPersonal(editable);
    setEditingProfessional(editable);
  }, []);

  useEffect(() => {
    document.documentElement.classList.add("verification-hide-scrollbar");
    return () => {
      document.documentElement.classList.remove("verification-hide-scrollbar");
    };
  }, []);

  const persist = (next: VerificationState) => {
    setState(next);
    const serializable: VerificationState = {
      ...next,
      documents: next.documents.map((d) =>
        d.fileUrl?.startsWith("blob:") ? { ...d, fileUrl: undefined } : d
      ),
    };
    saveVerificationState(serializable);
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

    const affectedDocIds = state.correctionRequest?.affectedDocIds ?? ["v-enrolment"];

    const nextDocs = state.documents.map((doc) => {
      if (!doc.fileName) return { ...doc, status: "Not Uploaded" as const };
      if (nextStatus === "action_required") {
        return {
          ...doc,
          status: affectedDocIds.includes(doc.id)
            ? ("Action Required" as const)
            : ("Pending Review" as const),
        };
      }
      if (nextStatus === "not_submitted") {
        return { ...doc, status: "Pending Review" as const };
      }
      return { ...doc, status: mappedDocStatus };
    });

    persist({ ...state, status: nextStatus, documents: nextDocs });
    setEditingPersonal(nextStatus === "not_submitted");
    setEditingProfessional(nextStatus === "not_submitted");
    setErrorBanner(null);
    setFeedbackBanner(null);
  };

  const handleFileUpload = (docId: string, fileList: FileList | null) => {
    const file = fileList?.[0];
    if (!file) return;

    const ext = file.name.split(".").pop()?.toUpperCase() || "FILE";
    const objectUrl = URL.createObjectURL(file);
    const today = formatTodayDisplay();

    const nextDocs = state.documents.map((doc) =>
      doc.id === docId
        ? {
            ...doc,
            fileName: file.name,
            fileType: ext,
            fileSize: formatFileSize(file.size),
            fileUrl: objectUrl,
            mimeType: file.type || undefined,
            uploadedDate: today,
            status: "Pending Review" as const,
          }
        : doc
    );

    persist({ ...state, documents: nextDocs });
    setErrorBanner(null);
    setFeedbackBanner(
      `Uploaded "${file.name}" (${ext}, ${formatFileSize(file.size)}) — status set to Pending Review.`
    );
  };

  const confirmRemoveDoc = () => {
    if (!removeTargetId) return;
    const nextDocs = state.documents.map((doc) =>
      doc.id === removeTargetId
        ? {
            ...doc,
            fileName: "",
            fileType: undefined,
            fileSize: undefined,
            fileUrl: undefined,
            mimeType: undefined,
            uploadedDate: "—",
            status: "Not Uploaded" as const,
          }
        : doc
    );
    persist({ ...state, documents: nextDocs });
    setRemoveTargetId(null);
    setFeedbackBanner("Document removed from your verification draft.");
  };

  const handleDownloadDoc = (doc: VerificationDocumentItem) => {
    if (!doc.fileUrl) return;
    const a = document.createElement("a");
    a.href = doc.fileUrl;
    a.download = doc.fileName || "document";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const photoDoc = state.documents.find((d) => d.id === "v-photo");
  const missingMandatoryDocs = state.documents.filter((d) => d.required && !d.fileName);
  const mandatoryDocs = state.documents.filter((d) => d.required);
  const optionalDocs = state.documents.filter((d) => !d.required);

  const isPersonalComplete =
    Boolean(state.fullName.trim()) &&
    Boolean(state.email.trim()) &&
    Boolean(state.mobile.trim()) &&
    Boolean(state.dateOfBirth.trim()) &&
    Boolean(state.residentialAddress.trim()) &&
    Boolean(photoDoc?.fileName);

  const isProfessionalComplete =
    Boolean(state.barCouncil.trim()) &&
    Boolean(state.enrolmentNo.trim()) &&
    Boolean(state.enrolmentDate.trim()) &&
    Boolean(state.barAssociation.trim()) &&
    Boolean(state.placeOfPractice.trim()) &&
    Boolean(state.yearsOfExperience.trim()) &&
    Boolean(state.areasOfSpecialization.trim()) &&
    Boolean(state.chamberAddress.trim()) &&
    Boolean(state.bio.trim());

  const isDocumentsComplete = missingMandatoryDocs.length === 0;
  const canSubmit =
    state.status === "not_submitted" &&
    isPersonalComplete &&
    isProfessionalComplete &&
    isDocumentsComplete &&
    declarationChecked;

  const handleSubmitVerification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) {
      setErrorBanner(
        "Please complete all Personal Details, Professional Details, Mandatory Documents, and the declaration checkbox."
      );
      return;
    }

    const today = formatTodayDisplay();
    const nextDocs = state.documents.map((doc) =>
      doc.fileName ? { ...doc, status: "Pending Review" as const } : doc
    );

    persist({
      ...state,
      status: "under_review",
      submittedDate: today,
      applicationRef: state.applicationRef || "VER-2026-1842",
      documents: nextDocs,
    });
    setEditingPersonal(false);
    setEditingProfessional(false);
    setErrorBanner(null);
    setFeedbackBanner(
      "Verification application submitted (Demo). Status is now Under Review."
    );
  };

  const handleResubmitCorrections = (e: React.FormEvent) => {
    e.preventDefault();
    if (!state.enrolmentNo.trim()) {
      setErrorBanner("Advocate Enrolment Number is required.");
      return;
    }
    const affectedDocIds = state.correctionRequest?.affectedDocIds ?? ["v-enrolment"];
    if (state.documents.some((d) => affectedDocIds.includes(d.id) && !d.fileName)) {
      setErrorBanner("Please upload the requested replacement document before resubmitting.");
      return;
    }

    const today = formatTodayDisplay();
    const nextDocs = state.documents.map((doc) =>
      doc.fileName ? { ...doc, status: "Pending Review" as const } : doc
    );
    const historyEntry = {
      timestamp: today,
      summary: `Resubmitted requested corrections (${
        state.correctionRequest?.affectedFields.join(", ") || "enrolmentNo"
      } & updated documents).`,
    };

    persist({
      ...state,
      status: "under_review",
      submittedDate: today,
      documents: nextDocs,
      correctionHistory: [historyEntry, ...(state.correctionHistory ?? [])],
    });
    setErrorBanner(null);
    setFeedbackBanner(
      "Corrections resubmitted to the Admin Verification Queue. Status returned to Under Review."
    );
  };

  const meta = STATUS_META[state.status];
  const uploadedCount = state.documents.filter((d) => Boolean(d.fileName)).length;
  const actionCount = state.documents.filter((d) => d.status === "Action Required").length;

  const canEditGeneral = state.status === "not_submitted";
  const isActionRequired = state.status === "action_required";
  const affectedDocIds = state.correctionRequest?.affectedDocIds ?? ["v-enrolment"];

  const tabs: { key: VerificationTab; label: string; incomplete?: boolean }[] = [
    {
      key: "personal",
      label: "Personal Details",
      incomplete: canEditGeneral && !isPersonalComplete,
    },
    {
      key: "professional",
      label: "Professional Details",
      incomplete:
        (canEditGeneral && !isProfessionalComplete) ||
        (isActionRequired &&
          (state.correctionRequest?.affectedFields.includes("enrolmentNo") ?? true)),
    },
    {
      key: "documents",
      label: "Documents",
      incomplete:
        (canEditGeneral && !isDocumentsComplete) ||
        (isActionRequired && actionCount > 0),
    },
    { key: "review", label: "Review & Submission" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-4">
      {/* 1. Compact Page Header */}
      <header className="bg-white border border-slate-200 rounded-md px-5 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-[#17212B]">
            Professional Verification
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Manage your professional credentials and verification status.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${meta.pillClass}`}>
            {meta.label}
          </span>
          <Link
            href="/advocate/profile"
            className="px-3 py-1.5 rounded border border-slate-200 bg-[#F6F5F0] hover:border-[#315CFF] text-xs font-semibold text-[#17212B]"
          >
            Public Profile
          </Link>
          <div
            className="flex flex-wrap items-center gap-1 pl-1 border-l border-slate-200"
            role="group"
            aria-label="Demo Status View"
          >
            {(
              [
                ["not_submitted", "Not Submitted"],
                ["under_review", "Under Review"],
                ["action_required", "Action Required"],
                ["verified", "Verified"],
                ["rejected", "Rejected"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => handleStatusSwitch(key)}
                className={`px-2 py-1 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                  state.status === key
                    ? "bg-[#17212B] text-white"
                    : "bg-[#F6F5F0] text-slate-600 hover:text-[#17212B]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* 2. Sticky Tab Navigation */}
      <nav
        aria-label="Verification Sections"
        className="sticky top-16 z-20 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-md px-3 pt-1.5 shadow-[0_2px_6px_rgba(23,33,43,0.06)] flex flex-wrap gap-1"
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-3.5 py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                active
                  ? "border-[#315CFF] text-[#315CFF]"
                  : "border-transparent text-slate-600 hover:text-[#17212B]"
              }`}
            >
              <span>{tab.label}</span>
              {tab.incomplete && (
                <span
                  className="w-2 h-2 rounded-full bg-amber-500 shrink-0"
                  title="Attention required"
                />
              )}
            </button>
          );
        })}
      </nav>

      {errorBanner && (
        <div
          role="alert"
          className="px-4 py-2.5 rounded-md bg-red-50 border border-red-200 text-xs font-medium text-red-900 flex items-center gap-2"
        >
          <AlertCircle className="w-4 h-4 text-red-700 shrink-0" />
          <span>{errorBanner}</span>
        </div>
      )}

      {feedbackBanner && (
        <div className="px-4 py-2.5 rounded-md bg-[#315CFF]/10 border border-[#315CFF]/25 text-xs font-medium text-[#17212B] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#315CFF] shrink-0" />
          <span>{feedbackBanner}</span>
        </div>
      )}

      {/* 3. Selected Tab Content */}
      <section className="bg-white border border-slate-200 rounded-md p-5">
          {/* TAB 1: PERSONAL DETAILS */}
          {activeTab === "personal" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-semibold text-[#17212B] flex items-center gap-1.5">
                  <User className="w-4 h-4 text-[#315CFF]" /> Personal Details
                </h2>
                {canEditGeneral && (
                  <button
                    type="button"
                    onClick={() => setEditingPersonal((v) => !v)}
                    className="px-3 py-1.5 rounded border border-slate-200 bg-[#F6F5F0] hover:border-[#315CFF] text-xs font-semibold text-[#17212B] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-[#315CFF]" />
                    <span>{editingPersonal ? "Done" : "Edit"}</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-5 items-start">
                <div className="flex flex-col items-center gap-2 w-28">
                  <div className="w-24 h-28 rounded border border-slate-200 bg-[#F6F5F0] overflow-hidden flex items-center justify-center">
                    {photoDoc?.fileUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={photoDoc.fileUrl}
                        alt={state.fullName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-8 h-8 text-slate-400" />
                    )}
                  </div>
                  {canEditGeneral && editingPersonal && (
                    <label className="text-[11px] font-semibold text-[#315CFF] hover:underline cursor-pointer">
                      {photoDoc?.fileName ? "Replace Photo" : "Upload Photo"}
                      <input
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp"
                        className="sr-only"
                        onChange={(e) => handleFileUpload("v-photo", e.target.files)}
                      />
                    </label>
                  )}
                </div>

                {editingPersonal && canEditGeneral ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <FieldInput
                      id="p-name"
                      label="Full Name"
                      value={state.fullName}
                      placeholder="Enter your full name"
                      onChange={(v) => persist({ ...state, fullName: v })}
                    />
                    <FieldInput
                      id="p-email"
                      label="Email"
                      type="email"
                      value={state.email}
                      placeholder="Enter your email address"
                      onChange={(v) => persist({ ...state, email: v })}
                    />
                    <FieldInput
                      id="p-mobile"
                      label="Mobile"
                      type="tel"
                      value={state.mobile}
                      placeholder="Enter your mobile number"
                      onChange={(v) => persist({ ...state, mobile: v })}
                    />
                    <FieldInput
                      id="p-dob"
                      label="Date of Birth"
                      type="date"
                      value={state.dateOfBirth}
                      onChange={(v) => persist({ ...state, dateOfBirth: v })}
                    />
                    <div className="sm:col-span-2">
                      <FieldInput
                        id="p-addr"
                        label="Residential Address"
                        value={state.residentialAddress}
                        placeholder="Enter your residential address"
                        onChange={(v) => persist({ ...state, residentialAddress: v })}
                      />
                    </div>
                  </div>
                ) : (
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs sm:text-sm">
                    <InfoItem label="Full Name" value={state.fullName} />
                    <InfoItem label="Email" value={state.email} />
                    <InfoItem label="Mobile" value={state.mobile} />
                    <InfoItem label="Date of Birth" value={state.dateOfBirth} />
                    <div className="sm:col-span-2">
                      <InfoItem label="Residential Address" value={state.residentialAddress} />
                    </div>
                  </dl>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: PROFESSIONAL DETAILS */}
          {activeTab === "professional" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-semibold text-[#17212B] flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-[#315CFF]" /> Professional Details
                </h2>
                {canEditGeneral && (
                  <button
                    type="button"
                    onClick={() => setEditingProfessional((v) => !v)}
                    className="px-3 py-1.5 rounded border border-slate-200 bg-[#F6F5F0] hover:border-[#315CFF] text-xs font-semibold text-[#17212B] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-[#315CFF]" />
                    <span>{editingProfessional ? "Done" : "Edit"}</span>
                  </button>
                )}
              </div>

              {editingProfessional && canEditGeneral ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  <FieldInput
                    id="pr-council"
                    label="State Bar Council"
                    value={state.barCouncil}
                    placeholder="Enter State Bar Council name"
                    onChange={(v) => persist({ ...state, barCouncil: v })}
                  />
                  <FieldInput
                    id="pr-enrol"
                    label="Enrolment Number"
                    value={state.enrolmentNo}
                    placeholder="Enter enrolment number"
                    onChange={(v) => persist({ ...state, enrolmentNo: v })}
                  />
                  <FieldInput
                    id="pr-date"
                    label="Enrolment Date"
                    type="date"
                    value={state.enrolmentDate}
                    onChange={(v) =>
                      persist({
                        ...state,
                        enrolmentDate: v,
                        enrolmentYear: v.slice(0, 4) || state.enrolmentYear,
                      })
                    }
                  />
                  <FieldInput
                    id="pr-assoc"
                    label="Bar Association"
                    value={state.barAssociation}
                    placeholder="Enter Bar Association name"
                    onChange={(v) => persist({ ...state, barAssociation: v })}
                  />
                  <FieldInput
                    id="pr-place"
                    label="Place of Practice"
                    value={state.placeOfPractice}
                    placeholder="Enter city / court of practice"
                    onChange={(v) => persist({ ...state, placeOfPractice: v })}
                  />
                  <FieldInput
                    id="pr-exp"
                    label="Years of Experience"
                    type="number"
                    value={state.yearsOfExperience}
                    placeholder="e.g., 5"
                    onChange={(v) => persist({ ...state, yearsOfExperience: v })}
                  />
                  <div className="sm:col-span-2">
                    <FieldInput
                      id="pr-spec"
                      label="Specializations"
                      value={state.areasOfSpecialization}
                      placeholder="e.g., Consumer Protection, Property & RERA"
                      onChange={(v) => persist({ ...state, areasOfSpecialization: v })}
                    />
                  </div>
                  <FieldInput
                    id="pr-sig"
                    label="Digital Signature (Optional)"
                    value={state.digitalSignature}
                    placeholder="Optional typed signature / ref"
                    onChange={(v) => persist({ ...state, digitalSignature: v })}
                  />
                  <div className="sm:col-span-2 lg:col-span-3">
                    <FieldInput
                      id="pr-chamber"
                      label="Chamber Address"
                      value={state.chamberAddress}
                      placeholder="Enter chamber or office address"
                      onChange={(v) => persist({ ...state, chamberAddress: v })}
                    />
                  </div>
                  <div className="sm:col-span-2 lg:col-span-3">
                    <label
                      htmlFor="pr-bio"
                      className="block text-xs font-medium text-slate-600 mb-1"
                    >
                      Professional Bio
                    </label>
                    <textarea
                      id="pr-bio"
                      rows={2}
                      value={state.bio}
                      placeholder="Write a short professional bio..."
                      onChange={(e) => persist({ ...state, bio: e.target.value })}
                      className="w-full px-3 py-1.5 rounded bg-[#F6F5F0] border border-slate-200 text-sm text-[#17212B]"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {isActionRequired && (
                    <div className="p-3.5 rounded bg-amber-50 border border-amber-200 space-y-2">
                      <p className="text-xs font-semibold text-amber-900">
                        Requested Correction: Enrolment Number
                      </p>
                      <div className="max-w-sm">
                        <FieldInput
                          id="corr-enrol"
                          label="Advocate Enrolment Number"
                          value={state.enrolmentNo}
                          onChange={(v) => persist({ ...state, enrolmentNo: v })}
                        />
                      </div>
                    </div>
                  )}

                  <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3 text-xs sm:text-sm">
                    <InfoItem label="State Bar Council" value={state.barCouncil} />
                    <InfoItem label="Enrolment Number" value={state.enrolmentNo} />
                    <InfoItem label="Enrolment Date" value={state.enrolmentDate} />
                    <InfoItem label="Bar Association" value={state.barAssociation} />
                    <InfoItem label="Place of Practice" value={state.placeOfPractice} />
                    <InfoItem
                      label="Years of Experience"
                      value={
                        state.yearsOfExperience ? `${state.yearsOfExperience} years` : ""
                      }
                    />
                    <div className="sm:col-span-2">
                      <InfoItem label="Specializations" value={state.areasOfSpecialization} />
                    </div>
                    {state.digitalSignature && (
                      <InfoItem label="Digital Signature" value={state.digitalSignature} />
                    )}
                    <div className="sm:col-span-2 lg:col-span-3">
                      <InfoItem label="Chamber Address" value={state.chamberAddress} />
                    </div>
                    <div className="sm:col-span-2 lg:col-span-3">
                      <InfoItem label="Professional Bio" value={state.bio} />
                    </div>
                  </dl>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: DOCUMENTS */}
          {activeTab === "documents" && (
            <div className="space-y-5">
              <div className="space-y-2">
                <h2 className="font-display text-sm font-semibold text-[#17212B] uppercase tracking-wide">
                  Mandatory Documents ({mandatoryDocs.length})
                </h2>
                <div className="divide-y divide-slate-200 border border-slate-200 rounded-md">
                  {mandatoryDocs.map((doc) => {
                    const allowEditDoc =
                      canEditGeneral || (isActionRequired && affectedDocIds.includes(doc.id));
                    return (
                      <CompactDocumentRow
                        key={doc.id}
                        doc={doc}
                        allowEdit={allowEditDoc}
                        allowRemove={canEditGeneral}
                        onUpload={(files) => handleFileUpload(doc.id, files)}
                        onPreview={() => setPreviewDoc(doc)}
                        onDownload={() => handleDownloadDoc(doc)}
                        onRemove={() => setRemoveTargetId(doc.id)}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="font-display text-sm font-semibold text-slate-600 uppercase tracking-wide">
                  Optional &amp; Applicable Documents ({optionalDocs.length})
                </h2>
                <div className="divide-y divide-slate-200 border border-slate-200 rounded-md">
                  {optionalDocs.map((doc) => {
                    const allowEditDoc =
                      canEditGeneral || (isActionRequired && affectedDocIds.includes(doc.id));
                    return (
                      <CompactDocumentRow
                        key={doc.id}
                        doc={doc}
                        allowEdit={allowEditDoc}
                        allowRemove={canEditGeneral}
                        onUpload={(files) => handleFileUpload(doc.id, files)}
                        onPreview={() => setPreviewDoc(doc)}
                        onDownload={() => handleDownloadDoc(doc)}
                        onRemove={() => setRemoveTargetId(doc.id)}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: REVIEW & SUBMISSION */}
          {activeTab === "review" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3.5 rounded border border-slate-200 bg-[#F6F5F0]/60 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs text-slate-500">Application Reference</p>
                    <p className="text-sm font-semibold text-[#17212B] tabular-nums">
                      {state.status === "not_submitted"
                        ? state.applicationRef || "Pending submission"
                        : state.applicationRef || "VER-2026-1842"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500">Submission Date</p>
                    <p className="text-sm font-semibold text-[#17212B]">
                      {state.status === "not_submitted"
                        ? "Not submitted yet"
                        : state.submittedDate || "Not provided"}
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded border border-slate-200 bg-[#F6F5F0]/60 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs text-slate-500">Current Status</p>
                    <p className="text-sm font-semibold text-[#17212B]">{meta.label}</p>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${meta.pillClass}`}>
                    {uploadedCount} / {state.documents.length} Docs
                  </span>
                </div>
              </div>

              {/* Section Completion Rows */}
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-md">
                <CompletionRow
                  title="Personal Details"
                  complete={isPersonalComplete}
                  detail={
                    state.fullName || state.email
                      ? `${state.fullName || "Not provided"} • ${state.email || "Not provided"}`
                      : "Not provided"
                  }
                  onEdit={
                    canEditGeneral
                      ? () => {
                          setActiveTab("personal");
                          setEditingPersonal(true);
                        }
                      : undefined
                  }
                />
                <CompletionRow
                  title="Professional Details"
                  complete={isProfessionalComplete}
                  detail={
                    state.enrolmentNo || state.barCouncil
                      ? `${state.enrolmentNo || "Not provided"} • ${
                          state.barCouncil || "Not provided"
                        }`
                      : "Not provided"
                  }
                  onEdit={
                    canEditGeneral
                      ? () => {
                          setActiveTab("professional");
                          setEditingProfessional(true);
                        }
                      : isActionRequired
                      ? () => setActiveTab("professional")
                      : undefined
                  }
                />
                <CompletionRow
                  title="Mandatory Documents"
                  complete={isDocumentsComplete}
                  detail={
                    isDocumentsComplete
                      ? `${mandatoryDocs.length} of ${mandatoryDocs.length} mandatory uploaded`
                      : `Missing: ${missingMandatoryDocs.map((d) => d.label).join(", ")}`
                  }
                  onEdit={
                    canEditGeneral || isActionRequired
                      ? () => setActiveTab("documents")
                      : undefined
                  }
                />
              </div>

              {canEditGeneral && (
                <form onSubmit={handleSubmitVerification} className="space-y-3 pt-1">
                  {(!isPersonalComplete || !isProfessionalComplete || !isDocumentsComplete) && (
                    <p className="p-3 rounded bg-[#F6F5F0] border border-slate-200 text-xs sm:text-sm text-slate-700">
                      Complete your personal details, professional details and upload the required
                      documents to submit your verification.
                    </p>
                  )}
                  <label className="flex items-start gap-2.5 p-3 rounded bg-[#F6F5F0] border border-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={declarationChecked}
                      onChange={(e) => setDeclarationChecked(e.target.checked)}
                      className="mt-0.5 rounded border-slate-300 text-[#315CFF]"
                    />
                    <span className="text-xs sm:text-sm text-[#17212B]">
                      I declare that all personal details, Bar Council credentials, and uploaded
                      documents are accurate (Frontend Demo UI).
                    </span>
                  </label>
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={!canSubmit}
                      className="px-5 py-2 rounded bg-[#315CFF] hover:bg-[#17212B] disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                    >
                      Submit Verification
                    </button>
                  </div>
                </form>
              )}

              {isActionRequired && (
                <form onSubmit={handleResubmitCorrections} className="space-y-3 pt-1">
                  {state.correctionRequest?.message && (
                    <div className="p-3 rounded bg-amber-50 border border-amber-200 text-xs text-amber-950">
                      <strong>Admin Note:</strong> {state.correctionRequest.message}
                    </div>
                  )}
                  {(state.correctionHistory?.length ?? 0) > 0 && (
                    <div className="p-3 rounded bg-[#F6F5F0] border border-slate-200 space-y-1 text-xs text-slate-600">
                      <p className="font-semibold text-[#17212B] flex items-center gap-1.5">
                        <History className="w-3.5 h-3.5 text-[#315CFF]" /> Correction History
                      </p>
                      {state.correctionHistory?.map((h, i) => (
                        <p key={`${h.timestamp}-${i}`}>
                          <span className="font-semibold">{h.timestamp}:</span> {h.summary}
                        </p>
                      ))}
                    </div>
                  )}
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="px-5 py-2 rounded bg-[#315CFF] hover:bg-[#17212B] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                    >
                      Resubmit Corrections
                    </button>
                  </div>
                </form>
              )}

              {state.status === "rejected" && (
                <div className="p-3.5 rounded bg-red-50 border border-red-200 text-xs text-red-900 space-y-2">
                  <p className="font-semibold">Application Rejected</p>
                  <p>
                    Submitted enrolment details could not be matched with the uploaded certificate.
                    Review your details and upload valid credentials before resubmitting.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleStatusSwitch("not_submitted")}
                    className="px-3.5 py-1.5 rounded bg-red-700 text-white hover:bg-red-800 text-xs font-semibold cursor-pointer"
                  >
                    Prepare Resubmission
                  </button>
                </div>
              )}
            </div>
          )}
      </section>

      <ConfirmDialog
        open={Boolean(removeTargetId)}
        onClose={() => setRemoveTargetId(null)}
        onConfirm={confirmRemoveDoc}
        title="Remove uploaded document?"
        description="This clears the file from your local verification draft. You can upload a replacement anytime."
        confirmLabel="Remove Document"
        danger
      />

      <FilePreviewModal
        open={Boolean(previewDoc)}
        onClose={() => setPreviewDoc(null)}
        fileName={previewDoc?.fileName ?? ""}
        fileUrl={previewDoc?.fileUrl}
        mimeType={previewDoc?.mimeType}
        subtitle={previewDoc ? `${previewDoc.label} • ${previewDoc.status}` : undefined}
      />
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-slate-500">{label}</dt>
      <dd className="font-medium text-[#17212B] mt-0.5 break-words">
        {value || "Not provided"}
      </dd>
    </div>
  );
}

function FieldInput({
  id,
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium text-slate-600 mb-1">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-1.5 rounded bg-[#F6F5F0] border border-slate-200 text-sm text-[#17212B] placeholder:text-slate-400"
      />
    </div>
  );
}

function CompletionRow({
  title,
  complete,
  detail,
  onEdit,
}: {
  title: string;
  complete: boolean;
  detail: string;
  onEdit?: () => void;
}) {
  return (
    <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-3">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-[#17212B]">{title}</span>
          <span
            className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
              complete ? "bg-[#C8E6A0] text-[#17212B]" : "bg-amber-100 text-amber-900"
            }`}
          >
            {complete ? "Complete" : "Attention Needed"}
          </span>
        </div>
        <p className="text-xs text-slate-600 truncate mt-0.5">{detail}</p>
      </div>
      {onEdit && (
        <button
          type="button"
          onClick={onEdit}
          className="text-xs font-semibold text-[#315CFF] hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0"
        >
          <Edit3 className="w-3.5 h-3.5" /> Edit Section
        </button>
      )}
    </div>
  );
}

function CompactDocumentRow({
  doc,
  allowEdit,
  allowRemove,
  onUpload,
  onPreview,
  onDownload,
  onRemove,
}: {
  doc: VerificationDocumentItem;
  allowEdit: boolean;
  allowRemove: boolean;
  onUpload: (files: FileList | null) => void;
  onPreview: () => void;
  onDownload: () => void;
  onRemove: () => void;
}) {
  return (
    <div className="px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
      <div className="min-w-0 space-y-0.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-[#17212B]">{doc.label}</span>
          <span
            className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${getDocBadgeClass(
              doc.status
            )}`}
          >
            {doc.status}
          </span>
        </div>
        <p className="text-xs text-slate-600 truncate">
          {doc.fileName ? (
            <>
              <span className="font-medium text-[#17212B]">{doc.fileName}</span> •{" "}
              {doc.fileType ?? doc.fileName.split(".").pop()?.toUpperCase()}
              {doc.fileSize ? ` (${doc.fileSize})` : ""} • Uploaded {doc.uploadedDate}
            </>
          ) : (
            "No file uploaded"
          )}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
        {allowEdit && (
          <label className="px-2.5 py-1 rounded border border-slate-200 bg-[#F6F5F0] hover:border-[#315CFF] text-xs font-semibold text-[#17212B] inline-flex items-center gap-1 cursor-pointer">
            <Upload className="w-3 h-3" />
            <span>{doc.fileName ? "Replace" : "Upload"}</span>
            <input
              type="file"
              accept={
                doc.id === "v-photo"
                  ? ".jpg,.jpeg,.png,.webp"
                  : ".pdf,.jpg,.jpeg,.png,.webp"
              }
              className="sr-only"
              onChange={(e) => onUpload(e.target.files)}
            />
          </label>
        )}

        {doc.fileName && (
          <>
            <button
              type="button"
              onClick={onPreview}
              className="px-2.5 py-1 rounded border border-slate-200 bg-white hover:border-[#315CFF] text-xs font-semibold text-[#315CFF] inline-flex items-center gap-1 cursor-pointer"
            >
              <Eye className="w-3 h-3" /> Preview
            </button>
            <button
              type="button"
              disabled={!doc.fileUrl}
              onClick={onDownload}
              title={doc.fileUrl ? `Download ${doc.fileName}` : "File unavailable in demo mode."}
              className="px-2.5 py-1 rounded border border-slate-200 bg-white hover:border-[#315CFF] disabled:opacity-50 disabled:cursor-not-allowed text-xs font-semibold text-[#17212B] inline-flex items-center gap-1 cursor-pointer"
            >
              <Download className="w-3 h-3" /> Download
            </button>
            {allowEdit && allowRemove && (
              <button
                type="button"
                onClick={onRemove}
                className="px-2.5 py-1 rounded border border-slate-200 bg-white hover:border-red-500 text-xs font-semibold text-red-600 inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3 h-3" /> Remove
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
