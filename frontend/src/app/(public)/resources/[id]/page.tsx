import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Eye, Info } from "lucide-react";
import { ResourceDownloadButton } from "@/components/resources/ResourceDownloadButton";
import {
  findResourceById,
  getRelatedResources,
} from "@/features/resources/mock-data";

export default async function ResourceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const resource = findResourceById(id);
  if (!resource) notFound();

  const related = getRelatedResources(resource);

  return (
    <div>
      {/* Header with Breadcrumb */}
      <div className="border-b border-ink/15 px-5 sm:px-8 lg:px-10 py-4 bg-ivory">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs sm:text-sm text-ink/65 min-w-0"
          >
            <Link href="/resources" className="hover:text-cobalt shrink-0 transition-colors">
              Resources
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={`/resources/search?category=${encodeURIComponent(resource.category)}`}
              className="hover:text-cobalt shrink-0 transition-colors"
            >
              {resource.category}
            </Link>
            <span className="hidden sm:inline" aria-hidden="true">
              /
            </span>
            <span className="hidden sm:inline font-medium text-ink truncate">
              {resource.title}
            </span>
          </nav>
          <Link
            href="/resources"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm border border-ink/25 text-ink hover:border-cobalt hover:text-cobalt text-xs font-semibold shrink-0 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Resources</span>
          </Link>
        </div>
      </div>

      <div className="max-w-5xl w-full mx-auto px-5 sm:px-8 py-10 lg:py-14 flex flex-col gap-8">
        {/* Resource Overview Card */}
        <section
          aria-label="Resource Details"
          className="bg-ivory border border-ink/20 rounded-sm p-6 sm:p-10 flex flex-col gap-6"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded-sm bg-lime text-ink text-[11px] font-semibold">
              {resource.category}
            </span>
            <span className="px-2.5 py-0.5 rounded-sm border border-ink/20 text-xs font-medium text-ink/75">
              PDF • {resource.fileSize} • {resource.pages} Pages
            </span>
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.02em] leading-tight text-ink text-balance">
            {resource.title}
          </h1>

          <p className="text-sm sm:text-base text-ink/75 leading-relaxed text-pretty">
            {resource.summary}
          </p>

          {/* Metadata Grid */}
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-5 p-5 rounded-sm bg-ink/5 border border-ink/15">
            <div className="flex flex-col gap-1">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink/60">
                Source / Reference
              </dt>
              <dd className="text-sm font-semibold text-ink">{resource.source}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink/60">
                Publication Date
              </dt>
              <dd className="text-sm font-semibold text-ink">{resource.publishedAt}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink/60">
                Last Updated
              </dt>
              <dd className="text-sm font-semibold text-ink">{resource.updatedAt}</dd>
            </div>
          </dl>

          {/* Unofficial Reference Copy Notice */}
          <div className="p-4 rounded-sm bg-lime/35 border-l-2 border-ink flex items-start gap-3">
            <Info className="h-5 w-5 text-ink shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm leading-relaxed text-ink">
              <strong>Reference Notice:</strong> This is an unofficial educational
              reference copy prepared for general awareness. For official statutory text,
              please refer to the Gazette of India or India Code.
            </p>
          </div>

          {/* Main Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={`/resources/viewer?doc=${encodeURIComponent(resource.id)}`}
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-sm bg-cobalt text-ivory hover:bg-ink text-sm font-semibold transition-colors"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>View Online (PDF)</span>
            </Link>
            <ResourceDownloadButton
              resource={resource}
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-sm border border-ink/25 text-ink hover:border-cobalt hover:text-cobalt text-sm font-semibold transition-colors cursor-pointer"
            />
            <Link
              href={`/resources/unavailable?doc=${encodeURIComponent(resource.id)}`}
              className="text-xs font-semibold text-ink/65 hover:text-cobalt sm:ml-auto transition-colors"
            >
              Preview Unavailable State
            </Link>
          </div>
        </section>

        {/* Related Legal Resources */}
        <section
          aria-label="Related Legal Resources"
          className="bg-ivory border border-ink/20 rounded-sm p-6 sm:p-8 flex flex-col gap-5"
        >
          <h2 className="font-display font-semibold text-xl tracking-[-0.02em] text-ink">
            Related Legal Resources
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/resources/${encodeURIComponent(item.id)}`}
                className="p-4 rounded-sm border border-ink/20 hover:border-cobalt flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex flex-col gap-1">
                  <p className="font-display font-semibold text-sm text-ink">
                    {item.title}
                  </p>
                  <span className="text-xs text-ink/65">
                    {item.category} • PDF • {item.fileSize}
                  </span>
                </div>
                <ExternalLink
                  className="h-4 w-4 text-cobalt shrink-0"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
