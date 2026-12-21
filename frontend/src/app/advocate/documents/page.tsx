"use client";

import * as React from "react";
import Link from "next/link";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Tabs } from "@/components/ui/tabs";
import { ADVOCATE_DOCUMENTS } from "@/features/advocate/mock-data";

const DOC_TABS = [
  { id: "All", label: "All", count: 4 },
  { id: "User-Approved Case Documents", label: "User-Approved Case Documents", count: 1 },
  { id: "Client Supporting Evidence", label: "Client Supporting Evidence", count: 1 },
  { id: "Advocate Work Product", label: "Advocate Work Product", count: 1 },
  { id: "Bar Council Credentials", label: "Bar Council Credentials", count: 1 },
];

export default function AdvocateDocumentsPage() {
  const [tab, setTab] = React.useState("All");

  const filtered =
    tab === "All"
      ? ADVOCATE_DOCUMENTS
      : ADVOCATE_DOCUMENTS.filter((d) => d.category === tab);

  return (
    <div className="space-y-gutter-lg">
      <PageHeader title="Advocate Document Vault (4 Categories)" />
      <Tabs items={DOC_TABS} activeId={tab} onChange={setTab} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        {filtered.map((doc) => (
          <article
            key={doc.id}
            className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col justify-between gap-gutter-md"
          >
            <div className="space-y-1.5">
              <StatusBadge label={doc.category} tone="primary" />
              <h2 className="font-title text-title-md break-all">{doc.name}</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {doc.meta}
              </p>
            </div>
            <Link
              href={doc.href}
              className="font-label text-label-sm text-light-primary hover:underline"
            >
              {doc.actionLabel} →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
