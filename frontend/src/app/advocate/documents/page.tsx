"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, FileText, Search } from "lucide-react";
import {
  DEFAULT_ADVOCATE_DOCUMENTS,
  type AdvocateDocumentRecord,
} from "@/features/advocate/portal-store";

type CategoryFilter = "all" | AdvocateDocumentRecord["category"];

export default function AdvocateMyDocumentsPage() {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEFAULT_ADVOCATE_DOCUMENTS.filter((doc) => {
      if (category !== "all" && doc.category !== category) return false;
      if (!q) return true;
      return (
        doc.fileName.toLowerCase().includes(q) ||
        doc.caseId.toLowerCase().includes(q) ||
        doc.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const categories: { key: CategoryFilter; label: string }[] = [
    { key: "all", label: `All (${DEFAULT_ADVOCATE_DOCUMENTS.length})` },
    {
      key: "Client Case Documents",
      label: `Client Case Documents (${
        DEFAULT_ADVOCATE_DOCUMENTS.filter((d) => d.category === "Client Case Documents").length
      })`,
    },
    {
      key: "Uploaded Evidence",
      label: `Uploaded Evidence (${
        DEFAULT_ADVOCATE_DOCUMENTS.filter((d) => d.category === "Uploaded Evidence").length
      })`,
    },
    {
      key: "Advocate Drafts",
      label: `Advocate Drafts (${
        DEFAULT_ADVOCATE_DOCUMENTS.filter((d) => d.category === "Advocate Drafts").length
      })`,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#17212B]">My Documents</h1>
          <p className="text-sm text-slate-600 mt-1">
            Central repository of client-approved Case Documents, exhibits, and advocate work
            product.
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search filename or Case ID..."
            aria-label="Search documents"
            className="w-full pl-9 pr-3 py-2 rounded border border-slate-200 bg-white text-sm"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => {
          const active = category === cat.key;
          return (
            <button
              key={cat.key}
              type="button"
              onClick={() => setCategory(cat.key)}
              className={`px-3.5 py-2 rounded text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#315CFF] text-white"
                  : "border border-slate-200 bg-white text-[#17212B] hover:border-[#315CFF]"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <section className="bg-white border border-slate-200 rounded-md divide-y divide-slate-200">
        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <FileText className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="font-display text-base font-semibold text-[#17212B]">
              No matching documents
            </p>
          </div>
        ) : (
          filtered.map((doc) => (
            <div
              key={doc.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1 min-w-0">
                <span className="inline-block px-2 py-0.5 rounded-full bg-[#315CFF]/15 text-[#315CFF] text-xs font-semibold">
                  {doc.category}
                </span>
                <h2 className="font-display text-base font-semibold text-[#17212B] truncate">
                  {doc.fileName}
                </h2>
                <p className="text-xs text-slate-600">
                  {doc.caseId} • {doc.status} • Updated {doc.updatedDate}
                </p>
              </div>
              <Link
                href={doc.href}
                className="px-3.5 py-2 rounded border border-slate-200 bg-[#F6F5F0] hover:border-[#315CFF] text-xs font-semibold text-[#17212B] shrink-0 inline-flex items-center justify-center gap-1.5"
              >
                Open <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
