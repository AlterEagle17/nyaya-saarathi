"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Hourglass,
  Minus,
  Plus,
} from "lucide-react";
import { ResourceDownloadButton } from "@/components/resources/ResourceDownloadButton";
import {
  findResourceById,
  getRelatedResources,
} from "@/features/resources/mock-data";

function OnlinePdfViewerContent() {
  const searchParams = useSearchParams();
  const docId = searchParams.get("doc");
  const resource = findResourceById(docId);

  const [page, setPage] = React.useState(1);
  const [zoom, setZoom] = React.useState(100);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [previewLoading, setPreviewLoading] = React.useState(false);

  React.useEffect(() => {
    setPage(1);
    setZoom(100);
    setSearchTerm("");
    setPreviewLoading(false);
  }, [docId]);

  if (!resource) {
    return (
      <div className="py-16 px-5 sm:px-8">
        <div className="max-w-lg mx-auto bg-ivory border border-ink/20 rounded-sm p-8 text-center flex flex-col items-center gap-4">
          <h1 className="font-display font-bold text-2xl text-ink">
            PDF Document Not Found
          </h1>
          <p className="text-sm text-ink/75 leading-relaxed">
            The requested document identifier is missing or invalid.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/resources"
              className="inline-flex items-center justify-center h-10 px-6 rounded-sm bg-cobalt text-ivory hover:bg-ink text-xs font-semibold transition-colors"
            >
              Browse All Resources
            </Link>
            <Link
              href="/resources/unavailable"
              className="inline-flex items-center justify-center h-10 px-6 rounded-sm border border-ink/25 hover:border-cobalt hover:text-cobalt text-xs font-semibold transition-colors"
            >
              View Unavailable Page
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const related = getRelatedResources(resource);
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const matchingSections = normalizedSearch
    ? resource.sampleSections.filter(
        (sec) =>
          sec.heading.toLowerCase().includes(normalizedSearch) ||
          sec.body.toLowerCase().includes(normalizedSearch)
      )
    : resource.sampleSections;

  return (
    <div className="flex flex-col">
      {/* Top Viewer Header */}
      <div className="border-b border-ink/15 px-4 sm:px-6 lg:px-8 py-3 bg-ivory flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href={`/resources/${encodeURIComponent(resource.id)}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-ink/25 text-ink hover:border-cobalt hover:text-cobalt text-xs font-semibold shrink-0 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Details</span>
          </Link>
          <div className="hidden sm:flex flex-col min-w-0">
            <span className="text-[11px] font-medium text-ink/60">
              Resources / {resource.category}
            </span>
            <h1 className="font-display font-semibold text-sm text-ink truncate">
              {resource.title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setPreviewLoading((prev) => !prev)}
            className="hidden md:inline-flex items-center h-9 px-3 rounded-sm border border-ink/20 text-xs font-medium text-ink/75 hover:border-cobalt hover:text-cobalt transition-colors cursor-pointer"
          >
            {previewLoading ? "Exit Loading Preview" : "Preview Loading"}
          </button>
          <Link
            href={`/resources/unavailable?doc=${encodeURIComponent(resource.id)}`}
            className="hidden md:inline-flex items-center h-9 px-3 rounded-sm border border-ink/20 text-xs font-medium text-ink/75 hover:border-cobalt hover:text-cobalt transition-colors"
          >
            Error State
          </Link>
          <ResourceDownloadButton
            resource={resource}
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-sm bg-cobalt text-ivory hover:bg-ink text-xs font-semibold transition-colors cursor-pointer"
          />
        </div>
      </div>

      {/* Main Viewer + Info Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[560px]">
        {/* Embedded PDF Reading Area */}
        <section
          aria-label="PDF Reader"
          className="lg:col-span-9 bg-ink/5 flex flex-col"
        >
          {/* PDF Toolbar */}
          <div className="px-4 sm:px-6 py-2.5 bg-ivory border-b border-ink/15 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous page"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="w-8 h-8 rounded-sm border border-ink/25 flex items-center justify-center text-ink hover:border-cobalt hover:text-cobalt disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="text-xs font-semibold tabular-nums px-1.5 text-ink">
                Page {page} of {resource.pages}
              </span>
              <button
                type="button"
                aria-label="Next page"
                disabled={page >= resource.pages}
                onClick={() => setPage((p) => Math.min(resource.pages, p + 1))}
                className="w-8 h-8 rounded-sm border border-ink/25 flex items-center justify-center text-ink hover:border-cobalt hover:text-cobalt disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Zoom out"
                disabled={zoom <= 75}
                onClick={() => setZoom((z) => Math.max(75, z - 25))}
                className="w-8 h-8 rounded-sm border border-ink/25 flex items-center justify-center text-ink hover:border-cobalt hover:text-cobalt disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="text-xs font-semibold tabular-nums w-11 text-center text-ink">
                {zoom}%
              </span>
              <button
                type="button"
                aria-label="Zoom in"
                disabled={zoom >= 150}
                onClick={() => setZoom((z) => Math.min(150, z + 25))}
                className="w-8 h-8 rounded-sm border border-ink/25 flex items-center justify-center text-ink hover:border-cobalt hover:text-cobalt disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search within PDF..."
                aria-label="Search within PDF"
                className="w-36 sm:w-52 h-8 px-2.5 rounded-sm border border-ink/25 bg-ivory text-xs text-ink placeholder:text-ink/50 focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none"
              />
            </div>
          </div>

          {/* Loading State or Document Page Canvas */}
          {previewLoading ? (
            <div className="flex-1 p-10 flex flex-col items-center justify-center gap-2.5 text-center">
              <Hourglass className="h-8 w-8 text-cobalt" aria-hidden="true" />
              <p className="font-display font-semibold text-base text-ink">
                Loading PDF document...
              </p>
              <p className="text-xs text-ink/65">
                Preparing pages for online reading.
              </p>
            </div>
          ) : (
            <div className="flex-1 p-5 sm:p-8 lg:p-10 flex justify-center overflow-auto">
              <article
                style={{ fontSize: `${zoom}%` }}
                className="w-full max-w-3xl bg-ivory border border-ink/20 rounded-sm p-6 sm:p-12 flex flex-col gap-6"
              >
                <div className="flex items-center justify-between border-b border-ink/15 pb-3.5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-cobalt">
                    NYAYA SAARATHI KNOWLEDGE LIBRARY
                  </span>
                  <span className="text-xs font-medium text-ink/60 tabular-nums">
                    Page {page} / {resource.pages}
                  </span>
                </div>

                <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em] leading-snug text-ink">
                  {resource.title}
                </h2>

                <p className="text-sm sm:text-base text-ink/80 leading-relaxed text-pretty">
                  {resource.summary}
                </p>

                {matchingSections.length > 0 ? (
                  matchingSections.map((sec) => (
                    <div
                      key={sec.heading}
                      className="p-5 rounded-sm bg-ink/5 border border-ink/15 flex flex-col gap-2"
                    >
                      <h3 className="font-display font-semibold text-base text-ink">
                        {sec.heading}
                      </h3>
                      <p className="text-xs sm:text-sm text-ink/75 leading-relaxed">
                        {sec.body}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="p-4 rounded-sm bg-lime/35 border-l-2 border-ink text-xs text-ink">
                    No preview sections matched &ldquo;{searchTerm}&rdquo;.
                  </p>
                )}

                <p className="text-xs text-ink/55 pt-2 border-t border-ink/10">
                  Sample reference preview. Live PDF binary streaming will connect once
                  document storage is configured.
                </p>
              </article>
            </div>
          )}
        </section>

        {/* Document Info Sidebar */}
        <aside
          aria-label="Document Metadata"
          className="lg:col-span-3 bg-ivory border-t lg:border-t-0 lg:border-l border-ink/15 p-6 flex flex-col gap-6"
        >
          <h2 className="font-display font-semibold text-base pb-3 border-b border-ink/15 text-ink">
            Document Information
          </h2>

          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink/60">
              Source
            </span>
            <p className="text-sm font-medium text-ink">{resource.source}</p>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink/60">
              Last Updated
            </span>
            <p className="text-sm font-medium text-ink">{resource.updatedAt}</p>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink/60">
              File Size
            </span>
            <p className="text-sm font-medium text-ink">{resource.fileSize}</p>
          </div>

          <div className="p-3.5 rounded-sm bg-lime/35 border-l-2 border-ink">
            <p className="text-xs leading-relaxed text-ink">
              Unofficial reference copy for general legal awareness.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 pt-4 border-t border-ink/15">
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink/60">
              Related Resources
            </span>
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/resources/${encodeURIComponent(item.id)}`}
                className="text-xs font-semibold text-cobalt hover:underline"
              >
                {item.title}
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function OnlinePdfViewerPage() {
  return (
    <React.Suspense
      fallback={
        <div className="max-w-7xl mx-auto p-10 text-sm text-ink/75">
          Loading PDF viewer...
        </div>
      }
    >
      <OnlinePdfViewerContent />
    </React.Suspense>
  );
}
