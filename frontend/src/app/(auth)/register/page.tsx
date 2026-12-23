"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, Scale, User } from "lucide-react";

export default function SelectAccountTypePage() {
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
        <article className="p-gutter-xl rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col justify-between gap-gutter-lg">
          <div className="space-y-gutter-sm">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-md bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center text-light-primary dark:text-dark-primary">
                <User className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Individual
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Explore legal information, prepare structured requests, and discover
              advocate profiles. These services are not connected in this preview.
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

        <article className="p-gutter-xl rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col justify-between gap-gutter-lg">
          <div className="space-y-gutter-sm">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-md bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center text-light-primary dark:text-dark-primary">
                <Scale className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Advocate
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Preview the planned professional workflow. Account creation, request
              review, and advocate verification are not connected in this build.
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
