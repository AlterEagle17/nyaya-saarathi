"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Check, Scale, User } from "lucide-react";
import { cn } from "@/lib/utils/cn";

type AccountType = "individual" | "professional";

export default function SelectAccountTypePage() {
  const [selected, setSelected] = React.useState<AccountType>("individual");

  const handleSelect = (type: AccountType) => {
    setSelected(type);
    try {
      sessionStorage.setItem("nyayaSaarathiAccountType", type);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col gap-6">
      {/* Centered Headline */}
      <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-2.5">
        <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-sm bg-lime text-ink">
          <span className="w-1.5 h-1.5 rounded-sm bg-ink shrink-0" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.1em]">
            Choose Your Role
          </span>
        </div>
        <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] leading-[1.1] text-ink">
          How will you use Nyaya Saarathi?
        </h1>
        <p className="text-sm sm:text-base text-ink/70">
          Choose the experience that matches your needs.
        </p>
      </div>

      {/* Two Interactive Role Cards */}
      <div
        className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6"
        role="radiogroup"
        aria-label="Account type options"
      >
        {/* Card 1: Individual */}
        <article
          tabIndex={0}
          role="radio"
          aria-checked={selected === "individual"}
          onClick={() => handleSelect("individual")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleSelect("individual");
            }
          }}
          className={cn(
            "group relative flex flex-col justify-between gap-5 p-6 sm:p-7 rounded-sm bg-ivory border-2 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt",
            selected === "individual" ? "border-cobalt" : "border-ink/20"
          )}
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4">
              <div className="w-11 h-11 rounded-sm bg-lime border border-ink/15 flex items-center justify-center text-ink shrink-0">
                <User className="h-5 w-5" aria-hidden="true" />
              </div>
              {selected === "individual" ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-cobalt text-ivory text-xs font-semibold">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Selected</span>
                </span>
              ) : null}
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-cobalt">
                For Citizens &amp; Clients
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-ink">
                I need legal assistance
              </h2>
              <p className="text-xs sm:text-sm text-ink/70 leading-relaxed">
                Explore legal information, understand your rights, and connect with
                experienced advocates.
              </p>
            </div>

            <ul className="flex flex-col gap-1.5 text-xs text-ink/75 pt-3 border-t border-ink/15">
              <li className="inline-flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-cobalt shrink-0" aria-hidden="true" />
                <span>Plain-language Indian legal guides</span>
              </li>
              <li className="inline-flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-cobalt shrink-0" aria-hidden="true" />
                <span>Structured request &amp; advocate matching</span>
              </li>
            </ul>
          </div>

          <Link
            href="/get-started/register/individual"
            onClick={() => handleSelect("individual")}
            className="w-full h-11 inline-flex items-center justify-center gap-2 px-5 rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-ink transition-colors"
          >
            <span>Continue as Individual</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </article>

        {/* Card 2: Advocate */}
        <article
          tabIndex={0}
          role="radio"
          aria-checked={selected === "professional"}
          onClick={() => handleSelect("professional")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleSelect("professional");
            }
          }}
          className={cn(
            "group relative flex flex-col justify-between gap-5 p-6 sm:p-7 rounded-sm bg-ink text-ivory border-2 cursor-pointer transition-colors hover:border-cobalt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt",
            selected === "professional" ? "border-cobalt" : "border-ink"
          )}
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4">
              <div className="w-11 h-11 rounded-sm bg-ivory/10 border border-ivory/20 flex items-center justify-center text-lime shrink-0">
                <Scale className="h-5 w-5" aria-hidden="true" />
              </div>
              {selected === "professional" ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-lime text-ink text-xs font-semibold">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Selected</span>
                </span>
              ) : null}
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-lime">
                For Verified Advocates
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-ivory">
                I&apos;m a legal professional
              </h2>
              <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">
                Build your professional presence, receive legal requests, and connect
                with individuals.
              </p>
            </div>

            <ul className="flex flex-col gap-1.5 text-xs text-ivory/80 pt-3 border-t border-ivory/15">
              <li className="inline-flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-lime shrink-0" aria-hidden="true" />
                <span>Bar Council verified profile badge</span>
              </li>
              <li className="inline-flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-lime shrink-0" aria-hidden="true" />
                <span>Matter intake &amp; client workspace</span>
              </li>
            </ul>
          </div>

          <Link
            href="/get-started/register/advocate"
            onClick={() => handleSelect("professional")}
            className={cn(
              "w-full h-11 inline-flex items-center justify-center gap-2 px-5 rounded-sm border text-sm font-semibold transition-colors",
              selected === "professional"
                ? "bg-cobalt border-cobalt text-ivory hover:bg-lime hover:text-ink hover:border-lime"
                : "border-ivory/35 bg-ink text-ivory hover:bg-cobalt hover:border-cobalt"
            )}
          >
            <span>Continue as Advocate</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </article>
      </div>

      {/* Bottom Sign In Link */}
      <div className="text-center">
        <p className="text-sm text-ink/70">
          Already have an account?{" "}
          <Link
            href="/get-started/login"
            className="font-semibold text-cobalt hover:underline ml-1"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
