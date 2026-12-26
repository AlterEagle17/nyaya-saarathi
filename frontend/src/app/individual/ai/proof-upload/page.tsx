"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CheckCircle2,
  CloudUpload,
  FolderOpen,
} from "lucide-react";
import {
  type AiConversation,
  loadAiConversations,
  resolveActiveConversation,
  saveAiConversations,
} from "@/features/individual/ai-workflow-store";
import { AiWorkflowStepper } from "@/features/individual/AiWorkflowStepper";

const ALLOWED_EXTENSIONS = [".pdf", ".jpg", ".jpeg", ".png"];
const MAX_FILE_BYTES = 10 * 1024 * 1024;

function getFileExtension(name: string): string {
  const parts = name.split(".");
  return parts.length > 1 ? parts.pop()!.toUpperCase().slice(0, 4) : "FILE";
}

function ProofUploadContent() {
  const searchParams = useSearchParams();
  const paramConv = searchParams.get("conv");

  const [conversations, setConversations] = React.useState<AiConversation[]>(
    []
  );
  const [activeId, setActiveId] = React.useState<string>("conv-1");
  const [uploadNotice, setUploadNotice] = React.useState<string | null>(null);
  const [uploadError, setUploadError] = React.useState<string | null>(null);
  const [isDragging, setIsDragging] = React.useState(false);

  React.useEffect(() => {
    const loaded = loadAiConversations();
    const active = resolveActiveConversation(loaded, paramConv);
    setConversations(loaded);
    setActiveId(active.id);
    saveAiConversations(loaded);
  }, [paramConv]);

  const activeConv = React.useMemo(
    () => conversations.find((c) => c.id === activeId) ?? conversations[0],
    [conversations, activeId]
  );

  const handleAddFiles = (incoming: FileList | null) => {
    if (!incoming || incoming.length === 0 || !activeConv) return;
    setUploadError(null);

    const validNames: string[] = [];
    for (const file of Array.from(incoming)) {
      const lower = file.name.toLowerCase();
      const hasAllowedExt = ALLOWED_EXTENSIONS.some((ext) =>
        lower.endsWith(ext)
      );
      if (!hasAllowedExt) {
        setUploadError(
          `"${file.name}" is not supported. Please upload PDF, JPG, or PNG files.`
        );
        continue;
      }
      if (file.size > MAX_FILE_BYTES) {
        setUploadError(`"${file.name}" exceeds the 10 MB per-file limit.`);
        continue;
      }
      validNames.push(file.name);
    }

    if (validNames.length === 0) return;

    const updated = conversations.map((c) => {
      if (c.id !== activeConv.id) return c;
      const merged = Array.from(new Set([...c.files, ...validNames]));
      return { ...c, files: merged };
    });

    setConversations(updated);
    saveAiConversations(updated);
    setUploadNotice(
      `${validNames.length} file(s) attached to "${activeConv.title}" (demo session).`
    );
  };

  const handleRemoveFile = (index: number) => {
    if (!activeConv) return;
    const updated = conversations.map((c) => {
      if (c.id !== activeConv.id) return c;
      return {
        ...c,
        files: c.files.filter((_, idx) => idx !== index),
      };
    });
    setConversations(updated);
    saveAiConversations(updated);
    setUploadNotice(null);
  };

  if (!activeConv) return null;

  const convQuery = `?conv=${encodeURIComponent(activeConv.id)}`;
  const consultationHref = `/individual/ai/consultation${convQuery}`;
  const analysisHref = `/individual/ai/proof-analysis${convQuery}`;

  return (
    <div className="max-w-4xl mx-auto space-y-6 text-ink">
      <AiWorkflowStepper currentStep={2} convId={activeConv.id} />

      {/* AI Explanation */}
      <section className="bg-white border border-ink/15 rounded-sm p-5 sm:p-6 flex items-start gap-3.5">
        <div className="w-9 h-9 rounded-sm bg-ink text-ivory flex items-center justify-center shrink-0">
          <Bot className="h-[18px] w-[18px]" aria-hidden="true" />
        </div>
        <div className="space-y-1.5 min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h1 className="font-display font-bold text-base text-ink">
              Upload Supporting Proofs (Optional)
            </h1>
            <span className="px-2.5 py-0.5 rounded-sm bg-ivory border border-ink/15 text-[11px] font-medium text-ink/75 truncate">
              {activeConv.title}
            </span>
          </div>
          <p className="text-sm text-ink/75 leading-relaxed">
            Supporting documents help an advocate verify your timeline. You do{" "}
            <strong>not</strong> need to possess every suggested document—upload
            what you currently have, or return to the AI Consultation anytime.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="px-2.5 py-1 rounded-sm bg-ivory border border-ink/15 text-xs text-ink">
              Suggested: Purchase Invoice
            </span>
            <span className="px-2.5 py-1 rounded-sm bg-ivory border border-ink/15 text-xs text-ink">
              Suggested: Warranty Card
            </span>
            <span className="px-2.5 py-1 rounded-sm bg-ivory border border-ink/15 text-xs text-ink">
              Suggested: Service Job Sheets / Emails
            </span>
          </div>
        </div>
      </section>

      {/* Post-Upload Return Banner */}
      {uploadNotice ? (
        <div
          role="status"
          className="bg-lime/35 border border-ink/20 rounded-sm px-5 py-3.5 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-ink" aria-hidden="true" />
            <p className="text-xs sm:text-sm font-medium text-ink">
              {uploadNotice}
            </p>
          </div>
          <Link
            href={consultationHref}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-cobalt/90"
          >
            <span>Return to AI Consultation</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      ) : null}

      {uploadError ? (
        <p
          role="alert"
          className="px-4 py-2.5 rounded-sm bg-red-50 border border-red-200 text-xs font-medium text-red-800"
        >
          {uploadError}
        </p>
      ) : null}

      {/* Drag & Drop Upload Area */}
      <section
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleAddFiles(e.dataTransfer.files);
        }}
        className={`bg-white border border-dashed rounded-sm p-8 text-center space-y-3 transition-colors ${
          isDragging ? "border-cobalt bg-cobalt/5" : "border-ink/30"
        }`}
      >
        <div className="w-11 h-11 rounded-sm bg-ivory border border-ink/15 flex items-center justify-center mx-auto text-cobalt">
          <CloudUpload className="h-6 w-6" aria-hidden="true" />
        </div>
        <div>
          <p className="font-display font-semibold text-sm text-ink">
            Drag and drop your documents here
          </p>
          <p className="text-xs text-ink/60 mt-1">
            Supported formats: PDF, JPG, PNG • Max 10 MB per file (Demo Preview)
          </p>
        </div>
        <div>
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-cobalt/90 cursor-pointer">
            <FolderOpen className="h-4 w-4" aria-hidden="true" />
            <span>Browse Files</span>
            <input
              type="file"
              multiple
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => {
                handleAddFiles(e.target.files);
                e.target.value = "";
              }}
              className="hidden"
            />
          </label>
        </div>
      </section>

      {/* Uploaded Document List */}
      <section className="bg-white border border-ink/15 rounded-sm overflow-hidden">
        <div className="px-5 py-3.5 border-b border-ink/10 flex items-center justify-between">
          <h2 className="font-display font-bold text-sm text-ink">
            Uploaded Documents ({activeConv.files.length})
          </h2>
          <span className="text-xs text-ink/55">
            Original files are preserved unchanged
          </span>
        </div>

        <ul className="divide-y divide-ink/10">
          {activeConv.files.length === 0 ? (
            <li className="p-6 text-center text-xs text-ink/60">
              No supporting proofs uploaded yet for this consultation. Use
              Browse Files or drag and drop above.
            </li>
          ) : (
            activeConv.files.map((fn, idx) => (
              <li
                key={`${fn}-${idx}`}
                className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span className="px-2 py-1 rounded-sm bg-ivory border border-ink/15 text-[11px] font-semibold text-ink shrink-0">
                    {getFileExtension(fn)}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-ink truncate">
                      {fn}
                    </p>
                    <p className="text-xs text-ink/60">
                      Attached to {activeConv.title} • Ready
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="px-2 py-0.5 rounded-sm bg-lime text-ink text-xs font-medium">
                    Ready
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveFile(idx)}
                    className="text-xs font-medium text-ink/70 hover:text-ink cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>
      </section>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={consultationHref}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm border border-ink/15 bg-white text-sm font-medium text-ink hover:border-ink/40"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Consultation</span>
        </Link>
        <Link
          href={analysisHref}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-sm bg-cobalt text-white text-sm font-semibold hover:bg-cobalt/90"
        >
          <span>Analyze Uploaded Proofs</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export default function IndividualAiProofUploadPage() {
  return (
    <React.Suspense
      fallback={
        <div className="p-6 text-sm text-ink/70">
          Loading Supporting Proof Upload…
        </div>
      }
    >
      <ProofUploadContent />
    </React.Suspense>
  );
}
