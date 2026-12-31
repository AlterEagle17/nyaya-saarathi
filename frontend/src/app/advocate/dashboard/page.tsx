"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  Inbox,
  MessageSquare,
} from "lucide-react";
import { AdvocateStatusPill } from "@/features/advocate/AdvocateUI";
import {
  DEFAULT_ADVOCATE_REQUESTS,
  loadAdvocateRequests,
  type AdvocateRequestItem,
} from "@/features/advocate/portal-store";

const PRACTICE_METRICS = [
  {
    label: "New Requests",
    value: "4",
    accent: "text-cobalt",
    primary: true,
    icon: Inbox,
    href: "/advocate/requests",
  },
  {
    label: "Active Chats",
    value: "3",
    accent: "text-ink",
    primary: false,
    icon: MessageSquare,
    href: "/advocate/messages",
  },
  {
    label: "Active Cases",
    value: "7",
    accent: "text-ink",
    primary: false,
    icon: Briefcase,
    href: "/advocate/cases",
  },
  {
    label: "Upcoming Hearings",
    value: "2",
    accent: "text-ink",
    primary: false,
    icon: CalendarDays,
    href: "/advocate/availability",
  },
];

const INCOMING_REQUESTS = [
  {
    id: "NS-2026-0148",
    title: "Defective Home Appliance & Warranty Refusal",
    client: "Priya Nair",
    status: "Stage 1: New Request",
    tone: "amber" as const,
    actionLabel: "Review",
    href: "/advocate/requests/NS-2026-0148",
  },
  {
    id: "NS-2026-0145",
    title: "Security Deposit Refund & Notice",
    client: "Vikram Mehta",
    status: "Stage 1: Active Chat",
    tone: "cobalt" as const,
    actionLabel: "Open Chat",
    href: "/advocate/messages?conversationId=NS-2026-0145",
  },
];

const ACTIVE_CASES = [
  {
    id: "CASE-2026-0089",
    title: "RERA Possession Delay Claim",
    client: "Rohan Kulkarni",
    status: "Stage 2: Active",
    tone: "lime" as const,
    actionLabel: "Open",
    href: "/advocate/cases/CASE-2026-0089",
  },
  {
    id: "CASE-2026-0084",
    title: "Wrongful Termination & Gratuity",
    client: "Kavita Rao",
    status: "Stage 2: Active",
    tone: "lime" as const,
    actionLabel: "Open",
    href: "/advocate/cases/CASE-2026-0084",
  },
];

