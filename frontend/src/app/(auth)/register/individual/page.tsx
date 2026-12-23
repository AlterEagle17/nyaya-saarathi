"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, Info, Lock, Mail, Phone, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function IndividualRegistrationPage() {
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [accepted, setAccepted] = React.useState(false);
  const [showPass, setShowPass] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(false);
    if (!fullName.trim()) return setError("Please enter your full name.");
    if (!email.includes("@")) return setError("Please enter a valid email address.");
    if (mobile.replace(/\D/g, "").length < 10) {
      return setError("Please enter a valid mobile number (at least 10 digits).");
    }
    if (password.length < 8) {
      return setError("Password must be at least 8 characters.");
    }
    if (password !== confirmPassword) {
      return setError("Passwords do not match.");
    }
    if (!accepted) {
      return setError("Please accept the Terms & Conditions and Privacy Policy.");
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <div className="w-full max-w-lg rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-gutter-xl space-y-gutter-lg">
      <div className="flex items-center justify-between gap-2 pb-gutter-sm border-b border-light-border dark:border-dark-border">
        <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface">
          <User className="h-4 w-4 text-light-primary" aria-hidden="true" />
          <span>Step 2 of 2 • Individual Account</span>
        </span>
        <Link
          href="/register"
          className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
        >
          Change
        </Link>
      </div>

      <div className="space-y-1">
        <h1 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
          Create Individual Account
        </h1>
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Enter your details to get started with Nyaya Saarathi.
        </p>
      </div>

      {error ? (
        <div role="alert" className="p-3 rounded bg-red-50 border border-red-200 font-body text-body-sm text-red-800">
          {error}
        </div>
      ) : null}

      {submitted ? (
        <div role="status" className="p-3 rounded bg-tertiary-95 border border-accent/40 flex items-start gap-2 font-body text-body-sm text-on-accent">
          <Info className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            <strong>Frontend Demo Notice:</strong> Validation passed locally. Account
            creation will connect to Supabase Auth in backend integration.
          </span>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-gutter-md" noValidate>
        <div className="space-y-1.5">
          <label htmlFor="ind-name" className="block font-label text-label-sm">
            Full Name
          </label>
          <div className="relative">
            <User className="h-4 w-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <Input
              id="ind-name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              className="pl-9"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="ind-email" className="block font-label text-label-sm">
            Email Address
          </label>
          <div className="relative">
            <Mail className="h-4 w-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <Input
              id="ind-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="pl-9"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="ind-mobile" className="block font-label text-label-sm">
            Mobile Number
          </label>
          <div className="relative">
            <Phone className="h-4 w-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <Input
              id="ind-mobile"
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="Enter your mobile number"
              className="pl-9"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <div className="space-y-1.5">
            <label htmlFor="ind-pass" className="block font-label text-label-sm">
              Password
            </label>
            <div className="relative">
              <Lock className="h-4 w-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <Input
                id="ind-pass"
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 8 characters"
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
            <label htmlFor="ind-confirm" className="block font-label text-label-sm">
              Confirm Password
            </label>
            <Input
              id="ind-confirm"
              type={showPass ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter password"
            />
          </div>
        </div>

        <label className="flex items-start gap-2 font-body text-body-sm text-light-on-surface-variant cursor-pointer">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            className="mt-1 rounded border-light-border text-light-primary focus:ring-accent"
          />
          <span>
            I agree to the{" "}
            <Link href="/terms" className="text-light-primary underline">
              Terms &amp; Conditions
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="text-light-primary underline">
              Privacy Policy
            </Link>
            . These preview notices are drafts, not final production policies.
          </span>
        </label>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <Button type="submit" className="flex-1">
            Create Individual Account
          </Button>
          <Link
            href="/register"
            className="inline-flex items-center gap-1 px-4 py-2.5 rounded border border-light-border font-label text-label-sm hover:bg-light-surface-container"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back</span>
          </Link>
        </div>
      </form>

      <p className="text-center font-body text-body-sm text-light-on-surface-variant">
        Already have an account?{" "}
        <Link href="/login" className="font-label text-light-primary hover:underline">
          Sign In
        </Link>
      </p>
    </div>
  );
}
