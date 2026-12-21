"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Scale, User } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export default function SelectAccountTypePage() {
  const [selected, setSelected] = React.useState<"individual" | "advocate">("individual");

  return (
    <div className="w-full max-w-2xl space-y-gutter-lg">
      <div className="text-center space-y-gutter-sm">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border font-label text-label-sm text-light-on-surface-variant">
          <span className="text-light-primary dark:text-dark-primary font-semibold">
            1. Account Type
          </span>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span>2. Account Details</span>
        </div>
        <p className="font-label text-label-sm text-light-on-surface-variant">
          Step 1 of 2
        </p>
        <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-background dark:text-dark-on-background">
          Create Your Account
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Choose how you want to use Nyaya Saarathi.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        <article
          onClick={() => setSelected("individual")}
          className={cn(
            "p-gutter-xl rounded-lg bg-light-surface dark:bg-dark-surface border flex flex-col justify-between gap-gutter-lg cursor-pointer transition-colors",
            selected === "individual"
              ? "border-light-primary dark:border-dark-primary ring-1 ring-light-primary/30"
              : "border-light-border dark:border-dark-border hover:border-light-primary"
          )}
        >
          <div className="space-y-gutter-sm">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-md bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center text-light-primary dark:text-dark-primary">
                <User className="h-5 w-5" aria-hidden="true" />
              </div>
              {selected === "individual" ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Selected
                </span>
              ) : null}
            </div>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Individual
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Find legal assistance, prepare structured case documents, and connect with
              Bar Council-verified advocates.
            </p>
          </div>

          <Link
            href="/register/individual"
            className="inline-flex items-center justify-center gap-2 px-gutter-lg py-2.5 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors"
          >
            <span>Continue as Individual</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </article>

        <article
          onClick={() => setSelected("advocate")}
          className={cn(
            "p-gutter-xl rounded-lg bg-light-surface dark:bg-dark-surface border flex flex-col justify-between gap-gutter-lg cursor-pointer transition-colors",
            selected === "advocate"
              ? "border-light-primary dark:border-dark-primary ring-1 ring-light-primary/30"
              : "border-light-border dark:border-dark-border hover:border-light-primary"
          )}
        >
          <div className="space-y-gutter-sm">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-md bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center text-light-primary dark:text-dark-primary">
                <Scale className="h-5 w-5" aria-hidden="true" />
              </div>
              {selected === "advocate" ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Selected
                </span>
              ) : null}
            </div>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Advocate
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Provide professional legal services, review client requests, and manage
              active cases after Bar Council verification.
            </p>
          </div>

          <Link
            href="/register/advocate"
            className="inline-flex items-center justify-center gap-2 px-gutter-lg py-2.5 rounded border border-light-primary dark:border-dark-primary text-light-primary dark:text-dark-primary font-label text-label-lg hover:bg-light-surface-container transition-colors"
          >
            <span>Continue as Advocate</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </article>
      </div>

      <p className="text-center font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-label text-light-primary dark:text-dark-primary hover:underline"
        >
          Sign In
        </Link>
      </p>
    </div>
  );
}
