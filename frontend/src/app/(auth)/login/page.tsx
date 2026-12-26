"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { startAdvocateDemoSession } from "@/features/advocate/portal-store";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [remember, setRemember] = React.useState(false);
  const [emailError, setEmailError] = React.useState(false);
  const [passwordError, setPasswordError] = React.useState(false);
  const [demoNotice, setDemoNotice] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isEmailOk = EMAIL_REGEX.test(email.trim());
    const isPasswordOk = password.trim().length > 0;
    setEmailError(!isEmailOk);
    setPasswordError(!isPasswordOk);

    if (!isEmailOk || !isPasswordOk) {
      setDemoNotice(false);
      return;
    }

    setDemoNotice(true);
  };

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column (6 cols): Primary Login Form */}
        <section
          aria-label="Sign in to Nyaya Saarathi"
          className="lg:col-span-6 flex flex-col gap-5 lg:pr-4"
        >
          <div className="flex flex-col items-start gap-2.5">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-sm bg-lime text-ink">
              <span className="w-1.5 h-1.5 rounded-sm bg-ink shrink-0" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em]">
                Account Sign In
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] leading-[1.1] text-ink">
                Welcome back.
              </h1>
              <p className="text-sm text-ink/70 leading-relaxed">
                Sign in to continue to your Nyaya Saarathi workspace.
              </p>
            </div>
          </div>

          {demoNotice ? (
            <div
              role="status"
              className="p-3 rounded-sm bg-lime/40 border border-ink/20 flex items-start gap-2"
            >
              <CheckCircle2
                className="h-4 w-4 text-ink shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-1 text-xs text-ink leading-relaxed">
                <p>
                  <strong>Frontend Demo Notice:</strong> Live authentication connects
                  to Supabase Auth in integration. No session was created.
                </p>
                <div className="flex flex-wrap gap-3 font-semibold text-cobalt">
                  <Link href="/individual/dashboard" className="hover:underline">
                    Individual Portal →
                  </Link>
                  <Link
                    href="/advocate/dashboard"
                    onClick={() => startAdvocateDemoSession()}
                    className="hover:underline"
                  >
                    Advocate Portal →
                  </Link>
                  <Link href="/admin/dashboard" className="hover:underline">
                    Admin Portal →
                  </Link>
                </div>
              </div>
            </div>
          ) : null}

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 pt-3 border-t border-ink/15"
            noValidate
          >
            {/* Email Address */}
            <div className="flex flex-col gap-1">
              <label
                htmlFor="login-email"
                className="text-xs font-semibold uppercase tracking-wide text-ink/80"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail
                  className="h-4 w-4 text-ink/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="login-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(false);
                  }}
                  placeholder="Enter your email address"
                  aria-invalid={emailError ? "true" : undefined}
                  className="w-full h-11 pl-10 pr-4 rounded-sm bg-ivory border border-ink/25 text-sm text-ink placeholder:text-ink/45 focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none transition-colors"
                />
              </div>
              {emailError ? (
                <p className="text-xs font-medium text-cobalt">
                  Please enter a valid email address.
                </p>
              ) : null}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1">
              <label
                htmlFor="login-password"
                className="text-xs font-semibold uppercase tracking-wide text-ink/80"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  className="h-4 w-4 text-ink/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (passwordError) setPasswordError(false);
                  }}
                  placeholder="Enter your password"
                  aria-invalid={passwordError ? "true" : undefined}
                  className="w-full h-11 pl-10 pr-11 rounded-sm bg-ivory border border-ink/25 text-sm text-ink placeholder:text-ink/45 focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-8 h-8 rounded-sm text-ink/60 hover:text-cobalt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt transition-colors cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {passwordError ? (
                <p className="text-xs font-medium text-cobalt">
                  Please enter your password.
                </p>
              ) : null}
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between gap-3">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 rounded-sm border-ink/30 text-cobalt focus:ring-cobalt bg-ivory"
                />
                <span className="text-xs sm:text-sm text-ink/80">Remember Me</span>
              </label>
              <Link
                href="/forgot-password"
                className="text-xs sm:text-sm font-semibold text-cobalt hover:text-ink hover:underline transition-colors"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              className="w-full h-11 mt-1 inline-flex items-center justify-center gap-2 rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt transition-colors cursor-pointer"
            >
              <span>Sign In</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          {/* Create Account Link */}
          <div className="pt-3.5 border-t border-ink/15 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-ink/75">
              New to Nyaya Saarathi?{" "}
              <Link
                href="/register"
                className="font-semibold text-cobalt hover:text-ink hover:underline transition-colors ml-1"
              >
                Create an account
              </Link>
            </p>
            <span className="text-xs text-ink/55">Individuals &amp; Advocates</span>
          </div>
        </section>

        {/* Right Column (6 cols): Structured Editorial Context & Trust Panel */}
        <aside
          aria-label="Platform Overview"
          className="lg:col-span-6 flex flex-col border border-ink/15 rounded-sm overflow-hidden"
        >
          {/* Upper Ink Block */}
          <div className="bg-ink text-ivory p-6 sm:p-7 flex flex-col gap-3.5">
            <div className="inline-flex items-center gap-2 self-start px-2.5 py-0.5 rounded-sm bg-lime text-ink">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em]">
                Protected Workspace
              </span>
            </div>

            <h2 className="font-display font-bold text-xl sm:text-2xl leading-[1.2] tracking-[-0.02em] text-ivory">
              Structured legal assistance for citizens and advocates across India.
            </h2>

            <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">
              Sign in to review active legal requests, explore plain-language guides, and
              communicate securely with verified legal professionals.
            </p>
          </div>

          {/* Lower Structured Two-Column Audience Index on Ivory */}
          <div className="bg-ivory grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-ink/15 border-t border-ink/15">
            <div className="p-5 flex flex-col gap-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-cobalt">
                01 / Individuals
              </span>
              <h3 className="font-display font-bold text-sm text-ink">
                Legal Guidance &amp; Requests
              </h3>
              <p className="text-xs text-ink/70 leading-relaxed">
                Track submitted matters, access saved legal resources, and connect with
                verified counsel.
              </p>
            </div>

            <div className="p-5 flex flex-col gap-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-cobalt">
                02 / Advocates
              </span>
              <h3 className="font-display font-bold text-sm text-ink">
                Matter &amp; Client Portal
              </h3>
              <p className="text-xs text-ink/70 leading-relaxed">
                Respond to incoming requests, manage case documents, and maintain your
                Bar-verified profile.
              </p>
            </div>
          </div>

          {/* Trust Footer Strip */}
          <div className="px-5 py-3 border-t border-ink/15 bg-ivory flex items-center justify-between gap-4 text-xs text-ink/65">
            <span>Your account. Your information. Protected.</span>
            <span className="font-medium text-ink">Nyaya Saarathi</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
