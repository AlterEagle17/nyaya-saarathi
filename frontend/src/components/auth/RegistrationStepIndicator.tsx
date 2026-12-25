"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface RegistrationStep {
  number: 1 | 2 | 3;
  label: string;
  subtitle: string;
}

export const REGISTRATION_STEPS: RegistrationStep[] = [
  { number: 1, label: "1 / 3 — Basic Information", subtitle: "Name & contact details" },
  { number: 2, label: "2 / 3 — Additional Details", subtitle: "Role-specific details" },
  { number: 3, label: "3 / 3 — Account & Security", subtitle: "Password & terms" },
];

interface RegistrationStepIndicatorProps {
  currentStep: 1 | 2 | 3;
  variant?: "vertical" | "horizontal";
}

/**
 * Shared 3-step progress indicator for Individual and Professional Registration wizards.
 */
export function RegistrationStepIndicator({
  currentStep,
  variant = "horizontal",
}: RegistrationStepIndicatorProps) {
  if (variant === "vertical") {
    return (
      <ol className="flex flex-col gap-3.5" aria-label="Registration steps">
        {REGISTRATION_STEPS.map((step) => {
          const isCompleted = step.number < currentStep;
          const isCurrent = step.number === currentStep;
          return (
            <li key={step.number} className="flex items-start gap-3">
              <span
                className={cn(
                  "w-7 h-7 rounded-sm text-xs font-bold flex items-center justify-center shrink-0 transition-colors",
                  isCompleted
                    ? "bg-lime border border-ink/15 text-ink"
                    : isCurrent
                    ? "bg-cobalt text-ivory"
                    : "border border-ink/20 text-ink/55 bg-ivory"
                )}
              >
                {isCompleted ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  step.number
                )}
              </span>
              <div className="flex flex-col">
                <span
                  className={cn(
                    "text-xs font-display font-bold",
                    isCurrent
                      ? "text-cobalt"
                      : isCompleted
                      ? "text-ink"
                      : "text-ink/55"
                  )}
                >
                  {step.label}
                </span>
                <span className="text-[11px] text-ink/60">{step.subtitle}</span>
              </div>
            </li>
          );
        })}
      </ol>
    );
  }

  return (
    <ol
      className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
      aria-label="Registration steps"
    >
      {REGISTRATION_STEPS.map((step) => {
        const isCompleted = step.number < currentStep;
        const isCurrent = step.number === currentStep;
        return (
          <li
            key={step.number}
            aria-current={isCurrent ? "step" : undefined}
            className={cn(
              "flex items-center gap-2.5 px-3 py-2 rounded-sm border text-xs transition-colors",
              isCurrent
                ? "border-cobalt bg-ivory text-ink font-semibold"
                : isCompleted
                ? "border-ink/20 bg-lime/35 text-ink font-medium"
                : "border-ink/15 bg-ivory text-ink/55"
            )}
          >
            <span
              className={cn(
                "w-5 h-5 rounded-sm text-[11px] font-bold flex items-center justify-center shrink-0",
                isCompleted
                  ? "bg-lime text-ink"
                  : isCurrent
                  ? "bg-cobalt text-ivory"
                  : "bg-ink/10 text-ink/60"
              )}
            >
              {isCompleted ? (
                <Check className="h-3 w-3" aria-hidden="true" />
              ) : (
                step.number
              )}
            </span>
            <span className="truncate">{step.label}</span>
          </li>
        );
      })}
    </ol>
  );
}
