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

  const orderedProofs = React.useMemo(() => {
    const proofs = folder?.proofs ?? [];
    if (!proofId) return proofs;
    const selected = proofs.find((p) => p.id === proofId);
    if (!selected) return proofs;
    return [selected, ...proofs.filter((p) => p.id !== proofId)];
  }, [folder, proofId]);

  if (!folder) return null;

  return (
    <div className="space-y-6 text-ink">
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
          <span>View-Only Proofs</span>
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

      {orderedProofs.length === 0 ? (
        <div className="bg-white border border-ink/15 rounded-sm p-8 text-center text-xs text-ink/60">
          No uploaded proofs found in {folder.code}.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {orderedProofs.map((proof) => {
            const isSelected = proof.id === proofId;
            return (
              <article
                key={proof.id}
                className={`bg-white border rounded-sm overflow-hidden flex flex-col ${
                  isSelected ? "border-cobalt" : "border-ink/15"
                }`}
              >
                <div className="h-44 bg-ivory border-b border-ink/10 flex flex-col items-center justify-center text-ink/50 gap-2 px-4 text-center">
                  {proof.format === "PDF" ? (
                    <FileText className="h-9 w-9" aria-hidden="true" />
                  ) : (
                    <ImageIcon className="h-9 w-9" aria-hidden="true" />
                  )}
                  <span className="text-xs font-medium">
                    Preview: {proof.fileName} (Demo Placeholder)
                  </span>
                </div>

                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h2 className="font-display font-bold text-sm text-ink truncate">
                          {proof.fileName}
                        </h2>
                        <p className="text-xs text-ink/60">
                          Category: {proof.category} • Uploaded{" "}
                          {proof.uploadedDate}
                        </p>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-sm text-xs font-semibold shrink-0 ${
                          proof.status === "Relevant"
                            ? "bg-lime text-ink"
                            : "bg-cobalt/10 text-cobalt"
                        }`}
                      >
                        {proof.status}
                      </span>
                    </div>

                    <p className="text-xs text-ink/75 bg-ivory/60 p-3 rounded-sm border border-ink/10">
                      <strong>AI Analysis Summary:</strong> {proof.aiSummary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-ink/10 text-xs">
                    <span className="text-ink/55">
                      Format: {proof.format} • {proof.sizeLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setDownloadNotice(
                          `Demo preview: Original "${proof.fileName}" download requires Supabase Storage integration.`
                        )
                      }
                      className="font-semibold text-cobalt hover:underline cursor-pointer"
                    >
                      Download Original
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
