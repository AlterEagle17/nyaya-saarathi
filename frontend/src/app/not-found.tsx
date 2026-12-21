import Link from "next/link";
import { Logo } from "@/components/common/Logo";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-gutter-md py-section-lg bg-light-background dark:bg-dark-background">
      <div className="max-w-md w-full rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-gutter-xl text-center space-y-4">
        <div className="flex justify-center">
          <Logo href="/" />
        </div>
        <p className="font-label text-label-sm uppercase tracking-wider text-accent">
          404 • Page Not Found
        </p>
        <h1 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
          We could not locate that page
        </h1>
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          The page you requested may have moved or does not exist in this Nyaya Saarathi portal.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-gutter-sm">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors duration-state-change"
          >
            Return Home
          </Link>
          <Link
            href="/resources"
            className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded border border-light-border dark:border-dark-border font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container transition-colors duration-state-change"
          >
            Browse Resources
          </Link>
        </div>
      </div>
    </div>
  );
}
