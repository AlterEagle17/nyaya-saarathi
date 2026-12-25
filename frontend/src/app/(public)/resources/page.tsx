"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, FileText, Search } from "lucide-react";
import { ResourceDownloadButton } from "@/components/resources/ResourceDownloadButton";
import {
  MOCK_RESOURCES,
  RESOURCE_CATEGORIES,
  type LegalResource,
} from "@/features/resources/mock-data";

function FeaturedResourceCard({ resource }: { resource: LegalResource }) {
  return (
    <article className="bg-ivory border border-ink/20 rounded-sm p-6 flex flex-col justify-between gap-6 h-full">
      <div className="flex flex-col gap-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="px-2.5 py-0.5 rounded-sm bg-lime text-ink text-[11px] font-semibold">
            {resource.category}
          </span>
          <span className="text-xs font-medium text-ink/60">
            PDF • {resource.fileSize}
          </span>
        </div>
        <Link
          href={`/resources/${encodeURIComponent(resource.id)}`}
          className="font-display font-semibold text-lg leading-snug text-ink hover:text-cobalt transition-colors"
        >
          {resource.title}
        </Link>
        <p className="text-sm text-ink/75 leading-relaxed">{resource.summary}</p>
        <p className="text-xs text-ink/60">
          Source: {resource.source} • Updated {resource.updatedAt}
        </p>
      </div>

      <div className="pt-4 border-t border-ink/15 grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5">
        <Link
          href={`/resources/${encodeURIComponent(resource.id)}`}
          className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-sm bg-cobalt text-ivory hover:bg-ink text-xs font-semibold transition-colors"
        >
          <Eye className="h-4 w-4" aria-hidden="true" />
          <span>View Document</span>
        </Link>
        <ResourceDownloadButton
          resource={resource}
          className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-sm border border-ink/25 text-ink hover:border-cobalt hover:text-cobalt text-xs font-semibold transition-colors cursor-pointer"
        />
      </div>
    </article>
  );
}

function CompactResourceCard({ resource }: { resource: LegalResource }) {
  return (
    <article className="p-6 rounded-sm border border-ink/20 bg-ivory flex flex-col justify-between gap-5">
      <div className="flex flex-col gap-1.5">
        <Link
          href={`/resources/${encodeURIComponent(resource.id)}`}
          className="font-display font-semibold text-base text-ink hover:text-cobalt transition-colors"
        >
          {resource.title}
        </Link>
        <p className="text-xs sm:text-sm text-ink/70">
          {resource.category} • PDF • {resource.fileSize} • Updated {resource.updatedAt}
        </p>
      </div>
      <div className="pt-4 border-t border-ink/15 grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5">
        <Link
          href={`/resources/${encodeURIComponent(resource.id)}`}
          className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-sm bg-cobalt text-ivory hover:bg-ink text-xs font-semibold transition-colors"
        >
          <Eye className="h-4 w-4" aria-hidden="true" />
          <span>View Document</span>
        </Link>
        <ResourceDownloadButton
          resource={resource}
          className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-sm border border-ink/25 text-ink hover:border-cobalt hover:text-cobalt text-xs font-semibold transition-colors cursor-pointer"
        />
      </div>
    </article>
  );
}

