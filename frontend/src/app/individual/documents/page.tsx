"use client";

import * as React from "react";
import Link from "next/link";
import { Upload } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Tabs } from "@/components/ui/tabs";
import { INDIVIDUAL_DOCUMENTS } from "@/features/individual/mock-data";

const CATEGORIES = [
  { id: "All", label: "All", count: 6 },
  { id: "Original Uploaded Evidence", label: "Original Uploaded Evidence", count: 2 },
  { id: "AI Analysis Outputs", label: "AI Analysis Outputs", count: 1 },
  { id: "Generated Case Documents", label: "Generated Case Documents", count: 1 },
  { id: "Approved Case Documents", label: "Approved Case Documents", count: 1 },
  { id: "Documents Shared with Advocate", label: "Documents Shared with Advocate", count: 1 },
];

export default function IndividualDocumentsPage() {
  const [activeTab, setActiveTab] = React.useState("All");

  const filtered =
    activeTab === "All"
      ? INDIVIDUAL_DOCUMENTS
      : INDIVIDUAL_DOCUMENTS.filter((doc) => doc.category === activeTab);

  return (
    <div className="space-y-gutter-lg">
      <PageHeader
        breadcrumbs={[
          { label: "Dashboard", href: "/individual/dashboard" },
          { label: "My Documents" },
        ]}
        title="My Documents & Evidence Vault"
        actions={
          <Link
            href="/individual/ai/assistant"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-sm hover:bg-light-secondary transition-colors"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>Upload in AI Intake</span>
          </Link>
        }
      />

      <Tabs items={CATEGORIES} activeId={activeTab} onChange={setActiveTab} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        {filtered.map((doc) => (
          <article
            key={doc.id}
            className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col justify-between gap-gutter-md"
          >
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <StatusBadge
                  label={doc.category}
                  tone={
                    doc.category.includes("Approved")
                      ? "success"
                      : doc.category.includes("Shared")
                      ? "primary"
                      : "neutral"
                  }
                />
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {doc.meta}
                </span>
              </div>
              <h2 className="font-title text-title-md break-all">{doc.name}</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {doc.context}
              </p>
            </div>
            <div>
              <Link
                href={doc.href}
                className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
              >
                {doc.actionLabel} →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
