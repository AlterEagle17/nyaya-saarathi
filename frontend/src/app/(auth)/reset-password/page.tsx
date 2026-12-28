"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

export default function ResetPasswordPage() {
  const [password, setPassword] = React.useState("");
  const [confirm, setConfirm] = React.useState("");
  const [showPass, setShowPass] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [pwdError, setPwdError] = React.useState(false);
  const [confirmError, setConfirmError] = React.useState(false);
  const [updated, setUpdated] = React.useState(false);

  const hasLen = password.length >= 8;
  const hasCase = /[a-z]/.test(password) && /[A-Z]/.test(password);
  const hasNum = /[0-9!@#$%^&*(),.?":{}|<>]/.test(password);
  const hasMatch = confirm === password && password.length > 0;

  const score = (hasLen ? 1 : 0) + (hasCase ? 1 : 0) + (hasNum ? 1 : 0);

  const strengthText = !password
    ? "Not entered"
    : score <= 1
    ? "Weak"
    : score === 2
    ? "Fair"
    : "Strong";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPwdError(!hasLen);
    setConfirmError(!hasMatch);
    if (!hasLen || !hasMatch) {
      setUpdated(false);
      return;
    }
    setUpdated(true);
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      {!updated ? (
        <section
          aria-label="Reset Password"
          className="border border-ink/15 rounded-sm overflow-hidden bg-ivory"
        >
          {/* Top Ink Security Header Band */}
          <div className="bg-ink text-ivory px-6 py-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-sm bg-lime text-ink flex items-center justify-center shrink-0">
              <KeyRound className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-0.5">
              <h1 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ivory">
                Create a new password.
              </h1>
              <p className="text-xs sm:text-sm text-ivory/75">
                Choose a strong password to keep your account secure.
              </p>
            </div>
          </div>

          {/* Form Area */}
          <div className="p-5 sm:p-6 flex flex-col gap-4">
            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5" noValidate>
              {/* New Password */}
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="rp-pwd"
                  className="text-xs font-semibold uppercase tracking-wide text-ink/80"
                >
                  New Password
                </label>
                <div className="relative">
                  <Lock
                    className="h-4 w-4 text-ink/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="rp-pwd"
                    type={showPass ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (pwdError) setPwdError(false);
                    }}
                    placeholder="Create a strong password"
                    aria-invalid={pwdError ? "true" : undefined}
                    className="w-full h-10 pl-10 pr-11 rounded-sm bg-ivory border border-ink/25 text-sm text-ink placeholder:text-ink/45 focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((p) => !p)}
                    aria-label={showPass ? "Hide password" : "Show password"}
                    aria-pressed={showPass}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-ink/60 hover:text-cobalt transition-colors cursor-pointer"
                  >
                    {showPass ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {pwdError ? (
                  <p className="text-xs font-medium text-cobalt">
                    Please meet all password requirements below.
                  </p>
                ) : null}
              </div>

              {/* Strength Indicator */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink/65">Password strength</span>
                  <span
                    className={cn(
                      "font-semibold",
                      !password
                        ? "text-ink/75"
                        : score <= 1
                        ? "text-ink"
                        : "text-cobalt"
                    )}
                  >
                    {strengthText}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 h-1.5">
                  <span
                    className={cn(
                      "rounded-sm transition-colors",
                      score >= 1
                        ? score === 1
                          ? "bg-ink"
                          : "bg-cobalt"
                        : "bg-ink/15"
                    )}
                  />
                  <span
                    className={cn(
                      "rounded-sm transition-colors",
                      score >= 2 ? "bg-cobalt" : "bg-ink/15"
                    )}
                  />
                  <span
                    className={cn(
                      "rounded-sm transition-colors",
                      score === 3 ? "bg-cobalt" : "bg-ink/15"
                    )}
                  />
                </div>
              </div>

              {/* Requirement Checklist */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 p-3 rounded-sm border border-ink/15 bg-ivory text-xs">
                {[
                  { label: "At least 8 characters", met: hasLen },
                  { label: "Upper & lowercase", met: hasCase },
                  { label: "Number or symbol", met: hasNum },
                  { label: "Passwords match", met: hasMatch },
                ].map((req) => (
                  <li
                    key={req.label}
                    className={cn(
                      "inline-flex items-center gap-2",
                      req.met ? "text-cobalt font-semibold" : "text-ink/60"
                    )}
                  >
                    {req.met ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <Circle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{req.label}</span>
                  </li>
                ))}
              </ul>

              {/* Confirm New Password */}
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="rp-confirm"
                  className="text-xs font-semibold uppercase tracking-wide text-ink/80"
                >
                  Confirm New Password
                </label>
                <div className="relative">
                  <Lock
                    className="h-4 w-4 text-ink/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="rp-confirm"
                    type={showConfirm ? "text" : "password"}
                    required
                    value={confirm}
                    onChange={(e) => {
                      setConfirm(e.target.value);
                      if (confirmError) setConfirmError(false);
                    }}
                    placeholder="Re-enter new password"
                    aria-invalid={confirmError ? "true" : undefined}
                    className="w-full h-10 pl-10 pr-11 rounded-sm bg-ivory border border-ink/25 text-sm text-ink placeholder:text-ink/45 focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((p) => !p)}
                    aria-label={showConfirm ? "Hide password" : "Show password"}
                    aria-pressed={showConfirm}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-ink/60 hover:text-cobalt transition-colors cursor-pointer"
                  >
                    {showConfirm ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {confirmError ? (
                  <p className="text-xs font-medium text-cobalt">
                    Passwords do not match.
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                className="w-full h-11 mt-1 inline-flex items-center justify-center gap-2 rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-ink transition-colors cursor-pointer"
              >
                <span>Reset Password</span>
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            <div className="pt-3 border-t border-ink/15 text-center">
              <Link
                href="/get-started/login"
                className="text-xs sm:text-sm font-semibold text-cobalt hover:underline"
              >
                Return to Login
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <section
          role="status"
          aria-label="Password Updated"
          className="border border-ink/15 rounded-sm bg-ivory p-8 flex flex-col items-center text-center gap-5"
        >
          <div className="w-14 h-14 rounded-sm bg-lime border border-ink/15 flex items-center justify-center text-ink">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </div>

          <div className="flex flex-col gap-1.5">
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-ink">
              Password updated.
            </h1>
            <p className="text-sm text-ink/70 leading-relaxed">
              Your password has passed local validation. Actual password updates
              require an active Supabase Auth recovery session.
            </p>
          </div>

          <Link
            href="/get-started/login"
            className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-ink transition-colors"
          >
            <span>Continue to Login</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      )}
    </div>
  );
}
