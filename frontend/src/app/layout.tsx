import type { Metadata } from "next";
import Link from "next/link";
import { Scale } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Nyaya Saarathi",
    template: "%s | Nyaya Saarathi",
  },
  description:
    "Legal assistance platform connecting individuals with verified advocates in India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col antialiased">
        <header className="border-b border-[var(--border)] bg-[var(--background)]">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
            <Link
              href="/"
              className="flex items-center gap-2 font-semibold text-base tracking-tight"
            >
              <Scale className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
              <span>Nyaya Saarathi</span>
            </Link>
            <nav
              aria-label="Primary navigation"
              className="flex items-center gap-4 text-sm text-[var(--muted-foreground)]"
            >
              <Link href="/about" className="hover:text-[var(--foreground)]">
                About
              </Link>
              <Link href="/services" className="hover:text-[var(--foreground)]">
                Services
              </Link>
              <Link href="/how-it-works" className="hover:text-[var(--foreground)]">
                How It Works
              </Link>
              <Link href="/resources" className="hover:text-[var(--foreground)]">
                Resources
              </Link>
              <Link
                href="/login"
                className="rounded-md border border-[var(--border)] px-3 py-1.5 font-medium text-[var(--foreground)] hover:bg-[var(--muted)]"
              >
                Sign In
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
          {children}
        </main>

        <footer className="border-t border-[var(--border)] bg-[var(--background)]">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-[var(--muted-foreground)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p>Nyaya Saarathi — Repository foundation (under development).</p>
            <p>Not legal advice. Features will be implemented in subsequent milestones.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
