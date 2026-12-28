import Link from "next/link";
import { ArrowRight, LogIn, UserPlus } from "lucide-react";

export default function GetStartedSelectionPage() {
  return (
    <div className="w-full max-w-xl mx-auto flex flex-col gap-6 py-2">
      {/* Centered Header */}
      <div className="text-center flex flex-col items-center gap-2.5">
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

      {/* Vertically Stacked Selection Options */}
      <div className="flex flex-col gap-4">
        {/* Option 1 — Log In */}
        <section
          aria-label="Existing Users"
          className="bg-white border border-ink/15 rounded-sm p-6 sm:p-7 flex flex-col gap-4"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-cobalt">
                Log In
              </span>
              <h2 className="font-display font-bold text-xl text-ink">
                Already have an account?
              </h2>
              <p className="text-sm text-ink/70 leading-relaxed">
                Continue to your existing Nyaya Saarathi account.
              </p>
            </div>
            <span className="w-10 h-10 rounded-sm bg-cobalt/10 text-cobalt flex items-center justify-center shrink-0">
              <LogIn className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>

          <Link
            href="/get-started/login"
            className="w-full h-11 inline-flex items-center justify-center gap-2 px-5 rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt transition-colors"
          >
            <span>Log In</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>

        {/* Option 2 — New User */}
        <section
          aria-label="New Users"
          className="bg-white border border-ink/15 rounded-sm p-6 sm:p-7 flex flex-col gap-4"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink/70">
                Create an Account
              </span>
              <h2 className="font-display font-bold text-xl text-ink">
                New to Nyaya Saarathi?
              </h2>
              <p className="text-sm text-ink/70 leading-relaxed">
                Register as an individual seeking legal assistance or as an advocate.
              </p>
            </div>
            <span className="w-10 h-10 rounded-sm bg-lime text-ink flex items-center justify-center shrink-0">
              <UserPlus className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>

          <Link
            href="/get-started/register"
            className="w-full h-11 inline-flex items-center justify-center gap-2 px-5 rounded-sm border border-ink/25 bg-ivory text-ink text-sm font-semibold hover:border-cobalt hover:text-cobalt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt transition-colors"
          >
            <span>Create Account</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  );
}
