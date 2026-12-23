"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Eye, Search, SearchX } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { EmptyState } from "@/components/common/EmptyState";
import {
  MOCK_RESOURCES,
  RESOURCE_CATEGORIES,
} from "@/features/resources/mock-data";
import { searchResources } from "@/features/resources/search";

function ResourceSearchContent() {
  const searchParams = useSearchParams();
  const [query, setQuery] = React.useState(searchParams.get("q") ?? "");
  const [category, setCategory] = React.useState(
    searchParams.get("category") ?? "All Categories"
  );
  const [docType, setDocType] = React.useState("All Document Types");
  const [sortBy, setSortBy] = React.useState<"newest" | "title">("newest");

  React.useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
    setCategory(searchParams.get("category") ?? "All Categories");
  }, [searchParams]);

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
  };

  return (
    <div className="py-section-sm">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin lg:px-gutter-xl space-y-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/resources"
            className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant hover:text-light-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Legal Resources</span>
          </Link>
          <Button variant="outline" size="sm" onClick={clearAll}>
            Clear all filters
          </Button>
        </div>

        <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-background dark:text-dark-on-background">
          Search Legal Resources
        </h1>

        <div className="p-gutter-md rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border grid grid-cols-1 md:grid-cols-12 gap-gutter-sm">
          <div className="md:col-span-4 relative">
            <Search
              className="h-4 w-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Consumer, Tenancy, FIR, RERA..."
              aria-label="Search legal resources"
              className="pl-9"
            />
          </div>
          <div className="md:col-span-2">
            <Select
              aria-label="Filter by legal category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {RESOURCE_CATEGORIES.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </Select>
          </div>
          <div className="md:col-span-3">
            <Select
              aria-label="Filter by document type"
              value={docType}
              onChange={(e) => setDocType(e.target.value)}
            >
              <option>All Document Types</option>
              <option>Citizen Handbook (PDF)</option>
              <option>Statutory Digest (PDF)</option>
              <option>Procedural Checklist (PDF)</option>
            </Select>
          </div>
          <div className="md:col-span-3">
            <Select
              aria-label="Sort results"
              value={sortBy}
              onChange={(e) => {
                const value = e.target.value;
                if (value === "newest" || value === "title") setSortBy(value);
              }}
            >
              <option value="newest">Sort: Newest First</option>
              <option value="title">Sort: Title A–Z</option>
            </Select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Showing {filtered.length} matching resources
          </p>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No matching legal resources found"
            description='Try clearing your filters or searching with broader legal terms such as "Consumer", "Tenancy", or "FIR".'
            action={<Button onClick={clearAll}>Clear Filters</Button>}
          />
        ) : (
          <div className="space-y-gutter-md">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="primary">{item.category}</Badge>
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      PDF • {item.fileSize} • Updated {item.updatedAt}
                    </span>
                  </div>
                  <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {item.title}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {item.source} • {item.summary}
                  </p>
                </div>
                <div className="shrink-0">
                  <Link
                    href={`/resources/viewer?doc=${encodeURIComponent(item.id)}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-sm hover:bg-light-secondary transition-colors"
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>View Document</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ResourceSearchPage() {
  return (
    <React.Suspense
      fallback={
        <div className="max-w-7xl mx-auto p-gutter-xl font-body text-body-sm">
          Loading search...
        </div>
      }
    >
      <ResourceSearchContent />
    </React.Suspense>
  );
}
