import type { LegalResource } from "@/features/resources/mock-data";

export interface ResourceSearchOptions {
  query?: string;
  category?: string;
  docType?: string;
  sortBy?: "newest" | "title";
}

export function searchResources(
  resources: readonly LegalResource[],
  { query = "", category = "", docType = "", sortBy = "newest" }: ResourceSearchOptions = {}
): LegalResource[] {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const results = resources.filter((resource) => {
    const matchesQuery =
      !normalizedQuery ||
      [
        resource.title,
        resource.category,
        resource.summary,
        resource.source,
      ].some((value) => value.toLocaleLowerCase().includes(normalizedQuery));
    const matchesCategory =
      !category || category === "All Categories" || resource.category === category;
    const matchesType =
      !docType || docType === "All Document Types" || resource.docType === docType;

    return matchesQuery && matchesCategory && matchesType;
  });

  if (sortBy === "title") {
    return results.sort((left, right) => left.title.localeCompare(right.title));
  }

  return results.sort((left, right) => {
    const leftDate = Date.parse(left.publishedAt);
    const rightDate = Date.parse(right.publishedAt);

    if (Number.isNaN(leftDate) || Number.isNaN(rightDate)) {
      return left.title.localeCompare(right.title);
    }

    return rightDate - leftDate || left.title.localeCompare(right.title);
  });
}