export default function ResourcesPage() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = React.useState<string>("All Categories");
  const [query, setQuery] = React.useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (selectedCategory !== "All Categories") params.set("category", selectedCategory);
    router.push(`/resources/search${params.toString() ? `?${params.toString()}` : ""}`);
  };

  const filtered =
    selectedCategory === "All Categories"
      ? MOCK_RESOURCES
      : MOCK_RESOURCES.filter((r) => r.category === selectedCategory);

  const featured = filtered.filter((r) => r.section === "featured");
  const recent = filtered.filter((r) => r.section === "recent");
  const popular = filtered.filter((r) => r.section === "popular");

  return (
    <div>
      {/* Hero */}
      <section className="pt-14 pb-14 lg:pt-20 lg:pb-16 border-b border-ink/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-lime text-ink w-fit">
            <span className="w-1.5 h-1.5 rounded-sm bg-ink shrink-0" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.1em]">
              Public Knowledge Library
            </span>
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[52px] leading-[1.06] tracking-[-0.03em] text-ink text-balance max-w-4xl">
            Legal Resources &amp; Knowledge Centre
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-ink/75 max-w-2xl text-pretty">
            Read Indian legal guides, statutory reference summaries, and procedural
            handbooks directly online or download PDF copies.
          </p>

          <form
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row gap-3 max-w-3xl pt-1"
          >
            <div className="relative flex-1">
              <Search
                className="h-4 w-4 text-ink/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Acts, legal guides, procedures, or categories..."
                aria-label="Search legal resources"
                className="w-full h-12 pl-11 pr-4 rounded-sm bg-ivory border border-ink/25 text-sm text-ink placeholder:text-ink/50 focus:border-cobalt focus:ring-1 focus:ring-cobalt focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="h-12 px-7 rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-ink transition-colors shrink-0 cursor-pointer"
            >
              Search Library
            </button>
          </form>
        </div>
      </section>

      {/* Browse by Legal Category */}
      <section aria-label="Browse by Legal Category" className="py-10 border-b border-ink/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display font-semibold text-xl sm:text-2xl tracking-[-0.02em] text-ink">
              Browse by Legal Category
            </h2>
            <Link
              href={
                selectedCategory !== "All Categories"
                  ? `/resources/search?category=${encodeURIComponent(selectedCategory)}`
                  : "/resources/search"
              }
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt hover:underline"
            >
              <span>Advanced Search &amp; Filters</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2">
            {RESOURCE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={
                    active
                      ? "px-3.5 py-2 rounded-sm bg-ink text-ivory text-xs font-semibold border border-ink transition-colors cursor-pointer"
                      : "px-3.5 py-2 rounded-sm bg-ivory text-ink text-xs font-medium border border-ink/20 hover:border-cobalt transition-colors cursor-pointer"
                  }
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Legal Documents */}
      {featured.length > 0 ? (
        <section
          aria-label="Featured Legal Documents"
          className="py-14 lg:py-16 border-b border-ink/15"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-8">
            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cobalt">
                Curated Guides
              </span>
              <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.02em] text-ink">
                Featured Legal Documents
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {featured.map((item) => (
                <FeaturedResourceCard key={item.id} resource={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Recently Added & Popular Resources */}
      {recent.length > 0 || popular.length > 0 ? (
        <section
          aria-label="Recently Added and Popular Resources"
          className="py-14 lg:py-16 border-b border-ink/15"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            {recent.length > 0 ? (
              <div className="flex flex-col gap-5">
                <h2 className="font-display font-semibold text-2xl tracking-[-0.02em] text-ink">
                  Recently Added Resources
                </h2>
                <div className="flex flex-col gap-4">
                  {recent.map((item) => (
                    <CompactResourceCard key={item.id} resource={item} />
                  ))}
                </div>
              </div>
            ) : null}

            {popular.length > 0 ? (
              <div className="flex flex-col gap-5">
                <h2 className="font-display font-semibold text-2xl tracking-[-0.02em] text-ink">
                  Popular Resources
                </h2>
                <div className="flex flex-col gap-4">
                  {popular.map((item) => (
                    <CompactResourceCard key={item.id} resource={item} />
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* Empty Category State */}
      {filtered.length === 0 ? (
        <section className="py-14 lg:py-16">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="p-10 rounded-sm bg-ivory border border-ink/20 text-center flex flex-col items-center gap-4">
              <span className="w-12 h-12 rounded-sm bg-ink text-ivory flex items-center justify-center">
                <FileText className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="font-display font-semibold text-xl text-ink">
                No documents in &ldquo;{selectedCategory}&rdquo; yet
              </h2>
              <p className="text-sm text-ink/75 max-w-md">
                Explore other categories or use the search library to find relevant
                educational legal guides.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCategory("All Categories")}
                  className="h-10 px-5 rounded-sm bg-cobalt text-ivory hover:bg-ink text-xs font-semibold transition-colors cursor-pointer"
                >
                  Show All Categories
                </button>
                <Link
                  href={`/resources/search?category=${encodeURIComponent(selectedCategory)}`}
                  className="inline-flex items-center justify-center h-10 px-5 rounded-sm border border-ink/25 hover:border-cobalt hover:text-cobalt text-xs font-semibold transition-colors"
                >
                  Search in Category
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
