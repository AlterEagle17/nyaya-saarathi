"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Eye, FileText, Image as ImageIcon } from "lucide-react";
import {
  DEFAULT_CASE_FOLDERS,
  type PortalCaseFolder,
  getMergedCaseFolders,
} from "@/features/individual/portal-store";

export default function ProofsViewerPage() {
  const params = useParams<{ folderId: string; proofId: string }>();
  const folderId = decodeURIComponent(params.folderId ?? "CASE-001");
  const proofId = decodeURIComponent(params.proofId ?? "");

  const [folders, setFolders] = React.useState<PortalCaseFolder[]>(
    DEFAULT_CASE_FOLDERS
  );
  const [downloadNotice, setDownloadNotice] = React.useState<string | null>(
    null
  );

  React.useEffect(() => {
    setFolders(getMergedCaseFolders());
  }, []);

  const folder = React.useMemo(
    () => folders.find((f) => f.id === folderId) ?? folders[0],
    [folders, folderId]
  );

  const selectedProof = React.useMemo(
    () => folder?.proofs.find((p) => p.id === proofId),
    [folder, proofId]
  );

  if (!folder) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-6 text-ink">
      <div>
        <Link
          href={`/individual/documents/${encodeURIComponent(folder.id)}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cobalt hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to {folder.code} Folder</span>
        </Link>
      </div>

      <div className="bg-white border border-ink/15 rounded-sm p-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-ink/75">
          Original uploaded files remain unchanged when AI analysis is
          performed.
        </p>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-ivory border border-ink/15 text-xs font-medium text-ink/75">
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>View-Only Proof</span>
        </span>
      </div>

      {downloadNotice ? (
        <p
          role="status"
          className="px-4 py-2.5 rounded-sm bg-white border border-ink/15 text-xs font-medium text-ink"
        >
          {downloadNotice}
        </p>
      ) : null}

      {!selectedProof ? (
        <div className="bg-white border border-ink/15 rounded-sm p-8 text-center space-y-3">
          <p className="text-sm font-semibold text-ink">
            Proof document not found in {folder.code}
          </p>
          <p className="text-xs text-ink/60">
            The requested proof file could not be located for this case folder.
          </p>
          <Link
            href={`/individual/documents/${encodeURIComponent(folder.id)}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-cobalt/90"
          >
            Back to {folder.code} Folder
          </Link>
        </div>
      ) : (
        <article className="bg-white border border-ink/15 rounded-sm overflow-hidden flex flex-col">
          <div className="p-5 sm:px-6 border-b border-ink/10 flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-cobalt">
                {folder.code} • {selectedProof.category}
              </p>
              <h1 className="font-display font-bold text-lg text-ink break-words">
                {selectedProof.fileName}
              </h1>
              <p className="text-xs text-ink/60">
                File Type: {selectedProof.format} • Size: {selectedProof.sizeLabel} • Uploaded{" "}
                {selectedProof.uploadedDate}
              </p>
            </div>
            <span
              className={`px-2.5 py-0.5 rounded-sm text-xs font-semibold shrink-0 ${
                selectedProof.status === "Relevant"
                  ? "bg-lime text-ink"
                  : "bg-cobalt/10 text-cobalt"
              }`}
            >
              {selectedProof.status}
            </span>
          </div>

          <div className="h-64 sm:h-72 bg-ivory border-b border-ink/10 flex flex-col items-center justify-center text-ink/55 gap-2.5 px-6 text-center">
            {selectedProof.format === "PDF" ? (
              <FileText className="h-11 w-11" aria-hidden="true" />
            ) : (
              <ImageIcon className="h-11 w-11" aria-hidden="true" />
            )}
            <span className="text-xs font-medium text-ink/75">
              Preview: {selectedProof.fileName} (Demo Placeholder)
            </span>
            <span className="text-[11px] text-ink/50">
              View-only preview of the selected {selectedProof.format} file.
            </span>
          </div>

          <div className="p-5 sm:px-6 space-y-4">
            {selectedProof.aiSummary ? (
              <div className="text-xs text-ink/80 bg-ivory/60 p-3.5 rounded-sm border border-ink/10 leading-relaxed">
                <strong>AI Analysis Summary:</strong> {selectedProof.aiSummary}
              </div>
            ) : null}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-ink/10 text-xs">
              <span className="text-ink/55">
                Format: {selectedProof.format} • {selectedProof.sizeLabel}
              </span>
              <button
                type="button"
                onClick={() =>
                  setDownloadNotice(
                    `Demo preview: Original "${selectedProof.fileName}" download requires Supabase Storage integration.`
                  )
                }
                className="px-4 py-2 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-cobalt/90 cursor-pointer"
              >
                Download Original
              </button>
            </div>
          </div>
        </article>
      )}
    </div>
  );
}
