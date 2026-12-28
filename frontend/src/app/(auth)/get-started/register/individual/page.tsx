"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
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
import { RegistrationStepIndicator } from "@/components/auth/RegistrationStepIndicator";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function IndividualRegistrationPage() {
  const [step, setStep] = React.useState<1 | 2 | 3>(1);

  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [accepted, setAccepted] = React.useState(false);

  const [showPass, setShowPass] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const [errors, setErrors] = React.useState<{
    name?: boolean;
    email?: boolean;
    mobile?: boolean;
    password?: boolean;
    confirm?: boolean;
    terms?: boolean;
  }>({});

  const handleNext = () => {
    if (step === 1) {
      const nameErr = !fullName.trim();
      const emailErr = !EMAIL_REGEX.test(email.trim());
      setErrors((p) => ({ ...p, name: nameErr, email: emailErr }));
      if (!nameErr && !emailErr) setStep(2);
      return;
    }

    if (step === 2) {
      const mobileErr = mobile.replace(/\D/g, "").length < 10;
      setErrors((p) => ({ ...p, mobile: mobileErr }));
      if (!mobileErr) setStep(3);
    }
  };

  const handleBack = () => {
    if (step === 2) setStep(1);
    if (step === 3) setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step !== 3 || isSubmitting) return;

    const passwordErr = password.length < 8;
    const confirmErr = confirmPassword !== password || confirmPassword.length === 0;
    const termsErr = !accepted;
    setErrors((p) => ({
      ...p,
      password: passwordErr,
      confirm: confirmErr,
      terms: termsErr,
    }));

    if (passwordErr || confirmErr || termsErr) {
      setSubmitted(false);
      return;
    }

    setIsSubmitting(true);
    setSubmitted(true);
    setIsSubmitting(false);
  };

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: 3-Step Indicator */}
        <aside
          aria-label="Registration progress"
          className="lg:col-span-3 flex flex-col gap-4"
        >
          <div className="border border-ink/15 rounded-sm p-5 flex flex-col gap-4 bg-ivory">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-ink/15">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink/60">
                Individual Setup
              </span>
              <Link
                href="/get-started/register"
                className="text-xs font-semibold text-cobalt hover:underline"
              >
                Change
              </Link>
            </div>
            <RegistrationStepIndicator currentStep={step} variant="vertical" />
          </div>
        </aside>

        {/* Center Column: 3-Step Wizard Form */}
        <section
          aria-label="Individual Registration Form"
          className="lg:col-span-6 border border-ink/15 rounded-sm p-5 sm:p-7 bg-ivory flex flex-col gap-5"
        >
          <div className="flex flex-col items-start gap-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-sm bg-lime text-ink">
              <span className="w-1.5 h-1.5 rounded-sm bg-ink shrink-0" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em]">
                Step {step} of 3 • Individual Account
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-ink">
              {step === 1
                ? "Basic Information"
                : step === 2
                ? "Additional Details"
                : "Account & Security"}
            </h1>
            <p className="text-xs sm:text-sm text-ink/70">
              {step === 1
                ? "Enter your full name and primary email address."
                : step === 2
                ? "Provide your mobile contact number for account updates."
                : "Create a secure password and accept the platform terms."}
            </p>
          </div>

          {submitted ? (
            <div
              role="status"
              className="p-3.5 rounded-sm bg-lime/40 border border-ink/20 flex items-start gap-2.5"
            >
              <CheckCircle2
                className="h-4 w-4 text-ink shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-xs sm:text-sm text-ink leading-relaxed">
                <strong>Frontend Demo Notice:</strong> Validation passed locally for{" "}
                {fullName}. Account creation connects to Supabase Auth in backend
                integration.
              </p>
            </div>
          ) : null}

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 pt-3 border-t border-ink/15"
            noValidate
          >
            {step === 1 ? (
              <>
                {/* Full Name */}
                <div className="flex flex-col gap-1">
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
                <div className="flex flex-col gap-1">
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

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex-1 h-11 inline-flex items-center justify-center gap-2 rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-ink transition-colors cursor-pointer"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <Link
                    href="/get-started/register"
                    className="sm:w-28 h-11 inline-flex items-center justify-center gap-1.5 rounded-sm border border-ink/25 bg-ivory text-ink text-sm font-semibold hover:border-ink transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Back</span>
                  </Link>
                </div>
              </>
            ) : null}

            {step === 2 ? (
              <>
                {/* Mobile Number */}
                <div className="flex flex-col gap-1">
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

                <div className="p-3.5 rounded-sm border border-ink/15 bg-ink/5 text-xs text-ink/75 flex items-center justify-between">
                  <span>Account Holder</span>
                  <span className="font-semibold text-ink">
                    {fullName} ({email})
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="sm:w-32 h-11 inline-flex items-center justify-center gap-1.5 rounded-sm border border-ink/25 bg-ivory text-ink text-sm font-semibold hover:border-ink transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex-1 h-11 inline-flex items-center justify-center gap-2 rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-ink transition-colors cursor-pointer"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </>
            ) : null}

            {step === 3 ? (
              <>
                {/* Password & Confirm Password */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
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
                          if (errors.password)
                            setErrors((p) => ({ ...p, password: false }));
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

                  <div className="flex flex-col gap-1">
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
                          if (errors.confirm)
                            setErrors((p) => ({ ...p, confirm: false }));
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
                <div className="flex flex-col gap-1">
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
                      <Link
                        href="/terms"
                        className="font-semibold text-cobalt hover:underline"
                      >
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

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="sm:w-32 h-11 inline-flex items-center justify-center gap-1.5 rounded-sm border border-ink/25 bg-ivory text-ink text-sm font-semibold hover:border-ink transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Back</span>
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 h-11 inline-flex items-center justify-center rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-ink disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {isSubmitting ? "Creating Account..." : "Create Individual Account"}
                  </button>
                </div>
              </>
            ) : null}
          </form>

          <p className="text-center text-xs sm:text-sm text-ink/70 pt-2 border-t border-ink/15">
            Already have an account?{" "}
            <Link href="/get-started/login" className="font-semibold text-cobalt hover:underline">
              Sign In
            </Link>
          </p>
        </section>

        {/* Right Column: Editorial Information Panel */}
        <aside aria-label="Account benefits" className="lg:col-span-3 flex flex-col">
          <div className="rounded-sm bg-ink text-ivory p-5 sm:p-6 flex flex-col gap-3.5">
            <div className="w-9 h-9 rounded-sm bg-lime text-ink flex items-center justify-center">
              <Shield className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="font-display text-sm font-bold text-ivory">
                Why register as an Individual?
              </h2>
              <p className="text-xs text-ivory/75 leading-relaxed">
                Keep legal guides, document reviews, and advocate requests organized in
                one private workspace.
              </p>
            </div>
            <ul className="flex flex-col gap-2 text-xs text-ivory/85 pt-3 border-t border-ivory/15">
              <li className="flex items-start gap-2">
                <Check className="h-3.5 w-3.5 text-lime shrink-0 mt-0.5" aria-hidden="true" />
                <span>Track legal requests in real time</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-3.5 w-3.5 text-lime shrink-0 mt-0.5" aria-hidden="true" />
                <span>Connect with verified advocates</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-3.5 w-3.5 text-lime shrink-0 mt-0.5" aria-hidden="true" />
                <span>Private &amp; encrypted document storage</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
