"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowLeftRight,
  BadgeCheck,
  Briefcase,
  Eye,
  EyeOff,
  IdCard,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AdvocateRegistrationPage() {
  const [fullName, setFullName] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [otpSent, setOtpSent] = React.useState(false);
  const [otpCode, setOtpCode] = React.useState("");
  const [otpVerified, setOtpVerified] = React.useState(false);
  const [otpMessage, setOtpMessage] = React.useState<string | null>(null);

  const [barNo, setBarNo] = React.useState("");
  const [practiceArea, setPracticeArea] = React.useState("");
  const [stateName, setStateName] = React.useState("");
  const [city, setCity] = React.useState("");

  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [accepted, setAccepted] = React.useState(false);
  const [showPass, setShowPass] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const [errors, setErrors] = React.useState<{
    name?: boolean;
    mobile?: boolean;
    email?: boolean;
    barNo?: boolean;
    password?: boolean;
    confirm?: boolean;
    terms?: boolean;
  }>({});

  const handleSendOtp = () => {
    if (!EMAIL_REGEX.test(email.trim())) {
      setErrors((p) => ({ ...p, email: true }));
      return;
    }
    setErrors((p) => ({ ...p, email: false }));
    setOtpSent(true);
    setOtpMessage("Demo OTP sent to your email (enter any 6 digits, e.g. 123456).");
  };

  const handleVerifyOtp = () => {
    if (otpCode.trim().length < 4) {
      setOtpMessage("Please enter the demo OTP code.");
      return;
    }
    setOtpVerified(true);
    setOtpMessage("Email OTP verified (demo preview).");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = {
      name: !fullName.trim(),
      mobile: mobile.replace(/\D/g, "").length < 10,
      email: !EMAIL_REGEX.test(email.trim()),
      barNo: !barNo.trim(),
      password: password.length < 8,
      confirm: confirmPassword !== password || confirmPassword.length === 0,
      terms: !accepted,
    };
    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      setSubmitted(false);
      return;
    }
    setSubmitted(true);
  };

  const locationDisplay =
    city.trim() || stateName
      ? [city.trim(), stateName].filter(Boolean).join(", ")
      : "City, State";

  return (
    <div className="w-full max-w-7xl mx-auto">
      {/* Workspace Title & Account Switch */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-ink/15 mb-8">
        <div className="flex flex-col items-start gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-lime text-ink">
            <span className="w-1.5 h-1.5 rounded-sm bg-ink shrink-0" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.1em]">
              Advocate Account • Step 2 of 2
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-ink">
            Build your professional profile.
          </h1>
          <p className="text-sm sm:text-base text-ink/70">
            Join Nyaya Saarathi and make your legal expertise accessible.
          </p>
        </div>
        <Link
          href="/register"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cobalt hover:underline self-start sm:self-auto"
        >
          <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
          <span>Switch to Individual Registration</span>
        </Link>
      </div>

      {submitted ? (
        <div
          role="status"
          className="mb-6 p-4 rounded-sm bg-lime/40 border border-ink/20 flex items-start gap-3"
        >
          <BadgeCheck className="h-5 w-5 text-ink shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-ink leading-relaxed">
            <strong>Frontend Demo Notice:</strong> Registration details passed local
            validation for {fullName}. Account creation uses Supabase Auth in backend
            integration; Bar Council verification requires Admin approval after sign-in.
          </p>
        </div>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left / Main Content: Structured Multi-Section Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-8 flex flex-col gap-6"
          noValidate
        >
          {/* Section 01: Basic Information */}
          <section
            aria-label="Basic Information"
            className="border border-ink/15 rounded-sm p-6 sm:p-8 bg-ivory flex flex-col gap-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-ink/15">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-sm bg-lime text-ink font-display font-bold text-sm flex items-center justify-center">
                  01
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-ink">
                    Basic Information
                  </h2>
                  <p className="text-xs text-ink/65">
                    Identity and verified email contact
                  </p>
                </div>
              </div>
              <span
                className={
                  otpVerified
                    ? "inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-lime text-ink text-xs font-semibold"
                    : "inline-flex items-center gap-1 px-2.5 py-1 rounded-sm border border-ink/20 text-ink/70 text-xs font-semibold"
                }
              >
                {otpVerified ? "Email OTP Verified" : "Email OTP Pending"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="pro-full-name"
                  className="text-xs font-semibold uppercase tracking-wide text-ink/80"
                >
                  Full Name
                </label>
                <div className="relative">
                  <User
                    className="h-4 w-4 text-ink/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="pro-full-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: false }));
                    }}
                    placeholder="Adv. Priya Sharma"
                    aria-invalid={errors.name ? "true" : undefined}
                    className="w-full h-11 pl-10 pr-4 rounded-sm bg-ivory border border-ink/25 text-sm text-ink placeholder:text-ink/45 focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none transition-colors"
                  />
                </div>
                {errors.name ? (
                  <p className="text-xs font-medium text-cobalt">
                    Please enter your full name.
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="pro-mobile"
                  className="text-xs font-semibold uppercase tracking-wide text-ink/80"
                >
                  Mobile Number
                </label>
                <div className="relative">
                  <Phone
                    className="h-4 w-4 text-ink/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="pro-mobile"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={mobile}
                    onChange={(e) => {
                      setMobile(e.target.value);
                      if (errors.mobile) setErrors((p) => ({ ...p, mobile: false }));
                    }}
                    placeholder="+91 98765 43210"
                    aria-invalid={errors.mobile ? "true" : undefined}
                    className="w-full h-11 pl-10 pr-4 rounded-sm bg-ivory border border-ink/25 text-sm text-ink placeholder:text-ink/45 focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none transition-colors"
                  />
                </div>
                {errors.mobile ? (
                  <p className="text-xs font-medium text-cobalt">
                    Please enter a valid mobile number (at least 10 digits).
                  </p>
                ) : null}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="pro-email"
                className="text-xs font-semibold uppercase tracking-wide text-ink/80"
              >
                Email Address
              </label>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Mail
                    className="h-4 w-4 text-ink/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="pro-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: false }));
                    }}
                    placeholder="advocate@chambers.in"
                    aria-invalid={errors.email ? "true" : undefined}
                    className="w-full h-11 pl-10 pr-4 rounded-sm bg-ivory border border-ink/25 text-sm text-ink placeholder:text-ink/45 focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none transition-colors"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleSendOtp}
                  className="h-11 px-4 rounded-sm bg-ink text-ivory hover:bg-cobalt text-xs font-semibold shrink-0 transition-colors cursor-pointer"
                >
                  {otpSent ? "Resend Email OTP" : "Send Email OTP"}
                </button>
              </div>

              {otpSent && !otpVerified ? (
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
                  <input
                    type="text"
                    maxLength={6}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    placeholder="Enter 6-digit OTP (demo: 123456)"
                    aria-label="Enter email OTP"
                    className="flex-1 h-10 px-3.5 rounded-sm bg-ivory border border-ink/25 text-sm text-ink focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleVerifyOtp}
                    className="h-10 px-4 rounded-sm bg-cobalt text-ivory hover:bg-ink text-xs font-semibold shrink-0 transition-colors cursor-pointer"
                  >
                    Verify OTP
                  </button>
                </div>
              ) : null}

              {otpMessage ? (
                <p className="text-xs font-semibold text-cobalt">{otpMessage}</p>
              ) : null}
              {errors.email ? (
                <p className="text-xs font-medium text-cobalt">
                  Please enter a valid email address.
                </p>
              ) : null}
            </div>
          </section>

          {/* Section 02: Professional Information */}
          <section
            aria-label="Professional Information"
            className="border border-ink/15 rounded-sm p-6 sm:p-8 bg-ivory flex flex-col gap-5"
          >
            <div className="flex items-center gap-3 pb-4 border-b border-ink/15">
              <span className="w-8 h-8 rounded-sm bg-lime text-ink font-display font-bold text-sm flex items-center justify-center">
                02
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-ink">
                  Professional Information
                </h2>
                <p className="text-xs text-ink/65">
                  Bar Council credentials &amp; jurisdiction
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="pro-category"
                  className="text-xs font-semibold uppercase tracking-wide text-ink/80"
                >
                  Professional Category
                </label>
                <div className="relative">
                  <Briefcase
                    className="h-4 w-4 text-ink/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <select
                    id="pro-category"
                    defaultValue="advocate"
                    className="w-full h-11 pl-10 pr-8 rounded-sm bg-ivory border border-ink/25 text-sm text-ink focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none transition-colors"
                  >
                    <option value="advocate">Licensed Lawyer / Advocate</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="pro-id-number"
                  className="text-xs font-semibold uppercase tracking-wide text-ink/80"
                >
                  Bar Council Enrollment Number
                </label>
                <div className="relative">
                  <IdCard
                    className="h-4 w-4 text-ink/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="pro-id-number"
                    type="text"
                    required
                    value={barNo}
                    onChange={(e) => {
                      setBarNo(e.target.value);
                      if (errors.barNo) setErrors((p) => ({ ...p, barNo: false }));
                    }}
                    placeholder="e.g., KAR/1428/2018"
                    aria-invalid={errors.barNo ? "true" : undefined}
                    className="w-full h-11 pl-10 pr-4 rounded-sm bg-ivory border border-ink/25 text-sm text-ink placeholder:text-ink/45 focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none transition-colors"
                  />
                </div>
                {errors.barNo ? (
                  <p className="text-xs font-medium text-cobalt">
                    Please enter your Bar Council enrollment number.
                  </p>
                ) : null}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="pro-practice-area"
                  className="text-xs font-semibold uppercase tracking-wide text-ink/80"
                >
                  Area of Practice
                </label>
                <select
                  id="pro-practice-area"
                  value={practiceArea}
                  onChange={(e) => setPracticeArea(e.target.value)}
                  className="w-full h-11 px-3 rounded-sm bg-ivory border border-ink/25 text-sm text-ink focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none"
                >
                  <option value="">Select practice area</option>
                  <option value="Consumer Protection & Civil Law">
                    Consumer Protection &amp; Civil Law
                  </option>
                  <option value="Property & RERA Law">Property &amp; RERA Law</option>
                  <option value="Labour & Employment Law">
                    Labour &amp; Employment Law
                  </option>
                  <option value="Family & Matrimonial Law">
                    Family &amp; Matrimonial Law
                  </option>
                  <option value="Criminal & Constitutional Law">
                    Criminal &amp; Constitutional Law
                  </option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="pro-state"
                  className="text-xs font-semibold uppercase tracking-wide text-ink/80"
                >
                  State
                </label>
                <select
                  id="pro-state"
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  className="w-full h-11 px-3 rounded-sm bg-ivory border border-ink/25 text-sm text-ink focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none"
                >
                  <option value="">Select state</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="West Bengal">West Bengal</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="pro-city"
                  className="text-xs font-semibold uppercase tracking-wide text-ink/80"
                >
                  City
                </label>
                <input
                  id="pro-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g., Bengaluru"
                  className="w-full h-11 px-3.5 rounded-sm bg-ivory border border-ink/25 text-sm text-ink placeholder:text-ink/45 focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* Section 03: Account Security */}
          <section
            aria-label="Account Security"
            className="border border-ink/15 rounded-sm p-6 sm:p-8 bg-ivory flex flex-col gap-5"
          >
            <div className="flex items-center gap-3 pb-4 border-b border-ink/15">
              <span className="w-8 h-8 rounded-sm bg-lime text-ink font-display font-bold text-sm flex items-center justify-center">
                03
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-ink">
                  Account Security
                </h2>
                <p className="text-xs text-ink/65">Password &amp; platform terms</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="pro-password"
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
                    id="pro-password"
                    type={showPass ? "text" : "password"}
                    required
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors((p) => ({ ...p, password: false }));
                    }}
                    placeholder="Create a password"
                    aria-invalid={errors.password ? "true" : undefined}
                    className="w-full h-11 pl-10 pr-11 rounded-sm bg-ivory border border-ink/25 text-sm text-ink placeholder:text-ink/45 focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((p) => !p)}
                    aria-label={showPass ? "Hide password" : "Show password"}
                    aria-pressed={showPass}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-8 h-8 rounded-sm text-ink/60 hover:text-cobalt transition-colors cursor-pointer"
                  >
                    {showPass ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {errors.password ? (
                  <p className="text-xs font-medium text-cobalt">
                    Password must be at least 8 characters.
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="pro-confirm-password"
                  className="text-xs font-semibold uppercase tracking-wide text-ink/80"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock
                    className="h-4 w-4 text-ink/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="pro-confirm-password"
                    type={showConfirm ? "text" : "password"}
                    required
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (errors.confirm) setErrors((p) => ({ ...p, confirm: false }));
                    }}
                    placeholder="Re-enter your password"
                    aria-invalid={errors.confirm ? "true" : undefined}
                    className="w-full h-11 pl-10 pr-11 rounded-sm bg-ivory border border-ink/25 text-sm text-ink placeholder:text-ink/45 focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((p) => !p)}
                    aria-label={showConfirm ? "Hide password" : "Show password"}
                    aria-pressed={showConfirm}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-8 h-8 rounded-sm text-ink/60 hover:text-cobalt transition-colors cursor-pointer"
                  >
                    {showConfirm ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {errors.confirm ? (
                  <p className="text-xs font-medium text-cobalt">
                    Passwords do not match.
                  </p>
                ) : null}
              </div>
            </div>

            <div className="flex flex-col gap-1.5 pt-1">
              <label className="inline-flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={accepted}
                  onChange={(e) => {
                    setAccepted(e.target.checked);
                    if (errors.terms) setErrors((p) => ({ ...p, terms: false }));
                  }}
                  className="mt-0.5 w-4 h-4 rounded-sm border-ink/30 text-cobalt focus:ring-cobalt bg-ivory shrink-0"
                />
                <span className="text-xs sm:text-sm text-ink/80 leading-snug">
                  I agree to the{" "}
                  <Link href="/terms" className="font-semibold text-cobalt hover:underline">
                    Terms &amp; Conditions
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    className="font-semibold text-cobalt hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              {errors.terms ? (
                <p className="text-xs font-medium text-cobalt">
                  Please accept the Terms &amp; Conditions and Privacy Policy.
                </p>
              ) : null}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 h-12 inline-flex items-center justify-center rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-ink transition-colors cursor-pointer"
              >
                Create Professional Account
              </button>

              <Link
                href="/register"
                className="sm:w-32 h-12 inline-flex items-center justify-center gap-1.5 rounded-sm border border-ink/25 bg-ivory text-ink text-sm font-semibold hover:border-ink transition-colors"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back</span>
              </Link>
            </div>
          </section>
        </form>

        {/* Right Sticky Sidebar: Live Advocate Identity Preview */}
        <aside
          aria-label="Advocate Profile Preview"
          className="lg:col-span-4 flex flex-col gap-5 lg:sticky lg:top-24"
        >
          <div className="rounded-sm bg-ink text-ivory p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-lime">
                Live Profile Preview
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm border border-ivory/25 text-ivory/85 text-[11px] font-semibold">
                Pending Review
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-sm bg-ivory/10 border border-ivory/20 flex items-center justify-center text-lime shrink-0">
                <User className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col min-w-0">
                <h3 className="font-display text-lg font-bold text-ivory truncate">
                  {fullName.trim() || "Advocate Name"}
                </h3>
                <p className="text-xs text-ivory/70">Licensed Lawyer / Advocate</p>
              </div>
            </div>

            <dl className="grid grid-cols-1 gap-3 pt-4 border-t border-ivory/15 text-xs">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ivory/65">Bar Enrollment</dt>
                <dd className="font-semibold text-lime">
                  {barNo.trim() || "Not entered"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ivory/65">Practice Area</dt>
                <dd className="font-semibold text-ivory text-right">
                  {practiceArea || "Select practice area"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ivory/65">Location</dt>
                <dd className="font-semibold text-ivory text-right">
                  {locationDisplay}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-sm border border-ink/15 bg-ivory p-6 flex flex-col gap-3">
            <div className="flex items-center gap-2.5 text-ink">
              <ShieldCheck className="h-5 w-5 text-cobalt" aria-hidden="true" />
              <h3 className="font-display text-sm font-bold">
                Professional Verification
              </h3>
            </div>
            <p className="text-xs text-ink/70 leading-relaxed">
              Your Bar Council enrollment number is checked after registration. Once
              verified, your profile displays a Verified Advocate badge to individuals
              seeking counsel.
            </p>
            <div className="pt-3 border-t border-ink/15 flex items-center justify-between text-xs">
              <span className="text-ink/60">Initial Status</span>
              <span className="font-semibold text-ink">Pending Verification</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
