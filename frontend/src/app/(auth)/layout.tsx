import Link from "next/link";
import { ArrowLeft, Scale } from "lucide-react";

export default function AuthRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen lg:h-dvh lg:overflow-hidden flex flex-col bg-ivory text-ink antialiased selection:bg-lime selection:text-ink pt-16">
      {/* Light Ivory Editorial Auth Navbar */}
      <header className="fixed top-0 inset-x-0 w-full z-40 bg-ivory border-b border-ink/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
          >
            <span className="w-8 h-8 rounded-sm bg-ink text-ivory flex items-center justify-center shrink-0">
              <Scale className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="font-display font-bold text-base tracking-tight text-ink leading-none">
                Nyaya Saarathi
              </span>
              <span className="text-[10px] font-medium text-ink/60 mt-0.5 tracking-wide">
                Legal Assistance Platform
              </span>
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-ink/80 hover:text-cobalt transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 min-h-0 flex flex-col items-center justify-center px-5 sm:px-8 lg:px-10 py-4 lg:py-5 overflow-y-auto lg:overflow-hidden">
        {children}
      </main>
    </div>
  );
}