export default function AdvocateDashboardPage() {
  const [requests, setRequests] = React.useState<AdvocateRequestItem[]>(
    DEFAULT_ADVOCATE_REQUESTS
  );

  React.useEffect(() => {
    setRequests(loadAdvocateRequests());
  }, []);

  const pendingRequestCount = React.useMemo(
    () =>
      requests.filter(
        (r) =>
          r.status === "New Conversation Request" ||
          r.status === "Conversation Accepted (Stage 1)"
      ).length,
    [requests]
  );

  return (
    <div className="lg:flex-1 lg:min-h-0 flex flex-col justify-between gap-3.5 text-ink">
      {/* Top Composition: Asymmetric Ink Hero + Curved Stage 1 Spotlight */}
      <section
        aria-label="Practice Overview"
        className="shrink-0 grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch"
      >
        {/* Left: Asymmetric Curved Ink Hero */}
        <div className="lg:col-span-8 relative overflow-hidden rounded-tl-[28px] rounded-tr-[14px] rounded-br-[44px] rounded-bl-[14px] bg-ink text-ivory p-4 sm:p-5 flex flex-col justify-between gap-3 shadow-[0_12px_30px_rgba(23,33,43,0.14)]">
          {/* Subtle organic curved geometric accent */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 180"
            fill="none"
            className="pointer-events-none absolute -right-6 -bottom-6 h-40 w-64 opacity-80"
          >
            <path
              d="M 40 180 C 90 95, 195 65, 320 75"
              stroke="#C8E6A0"
              strokeOpacity="0.16"
              strokeWidth="1.5"
            />
            <path
              d="M 95 180 C 145 118, 225 98, 320 108"
              stroke="#315CFF"
              strokeOpacity="0.35"
              strokeWidth="1.5"
            />
          </svg>

          <div className="relative z-10 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-ivory/65">
                Advocate Practice Workspace
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-lime/15 border border-lime/25 px-3 py-0.5 text-xs font-medium text-lime">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Verification Approved</span>
              </span>
            </div>

            <h1 className="font-display font-semibold text-[clamp(1.25rem,2vw,1.65rem)] leading-tight tracking-tight text-white">
              Welcome back, Adv. Meera Deshmukh
            </h1>
            <p className="text-xs sm:text-sm text-ivory/75 max-w-xl leading-snug">
              Review client-approved case documents at Stage 1 before formally
              accepting matters into your Stage 2 case workspaces.
            </p>
          </div>

          <div className="relative z-10 pt-2.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-ivory/65">
            <span>Two-Stage Engagement Protocol Active</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] px-3 py-0.5 font-mono text-[11px] text-ivory/85">
              {ACTIVE_CASES.length} Featured Workspaces
            </span>
          </div>
        </div>

        {/* Right: Curved Stage 1 Incoming Requests Spotlight */}
        <div className="lg:col-span-4 rounded-tl-[14px] rounded-tr-[36px] rounded-br-[14px] rounded-bl-[28px] bg-white border border-ink/12 p-4 sm:p-5 flex flex-col justify-between gap-2.5 shadow-[0_4px_16px_rgba(23,33,43,0.05)] hover:border-cobalt/35 transition-colors duration-200">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cobalt/10 px-3 py-1 text-xs font-semibold text-cobalt">
                Stage 1 • Triage
              </span>
              <span className="w-8 h-8 rounded-full bg-ivory border border-ink/10 text-cobalt flex items-center justify-center shrink-0">
                <Inbox className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <div className="flex items-baseline gap-2.5 pt-1">
              <span className="font-display font-bold text-3xl text-ink tabular-nums">
                {pendingRequestCount}
              </span>
              <span className="font-display font-semibold text-base text-ink">
                Incoming Requests
              </span>
            </div>
            <p className="text-xs text-ink/65 leading-relaxed">
              Client-approved documents awaiting your Stage 1 or Stage 2 decision.
            </p>
          </div>

          <Link
            href="/advocate/requests"
            className="group inline-flex items-center justify-between gap-2 rounded-full bg-cobalt px-4 py-2 text-xs font-semibold text-white hover:bg-ink transition-all duration-150"
          >
            <span>Review Requests</span>
            <ArrowRight
              className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform duration-150"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>

      {/* Connected Capsule-Segmented Practice Metrics Strip */}
      <section
        aria-label="Practice Metrics"
        className="shrink-0 rounded-3xl lg:rounded-full bg-white border border-ink/12 shadow-[0_2px_10px_rgba(23,33,43,0.04)] overflow-hidden grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-ink/10"
      >
        {PRACTICE_METRICS.map((metric) => {
          const Icon = metric.icon;
          return (
            <Link
              key={metric.label}
              href={metric.href}
              className="group px-5 py-2.5 flex items-center justify-between gap-3 hover:bg-ivory/70 transition-colors duration-150"
            >
              <div className="space-y-0.5">
                <span className="text-xs font-medium text-ink/60 group-hover:text-ink transition-colors">
                  {metric.label}
                </span>
                <p
                  className={`font-display font-bold text-2xl tabular-nums ${metric.accent}`}
                >
                  {metric.value}
                </p>
              </div>
              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-150 shrink-0 ${
                  metric.primary
                    ? "bg-cobalt text-white shadow-xs shadow-cobalt/25 group-hover:scale-105"
                    : "bg-ivory border border-ink/10 text-ink/65 group-hover:border-cobalt/40 group-hover:text-cobalt"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          );
        })}
      </section>

      {/* Balanced Two-Column Work Overview with Mirrored Organic Corners */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-0 flex-1 items-stretch">
        {/* Left: Incoming Requests (Stage 1) */}
        <section className="rounded-tl-[28px] rounded-tr-[14px] rounded-br-[28px] rounded-bl-[14px] bg-white border border-ink/12 shadow-[0_2px_10px_rgba(23,33,43,0.04)] overflow-hidden flex flex-col justify-between">
          <div>
            <div className="px-5 py-3 border-b border-ink/10 bg-ivory/45 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cobalt" />
                <h2 className="font-display font-semibold text-base text-ink">
                  Incoming Requests
                </h2>
              </div>
              <Link
                href="/advocate/requests"
                className="rounded-full px-2.5 py-0.5 text-xs font-semibold text-cobalt hover:bg-cobalt/10 transition-colors"
              >
                View All
              </Link>
            </div>

            <ul className="divide-y divide-ink/10">
              {INCOMING_REQUESTS.map((req) => (
                <li
                  key={req.id}
                  className="px-5 py-2.5 flex items-center justify-between gap-3 hover:bg-ivory/45 transition-colors"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <AdvocateStatusPill label={req.status} tone={req.tone} />
                      <span className="font-mono text-[11px] text-ink/50 tabular-nums">
                        {req.id}
                      </span>
                    </div>
                    <p className="font-display font-semibold text-sm text-ink truncate">
                      {req.title}
                    </p>
                    <p className="text-xs text-ink/60 truncate">{req.client}</p>
                  </div>

                  <Link
                    href={req.href}
                    className="group inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-cobalt text-white text-xs font-semibold hover:bg-ink transition-colors shrink-0"
                  >
                    <span>{req.actionLabel}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform duration-150"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Right: Active Cases (Stage 2) */}
        <section className="rounded-tl-[14px] rounded-tr-[28px] rounded-br-[14px] rounded-bl-[28px] bg-[#F6F5F0]/80 border border-ink/12 shadow-[0_2px_10px_rgba(23,33,43,0.04)] overflow-hidden flex flex-col justify-between">
          <div>
            <div className="px-5 py-3 border-b border-ink/10 bg-white/70 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-ink" />
                <h2 className="font-display font-semibold text-base text-ink">
                  Active Cases
                </h2>
              </div>
              <Link
                href="/advocate/cases"
                className="rounded-full px-2.5 py-0.5 text-xs font-semibold text-cobalt hover:bg-cobalt/10 transition-colors"
              >
                View All
              </Link>
            </div>

            <ul className="divide-y divide-ink/10 bg-white/85">
              {ACTIVE_CASES.map((item) => (
                <li
                  key={item.id}
                  className="px-5 py-2.5 flex items-center justify-between gap-3 hover:bg-ivory/60 transition-colors"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <AdvocateStatusPill label={item.status} tone={item.tone} />
                      <span className="font-mono text-[11px] text-ink/50 tabular-nums">
                        {item.id}
                      </span>
                    </div>
                    <p className="font-display font-semibold text-sm text-ink truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-ink/60 truncate">{item.client}</p>
                  </div>

                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-ink/15 bg-white text-ink text-xs font-semibold hover:border-cobalt hover:text-cobalt transition-colors shrink-0"
                  >
                    <span>{item.actionLabel}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform duration-150"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
