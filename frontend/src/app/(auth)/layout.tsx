import Link from "next/link";
import { ArrowLeft, Scale } from "lucide-react";

export default function AuthRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-ivory text-ink antialiased selection:bg-lime selection:text-ink">
      {/* Editorial Auth Header */}
      <header className="sticky top-0 z-40 bg-ivory border-b border-ink/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-20 flex items-center justify-between gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
          >
            <span className="w-9 h-9 rounded-sm bg-ink text-ivory flex items-center justify-center shrink-0">
              <Scale className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="font-display font-bold text-lg tracking-tight text-ink leading-none">
                Nyaya Saarathi
              </span>
              <span className="text-[11px] font-medium text-ink/60 mt-1 tracking-wide">
                Legal Assistance Platform
              </span>
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink/80 hover:text-cobalt transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <aside
        aria-label="Preview notice"
        className="border-b border-ink/15 bg-lime/35 px-4 py-2 text-center text-xs font-medium text-ink"
      >
        Frontend preview only: account services are not connected. Do not enter real
        passwords or sensitive personal information.
      </aside>

      <main className="flex-1 flex flex-col items-center justify-center px-5 sm:px-8 lg:px-10 py-10 lg:py-14">
        {children}
      </main>

      {/* Minimal Editorial Footer */}
      <footer className="border-t border-ink/15 py-6">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink/65">
          <span>© 2026 Nyaya Saarathi. Digital Legal Assistance Platform.</span>
          <div className="flex items-center gap-5">
            <Link href="/about" className="hover:text-ink transition-colors">
              About
            </Link>
            <Link href="/resources" className="hover:text-ink transition-colors">
              Resources
            </Link>
            <Link href="/contact" className="hover:text-ink transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
