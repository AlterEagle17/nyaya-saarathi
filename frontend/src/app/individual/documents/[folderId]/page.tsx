"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Download,
  Eye,
  FileText,
  FolderArchive,
} from "lucide-react";
import {
  DEFAULT_CASE_FOLDERS,
  type PortalCaseFolder,
  getMergedCaseFolders,
} from "@/features/individual/portal-store";

export default function CaseFolderDetailsPage() {
  const params = useParams<{ folderId: string }>();
  const folderId = decodeURIComponent(params.folderId ?? "CASE-001");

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

  if (!folder) return null;

  const firstProofId = folder.proofs[0]?.id ?? "proof-001-1";

  return (
    <div className="space-y-6 text-ink">
      <div>
        <Link
          href="/individual/documents"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cobalt hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to My Documents</span>
        </Link>
      </div>

      {/* Case Header (View-Only) */}
      <section className="bg-white border border-ink/15 rounded-sm p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-ink/55 tabular-nums">
            Case ID: {folder.code} • {folder.category}
          </p>
          <h1 className="font-display font-bold text-xl text-ink mt-1">
            {folder.title}
          </h1>
          <p className="text-xs text-ink/65 mt-1">
            View-only case folder containing your final approved Case Document
            and original uploaded proofs.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-ivory border border-ink/15 text-xs font-medium text-ink/75 shrink-0">
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>View-Only</span>
        </span>
      </section>

      {downloadNotice ? (
        <p
          role="status"
          className="px-4 py-2.5 rounded-sm bg-white border border-ink/15 text-xs font-medium text-ink"
        >
          {downloadNotice}
        </p>
      ) : null}

      {/* Two Folders Only */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Folder 1: Case Documents */}
        <section className="bg-white border border-ink/15 rounded-sm p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-ink/10 pb-3">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-cobalt" aria-hidden="true" />
              <h2 className="font-display font-bold text-base text-ink">
                Folder 1: Case Documents
              </h2>
            </div>
            <span className="text-xs text-ink/55">
              {folder.documents.length} Final Document
            </span>
          </div>

          {folder.documents.map((doc) => (
            <div
              key={doc.id}
              className="p-4 rounded-sm bg-ivory/60 border border-ink/15 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-display font-semibold text-sm text-ink truncate">
                    {doc.fileName}
                  </p>
                  <p className="text-xs text-ink/60 mt-0.5">
                    Last updated: {doc.updatedDate} • {doc.version}
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded-sm bg-lime text-ink text-xs font-semibold shrink-0">
                  {doc.status}
                </span>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setDownloadNotice(
                      `Demo preview: "${doc.fileName}" download will stream from private Supabase Storage once connected.`
                    )
                  }
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-sm border border-ink/15 bg-white text-xs font-medium text-ink hover:border-cobalt cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download</span>
                </button>
                <Link
                  href={`/individual/documents/${encodeURIComponent(
                    folder.id
                  )}/document/${encodeURIComponent(doc.id)}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-ink text-ivory text-xs font-semibold hover:bg-ink/90"
                >
                  <span>Open Document</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </section>

        {/* Folder 2: Proofs */}
        <section className="bg-white border border-ink/15 rounded-sm p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-ink/10 pb-3">
            <div className="flex items-center gap-2">
              <FolderArchive
                className="h-5 w-5 text-ink/70"
                aria-hidden="true"
              />
              <h2 className="font-display font-bold text-base text-ink">
                Folder 2: Proofs
              </h2>
            </div>
            <Link
              href={`/individual/documents/${encodeURIComponent(
                folder.id
              )}/proof/${encodeURIComponent(firstProofId)}`}
              className="text-xs font-semibold text-cobalt hover:underline"
            >
              Open Proofs
            </Link>
          </div>

          {folder.proofs.length === 0 ? (
            <p className="text-xs text-ink/60 py-4">
              No proofs attached to this case folder.
            </p>
          ) : (
            <ul className="space-y-3">
              {folder.proofs.map((proof) => (
                <li key={proof.id}>
                  <Link
                    href={`/individual/documents/${encodeURIComponent(
                      folder.id
                    )}/proof/${encodeURIComponent(proof.id)}`}
                    className="p-3.5 rounded-sm bg-ivory/60 border border-ink/15 hover:border-cobalt flex items-start justify-between gap-3 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink truncate">
                        {proof.fileName}
                      </p>
                      <p className="text-xs text-ink/60">
                        {proof.format} • Uploaded {proof.uploadedDate}
                      </p>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-sm text-[11px] font-semibold shrink-0 ${
                        proof.status === "Relevant"
                          ? "bg-lime text-ink"
                          : "bg-cobalt/10 text-cobalt"
                      }`}
                    >
                      {proof.status}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
