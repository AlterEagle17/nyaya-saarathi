"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  Minus,
  Plus,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LoadingState } from "@/components/common/LoadingState";
import { MOCK_RESOURCES, findResourceById } from "@/features/resources/mock-data";

function OnlinePdfViewerContent() {
  const searchParams = useSearchParams();
  const docId = searchParams.get("doc");
  const resource = findResourceById(docId);

  const [page, setPage] = React.useState(1);
  const [zoom, setZoom] = React.useState(100);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [previewLoading, setPreviewLoading] = React.useState(false);
  const [downloadFeedback, setDownloadFeedback] = React.useState(false);

  if (!resource) {
    return (
      <div className="py-gutter-lg">
        <div className="max-w-3xl mx-auto px-gutter-md space-y-gutter-md">
          <h1 className="font-headline text-headline-lg text-light-on-background dark:text-dark-on-background">
            Resource not found
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            This resource is unavailable or the link is invalid.
          </p>
          <Link
            href="/resources"
            className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Resources</span>
          </Link>
        </div>
      </div>
    );
  }

  const related = MOCK_RESOURCES.filter((r) => r.id !== resource.id).slice(0, 2);

  return (
    <div className="py-gutter-lg">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin lg:px-gutter-xl space-y-gutter-md">
        {/* Viewer Header (PDF download belongs in the PDF Viewer header) */}
        <div className="p-gutter-md rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-md">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 font-label text-label-sm text-light-on-surface-variant">
              <Link
                href="/resources"
                className="inline-flex items-center gap-1 hover:text-light-primary"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Resources</span>
              </Link>
              <span>•</span>
              <span>Resources / {resource.category}</span>
            </div>
            <h1 className="font-headline text-title-lg text-light-on-background dark:text-dark-on-background">
              {resource.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPreviewLoading((prev) => !prev)}
            >
              {previewLoading ? "Exit Loading Preview" : "Preview Loading"}
            </Button>
            <Link
              href={`/resources/unavailable?doc=${encodeURIComponent(resource.id)}`}
              className="inline-flex items-center justify-center px-3 py-1.5 rounded border border-light-border dark:border-dark-border font-label text-label-sm text-light-on-surface hover:bg-light-surface-container"
            >
              Error State
            </Link>
            <Button
              size="sm"
              onClick={() => setDownloadFeedback(true)}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download PDF</span>
            </Button>
          </div>
        </div>

        {downloadFeedback ? (
          <div
            role="status"
            className="p-3 rounded bg-tertiary-95 border border-accent/40 font-body text-body-sm text-on-accent flex items-center justify-between"
          >
            <span>
              Demo notice: Download triggered for{" "}
              <strong>{resource.id}.pdf</strong> (PDF file storage via Supabase
              Storage will be wired in backend integration).
            </span>
            <button
              type="button"
              onClick={() => setDownloadFeedback(false)}
              className="font-label text-label-sm underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        ) : null}

        {/* Toolbar */}
        <div className="p-3 rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              aria-label="Previous page"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </Button>
            <span className="font-label text-label-sm px-2">
              Page {page} of {resource.pages}
            </span>
            <Button
              variant="outline"
              size="icon"
              aria-label="Next page"
              disabled={page >= resource.pages}
              onClick={() => setPage((p) => Math.min(resource.pages, p + 1))}
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              aria-label="Zoom out"
              onClick={() => setZoom((z) => Math.max(75, z - 10))}
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </Button>
            <span className="font-label text-label-sm w-12 text-center">{zoom}%</span>
            <Button
              variant="outline"
              size="icon"
              aria-label="Zoom in"
              onClick={() => setZoom((z) => Math.min(150, z + 10))}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              className="h-4 w-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search within PDF..."
              aria-label="Search within PDF"
              className="pl-9"
            />
          </div>
        </div>

        {/* Viewer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          <div className="lg:col-span-8">
            {previewLoading ? (
              <LoadingState
                title="Loading PDF document..."
                description="Preparing pages for online reading."
              />
            ) : (
              <div className="p-gutter-xl rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-lg min-h-[480px]">
                <div className="flex items-center justify-between pb-gutter-sm border-b border-light-border dark:border-dark-border font-label text-label-sm text-light-on-surface-variant">
                  <span>NYAYA SAARATHI KNOWLEDGE LIBRARY</span>
                  <span>
                    Page {page} / {resource.pages}
                  </span>
                </div>

                <div style={{ fontSize: `${zoom}%` }} className="space-y-gutter-md">
                  <h2 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
                    {resource.title}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                    {resource.summary}
                  </p>
                  {resource.sampleSections.map((sec) => (
                    <div key={sec.heading} className="space-y-1.5">
                      <h3 className="font-title text-title-md text-light-primary dark:text-dark-primary">
                        {sec.heading}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {sec.body}
                      </p>
                    </div>
                  ))}
                  {searchTerm.trim() ? (
                    <p className="p-2 rounded bg-tertiary-95 text-on-accent font-body text-label-sm">
                      Demo search filter active for &ldquo;{searchTerm}&rdquo;.
                    </p>
                  ) : null}
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-gutter-md">
            <div className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-sm">
              <h2 className="font-title text-title-md">Document Information</h2>
              <dl className="space-y-2 font-body text-body-sm">
                <div className="flex justify-between gap-2">
                  <dt className="text-light-on-surface-variant">Source</dt>
                  <dd className="font-medium text-right">{resource.source}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-light-on-surface-variant">Last Updated</dt>
                  <dd className="font-medium text-right">{resource.updatedAt}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-light-on-surface-variant">File Size</dt>
                  <dd className="font-medium text-right">{resource.fileSize}</dd>
                </div>
              </dl>
              <p className="pt-2 border-t border-light-border dark:border-dark-border font-body text-label-sm text-light-on-surface-variant">
                Unofficial reference copy for general legal awareness.
              </p>
            </div>

            <div className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-sm">
              <h2 className="font-title text-title-md">Related Resources</h2>
              <ul className="space-y-2">
                {related.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/resources/viewer?doc=${encodeURIComponent(item.id)}`}
                      className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default function OnlinePdfViewerPage() {
  return (
    <React.Suspense
      fallback={
        <div className="max-w-7xl mx-auto p-gutter-xl font-body text-body-sm">
          Loading PDF viewer...
        </div>
      }
    >
      <OnlinePdfViewerContent />
    </React.Suspense>
  );
}
