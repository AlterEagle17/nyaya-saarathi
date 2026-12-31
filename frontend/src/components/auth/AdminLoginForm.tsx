"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  Eye,
  EyeOff,
  Info,
  Loader2,
  Lock,
  Mail,
  Scale,
  ScrollText,
  Users,
  X,
} from "lucide-react";
import { AuthNavbar } from "@/components/auth/AuthNavbar";

interface AdminLoginFormProps {
  supabaseConfigured?: boolean;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ADMIN_RESPONSIBILITIES = [
  {
    icon: Users,
    title: "User Management",
    description: "Manage Individual and Advocate accounts and account statuses.",
  },
  {
    icon: BadgeCheck,
    title: "Professional Verification",
    description: "Review Advocate credentials and verification submissions.",
  },
  {
    icon: ScrollText,
    title: "Audit & Platform Monitoring",
    description: "Monitor administrative activity and platform events.",
  },
  {
    icon: Activity,
    title: "AI Monitoring",
    description: "Review AI service activity and system performance.",
  },
];

export function AdminLoginForm({ supabaseConfigured = true }: AdminLoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [rememberMe, setRememberMe] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [emailError, setEmailError] = React.useState<string | null>(null);
  const [passwordError, setPasswordError] = React.useState<string | null>(null);
  const [formError, setFormError] = React.useState<string | null>(null);
  const [demoNoticeOpen, setDemoNoticeOpen] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedEmail = email.trim();
    const isEmailValid = EMAIL_REGEX.test(trimmedEmail);
    const isPasswordValid = password.trim().length > 0;

    setEmailError(
      isEmailValid ? null : "Please enter a valid registered email address."
    );
    setPasswordError(isPasswordValid ? null : "Password is required.");
    setFormError(null);
    setDemoNoticeOpen(false);

    if (!isEmailValid || !isPasswordValid) {
      return;
    }

    if (!supabaseConfigured) {
      setDemoNoticeOpen(true);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmedEmail,
          password,
          rememberMe,
        }),
      });

      if (response.status === 503) {
        setDemoNoticeOpen(true);
        return;
      }

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        redirectTo?: string;
      };

      if (!response.ok) {
        setFormError(data.error || "Invalid administrator credentials.");
        return;
      }

      router.replace(data.redirectTo || "/admin/dashboard");
      router.refresh();
    } catch {
      setFormError("Unable to connect to the authentication service.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen lg:h-dvh lg:overflow-hidden flex flex-col bg-[#F6F5F0] text-[#17212B] antialiased pt-16">
      <AuthNavbar />

      {/* Main Split-Screen Container */}
      <main className="flex-1 min-h-0 flex items-center justify-center px-4 sm:px-8 lg:px-10 py-4 lg:py-5 overflow-y-auto lg:overflow-hidden">
        <div className="w-full max-w-5xl bg-white border border-[#17212B]/15 rounded-2xl overflow-hidden shadow-[0_6px_24px_rgba(23,33,43,0.06)] grid grid-cols-1 lg:grid-cols-[55%_45%]">
          {/* Left Panel (~55%): Admin Login Form */}
          <section
            aria-label="Administrator Sign In"
            className="bg-white p-6 sm:p-7 lg:p-8 flex flex-col justify-center"
          >
            <div className="space-y-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-sm bg-[#C8E6A0] text-[#17212B] text-[11px] font-semibold uppercase tracking-[0.1em]">
                ADMIN PORTAL
              </span>
              <h1 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#17212B]">
                Welcome Back, Administrator.
              </h1>
              <p className="text-sm text-[#17212B]/70 leading-relaxed">
                Sign in to manage and oversee the Nyaya Saarathi platform.
              </p>
            </div>

            {demoNoticeOpen && (
              <div
                role="status"
                className="mt-4 p-3.5 rounded-lg bg-[#315CFF]/8 border border-[#315CFF]/25 text-xs text-[#17212B] flex items-start justify-between gap-2"
              >
                <div className="flex items-start gap-2">
                  <Info className="w-4 h-4 text-[#315CFF] shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <div className="space-y-0.5">
                      <p className="font-semibold">Frontend Demo Notice</p>
                      <p className="text-[#17212B]/80 leading-relaxed">
                        Admin authentication will be connected to Supabase in the next
                        integration phase. No authenticated session was created.
                      </p>
                    </div>
                    <Link
                      href="/admin/dashboard"
                      onClick={() => {
                        document.cookie = "ns_admin_demo=1; path=/; SameSite=Lax";
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#315CFF] hover:bg-[#17212B] text-white text-xs font-semibold transition-colors"
                    >
                      Open Demo Admin Portal →
                    </Link>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDemoNoticeOpen(false)}
                  aria-label="Dismiss notice"
                  className="p-0.5 text-[#17212B]/55 hover:text-[#17212B] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {formError && (
              <div
                role="alert"
                className="mt-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-900 flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="mt-4 pt-4 border-t border-[#17212B]/12 space-y-3.5"
              noValidate
            >
              {/* Registered Email Address */}
              <div className="space-y-1.5">
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#17212B]/80"
                >
                  Registered Email Address
                </label>
                <div className="relative">
                  <Mail
                    className="w-4 h-4 text-[#17212B]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="admin-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError(null);
                    }}
                    placeholder="Enter registered admin email"
                    aria-invalid={emailError ? "true" : undefined}
                    className="w-full h-11 pl-10 pr-4 rounded-lg border border-[#17212B]/20 bg-[#F6F5F0]/45 text-sm text-[#17212B] placeholder:text-[#17212B]/40 focus:outline-none focus:border-[#315CFF] focus:bg-white transition-colors"
                  />
                </div>
                {emailError && (
                  <p className="text-xs font-medium text-red-700">{emailError}</p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#17212B]/80"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="w-4 h-4 text-[#17212B]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (passwordError) setPasswordError(null);
                    }}
                    placeholder="Enter your password"
                    aria-invalid={passwordError ? "true" : undefined}
                    className="w-full h-11 pl-10 pr-11 rounded-lg border border-[#17212B]/20 bg-[#F6F5F0]/45 text-sm text-[#17212B] placeholder:text-[#17212B]/40 focus:outline-none focus:border-[#315CFF] focus:bg-white transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#17212B]/55 hover:text-[#17212B] cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {passwordError && (
                  <p className="text-xs font-medium text-red-700">{passwordError}</p>
                )}
              </div>

              {/* Remember Me */}
              <div className="flex items-center justify-between pt-0.5">
                <label className="inline-flex items-center gap-2 text-xs font-medium text-[#17212B]/80 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-[#17212B]/30 text-[#315CFF] focus:ring-[#315CFF]"
                  />
                  <span>Remember Me</span>
                </label>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-11 rounded-lg bg-[#315CFF] hover:bg-[#17212B] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Signing In...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>

            <p className="mt-4 pt-3 border-t border-[#17212B]/10 text-xs font-medium text-[#17212B]/60">
              Authorized administrators only.
            </p>
          </section>

          {/* Right Panel (~45%): Administrative Information */}
          <aside
            aria-label="Platform Administration Overview"
            className="bg-[#17212B] text-white p-6 sm:p-7 lg:p-8 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-lg bg-[#315CFF] text-white flex items-center justify-center shrink-0">
                  <Scale className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C8E6A0]">
                  PLATFORM ADMINISTRATION
                </span>
              </div>

              <div className="space-y-1.5">
                <h2 className="font-display text-xl font-bold tracking-tight text-white">
                  Manage the Platform with Confidence.
                </h2>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  Oversee user accounts, professional verification, platform activity, and AI
                  operations from one secure administrative workspace.
                </p>
              </div>

              <ul className="divide-y divide-white/10 pt-1">
                {ADMIN_RESPONSIBILITIES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.title} className="py-2.5 flex items-start gap-3">
                      <span className="w-8 h-8 rounded-lg bg-white/8 text-[#C8E6A0] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-xs sm:text-sm font-semibold text-white">
                          {item.title}
                        </h3>
                        <p className="text-xs text-white/65 mt-0.5 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <p className="pt-4 border-t border-white/10 text-[11px] font-medium text-white/60">
              Restricted access • Authorized administrators only
            </p>
          </aside>
        </div>
      </main>
    </div>
  );
}
