import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/common/Logo";

export default function AuthRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-light-background dark:bg-dark-background">
      <header className="h-16 bg-light-surface dark:bg-dark-surface border-b border-light-border dark:border-dark-border px-gutter-md sm:px-gutter-xl flex items-center justify-between">
        <Logo href="/" compact />
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-gutter-md py-gutter-xl">
        {children}
      </main>

      <footer className="py-gutter-lg px-gutter-md border-t border-light-border dark:border-dark-border text-center space-y-1">
        <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Secure access • Privacy protected
        </p>
        <p className="font-body text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          © 2026 Nyaya Saarathi. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
