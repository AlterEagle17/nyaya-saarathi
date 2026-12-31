"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRight,
  BadgeCheck,
  Briefcase,
  CheckCircle2,
  Eye,
  EyeOff,
  Inbox,
  Landmark,
  Lock,
  Mail,
  Scale,
  User,
} from "lucide-react";
import { startAdvocateDemoSession } from "@/features/advocate/portal-store";
import { startIndividualDemoSession } from "@/features/individual/portal-store";

type LoginRole = "individual" | "advocate";

export default function LoginPage() {
  const [role, setRole] = React.useState<LoginRole>("individual");
  const [isSwapping, setIsSwapping] = React.useState(false);

  const [identifier, setIdentifier] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [remember, setRemember] = React.useState(false);

  const [identifierError, setIdentifierError] = React.useState(false);
  const [passwordError, setPasswordError] = React.useState(false);
  const [demoNotice, setDemoNotice] = React.useState(false);

  const swapTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (swapTimerRef.current !== null) {
        window.clearTimeout(swapTimerRef.current);
      }
    };
  }, []);

  const handleRoleSwitch = (nextRole: LoginRole) => {
    if (nextRole === role) return;
    setIsSwapping(true);
    setIdentifierError(false);
    setPasswordError(false);
    setDemoNotice(false);

    if (swapTimerRef.current !== null) {
      window.clearTimeout(swapTimerRef.current);
    }

    swapTimerRef.current = window.setTimeout(() => {
      setRole(nextRole);
      setIsSwapping(false);
    }, 180);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isIdentifierOk = identifier.trim().length >= 3;
    const isPasswordOk = password.trim().length > 0;
    setIdentifierError(!isIdentifierOk);
    setPasswordError(!isPasswordOk);

    if (!isIdentifierOk || !isPasswordOk) {
      setDemoNotice(false);
      return;
    }

    setDemoNotice(true);
  };

  const isAdvocate = role === "advocate";

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div
        data-role={role}
        className="login-split-stage bg-white border border-ink/15 rounded-sm overflow-hidden"
      >
        {/* 60% Login Form Panel (Default: Left 60%, Advocate: Travels to Right 60%) */}
        <section
          aria-label="Sign In Form"
          className="login-panel-form bg-white px-6 py-7 sm:px-10 sm:py-8 lg:px-12 lg:py-8 flex flex-col justify-center"
        >
          <div className="w-full lg:w-[88%] mx-auto flex flex-col gap-4 sm:gap-5">
            {/* Mobile & Tablet Role Switcher (< lg) */}
            <div
              className="lg:hidden grid grid-cols-2 p-1 rounded-sm bg-ivory border border-ink/15 gap-1"
              role="tablist"
              aria-label="Account Role"
            >
              <button
                type="button"
                role="tab"
                aria-selected={!isAdvocate}
                onClick={() => handleRoleSwitch("individual")}
                className={`py-2 px-3 rounded-sm text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  !isAdvocate
                    ? "bg-cobalt text-ivory"
                    : "text-ink hover:bg-white/70"
                }`}
              >
                Individual
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isAdvocate}
                onClick={() => handleRoleSwitch("advocate")}
                className={`py-2 px-3 rounded-sm text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  isAdvocate
                    ? "bg-cobalt text-ivory"
                    : "text-ink hover:bg-white/70"
                }`}
              >
                Advocate
              </button>
            </div>

            {/* Form Header (Registration Typography & Accent Pill) */}
            <div
              className={`login-content-transition flex flex-col items-start gap-2 ${
                isSwapping ? "is-swapping" : ""
              }`}
            >
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-sm bg-lime text-ink">
                <span className="w-1.5 h-1.5 rounded-sm bg-ink shrink-0" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em]">
                  {isAdvocate ? "Advocate Portal" : "Individual Portal"}
                </span>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] leading-[1.1] text-ink">
                {isAdvocate ? "Advocate Sign In" : "Welcome Back."}
              </h1>

              <p className="text-sm text-ink/70 leading-relaxed">
                {isAdvocate
                  ? "Sign in to access your digital chambers, incoming requests, and active cases."
                  : "Sign in to continue to your Nyaya Saarathi workspace."}
              </p>
            </div>

            {/* Frontend Demo Notice */}
            {demoNotice ? (
              <div
                role="status"
                className="p-3 rounded-sm bg-lime/40 border border-ink/20 flex items-start gap-2.5"
              >
                <CheckCircle2
                  className="h-4 w-4 text-ink shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1 text-xs text-ink leading-relaxed">
                  <p>
                    <strong>Frontend Demo Notice:</strong> Live authentication connects to Supabase
                    Auth in integration. No session was created.
                  </p>
                  <div className="flex flex-wrap gap-3 font-semibold text-cobalt">
                    <Link
                      href="/individual/dashboard"
                      onClick={() => startIndividualDemoSession()}
                      className="hover:underline"
                    >
                      Individual Portal →
                    </Link>
                    <Link
                      href="/advocate/dashboard"
                      onClick={() => startAdvocateDemoSession()}
                      className="hover:underline"
                    >
                      Advocate Portal →
                    </Link>
                  </div>
                </div>
              </div>
            ) : null}

            {/* Unified Form (Registration Field & Button Styling) */}
            <form
              onSubmit={handleSubmit}
              className={`login-content-transition flex flex-col gap-4 pt-3 border-t border-ink/15 ${
                isSwapping ? "is-swapping" : ""
              }`}
              noValidate
            >
              {/* Role-Specific Identifier */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="login-identifier"
                  className="text-xs font-semibold uppercase tracking-wide text-ink/80"
                >
                  {isAdvocate ? "Registered Email or Enrolment ID" : "Email or Phone Number"}
                </label>
                <div className="relative">
                  {isAdvocate ? (
                    <BadgeCheck
                      className="h-4 w-4 text-ink/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                  ) : (
                    <Mail
                      className="h-4 w-4 text-ink/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                  )}
                  <input
                    id="login-identifier"
                    name="identifier"
                    type="text"
                    required
                    autoComplete="username"
                    value={identifier}
                    onChange={(e) => {
                      setIdentifier(e.target.value);
                      if (identifierError) setIdentifierError(false);
                    }}
                    placeholder={
                      isAdvocate
                        ? "e.g., adv.meera@example.in or TN/1842/2018"
                        : "Enter your email address or phone number"
                    }
                    aria-invalid={identifierError ? "true" : undefined}
                    className="w-full h-12 pl-10 pr-4 rounded-sm bg-ivory border border-ink/25 text-sm text-ink placeholder:text-ink/45 focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none transition-colors"
                  />
                </div>
                {identifierError ? (
                  <p className="text-xs font-medium text-cobalt">
                    {isAdvocate
                      ? "Please enter your registered email or Bar Council enrolment ID."
                      : "Please enter a valid email address or phone number."}
                  </p>
                ) : null}
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1.5">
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
                    name="password"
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
                    className="w-full h-12 pl-10 pr-11 rounded-sm bg-ivory border border-ink/25 text-sm text-ink placeholder:text-ink/45 focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none transition-colors"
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

              {/* Full-Width Sign In Button */}
              <button
                type="submit"
                className="w-full h-12 mt-1 inline-flex items-center justify-center gap-2 rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt transition-colors cursor-pointer"
              >
                <span>Sign In</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            {/* Role-Specific Registration Link */}
            <div className="pt-3 border-t border-ink/15 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-ink/75">
                {isAdvocate ? "New legal professional? " : "New to Nyaya Saarathi? "}
                <Link
                  href={
                    isAdvocate
                      ? "/get-started/register/advocate"
                      : "/get-started/register/individual"
                  }
                  className="font-semibold text-cobalt hover:text-ink hover:underline transition-colors ml-1"
                >
                  {isAdvocate ? "Register as an Advocate" : "Create Individual Account"}
                </Link>
              </p>
              <span className="text-xs text-ink/55">
                {isAdvocate ? "Bar-Verified Portal" : "Citizen Portal"}
              </span>
            </div>
          </div>
        </section>

        {/* 40% Role Introduction & Switch Panel (Default: Right 40%, Advocate: Travels to Left 40%) */}
        <aside
          aria-label="Role Switch Panel"
          className="login-panel-switch bg-ink text-ivory p-7 sm:p-8 lg:p-9 flex flex-col justify-between gap-6 overflow-hidden"
        >
          <div
            className={`login-content-transition relative flex flex-col justify-between gap-6 h-full ${
              isSwapping ? "is-swapping" : ""
            }`}
          >
            {/* Top Icon & Role Intro */}
            <div className="flex flex-col items-start gap-4">
              <div className="w-11 h-11 rounded-sm bg-cobalt/25 border border-cobalt/40 flex items-center justify-center text-ivory">
                {isAdvocate ? (
                  <User className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Scale className="h-5 w-5" aria-hidden="true" />
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ivory/70">
                  {isAdvocate ? "For Citizens & Seekers" : "For Legal Professionals"}
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-[26px] leading-[1.2] tracking-[-0.02em] text-ivory">
                  {isAdvocate ? "Need Legal Assistance?" : "Are you an Advocate?"}
                </h2>
                <p className="text-xs sm:text-sm text-ivory/80 leading-relaxed">
                  {isAdvocate
                    ? "Switch to the Individual Portal to describe your legal issue, upload supporting proofs, and connect with verified advocates."
                    : "Access your digital chambers to review client-approved case briefs, inspect evidence bundles, and manage active matters."}
                </p>
              </div>
            </div>

            {/* Feature Rows */}
            <div className="flex flex-col gap-3.5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-sm bg-cobalt/25 text-ivory flex items-center justify-center shrink-0">
                  {isAdvocate ? (
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Inbox className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>
                <span className="text-xs sm:text-sm text-ivory/90">
                  {isAdvocate
                    ? "Prepare structured case briefs with AI assistance"
                    : "Evaluate incoming client requests & briefs"}
                </span>
              </div>

              <div className="pt-3.5 border-t border-ivory/15 flex items-center gap-3">
                <span className="w-8 h-8 rounded-sm bg-cobalt/25 text-ivory flex items-center justify-center shrink-0">
                  <Landmark className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-xs sm:text-sm text-ivory/90">
                  {isAdvocate
                    ? "Discover Bar-verified advocates across India"
                    : "AI legal research, evidence review & drafting"}
                </span>
              </div>
            </div>

            {/* Role Switch CTA Button */}
            <button
              type="button"
              onClick={() => handleRoleSwitch(isAdvocate ? "individual" : "advocate")}
              className="w-full h-11 px-5 rounded-sm bg-cobalt text-ivory text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-ivory hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt transition-colors cursor-pointer"
            >
              <span>{isAdvocate ? "Switch to Individual" : "Switch to Advocate"}</span>
              <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </aside>
      </div>

      {/* Scoped CSS for 60/40 Horizontal Positional Exchange Animation */}
      <style jsx>{`
        .login-split-stage {
          position: relative;
          display: flex;
          flex-direction: column;
        }
        .login-panel-form,
        .login-panel-switch {
          position: relative;
          transition: transform 640ms cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }
        .login-content-transition {
          transition:
            opacity 240ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .login-content-transition.is-swapping {
          opacity: 0;
          transform: translateY(6px);
        }
        @media (min-width: 1024px) {
          .login-split-stage {
            display: block;
            height: min(600px, calc(100dvh - 104px));
            min-height: 540px;
          }
          .login-panel-form {
            position: absolute;
            top: 0;
            bottom: 0;
            left: 0;
            width: 60%;
            transform: translateX(0%);
            z-index: 2;
          }
          .login-panel-switch {
            position: absolute;
            top: 0;
            bottom: 0;
            left: 60%;
            width: 40%;
            transform: translateX(0%);
            z-index: 3;
          }
          .login-split-stage[data-role="advocate"] .login-panel-form {
            transform: translateX(66.6667%);
          }
          .login-split-stage[data-role="advocate"] .login-panel-switch {
            transform: translateX(-150%);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .login-panel-form,
          .login-panel-switch,
          .login-content-transition {
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}
