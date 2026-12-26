"use client";

import Link from "next/link";
import { Check } from "lucide-react";

interface AiWorkflowStepperProps {
  currentStep: 1 | 2 | 3 | 4;
  convId?: string;
}

export function AiWorkflowStepper({
  currentStep,
  convId,
}: AiWorkflowStepperProps) {
  const q = convId ? `?conv=${encodeURIComponent(convId)}` : "";
  const steps = [
    {
      num: 1,
      label: "Describe Your Issue",
      href: `/individual/ai/consultation${q}`,
    },
    {
      num: 2,
      label: "Upload Supporting Proofs",
      href: `/individual/ai/proof-upload${q}`,
    },
    {
      num: 3,
      label: "Review AI Proof Analysis",
      href: `/individual/ai/proof-analysis${q}`,
    },
    {
      num: 4,
      label: "Draft Case Document",
      href: `/individual/ai/document-draft${q}`,
    },
  ] as const;

  const active = steps[currentStep - 1] ?? steps[0];

  return (
    <nav
      aria-label="Case Preparation Progress"
      className="bg-white border border-ink/15 rounded-sm px-4 sm:px-5 py-3"
    >
      {/* Desktop Horizontal Stepper */}
      <ol className="hidden sm:flex items-center justify-between gap-2 text-xs">
        {steps.map((step, idx) => {
          const isCompleted = step.num < currentStep;
          const isCurrent = step.num === currentStep;
          return (
            <li
              key={step.num}
              className="flex items-center gap-2 min-w-0"
              aria-current={isCurrent ? "step" : undefined}
            >
              {idx > 0 ? (
                <span aria-hidden="true" className="text-ink/30 mr-1 shrink-0">
                  →
                </span>
              ) : null}
              {isCompleted ? (
                <Link
                  href={step.href}
                  className="flex items-center gap-2 hover:text-cobalt transition-colors min-w-0"
                >
                  <span className="w-5 h-5 rounded-sm bg-lime text-ink flex items-center justify-center shrink-0">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-medium text-ink truncate">
                    {step.num}. {step.label}
                  </span>
                </Link>
              ) : isCurrent ? (
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-5 h-5 rounded-sm bg-cobalt text-white font-bold text-[11px] flex items-center justify-center shrink-0">
                    {step.num}
                  </span>
                  <span className="font-semibold text-cobalt truncate">
                    {step.num}. {step.label}
                  </span>
                </div>
              ) : (
                <Link
                  href={step.href}
                  className="flex items-center gap-2 hover:text-ink transition-colors min-w-0"
                >
                  <span className="w-5 h-5 rounded-sm bg-ivory border border-ink/20 text-ink/50 font-semibold text-[11px] flex items-center justify-center shrink-0">
                    {step.num}
                  </span>
                  <span className="font-medium text-ink/55 truncate">
                    {step.num}. {step.label}
                  </span>
                </Link>
              )}
            </li>
          );
        })}
      </ol>

      {/* Mobile Compact Progress */}
      <div className="sm:hidden space-y-1.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-cobalt">
            Step {active.num} of 4 · {active.label}
          </span>
          <span className="text-ink/55 tabular-nums">
            {active.num * 25}%
          </span>
        </div>
        <div className="grid grid-cols-4 gap-1 h-1.5">
          {steps.map((step) => (
            <div
              key={step.num}
              className={
                step.num < currentStep
                  ? "rounded-sm bg-lime"
                  : step.num === currentStep
                  ? "rounded-sm bg-cobalt"
                  : "rounded-sm bg-ink/10"
              }
            />
          ))}
        </div>
      </div>
    </nav>
  );
}
