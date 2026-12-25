"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  Shield,
  User,
} from "lucide-react";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function IndividualRegistrationPage() {
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [accepted, setAccepted] = React.useState(false);
  const [showPass, setShowPass] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const [errors, setErrors] = React.useState<{
    name?: boolean;
    email?: boolean;
    mobile?: boolean;
    password?: boolean;
    confirm?: boolean;
    terms?: boolean;
  }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = {
      name: !fullName.trim(),
      email: !EMAIL_REGEX.test(email.trim()),
      mobile: mobile.replace(/\D/g, "").length < 10,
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

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Step Indicator */}
        <aside
          aria-label="Registration progress"
          className="lg:col-span-3 flex flex-col gap-6"
        >
          <div className="border border-ink/15 rounded-sm p-5 flex flex-col gap-5 bg-ivory">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink/60">
              Onboarding Steps
            </p>

            <ol className="flex flex-col gap-5">
              <li className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-sm bg-lime border border-ink/15 text-ink flex items-center justify-center shrink-0">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-ink/65">
                    Step 1 • Completed
                  </span>
                  <span className="text-sm font-display font-bold text-ink">
                    Account Type
                  </span>
                  <Link
                    href="/register"
                    className="text-xs font-medium text-cobalt hover:underline mt-0.5"
                  >
                    Individual Account (Change)
                  </Link>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-sm bg-cobalt text-ivory font-bold text-xs flex items-center justify-center shrink-0">
                  2
                </span>
                <div className="flex flex-col">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-cobalt">
                    Step 2 • Current
                  </span>
                  <span className="text-sm font-display font-bold text-ink">
                    Personal Details
                  </span>
                  <span className="text-xs text-ink/65 mt-0.5">
                    Contact &amp; password setup
                  </span>
                </div>
              </li>
            </ol>
          </div>
        </aside>

        {/* Center Column: Registration Form */}
        <section
          aria-label="Individual Registration Form"
          className="lg:col-span-6 border border-ink/15 rounded-sm p-6 sm:p-9 bg-ivory flex flex-col gap-6"
        >
          <div className="flex flex-col items-start gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-lime text-ink">
              <span className="w-1.5 h-1.5 rounded-sm bg-ink shrink-0" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em]">
                Individual Account
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-ink">
              Let&apos;s get you started.
            </h1>
            <p className="text-sm text-ink/70">
              Create your personal account to access legal assistance.
            </p>
          </div>

          {submitted ? (
            <div
              role="status"
              className="p-4 rounded-sm bg-lime/40 border border-ink/20 flex items-start gap-2.5"
            >
              <CheckCircle2
                className="h-5 w-5 text-ink shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-xs sm:text-sm text-ink leading-relaxed">
                <strong>Frontend Demo Notice:</strong> Validation passed locally for{" "}
                {fullName}. Account creation will connect to Supabase Auth in backend
                integration.
              </p>
            </div>
          ) : null}

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 pt-3 border-t border-ink/15"
            noValidate
          >
            {/* Full Name */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="ind-full-name"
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
                  id="ind-full-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: false }));
                  }}
                  placeholder="Enter your full name"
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

            {/* Email Address */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="ind-email"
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
                  id="ind-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((p) => ({ ...p, email: false }));
                  }}
                  placeholder="Enter your email address"
                  aria-invalid={errors.email ? "true" : undefined}
                  className="w-full h-11 pl-10 pr-4 rounded-sm bg-ivory border border-ink/25 text-sm text-ink placeholder:text-ink/45 focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none transition-colors"
                />
              </div>
              {errors.email ? (
                <p className="text-xs font-medium text-cobalt">
                  Please enter a valid email address.
                </p>
              ) : null}
            </div>

            {/* Mobile Number */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="ind-mobile"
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
                  id="ind-mobile"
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

            {/* Password & Confirm Password */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="ind-password"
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
                    id="ind-password"
                    type={showPass ? "text" : "password"}
                    required
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors((p) => ({ ...p, password: false }));
                    }}
                    placeholder="Min. 8 characters"
                    aria-invalid={errors.password ? "true" : undefined}
                    className="w-full h-11 pl-10 pr-10 rounded-sm bg-ivory border border-ink/25 text-sm text-ink placeholder:text-ink/45 focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((p) => !p)}
                    aria-label={showPass ? "Hide password" : "Show password"}
                    aria-pressed={showPass}
                    className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-8 h-8 rounded-sm text-ink/60 hover:text-cobalt transition-colors cursor-pointer"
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
                    At least 8 characters required.
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="ind-confirm-password"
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
                    id="ind-confirm-password"
                    type={showConfirm ? "text" : "password"}
                    required
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (errors.confirm) setErrors((p) => ({ ...p, confirm: false }));
                    }}
                    placeholder="Re-enter password"
                    aria-invalid={errors.confirm ? "true" : undefined}
                    className="w-full h-11 pl-10 pr-10 rounded-sm bg-ivory border border-ink/25 text-sm text-ink placeholder:text-ink/45 focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((p) => !p)}
                    aria-label={showConfirm ? "Hide password" : "Show password"}
                    aria-pressed={showConfirm}
                    className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-8 h-8 rounded-sm text-ink/60 hover:text-cobalt transition-colors cursor-pointer"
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

            {/* Terms & Conditions */}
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

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 h-12 inline-flex items-center justify-center rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-ink transition-colors cursor-pointer"
              >
                Create Individual Account
              </button>

              <Link
                href="/register"
                className="sm:w-28 h-12 inline-flex items-center justify-center gap-1.5 rounded-sm border border-ink/25 bg-ivory text-ink text-sm font-semibold hover:border-ink transition-colors"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back</span>
              </Link>
            </div>
          </form>

          <p className="text-center text-sm text-ink/70 pt-2 border-t border-ink/15">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-cobalt hover:underline">
              Sign In
            </Link>
          </p>
        </section>

        {/* Right Column: Editorial Information Panel */}
        <aside aria-label="Account benefits" className="lg:col-span-3 flex flex-col">
          <div className="rounded-sm bg-ink text-ivory p-6 flex flex-col gap-4">
            <div className="w-10 h-10 rounded-sm bg-lime text-ink flex items-center justify-center">
              <Shield className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1.5">
              <h2 className="font-display text-base font-bold text-ivory">
                Why register as an Individual?
              </h2>
              <p className="text-xs text-ivory/75 leading-relaxed">
                Your personal workspace keeps legal guides, document reviews, and
                advocate requests organized in one private place.
              </p>
            </div>
            <ul className="flex flex-col gap-2.5 text-xs text-ivory/85 pt-3 border-t border-ivory/15">
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-lime shrink-0 mt-0.5" aria-hidden="true" />
                <span>Track legal requests in real time</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-lime shrink-0 mt-0.5" aria-hidden="true" />
                <span>Connect with verified advocates</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-lime shrink-0 mt-0.5" aria-hidden="true" />
                <span>Private &amp; encrypted document storage</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
