"use client";

import * as React from "react";
import Link from "next/link";
import { Eye, EyeOff, Info, Lock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [remember, setRemember] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [demoNotice, setDemoNotice] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDemoNotice(false);
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }
    setError(null);
    setDemoNotice(true);
  };

  return (
    <div className="w-full max-w-md rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-gutter-xl space-y-gutter-lg">
      <div className="space-y-1 text-center">
        <h1 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
          Welcome Back
        </h1>
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Sign in to continue to your Nyaya Saarathi account.
        </p>
      </div>

      {error ? (
        <div
          role="alert"
          className="p-3 rounded bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 font-body text-body-sm text-red-800 dark:text-red-200"
        >
          {error}
        </div>
      ) : null}

      {demoNotice ? (
        <div
          role="status"
          className="p-3 rounded bg-tertiary-95 border border-accent/40 flex items-start gap-2 font-body text-body-sm text-on-accent"
        >
          <Info className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-2">
            <p>
              <strong>Frontend Demo Notice:</strong> Live authentication will connect
              to Supabase Auth in the integration phase. No session was created.
            </p>
            <div className="flex flex-wrap gap-2 font-label text-label-sm">
              <Link href="/individual/dashboard" className="underline">
                Preview Individual Portal →
              </Link>
              <Link href="/advocate/dashboard" className="underline">
                Preview Advocate Portal →
              </Link>
              <Link href="/admin/dashboard" className="underline">
                Preview Admin Portal →
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-gutter-md" noValidate>
        <div className="space-y-1.5">
          <label htmlFor="login-email" className="block font-label text-label-sm">
            Email Address
          </label>
          <div className="relative">
            <Mail
              className="h-4 w-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <Input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="pl-9"
              required
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="login-password" className="block font-label text-label-sm">
            Password
          </label>
          <div className="relative">
            <Lock
              className="h-4 w-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <Input
              id="login-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="pl-9 pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <label className="inline-flex items-center gap-2 font-body text-body-sm text-light-on-surface-variant cursor-pointer">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="rounded border-light-border text-light-primary focus:ring-accent"
            />
            <span>Remember Me</span>
          </label>
          <Link
            href="/forgot-password"
            className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        <Button type="submit" className="w-full">
          Sign In
        </Button>
      </form>

      <p className="text-center font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
        New to Nyaya Saarathi?{" "}
        <Link
          href="/register"
          className="font-label text-light-primary dark:text-dark-primary hover:underline"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
