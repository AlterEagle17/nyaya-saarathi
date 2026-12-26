"use client";

import React from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  ScrollText,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  ADMIN_AUDIT_EVENTS,
  INITIAL_VERIFICATION_QUEUE,
} from "@/features/admin/mock-data";

export default function AdminDashboardPage() {
  const pendingVerifications = INITIAL_VERIFICATION_QUEUE.filter(
    (item) => item.status === "Under Review"
  );

  return (
    <div className="space-y-6">
      {/* Platform Overview & Quick Actions */}
      <section className="bg-white border border-slate-200 rounded-md p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#C8E6A0] text-[#17212B] text-xs font-semibold">
            Live Governance Console (Demo Data)
          </span>
          <h1 className="font-display text-2xl font-bold text-[#17212B] mt-2">
            Nyaya Saarathi Operations Overview
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Monitor Bar Council advocate verifications, AI intake compliance, and workflow audit
            events across India.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Link
            href="/admin/verification-queue"
            className="px-4 py-2.5 rounded bg-[#315CFF] text-white hover:bg-[#17212B] text-xs font-semibold transition-colors"
          >
            Review {pendingVerifications.length} Verifications
          </Link>
          <Link
            href="/admin/ai-monitoring"
            className="px-4 py-2.5 rounded border border-slate-200 bg-[#F6F5F0] hover:border-[#315CFF] text-xs font-semibold text-[#17212B] transition-colors"
          >
            AI Monitoring
          </Link>
          <Link
            href="/admin/audit-log"
            className="px-4 py-2.5 rounded border border-slate-200 bg-[#F6F5F0] hover:border-[#315CFF] text-xs font-semibold text-[#17212B] transition-colors"
          >
            Audit Log
          </Link>
        </div>
      </section>

      {/* Key Administrative Statistics */}
      <section
        aria-label="Key Administrative Statistics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <Link
          href="/admin/verification-queue"
          className="bg-white border border-slate-200 hover:border-[#315CFF] rounded-md p-4 flex flex-col gap-1 transition-colors"
        >
          <span className="text-xs font-medium text-slate-500">Pending Advocate KYC</span>
          <span className="font-display text-2xl font-bold text-[#315CFF] tabular-nums">
            {pendingVerifications.length}
          </span>
          <span className="text-xs text-slate-500">Bar Council verification queue</span>
        </Link>

        <div className="bg-white border border-slate-200 rounded-md p-4 flex flex-col gap-1">
          <span className="text-xs font-medium text-slate-500">Verified Advocates (Demo)</span>
          <span className="font-display text-2xl font-bold text-[#17212B] tabular-nums">142</span>
          <span className="text-xs text-[#17212B] bg-[#C8E6A0]/50 px-2 py-0.5 rounded-full w-fit font-medium">
            Active across 14 states
          </span>
        </div>

        <Link
          href="/admin/ai-monitoring"
          className="bg-white border border-slate-200 hover:border-[#315CFF] rounded-md p-4 flex flex-col gap-1 transition-colors"
        >
          <span className="text-xs font-medium text-slate-500">AI Intake Compliance</span>
          <span className="font-display text-2xl font-bold text-[#17212B] tabular-nums">
            99.4%
          </span>
          <span className="text-xs text-slate-500">2 flagged disclaimers reviewed</span>
        </Link>

        <Link
          href="/admin/audit-log"
          className="bg-white border border-slate-200 hover:border-[#315CFF] rounded-md p-4 flex flex-col gap-1 transition-colors"
        >
          <span className="text-xs font-medium text-slate-500">Audit Events (24h)</span>
          <span className="font-display text-2xl font-bold text-[#17212B] tabular-nums">318</span>
          <span className="text-xs text-slate-500">Doc approvals &amp; stage transitions</span>
        </Link>
      </section>

      {/* Verification & AI Activity Overview */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Verification Overview */}
        <div className="bg-white border border-slate-200 rounded-md p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#17212B] flex items-center gap-2">
                <BadgeCheck className="w-4 h-4 text-[#315CFF]" />
                Verification Overview
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Priority advocate applications awaiting credential review.
              </p>
            </div>
            <Link
              href="/admin/verification-queue"
              className="text-xs font-semibold text-[#315CFF] hover:underline shrink-0"
            >
              Open Queue
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            {pendingVerifications.slice(0, 2).map((item, idx) => (
              <div
                key={item.id}
                className="p-4 rounded bg-[#F6F5F0] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold">
                    {item.status}
                  </span>
                  <p className="text-sm font-semibold text-[#17212B] mt-1">{item.name}</p>
                  <p className="text-xs text-slate-600 truncate">
                    {item.enrollmentNo} • {item.barCouncil} • {item.documents.length} docs
                  </p>
                </div>
                <Link
                  href="/admin/verification-queue"
                  className={`px-3.5 py-2 rounded text-xs font-semibold shrink-0 text-center transition-colors ${
                    idx === 0
                      ? "bg-[#315CFF] text-white hover:bg-[#17212B]"
                      : "border border-slate-200 bg-white hover:border-[#315CFF] text-[#17212B]"
                  }`}
                >
                  {idx === 0 ? "Verify Credentials" : "Review Queue"}
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* AI Activity & User Overview */}
        <div className="bg-white border border-slate-200 rounded-md p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#17212B] flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#315CFF]" />
                AI Activity &amp; User Overview
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Guardrail checks, disclaimer enforcement, and intake sessions.
              </p>
            </div>
            <Link
              href="/admin/ai-monitoring"
              className="text-xs font-semibold text-[#315CFF] hover:underline shrink-0"
            >
              Inspect Console
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded bg-[#F6F5F0] border border-slate-200">
              <p className="text-xs text-slate-500">Active Users (24h)</p>
              <p className="font-display text-lg font-bold text-[#17212B] tabular-nums mt-0.5">
                1,284
              </p>
            </div>
            <div className="p-3 rounded bg-[#F6F5F0] border border-slate-200">
              <p className="text-xs text-slate-500">AI Sessions</p>
              <p className="font-display text-lg font-bold text-[#17212B] tabular-nums mt-0.5">
                412
              </p>
            </div>
            <div className="p-3 rounded bg-[#F6F5F0] border border-slate-200">
              <p className="text-xs text-slate-500">Flagged Checks</p>
              <p className="font-display text-lg font-bold text-amber-700 tabular-nums mt-0.5">
                2
              </p>
            </div>
          </div>

          <div className="p-4 rounded bg-[#F6F5F0] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#315CFF] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#17212B]">
                  100% Disclaimer Enforcement (Demo)
                </p>
                <p className="text-xs text-slate-600">
                  No outcome-guarantee or win-probability phrasing emitted in sampled sessions.
                </p>
              </div>
            </div>
            <Link
              href="/admin/users"
              className="px-3 py-1.5 rounded border border-slate-200 bg-white hover:border-[#315CFF] text-xs font-semibold text-[#17212B] inline-flex items-center gap-1 shrink-0"
            >
              <Users className="w-3.5 h-3.5" /> Users
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Administrative Activity */}
      <section className="bg-white border border-slate-200 rounded-md overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#17212B] flex items-center gap-2">
              <ScrollText className="w-4 h-4 text-[#315CFF]" />
              Recent Administrative Activity
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Illustrative recent workflow and governance events.
            </p>
          </div>
          <Link
            href="/admin/audit-log"
            className="text-xs font-semibold text-[#315CFF] hover:underline inline-flex items-center gap-1 shrink-0"
          >
            View Audit Log <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-slate-200">
          {ADMIN_AUDIT_EVENTS.map((evt) => (
            <div
              key={`${evt.timestamp}-${evt.entity}`}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div>
                <p className="text-sm font-semibold text-[#17212B]">{evt.event}</p>
                <p className="text-xs text-slate-600">
                  {evt.actor} • Entity: <span className="font-medium text-[#315CFF]">{evt.entity}</span>
                </p>
              </div>
              <span className="text-xs text-slate-500 tabular-nums shrink-0">{evt.timestamp}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
