"use client";

import * as React from "react";
import Link from "next/link";
import { Mail, MailCheck, Send } from "lucide-react";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPasswordPage() {
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState(false);
  const [sentEmail, setSentEmail] = React.useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_REGEX.test(trimmed)) {
      setError(true);
      setSentEmail(null);
      return;
    }
    setError(false);
    setSentEmail(trimmed);
  };

  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center text-center gap-5">
      {!sentEmail ? (
        <section
          aria-label="Forgot Password"
          className="w-full flex flex-col items-center gap-5"
        >
          <div className="w-16 h-16 rounded-sm bg-lime border border-ink/15 flex items-center justify-center text-ink">
            <Mail className="h-7 w-7" aria-hidden="true" />
          </div>

          <div className="flex flex-col gap-1.5">
            <h1 className="font-display text-3xl font-bold tracking-[-0.025em] text-ink">
              Forgot your password?
            </h1>
            <p className="text-sm text-ink/70 leading-relaxed">
              It happens. Enter your registered email address and we&apos;ll help you
              regain access.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="w-full flex flex-col gap-4 text-left pt-3 border-t border-ink/15"
            noValidate
          >
            <div className="flex flex-col gap-1">
              <label
                htmlFor="fp-email"
                className="text-xs font-semibold uppercase tracking-wide text-ink/80"
              >
                Registered Email Address
              </label>
              <div className="relative">
                <Mail
                  className="h-4 w-4 text-ink/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="fp-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(false);
                  }}
                  placeholder="Enter your registered email"
                  aria-invalid={error ? "true" : undefined}
                  className="w-full h-11 pl-10 pr-4 rounded-sm bg-ivory border border-ink/25 text-sm text-ink placeholder:text-ink/45 focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none transition-colors"
                />
              </div>
              {error ? (
                <p className="text-xs font-medium text-cobalt">
                  Please enter a valid registered email address.
                </p>
              ) : null}
            </div>

            <button
              type="submit"
              className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-ink transition-colors cursor-pointer"
            >
              <span>Send Reset Link</span>
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <p className="text-sm text-ink/70">
            Remember your password?{" "}
            <Link
              href="/get-started/login"
              className="font-semibold text-cobalt hover:underline ml-1"
            >
              Back to Login
            </Link>
          </p>
        </section>
      ) : (
        <section
          role="status"
          aria-label="Reset Link Sent"
          className="w-full flex flex-col items-center gap-5"
        >
          <div className="w-16 h-16 rounded-sm bg-ink text-lime flex items-center justify-center">
            <MailCheck className="h-7 w-7" aria-hidden="true" />
          </div>

          <div className="flex flex-col gap-1.5">
            <h1 className="font-display text-3xl font-bold tracking-[-0.025em] text-ink">
              Check your inbox.
            </h1>
            <p className="text-sm text-ink/70 leading-relaxed">
              We have prepared a password reset link for{" "}
              <strong className="text-ink">{sentEmail}</strong>. Follow the link in
              your email to set a new password.
            </p>
          </div>

          <div className="w-full flex flex-col gap-2.5">
            <Link
              href="/get-started/login"
              className="w-full h-11 inline-flex items-center justify-center rounded-sm bg-ink text-ivory text-sm font-semibold hover:bg-cobalt transition-colors"
            >
              Return to Login
            </Link>
            <Link
              href="/reset-password"
              className="text-xs font-semibold text-cobalt hover:underline"
            >
              Preview Reset Password Screen →
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
