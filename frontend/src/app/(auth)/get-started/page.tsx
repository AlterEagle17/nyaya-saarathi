import Link from "next/link";
import { ArrowRight, Check, LogIn, UserPlus } from "lucide-react";

export default function GetStartedSelectionPage() {
  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col gap-6 sm:gap-8">
      {/* Compact Introductory Header */}
      <div className="text-center max-w-xl mx-auto flex flex-col items-center gap-2.5">
        <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-sm bg-lime text-ink">
          <span className="w-1.5 h-1.5 rounded-sm bg-ink shrink-0" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.1em]">
            Get Started
          </span>
        </div>

        <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] leading-[1.1] text-ink">
          Welcome to Nyaya Saarathi
        </h1>

        <p className="text-sm sm:text-base text-ink/70">
          Choose how you would like to continue.
        </p>
      </div>

      {/* Equal-Sized Two-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {/* Left — Log In */}
        <section
          aria-label="Existing Member Sign In"
          className="group h-full bg-white border border-ink/15 rounded-xl p-7 sm:p-8 shadow-[0_18px_40px_-18px_rgba(23,33,43,0.12)] hover:border-cobalt/50 transition-colors flex flex-col justify-between gap-6"
        >
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3">
              <span className="w-11 h-11 rounded-lg bg-cobalt/10 text-cobalt flex items-center justify-center shrink-0">
                <LogIn className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-cobalt">
                Existing Member
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="font-display font-bold text-2xl text-ink tracking-[-0.02em]">
                Log In
              </h2>
              <p className="text-sm text-ink/70 leading-relaxed">
                Continue to your existing Nyaya Saarathi account.
              </p>
            </div>

            <ul className="pt-4 border-t border-ink/10 flex flex-col gap-2 text-xs text-ink/75">
              <li className="inline-flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-cobalt shrink-0" aria-hidden="true" />
                <span>Unified sign-in for Individual and Advocate accounts.</span>
              </li>
              <li className="inline-flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-cobalt shrink-0" aria-hidden="true" />
                <span>Resume active requests, drafts, and case workspaces.</span>
              </li>
            </ul>
          </div>

          <Link
            href="/get-started/login"
            className="w-full h-12 inline-flex items-center justify-center gap-2 px-6 rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt transition-colors mt-auto"
          >
            <span>Log In</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </section>

        {/* Right — New User? */}
        <section
          aria-label="New User Registration"
          className="group h-full bg-ink text-ivory border border-ink rounded-xl p-7 sm:p-8 shadow-[0_18px_40px_-18px_rgba(23,33,43,0.22)] flex flex-col justify-between gap-6"
        >
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3">
              <span className="w-11 h-11 rounded-lg bg-lime text-ink flex items-center justify-center shrink-0">
                <UserPlus className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-lime">
                New to Nyaya Saarathi
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="font-display font-bold text-2xl text-ivory tracking-[-0.02em]">
                New User?
              </h2>
              <p className="text-sm text-ivory/80 leading-relaxed">
                Create an account to access legal assistance and professional services.
              </p>
            </div>

            <ul className="pt-4 border-t border-ivory/15 flex flex-col gap-2 text-xs text-ivory/80">
              <li className="inline-flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-lime shrink-0" aria-hidden="true" />
                <span>Choose Individual or Advocate registration.</span>
              </li>
              <li className="inline-flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-lime shrink-0" aria-hidden="true" />
                <span>Access the right workspace for your role.</span>
              </li>
            </ul>
          </div>

          <Link
            href="/get-started/register"
            className="w-full h-12 inline-flex items-center justify-center gap-2 px-6 rounded-sm bg-ivory text-ink text-sm font-semibold hover:bg-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime transition-colors mt-auto"
          >
            <span>Create Account</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </section>
      </div>
    </div>
  );
}
