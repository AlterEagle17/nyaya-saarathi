"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, FileText } from "lucide-react";
import { findResourceById } from "@/features/resources/mock-data";

function PdfUnavailableContent() {
  const searchParams = useSearchParams();
  const docId = searchParams.get("doc");
  const resource = findResourceById(docId);

  return (
    <div className="py-16 lg:py-24 px-5 sm:px-8">
      <div className="max-w-lg mx-auto flex flex-col gap-6">
        <Link
          href="/resources"
          className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-cobalt transition-colors w-fit"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Resources</span>
        </Link>

        <section
          aria-label="PDF Unavailable"
          className="w-full bg-ivory border border-ink/20 rounded-sm p-8 sm:p-12 text-center flex flex-col items-center gap-5"
        >
          <span className="w-14 h-14 rounded-sm bg-ink text-ivory flex items-center justify-center">
            <FileText className="h-7 w-7" aria-hidden="true" />
          </span>

          <div className="flex flex-col gap-2">
            <h1 className="font-display font-bold text-2xl tracking-[-0.02em] text-ink">
              PDF Document Temporarily Unavailable
            </h1>
            {resource ? (
              <p className="text-xs font-semibold text-cobalt">{resource.title}</p>
            ) : null}
            <p className="text-sm text-ink/75 leading-relaxed text-pretty">
              We could not load or locate the requested PDF file. It may have been
              moved, updated, or is temporarily unavailable.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 w-full">
            <Link
              href={
                resource
                  ? `/resources/viewer?doc=${encodeURIComponent(resource.id)}`
                  : "/resources"
              }
              className="inline-flex items-center justify-center h-10 px-6 rounded-sm bg-cobalt text-ivory hover:bg-ink text-xs font-semibold transition-colors"
            >
              Retry Loading
            </Link>
            {resource ? (
              <Link
                href={`/resources/${encodeURIComponent(resource.id)}`}
                className="inline-flex items-center justify-center h-10 px-6 rounded-sm border border-ink/25 text-ink hover:border-cobalt hover:text-cobalt text-xs font-semibold transition-colors"
              >
                Resource Details
              </Link>
            ) : null}
            <Link
              href="/resources"
              className="inline-flex items-center justify-center h-10 px-6 rounded-sm border border-ink/25 text-ink hover:border-cobalt hover:text-cobalt text-xs font-semibold transition-colors"
            >
              Browse All Resources
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function PdfUnavailablePage() {
  return (
    <React.Suspense
      fallback={
        <div className="max-w-lg mx-auto p-10 text-sm text-ink/75">
          Loading status...
        </div>
      }
    >
      <PdfUnavailableContent />
    </React.Suspense>
  );
}
