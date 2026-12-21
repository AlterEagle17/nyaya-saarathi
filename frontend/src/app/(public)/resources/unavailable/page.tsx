import Link from "next/link";
import { AlertCircle, ArrowLeft } from "lucide-react";

export default function PdfUnavailablePage() {
  return (
    <div className="py-section-lg">
      <div className="max-w-lg mx-auto px-gutter-md space-y-gutter-md">
        <Link
          href="/resources"
          className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant hover:text-light-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Resources</span>
        </Link>

        <div className="p-gutter-xl rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-center space-y-gutter-md">
          <div className="w-12 h-12 rounded-full mx-auto bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 flex items-center justify-center text-red-700 dark:text-red-300">
            <AlertCircle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
            PDF Document Temporarily Unavailable
          </h1>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            We could not load or locate the requested PDF file. It may have been
            moved, updated, or is temporarily unavailable.
          </p>
          <div className="flex flex-wrap justify-center gap-gutter-sm pt-gutter-xs">
            <Link
              href="/resources/viewer?doc=consumer-protection-handbook"
              className="px-gutter-lg py-2.5 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors"
            >
              Retry Loading
            </Link>
            <Link
              href="/resources"
              className="px-gutter-lg py-2.5 rounded border border-light-border dark:border-dark-border font-label text-label-lg text-light-on-surface hover:bg-light-surface-container transition-colors"
            >
              Browse All Resources
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
