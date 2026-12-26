"use client";

import * as React from "react";
import Link from "next/link";
import { Eye, Folder, Search } from "lucide-react";
import {
  DEFAULT_CASE_FOLDERS,
  type PortalCaseFolder,
  getMergedCaseFolders,
} from "@/features/individual/portal-store";

export default function IndividualDocumentsPage() {
  const [folders, setFolders] = React.useState<PortalCaseFolder[]>(
    DEFAULT_CASE_FOLDERS
  );
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("all");
  const [sortBy, setSortBy] = React.useState<"updated" | "code">("updated");

  React.useEffect(() => {
    setFolders(getMergedCaseFolders());
  }, []);

  const categories = React.useMemo(() => {
    const set = new Set(folders.map((f) => f.category));
    return Array.from(set);
  }, [folders]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = folders.filter((f) => {
      const matchesCategory = category === "all" || f.category === category;
      const matchesQuery =
        !q ||
        f.code.toLowerCase().includes(q) ||
        f.title.toLowerCase().includes(q) ||
        f.documents.some((d) => d.fileName.toLowerCase().includes(q)) ||
        f.proofs.some((p) => p.fileName.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
    if (sortBy === "code") {
      return [...list].sort((a, b) => a.code.localeCompare(b.code));
    }
    return list;
  }, [folders, query, category, sortBy]);

  const recentUploads = React.useMemo(
    () =>
      folders
        .flatMap((f) =>
          f.proofs.map((p) => ({
            ...p,
            folderCode: f.code,
          }))
        )
        .slice(0, 4),
    [folders]
  );

  return (
    <div className="space-y-6 text-ink">
      {/* Search, Filter, Sort & View-Only Badge */}
      <div className="bg-white border border-ink/15 rounded-sm p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search
              className="h-4 w-4 text-ink/45 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cases or documents..."
              aria-label="Search cases or documents"
              className="w-full pl-9 pr-3 py-2 rounded-sm bg-ivory/40 border border-ink/15 text-sm text-ink focus:outline-none focus:border-cobalt focus:bg-white"
            />
          </div>

          <select
            aria-label="Filter by case category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 rounded-sm bg-white border border-ink/15 text-xs font-medium text-ink"
          >
            <option value="all">All Cases</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            aria-label="Sort case folders"
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value === "code" ? "code" : "updated")
            }
            className="px-3 py-2 rounded-sm bg-white border border-ink/15 text-xs font-medium text-ink"
          >
            <option value="updated">Sort: Last Updated</option>
            <option value="code">Sort: Case ID</option>
          </select>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-ivory border border-ink/15 text-xs font-medium text-ink/75 shrink-0">
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>View-Only Repository</span>
        </span>
      </div>

      {/* Case Folders Grid */}
      <section aria-label="Case Folders" className="space-y-3">
        <div className="flex items-center justify-between">
          <h1 className="font-display font-bold text-base text-ink">
            Case Folders
          </h1>
          <span className="text-xs text-ink/55">
            Illustrative Demo Data ({filtered.length} folder
            {filtered.length === 1 ? "" : "s"})
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white border border-ink/15 rounded-sm p-8 text-center space-y-2">
            <p className="font-display font-semibold text-sm text-ink">
              No matching case folders found
            </p>
            <p className="text-xs text-ink/60">
              Try clearing your search query or selecting All Cases.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((folder, idx) => (
              <Link
                key={folder.id}
                href={`/individual/documents/${encodeURIComponent(folder.id)}`}
                className="group bg-white border border-ink/15 rounded-sm p-5 hover:border-cobalt transition-colors space-y-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-ink/55 tabular-nums">
                      {folder.code}
                    </p>
                    <h2 className="font-display font-bold text-base text-ink group-hover:text-cobalt mt-0.5 truncate">
                      {folder.title}
                    </h2>
                  </div>
                  <Folder
                    className={`h-5 w-5 shrink-0 ${
                      idx === 0
                        ? "text-cobalt"
                        : "text-ink/60 group-hover:text-cobalt"
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-sm bg-ivory/70 border border-ink/10">
                    <p className="text-ink/55">Case Documents</p>
                    <p className="font-semibold text-ink mt-0.5">
                      {folder.documents.length} Final Approved
                    </p>
                  </div>
                  <div className="p-2.5 rounded-sm bg-ivory/70 border border-ink/10">
                    <p className="text-ink/55">Proofs</p>
                    <p className="font-semibold text-ink mt-0.5">
                      {folder.proofs.length} File
                      {folder.proofs.length === 1 ? "" : "s"}
                    </p>
                  </div>
                </div>

                <p className="text-[11px] text-ink/55">
                  Last updated: {folder.lastUpdated}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Recent Uploads */}
      <section className="bg-white border border-ink/15 rounded-sm p-5 space-y-3">
        <h2 className="font-display font-bold text-base text-ink">
          Recent Uploads
        </h2>
        <div className="divide-y divide-ink/10 text-sm">
          {recentUploads.map((proof) => (
            <div
              key={proof.id}
              className="py-3 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="font-medium text-ink truncate">
                  {proof.fileName}
                </p>
                <p className="text-xs text-ink/60">
                  {proof.folderCode} • Proofs Folder • {proof.uploadedDate}
                </p>
              </div>
              <Link
                href={`/individual/documents/${encodeURIComponent(
                  proof.folderId
                )}/proof/${encodeURIComponent(proof.id)}`}
                className="text-xs font-semibold text-cobalt hover:underline shrink-0"
              >
                Open Proofs
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
