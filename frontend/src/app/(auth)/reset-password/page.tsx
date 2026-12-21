"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, Eye, EyeOff, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ResetPasswordPage() {
  const [password, setPassword] = React.useState("");
  const [confirm, setConfirm] = React.useState("");
  const [showPass, setShowPass] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [updated, setUpdated] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      setUpdated(false);
      return setError("Password must be at least 8 characters.");
    }
    if (password !== confirm) {
      setUpdated(false);
      return setError("Passwords do not match.");
    }
    setError(null);
    setUpdated(true);
  };

  return (
    <div className="w-full max-w-md rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-gutter-xl space-y-gutter-lg">
      <div className="space-y-1 text-center">
        <h1 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
          Reset Password
        </h1>
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Create a new strong password for your Nyaya Saarathi account.
        </p>
      </div>

      {updated ? (
        <div role="status" className="p-gutter-md rounded bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2">
          <div className="flex items-center gap-2 font-title text-label-lg">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Password Validation Passed (Demo Preview)</span>
          </div>
          <p className="font-body text-body-sm">
            Actual password updates require an active Supabase Auth recovery session.
          </p>
          <Link href="/login" className="inline-block font-label text-label-sm underline">
            Return to Sign In →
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
          <label htmlFor="reset-pass" className="block font-label text-label-sm">
            New Password
          </label>
          <div className="relative">
            <Lock className="h-4 w-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <Input
              id="reset-pass"
              type={showPass ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              className="pl-9 pr-9"
            />
            <button
              type="button"
              onClick={() => setShowPass((p) => !p)}
              aria-label="Toggle password visibility"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant cursor-pointer"
            >
              {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="reset-confirm" className="block font-label text-label-sm">
            Confirm Password
          </label>
          <Input
            id="reset-confirm"
            type={showPass ? "text" : "password"}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Re-enter new password"
          />
        </div>

        <Button type="submit" className="w-full">
          Update Password
        </Button>
      </form>
    </div>
  );
}
