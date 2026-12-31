"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

export function AdvocatePageHeader({
  title,
  description,
  actions,
  className,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-ink/10",
        className
      )}
    >
      <div className="space-y-1 min-w-0">
        <h1 className="font-display font-semibold text-xl sm:text-2xl tracking-tight text-ink">
          {title}
        </h1>
        {description ? (
          <p className="text-xs sm:text-sm text-ink/65 max-w-2xl">
            {description}
          </p>
        ) : null}
      </div>
      {actions ? (
        <div className="shrink-0 flex items-center gap-2.5">{actions}</div>
      ) : null}
    </header>
  );
}

export function AdvocateCard({
  children,
  interactive = false,
  className,
}: {
  children: React.ReactNode;
  interactive?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "bg-white border border-ink/10 rounded-xl shadow-[0_1px_2px_rgba(23,33,43,0.04)]",
        interactive &&
          "transition-all duration-150 hover:border-cobalt/35 hover:shadow-[0_4px_14px_rgba(23,33,43,0.06)]",
        className
      )}
    >
      {children}
    </div>
  );
}

export type AdvocateStatusTone =
  | "lime"
  | "cobalt"
  | "ink"
  | "amber"
  | "danger"
  | "neutral";

export function AdvocateStatusPill({
  label,
  tone = "neutral",
  className,
}: {
  label: string;
  tone?: AdvocateStatusTone;
  className?: string;
}) {
  const toneClass =
    tone === "lime"
      ? "bg-lime text-ink"
      : tone === "cobalt"
      ? "bg-cobalt/10 text-cobalt"
      : tone === "ink"
      ? "bg-ink text-ivory"
      : tone === "amber"
      ? "bg-amber-100 text-amber-900"
      : tone === "danger"
      ? "bg-red-100 text-red-800"
      : "bg-ivory text-ink/75 border border-ink/10";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap",
        toneClass,
        className
      )}
    >
      {label}
    </span>
  );
}
