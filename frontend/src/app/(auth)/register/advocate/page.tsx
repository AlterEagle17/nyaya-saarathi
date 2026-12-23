"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  Briefcase,
  Eye,
  EyeOff,
  IdCard,
  Info,
  Lock,
  Mail,
  Phone,
  Scale,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export default function AdvocateRegistrationPage() {
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [otpSent, setOtpSent] = React.useState(false);
  const [otpVerified, setOtpVerified] = React.useState(false);
  const [mobile, setMobile] = React.useState("");
  const [barNo, setBarNo] = React.useState("");
  const [practiceArea, setPracticeArea] = React.useState("");
  const [stateName, setStateName] = React.useState("");
  const [city, setCity] = React.useState("");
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
    if (!barNo.trim()) {
      return setError("Please enter your Bar Council enrollment number.");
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
    <div className="w-full max-w-2xl rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-gutter-xl space-y-gutter-lg">
      <div className="flex items-center justify-between gap-2 pb-gutter-sm border-b border-light-border dark:border-dark-border">
        <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface">
          <Scale className="h-4 w-4 text-light-primary" aria-hidden="true" />
          <span>Step 2 of 2 • Advocate Account</span>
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
          Register as an Advocate
        </h1>
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Enter your personal and Bar Council identification details.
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
            <strong>Frontend Demo Notice:</strong> Registration details passed local
            validation. Account creation uses Supabase Auth in backend integration;
            professional verification requires Admin approval after sign-in.
          </span>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-gutter-lg" noValidate>
        <div className="space-y-gutter-md">
          <h2 className="font-title text-title-md">Basic Details</h2>

          <div className="space-y-1.5">
            <label htmlFor="adv-name" className="block font-label text-label-sm">
              Full Name
            </label>
            <div className="relative">
              <User className="h-4 w-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <Input
                id="adv-name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="pl-9"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="adv-email" className="block font-label text-label-sm">
              Email Address (OTP Verification Required)
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Mail className="h-4 w-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <Input
                  id="adv-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="pl-9"
                />
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={() => setOtpSent(true)}
              >
                {otpSent ? "OTP Sent (Demo)" : "Send Email OTP"}
              </Button>
              {otpSent ? (
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setOtpVerified(true)}
                >
                  {otpVerified ? "Verified (Demo)" : "Verify OTP"}
                </Button>
              ) : null}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="adv-mobile" className="block font-label text-label-sm">
              Mobile Number
            </label>
            <div className="relative">
              <Phone className="h-4 w-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <Input
                id="adv-mobile"
                type="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="Enter your mobile number"
                className="pl-9"
              />
            </div>
          </div>
        </div>

        <div className="space-y-gutter-md pt-gutter-sm border-t border-light-border dark:border-dark-border">
          <h2 className="font-title text-title-md">Professional Details</h2>

          <div className="p-3 rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-border dark:border-dark-border flex items-center justify-between">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Professional Category
            </span>
            <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-primary dark:text-dark-primary">
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              <span>Licensed Lawyer / Advocate</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="space-y-1.5">
              <label htmlFor="adv-bar" className="block font-label text-label-sm">
                Bar Council Enrollment Number
              </label>
              <div className="relative">
                <IdCard className="h-4 w-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <Input
                  id="adv-bar"
                  value={barNo}
                  onChange={(e) => setBarNo(e.target.value)}
                  placeholder="e.g., KAR/1842/2015"
                  className="pl-9"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="adv-practice" className="block font-label text-label-sm">
                Area of Practice
              </label>
              <Select
                id="adv-practice"
                value={practiceArea}
                onChange={(e) => setPracticeArea(e.target.value)}
              >
                <option value="">Select primary area of practice</option>
                <option>Consumer Protection &amp; Civil Law</option>
                <option>Property &amp; RERA Law</option>
                <option>Labour &amp; Employment Law</option>
                <option>Family &amp; Matrimonial Law</option>
                <option>Criminal &amp; Constitutional Law</option>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="adv-state" className="block font-label text-label-sm">
                State
              </label>
              <Select
                id="adv-state"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
              >
                <option value="">Select state</option>
                <option>Karnataka</option>
                <option>Maharashtra</option>
                <option>Delhi</option>
                <option>Tamil Nadu</option>
                <option>West Bengal</option>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="adv-city" className="block font-label text-label-sm">
                City
              </label>
              <Input
                id="adv-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter your city"
              />
            </div>
          </div>
        </div>

        <div className="space-y-gutter-md pt-gutter-sm border-t border-light-border dark:border-dark-border">
          <h2 className="font-title text-title-md">Account Security</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="space-y-1.5">
              <label htmlFor="adv-pass" className="block font-label text-label-sm">
                Password
              </label>
              <div className="relative">
                <Lock className="h-4 w-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <Input
                  id="adv-pass"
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
              <label htmlFor="adv-confirm" className="block font-label text-label-sm">
                Confirm Password
              </label>
              <Input
                id="adv-confirm"
                type={showPass ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
              />
            </div>
          </div>

          <div className="p-gutter-md rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-border dark:border-dark-border flex items-start gap-2.5">
            <BadgeCheck className="h-5 w-5 text-light-primary dark:text-dark-primary shrink-0 mt-0.5" aria-hidden="true" />
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Professional document verification happens after registration inside the
              Advocate portal. Initial registration does not require document uploads
              and does not automatically approve verification.
            </p>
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
              Create Professional Account
            </Button>
            <Link
              href="/register"
              className="inline-flex items-center gap-1 px-4 py-2.5 rounded border border-light-border font-label text-label-sm hover:bg-light-surface-container"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back</span>
            </Link>
          </div>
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
