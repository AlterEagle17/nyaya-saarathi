"use client";

import * as React from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import {
  DEFAULT_LEGAL_REQUESTS,
  type PortalLegalRequest,
  loadLegalRequests,
} from "@/features/individual/portal-store";

const FILTER_TABS = [
  { label: "All Requests", value: "all" },
  { label: "Draft", value: "Draft" },
  { label: "Submitted", value: "Submitted" },
  { label: "Awaiting Advocate Review", value: "Awaiting Advocate Review" },
  { label: "Advocate Response Received", value: "Advocate Response Received" },
  { label: "Consultation", value: "Consultation" },
  { label: "Engagement", value: "Engagement" },
  { label: "Active Case", value: "Active Case" },
] as const;

function getStatusBadgeClass(status: PortalLegalRequest["status"]): string {
  switch (status) {
    case "Active Case":
      return "bg-ink text-ivory";
    case "Advocate Response Received":
      return "bg-cobalt/10 text-cobalt";
    case "Awaiting Advocate Review":
      return "bg-lime text-ink";
    default:
      return "bg-ivory border border-ink/15 text-ink";
  }
}

export default function IndividualRequestsPage() {
  const [requests, setRequests] = React.useState<PortalLegalRequest[]>(
    DEFAULT_LEGAL_REQUESTS
  );
  const [query, setQuery] = React.useState("");
  const [activeFilter, setActiveFilter] = React.useState("all");

  React.useEffect(() => {
    setRequests(loadLegalRequests());
  }, []);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return requests.filter((req) => {
      const matchesStatus =
        activeFilter === "all" || req.status === activeFilter;
      const matchesQuery =
        !q ||
        req.id.toLowerCase().includes(q) ||
        req.caseName.toLowerCase().includes(q) ||
        req.advocateName.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [requests, query, activeFilter]);

  return (
    <div className="space-y-6 text-ink">
      {/* Filter Tabs & Search */}
      <div className="bg-white border border-ink/15 rounded-sm p-4 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search
              className="h-4 w-4 text-ink/45 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by Request ID, case name, or advocate..."
              aria-label="Search legal requests"
              className="w-full pl-9 pr-3 py-2 rounded-sm bg-ivory/40 border border-ink/15 text-sm text-ink focus:outline-none focus:border-cobalt focus:bg-white"
            />
          </div>
          <Link
            href="/individual/ai/assistant"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-cobalt/90 shrink-0"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New Legal Request</span>
          </Link>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FILTER_TABS.map((tab) => {
            const isSelected = activeFilter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setActiveFilter(tab.value)}
                className={
                  isSelected
                    ? "px-3 py-1.5 rounded-sm bg-ink text-ivory text-xs font-semibold cursor-pointer"
                    : "px-3 py-1.5 rounded-sm bg-ivory text-ink/75 text-xs font-medium hover:text-ink cursor-pointer"
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Requests Table */}
      <div className="bg-white border border-ink/15 rounded-sm overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-8 text-center space-y-2">
            <p className="font-display font-semibold text-sm text-ink">
              No matching legal requests found
            </p>
            <p className="text-xs text-ink/60">
              Adjust your search or status filter, or start a new legal request.
            </p>
          </div>
        ) : (
          <>
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-ink/10 bg-ivory/60 text-[11px] font-semibold uppercase tracking-wider text-ink/55">
                    <th className="py-3 pl-6 pr-3">Request ID</th>
                    <th className="py-3 px-3">Case Name</th>
                    <th className="py-3 px-3">Submission Date</th>
                    <th className="py-3 px-3">Current Status</th>
                    <th className="py-3 px-3">Selected Advocate</th>
                    <th className="py-3 px-3">Last Updated</th>
                    <th className="py-3 pl-3 pr-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10 text-sm">
                  {filtered.map((req) => (
                    <tr key={req.id} className="hover:bg-ivory/40">
                      <td className="py-3.5 pl-6 pr-3 font-medium tabular-nums">
                        {req.id}
                      </td>
                      <td className="py-3.5 px-3 font-medium">
                        {req.caseName}
                      </td>
                      <td className="py-3.5 px-3 text-ink/65">
                        {req.submissionDate}
                      </td>
                      <td className="py-3.5 px-3">
                        <span
                          className={`px-2 py-0.5 rounded-sm text-xs font-medium ${getStatusBadgeClass(
                            req.status
                          )}`}
                        >
                          {req.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-ink/80">
                        {req.advocateName}
                      </td>
                      <td className="py-3.5 px-3 text-ink/65">
                        {req.lastUpdated}
                      </td>
                      <td className="py-3.5 pl-3 pr-6 text-right">
                        <Link
                          href={`/individual/requests/${encodeURIComponent(
                            req.id
                          )}`}
                          className="text-xs font-semibold text-cobalt hover:underline"
                        >
                          View Details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="md:hidden divide-y divide-ink/10">
              {filtered.map((req) => (
                <div key={req.id} className="p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="tabular-nums text-ink/60">{req.id}</span>
                    <span
                      className={`px-2 py-0.5 rounded-sm font-medium ${getStatusBadgeClass(
                        req.status
                      )}`}
                    >
                      {req.status}
                    </span>
                  </div>
                  <p className="font-display font-semibold text-sm text-ink">
                    {req.caseName}
                  </p>
                  <p className="text-xs text-ink/65">
                    {req.advocateName} • Updated {req.lastUpdated}
                  </p>
                  <Link
                    href={`/individual/requests/${encodeURIComponent(req.id)}`}
                    className="inline-block text-xs font-semibold text-cobalt hover:underline"
                  >
                    View Details
                  </Link>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
