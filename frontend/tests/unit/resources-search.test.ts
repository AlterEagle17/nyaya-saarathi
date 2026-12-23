import { describe, expect, it } from "vitest";
import { findResourceById, MOCK_RESOURCES } from "@/features/resources/mock-data";
import { searchResources } from "@/features/resources/search";

describe("searchResources", () => {
  it("matches the query against resource titles and summaries without case sensitivity", () => {
    const results = searchResources(MOCK_RESOURCES, { query: "ZERO fir" });

    expect(results.map((resource) => resource.id)).toEqual(["fir-filing-procedure"]);
  });

  describe("findResourceById", () => {
    it("returns undefined for missing resource IDs", () => {
      expect(findResourceById("missing-resource")).toBeUndefined();
      expect(findResourceById(null)).toBeUndefined();
    });
  });

  it("applies category and document type filters together", () => {
    const results = searchResources(MOCK_RESOURCES, {
      category: "Consumer Rights",
      docType: "Citizen Handbook (PDF)",
    });

    expect(results.map((resource) => resource.id)).toEqual([
      "consumer-protection-handbook",
    ]);
  });

  it("orders the results by title when requested", () => {
    const results = searchResources(MOCK_RESOURCES, { sortBy: "title" });

    expect(results.map((resource) => resource.title)).toEqual(
      [...MOCK_RESOURCES]
        .map((resource) => resource.title)
        .sort((left, right) => left.localeCompare(right))
    );
  });
});
