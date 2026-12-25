"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Eye, Search, SearchX } from "lucide-react";
import {
  MOCK_RESOURCES,
  RESOURCE_CATEGORIES,
} from "@/features/resources/mock-data";
import { searchResources } from "@/features/resources/search";

function ResourceSearchContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [query, setQuery] = React.useState(searchParams.get("q") ?? "");
  const [category, setCategory] = React.useState(
    searchParams.get("category") ?? "All Categories"
  );
  const [docType, setDocType] = React.useState(
    searchParams.get("type") ?? "All Document Types"
  );
  const [sortBy, setSortBy] = React.useState<"newest" | "title">(
    searchParams.get("sort") === "title" ? "title" : "newest"
  );

  React.useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
    setCategory(searchParams.get("category") ?? "All Categories");
    setDocType(searchParams.get("type") ?? "All Document Types");
    setSortBy(searchParams.get("sort") === "title" ? "title" : "newest");
  }, [searchParams]);

  const syncUrl = React.useCallback(
    (next: {
      q: string;
      category: string;
      type: string;
      sort: "newest" | "title";
    }) => {
      const params = new URLSearchParams();
      if (next.q.trim()) params.set("q", next.q.trim());
      if (next.category !== "All Categories") params.set("category", next.category);
      if (next.type !== "All Document Types") params.set("type", next.type);
      if (next.sort !== "newest") params.set("sort", next.sort);
      const qs = params.toString();
      router.replace(`/resources/search${qs ? `?${qs}` : ""}`, { scroll: false });
    },
    [router]
  );

  const filtered = React.useMemo(() => {
    return searchResources(MOCK_RESOURCES, {
      query,
      category,
      docType,
      sortBy,
    });
  }, [query, category, docType, sortBy]);

  const clearAll = () => {
    setQuery("");
    setCategory("All Categories");
    setDocType("All Document Types");
    setSortBy("newest");
    router.replace("/resources/search", { scroll: false });
  };

  return (
    <div className="py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-8">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-ink/15">
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-cobalt transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Legal Resources</span>
          </Link>
          <Link
            href="/"
            className="text-xs sm:text-sm font-medium text-ink/70 hover:text-cobalt transition-colors"
          >
            Back to Home
          </Link>
        </div>

        {/* Search & Filter Panel */}
        <section
          aria-label="Search and Filters"
          className="bg-ivory border border-ink/20 rounded-sm p-6 sm:p-8 flex flex-col gap-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-ink/15">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cobalt">
                Library Search
              </span>
              <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-ink">
                Search Legal Resources
              </h1>
            </div>
            <button
              type="button"
              onClick={clearAll}
              className="self-start sm:self-auto text-xs font-semibold text-cobalt hover:underline cursor-pointer"
            >
              Clear all filters
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
            <div className="md:col-span-4 relative">
              <Search
                className="h-4 w-4 text-ink/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  const nextQ = e.target.value;
                  setQuery(nextQ);
                  syncUrl({ q: nextQ, category, type: docType, sort: sortBy });
                }}
                placeholder="Search document name or keyword..."
                aria-label="Search document name or keyword"
                className="w-full h-11 pl-10 pr-3.5 rounded-sm border border-ink/25 bg-ivory text-sm text-ink placeholder:text-ink/50 focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <select
                aria-label="Filter by legal category"
                value={category}
                onChange={(e) => {
                  const nextCat = e.target.value;
                  setCategory(nextCat);
                  syncUrl({ q: query, category: nextCat, type: docType, sort: sortBy });
                }}
                className="w-full h-11 rounded-sm border border-ink/25 bg-ivory px-3.5 text-sm text-ink focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none"
              >
                {RESOURCE_CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                aria-label="Filter by document type"
                value={docType}
                onChange={(e) => {
                  const nextType = e.target.value;
                  setDocType(nextType);
                  syncUrl({ q: query, category, type: nextType, sort: sortBy });
                }}
                className="w-full h-11 rounded-sm border border-ink/25 bg-ivory px-3.5 text-sm text-ink focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none"
              >
                <option value="All Document Types">All Document Types</option>
                <option value="Citizen Handbook (PDF)">Citizen Handbook (PDF)</option>
                <option value="Statutory Digest (PDF)">Statutory Digest (PDF)</option>
                <option value="Procedural Checklist (PDF)">
                  Procedural Checklist (PDF)
                </option>
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Sort results"
                value={sortBy}
                onChange={(e) => {
                  const nextSort = e.target.value === "title" ? "title" : "newest";
                  setSortBy(nextSort);
                  syncUrl({ q: query, category, type: docType, sort: nextSort });
                }}
                className="w-full h-11 rounded-sm border border-ink/25 bg-ivory px-3.5 text-sm text-ink focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none"
              >
                <option value="newest">Sort: Newest First</option>
                <option value="title">Sort: Title A–Z</option>
              </select>
            </div>
          </div>
        </section>

        {/* Results Count */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p role="status" className="text-xs sm:text-sm font-medium text-ink/70">
            Showing {filtered.length} matching{" "}
            {filtered.length === 1 ? "resource" : "resources"}
          </p>
        </div>

        {/* Results List or Empty State */}
        {filtered.length === 0 ? (
          <section
            aria-label="No Results"
            className="bg-ivory border border-ink/20 rounded-sm p-10 sm:p-14 text-center flex flex-col items-center gap-4"
          >
            <span className="w-12 h-12 rounded-sm bg-ink text-ivory flex items-center justify-center">
              <SearchX className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="font-display font-semibold text-xl text-ink">
              No matching legal resources found
            </h2>
            <p className="text-sm text-ink/75 max-w-md">
              Try clearing your filters or searching with broader legal terms such as
              &ldquo;Consumer&rdquo;, &ldquo;Tenancy&rdquo;, or &ldquo;FIR&rdquo;.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-1 h-10 px-5 rounded-sm bg-cobalt text-ivory hover:bg-ink text-xs font-semibold transition-colors cursor-pointer"
            >
              Clear Filters
            </button>
          </section>
        ) : (
          <section aria-label="Matching Resources" className="flex flex-col gap-4">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="bg-ivory border border-ink/20 rounded-sm p-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-2.5 py-0.5 rounded-sm bg-lime text-ink text-[11px] font-semibold">
                      {item.category}
                    </span>
                    <span className="text-xs font-medium text-ink/60">
                      PDF • {item.fileSize} • Updated {item.updatedAt}
                    </span>
                  </div>
                  <Link
                    href={`/resources/${encodeURIComponent(item.id)}`}
                    className="font-display font-semibold text-lg text-ink hover:text-cobalt transition-colors"
                  >
                    {item.title}
                  </Link>
                  <p className="text-sm text-ink/75">
                    Source: {item.source} • {item.summary}
                  </p>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <Link
                    href={`/resources/viewer?doc=${encodeURIComponent(item.id)}`}
                    className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-sm bg-cobalt text-ivory hover:bg-ink text-xs font-semibold transition-colors"
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>View Online</span>
                  </Link>
                  <Link
                    href={`/resources/${encodeURIComponent(item.id)}`}
                    className="inline-flex items-center justify-center h-10 px-4 rounded-sm border border-ink/25 text-ink hover:border-cobalt hover:text-cobalt text-xs font-semibold transition-colors"
                  >
                    Details
                  </Link>
                </div>
              </article>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}

export default function ResourceSearchPage() {
  return (
    <React.Suspense
      fallback={
        <div className="max-w-7xl mx-auto p-10 text-sm text-ink/75">
          Loading search...
        </div>
      }
    >
      <ResourceSearchContent />
    </React.Suspense>
  );
}
