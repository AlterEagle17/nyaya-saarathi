import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Eye, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { MOCK_RESOURCES, findResourceById } from "@/features/resources/mock-data";

export default async function ResourceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const resource = findResourceById(id);
  if (!resource) notFound();

  const related = MOCK_RESOURCES.filter((r) => r.id !== resource.id).slice(0, 2);

  return (
    <div className="py-section-sm">
      <div className="max-w-4xl mx-auto px-gutter-md sm:px-page-margin space-y-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/resources"
            className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant hover:text-light-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Resources</span>
          </Link>
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Resources / {resource.category}
          </span>
        </div>

        <article className="p-gutter-xl rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary">{resource.category}</Badge>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              PDF • {resource.fileSize} • {resource.pages} Pages
            </span>
          </div>

          <h1 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
            {resource.title}
          </h1>

          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {resource.summary}
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md py-gutter-md border-y border-light-border dark:border-dark-border font-body text-body-sm">
            <div>
              <dt className="font-label text-label-sm text-light-on-surface-variant">
                Source / Reference
              </dt>
              <dd className="font-medium">{resource.source}</dd>
            </div>
            <div>
              <dt className="font-label text-label-sm text-light-on-surface-variant">
                Publication Date
              </dt>
              <dd className="font-medium">{resource.publishedAt}</dd>
            </div>
            <div>
              <dt className="font-label text-label-sm text-light-on-surface-variant">
                Last Updated
              </dt>
              <dd className="font-medium">{resource.updatedAt}</dd>
            </div>
          </dl>

          <div className="p-gutter-md rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-border dark:border-dark-border flex items-start gap-2.5">
            <Info className="h-4 w-4 text-light-primary dark:text-dark-primary shrink-0 mt-0.5" aria-hidden="true" />
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <strong>Reference Notice:</strong> This is an unofficial educational
              reference copy prepared for general awareness. For official statutory text,
              please refer to the Gazette of India or India Code.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
            <Link
              href={`/resources/viewer?doc=${encodeURIComponent(resource.id)}`}
              className="inline-flex items-center gap-1.5 px-gutter-lg py-2.5 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>View Document (PDF Viewer)</span>
            </Link>
            <Link
              href={`/resources/unavailable?doc=${encodeURIComponent(resource.id)}`}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded border border-light-border dark:border-dark-border font-label text-label-sm text-light-on-surface hover:bg-light-surface-container transition-colors"
            >
              Preview Unavailable State
            </Link>
          </div>
        </article>

        <section className="space-y-gutter-sm">
          <h2 className="font-headline text-title-lg text-light-on-background dark:text-dark-on-background">
            Related Legal Resources
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/resources/viewer?doc=${encodeURIComponent(item.id)}`}
                className="p-gutter-md rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex items-center justify-between gap-2 hover:border-light-primary transition-colors"
              >
                <div>
                  <p className="font-title text-label-lg">{item.title}</p>
                  <p className="font-body text-label-sm text-light-on-surface-variant">
                    {item.category} • PDF • {item.fileSize}
                  </p>
                </div>
                <ExternalLink className="h-4 w-4 text-light-primary shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
