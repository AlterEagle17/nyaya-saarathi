"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, FileText, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  MOCK_RESOURCES,
  RESOURCE_CATEGORIES,
  type LegalResource,
} from "@/features/resources/mock-data";

function ResourceCard({ resource }: { resource: LegalResource }) {
  return (
    <article className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border">
      <div className="space-y-gutter-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="primary">{resource.category}</Badge>
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            PDF • {resource.fileSize}
          </span>
        </div>
        <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
          {resource.title}
        </h3>
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {resource.summary}
        </p>
        <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Source: {resource.source} • Updated {resource.updatedAt}
        </p>
      </div>

      <div className="pt-gutter-xs border-t border-light-border dark:border-dark-border flex items-center justify-between">
        <Link
          href={`/resources/viewer?doc=${encodeURIComponent(resource.id)}`}
          className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline"
        >
          <Eye className="h-4 w-4" aria-hidden="true" />
          <span>View Document</span>
        </Link>
        <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {resource.pages} pages
        </span>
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
    <div className="py-section-sm lg:py-section-lg">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin lg:px-gutter-xl space-y-gutter-xl">
        <div className="space-y-gutter-md max-w-3xl">
          <span className="w-12 h-0.5 bg-accent rounded-full block" aria-hidden="true" />
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background dark:text-dark-on-background">
            Legal Resources &amp; Knowledge Centre
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Read Indian legal guides, statutory reference summaries, and procedural
            handbooks directly online or download PDF copies from the viewer.
          </p>

          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-gutter-sm pt-gutter-xs">
            <div className="relative flex-1">
              <Search
                className="h-4 w-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search legal guides, acts, or procedures..."
                aria-label="Search legal resources"
                className="pl-9"
              />
            </div>
            <Button type="submit">Search Library</Button>
          </form>
        </div>

        {/* Browse by Category */}
        <section className="space-y-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
              Browse by Legal Category
            </h2>
            <Link
              href="/resources/search"
              className="font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline"
            >
              Advanced Search &amp; Filters
            </Link>
          </div>

          <div className="flex flex-wrap gap-gutter-sm">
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
                      ? "px-3 py-1.5 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-sm cursor-pointer"
                      : "px-3 py-1.5 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface hover:border-light-primary font-label text-label-sm transition-colors cursor-pointer"
                  }
                >
                  {category}
                </button>
              );
            })}
          </div>
        </section>

        {/* Featured */}
        {featured.length > 0 ? (
          <section className="space-y-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
              Featured Legal Documents
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
              {featured.map((item) => (
                <ResourceCard key={item.id} resource={item} />
              ))}
            </div>
          </section>
        ) : null}

        {/* Recent & Popular */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
          {recent.length > 0 ? (
            <section className="space-y-gutter-md">
              <h2 className="font-headline text-title-lg text-light-on-background dark:text-dark-on-background">
                Recently Added Resources
              </h2>
              <div className="space-y-gutter-md">
                {recent.map((item) => (
                  <ResourceCard key={item.id} resource={item} />
                ))}
              </div>
            </section>
          ) : null}

          {popular.length > 0 ? (
            <section className="space-y-gutter-md">
              <h2 className="font-headline text-title-lg text-light-on-background dark:text-dark-on-background">
                Popular Resources
              </h2>
              <div className="space-y-gutter-md">
                {popular.map((item) => (
                  <ResourceCard key={item.id} resource={item} />
                ))}
              </div>
            </section>
          ) : null}
        </div>

        {filtered.length === 0 ? (
          <div className="p-gutter-xl rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-center space-y-2">
            <FileText className="h-6 w-6 mx-auto text-light-primary dark:text-dark-primary" aria-hidden="true" />
            <p className="font-title text-title-md">
              No sample documents in this category yet
            </p>
            <Button variant="outline" onClick={() => setSelectedCategory("All Categories")}>
              Show All Categories
            </Button>
          </div>
        ) : null}

        <div className="p-gutter-md rounded-md bg-light-surface-container dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Nyaya Saarathi Legal Knowledge Library • Sample educational reference materials.
          </p>
          <Link
            href="/resources/viewer?doc=consumer-protection-handbook"
            className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
          >
            Open Sample PDF Viewer →
          </Link>
        </div>
      </div>
    </div>
  );
}
