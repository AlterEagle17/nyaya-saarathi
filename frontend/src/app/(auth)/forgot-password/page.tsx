"use client";

import * as React from "react";
import Link from "next/link";
import { Mail, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ForgotPasswordPage() {
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [sent, setSent] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      setSent(false);
      return;
    }
    setError(null);
    setSent(true);
  };

  return (
    <div className="w-full max-w-md rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-gutter-xl space-y-gutter-lg">
      <div className="space-y-1 text-center">
        <h1 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
          Forgot Password
        </h1>
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Enter your registered email address and we will prepare a password reset link.
        </p>
      </div>

      {sent ? (
        <div role="status" className="p-gutter-md rounded bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2">
          <div className="flex items-center gap-2 font-title text-label-lg">
            <MailCheck className="h-4 w-4" aria-hidden="true" />
            <span>Reset Link Prepared (Demo Preview)</span>
          </div>
          <p className="font-body text-body-sm">
            Email delivery will connect to Supabase Auth. You can preview the reset
            screen below:
          </p>
          <Link href="/reset-password" className="inline-block font-label text-label-sm underline">
            Continue to Reset Password Screen →
          </Link>
        </div>
      ) : null}

      {error ? (
        <div role="alert" className="p-3 rounded bg-red-50 border border-red-200 font-body text-body-sm text-red-800">
          {error}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-gutter-md" noValidate>
        <div className="space-y-1.5">
          <label htmlFor="forgot-email" className="block font-label text-label-sm">
            Email Address
          </label>
          <div className="relative">
            <Mail className="h-4 w-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <Input
              id="forgot-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="pl-9"
            />
          </div>
        </div>

        <Button type="submit" className="w-full">
          Send Reset Link
        </Button>
      </form>

      <div className="text-center">
        <Link href="/login" className="font-label text-label-sm text-light-primary hover:underline">
          Back to Login
        </Link>
      </div>
    </div>
  );
}
