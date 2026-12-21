import Link from "next/link";
import { ShieldCheck, Users, Briefcase, FileText } from "lucide-react";

export default function HomePage() {
  return (
    <div className="space-y-10 py-6">
      <section className="space-y-4">
        <span className="inline-block rounded-full border border-[var(--border)] bg-[var(--muted)] px-3 py-1 text-xs font-medium text-[var(--muted-foreground)]">
          Repository Initialization — Foundation Ready
        </span>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Nyaya Saarathi
        </h1>
        <p className="max-w-2xl text-base text-[var(--muted-foreground)]">
          Indian legal assistance platform connecting individuals with verified
          advocates. This minimal entry point verifies the Next.js App Router
          foundation. Product screens and features are intentionally not
          implemented yet.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/login"
            className="rounded-md bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] hover:opacity-90"
          >
            Sign In (Planned)
          </Link>
          <Link
            href="/register"
            className="rounded-md border border-[var(--border)] px-4 py-2 text-sm font-medium hover:bg-[var(--muted)]"
          >
            Register (Planned)
          </Link>
          <Link
            href="/api/v1/health"
            className="rounded-md border border-[var(--border)] px-4 py-2 text-sm font-medium hover:bg-[var(--muted)]"
          >
            Frontend Health Check
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link
          href="/individual/dashboard"
          className="rounded-lg border border-[var(--border)] p-5 hover:bg-[var(--muted)] transition-colors"
        >
          <Users className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
          <h2 className="mt-3 font-semibold">Individual Portal</h2>
          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            Requests, advocate discovery, documents, messages, and AI tools.
          </p>
        </Link>

        <Link
          href="/advocate/dashboard"
          className="rounded-lg border border-[var(--border)] p-5 hover:bg-[var(--muted)] transition-colors"
        >
          <Briefcase className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
          <h2 className="mt-3 font-semibold">Advocate Portal</h2>
          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            Incoming requests, cases, verification, availability, and AI workspace.
          </p>
        </Link>

        <Link
          href="/admin/dashboard"
          className="rounded-lg border border-[var(--border)] p-5 hover:bg-[var(--muted)] transition-colors"
        >
          <ShieldCheck className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
          <h2 className="mt-3 font-semibold">Admin Portal</h2>
          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            Users, verification queue, audit logs, and AI monitoring.
          </p>
        </Link>

        <Link
          href="/resources"
          className="rounded-lg border border-[var(--border)] p-5 hover:bg-[var(--muted)] transition-colors"
        >
          <FileText className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
          <h2 className="mt-3 font-semibold">Legal Resources</h2>
          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            Platform overview, services, and public legal literacy guides.
          </p>
        </Link>
      </section>
    </div>
  );
}
