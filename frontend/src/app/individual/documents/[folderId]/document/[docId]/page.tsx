"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Download, Printer } from "lucide-react";
import {
  DEFAULT_CASE_FOLDERS,
  type PortalCaseFolder,
  getMergedCaseFolders,
} from "@/features/individual/portal-store";

export default function CaseDocumentViewerPage() {
  const params = useParams<{ folderId: string; docId: string }>();
  const folderId = decodeURIComponent(params.folderId ?? "CASE-001");
  const docId = decodeURIComponent(params.docId ?? "doc-case-001");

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

  const doc = React.useMemo(
    () => folder?.documents.find((d) => d.id === docId) ?? folder?.documents[0],
    [folder, docId]
  );

  if (!folder || !doc) return null;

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

      {/* Document Toolbar */}
      <div className="bg-white border border-ink/15 rounded-sm px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="px-2 py-0.5 rounded-sm bg-lime text-ink font-semibold">
            {doc.status}
          </span>
          <span className="text-ink/60 tabular-nums">
            Case ID: {folder.code}
          </span>
          <span className="text-ink/60">Created: {doc.createdDate}</span>
          <span className="text-ink/60">Updated: {doc.updatedDate}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm border border-ink/15 bg-white text-xs font-medium text-ink hover:border-cobalt cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print</span>
          </button>
          <button
            type="button"
            onClick={() =>
              setDownloadNotice(
                `Demo preview: "${doc.fileName}" PDF download will be served from Supabase Storage.`
              )
            }
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-cobalt/90 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download</span>
          </button>
        </div>
      </div>

      {downloadNotice ? (
        <p
          role="status"
          className="px-4 py-2.5 rounded-sm bg-white border border-ink/15 text-xs font-medium text-ink"
        >
          {downloadNotice}
        </p>
      ) : null}

      {/* Clean Document Reading Layout */}
      <article className="bg-white border border-ink/15 rounded-sm p-8 sm:p-12 space-y-6">
        <header className="border-b border-ink/15 pb-5 space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink/50">
            Nyaya Saarathi — Prepared Case Document ({doc.version})
          </p>
          <h1 className="font-display font-bold text-2xl text-ink">
            {doc.title}
          </h1>
          <p className="text-xs text-ink/65">
            Matter Category: {doc.category} • Prepared by: {doc.preparedBy}
          </p>
        </header>

        <section className="space-y-2">
          <h2 className="font-display font-bold text-xs uppercase tracking-wider text-ink/55">
            1. Parties Involved
          </h2>
          <p className="text-sm text-ink/85 leading-relaxed whitespace-pre-line">
            {doc.parties}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display font-bold text-xs uppercase tracking-wider text-ink/55">
            2. Background &amp; Facts Provided
          </h2>
          <p className="text-sm text-ink/85 leading-relaxed whitespace-pre-line">
            {doc.facts}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display font-bold text-xs uppercase tracking-wider text-ink/55">
            3. Chronology of Events
          </h2>
          <ul className="list-disc pl-5 text-sm text-ink/85 space-y-1">
            {doc.chronology.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-display font-bold text-xs uppercase tracking-wider text-ink/55">
            4. Supporting Proofs Referenced
          </h2>
          <p className="text-sm text-ink/85">
            {doc.proofNames.length > 0
              ? `${doc.proofNames.join(", ")} (stored separately in Proofs folder).`
              : "No supporting proofs referenced."}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display font-bold text-xs uppercase tracking-wider text-ink/55">
            5. Relief / Outcome Requested
          </h2>
          <p className="text-sm text-ink/85 leading-relaxed whitespace-pre-line">
            {doc.relief}
          </p>
        </section>
      </article>
    </div>
  );
}
