"use client";

import * as React from "react";
import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Select } from "@/components/ui/select";
import {
  VERIFIED_ADVOCATES,
  type VerifiedAdvocateItem,
} from "@/features/individual/mock-data";

export default function FindAdvocatePage() {
  const [specialization, setSpecialization] = React.useState("All Specializations");
  const [language, setLanguage] = React.useState("All Languages");
  const [selectedCompare, setSelectedCompare] = React.useState<string[]>([]);
  const [activeProfile, setActiveProfile] =
    React.useState<VerifiedAdvocateItem | null>(null);

  const filtered = VERIFIED_ADVOCATES.filter((adv) => {
    const matchesSpec =
      specialization === "All Specializations" || adv.category === specialization;
    const matchesLang =
      language === "All Languages" || adv.languages.includes(language);
    return matchesSpec && matchesLang;
  });

  const toggleCompare = (id: string) => {
    setSelectedCompare((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-gutter-lg">
      <PageHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/individual/dashboard" },
          { label: "Recommended Advocates" },
        ]}
        title="Recommended Advocates"
      />

      <section className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-md">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <BadgeCheck className="h-4 w-4 text-light-primary" aria-hidden="true" />
            <span className="font-label text-label-sm text-light-primary">
              Matching Based on Approved Case Document
            </span>
          </div>
          <h2 className="font-title text-title-md">
            Defective Home Appliance &amp; Warranty Refusal (DOC-NS-2026-0148 • v1.2)
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Showing Bar Council Verified &amp; Admin-Approved advocates only. Unverified
            or rejected advocates cannot appear in search or receive legal requests.
          </p>
        </div>
        <Link
          href="/individual/ai/case-document-review"
          className="px-4 py-2 rounded border border-light-border font-label text-label-sm hover:border-light-primary shrink-0"
        >
          View Approved Document
        </Link>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
        <Select
          aria-label="Filter by specialization"
          value={specialization}
          onChange={(e) => setSpecialization(e.target.value)}
        >
          <option>All Specializations</option>
          <option>Consumer Protection</option>
          <option>Property &amp; RERA</option>
        </Select>
        <Select
          aria-label="Filter by language"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option>All Languages</option>
          <option>English</option>
          <option>Hindi</option>
          <option>Kannada</option>
          <option>Marathi</option>
          <option>Malayalam</option>
        </Select>
        <div className="flex items-center justify-between px-3 py-2 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border font-label text-label-sm">
          <span>{selectedCompare.length} selected for comparison</span>
          {selectedCompare.length > 0 ? (
            <button
              type="button"
              onClick={() => setSelectedCompare([])}
              className="text-light-primary underline cursor-pointer"
            >
              Clear
            </button>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
        {filtered.map((adv) => {
          const isCompared = selectedCompare.includes(adv.id);
          return (
            <article
              key={adv.id}
              className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col justify-between gap-gutter-md"
            >
              <div className="space-y-gutter-sm">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-label text-label-sm font-semibold">
                      {adv.initials}
                    </span>
                    <div>
                      <h3 className="font-title text-title-md">{adv.name}</h3>
                      <StatusBadge label="Bar Council Verified" tone="success" />
                    </div>
                  </div>
                  {adv.topMatch ? <StatusBadge label="Top Match" tone="gold" /> : null}
                </div>

                <dl className="space-y-1 font-body text-body-sm text-light-on-surface-variant">
                  <div>
                    <strong className="text-light-on-surface dark:text-dark-on-surface">
                      Specialization:
                    </strong>{" "}
                    {adv.specialization}
                  </div>
                  <div>
                    <strong className="text-light-on-surface dark:text-dark-on-surface">
                      Experience:
                    </strong>{" "}
                    {adv.experience} • {adv.courts}
                  </div>
                  <div>
                    <strong className="text-light-on-surface dark:text-dark-on-surface">
                      Location:
                    </strong>{" "}
                    {adv.location}
                  </div>
                  <div>
                    <strong className="text-light-on-surface dark:text-dark-on-surface">
                      Languages:
                    </strong>{" "}
                    {adv.languages.join(", ")}
                  </div>
                  <div>
                    <strong className="text-light-on-surface dark:text-dark-on-surface">
                      Availability:
                    </strong>{" "}
                    {adv.availability}
                  </div>
                </dl>
              </div>

              <div className="space-y-2 pt-gutter-sm border-t border-light-border dark:border-dark-border">
                <Link
                  href="/individual/requests/new"
                  className="w-full inline-flex items-center justify-center px-4 py-2 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-sm hover:bg-light-secondary transition-colors"
                >
                  Request Conversation
                </Link>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveProfile(adv)}
                  >
                    View Profile
                  </Button>
                  <Button
                    variant={isCompared ? "secondary" : "outline"}
                    size="sm"
                    onClick={() => toggleCompare(adv.id)}
                  >
                    {isCompared ? "Compared" : "Select to Compare"}
                  </Button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <Dialog
        open={Boolean(activeProfile)}
        onClose={() => setActiveProfile(null)}
        title={activeProfile?.name ?? "Advocate Profile"}
        description="Bar Council Enrolment Verified • Admin-Approved"
      >
        {activeProfile ? (
          <div className="space-y-gutter-md font-body text-body-sm">
            <p className="text-light-on-surface-variant">
              <strong>Practice Courts:</strong> {activeProfile.courts} ({activeProfile.location}).
            </p>
            <p className="text-light-on-surface-variant">
              Initial consultation is available after Stage 1 conversation acceptance.
            </p>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setActiveProfile(null)}>
                Close
              </Button>
              <Link
                href="/individual/requests/new"
                className="inline-flex items-center px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-sm"
              >
                Request Conversation
              </Link>
            </div>
          </div>
        ) : null}
      </Dialog>
    </div>
  );
}
