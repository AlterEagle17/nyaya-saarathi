"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Reply } from "lucide-react";
import {
  DEFAULT_CASE_FOLDERS,
  DEFAULT_LEGAL_REQUESTS,
  type PortalCaseFolder,
  type PortalLegalRequest,
  getMergedCaseFolders,
  loadLegalRequests,
} from "@/features/individual/portal-store";

const STAGE_1_STEPS = [
  "1. Request Sent",
  "2. Awaiting Review",
  "3. Under Review",
  "4. Additional Info Requested",
  "5. Accepted",
  "6. Declined",
];

export default function LegalRequestDetailsPage() {
  const params = useParams<{ requestId: string }>();
  const requestId = decodeURIComponent(params.requestId ?? "REQ-2026-0148");

  const [requests, setRequests] = React.useState<PortalLegalRequest[]>(
    DEFAULT_LEGAL_REQUESTS
  );
  const [folders, setFolders] = React.useState<PortalCaseFolder[]>(
    DEFAULT_CASE_FOLDERS
  );

  React.useEffect(() => {
    setRequests(loadLegalRequests());
    setFolders(getMergedCaseFolders());
  }, []);

  const req = React.useMemo(
    () => requests.find((r) => r.id === requestId) ?? requests[0],
    [requests, requestId]
  );

  const folder = React.useMemo(
    () => folders.find((f) => f.id === req?.folderId) ?? folders[0],
    [folders, req?.folderId]
  );

  if (!req) return null;

  const activeStageIndex =
    req.status === "Draft"
      ? 0
      : req.status === "Awaiting Advocate Review"
      ? 1
      : req.status === "Advocate Response Received"
      ? 3
      : req.status === "Active Case"
      ? 4
      : 2;

  const messageHref = req.conversationId
    ? `/individual/messages/${encodeURIComponent(req.conversationId)}`
    : "/individual/messages";
  const docId = folder?.documents[0]?.id ?? "doc-case-001";
  const proofId = folder?.proofs[0]?.id ?? "proof-001-1";

  return (
    <div className="space-y-6 text-ink">
      <div>
        <Link
          href="/individual/requests"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cobalt hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to My Legal Requests</span>
        </Link>
      </div>

      {/* Request Header */}
      <section className="bg-white border border-ink/15 rounded-sm p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-semibold text-ink/60 tabular-nums">
              {req.id}
            </span>
            <span className="px-2.5 py-0.5 rounded-sm bg-cobalt/10 text-cobalt text-xs font-semibold">
              {req.status}
            </span>
          </div>
          <h1 className="font-display font-bold text-xl text-ink">
            {req.caseName}
          </h1>
          <p className="text-xs text-ink/65">
            Submitted {req.submissionDate} • Category: {req.category}
          </p>
        </div>

        <Link
          href={messageHref}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-cobalt text-white text-sm font-semibold hover:bg-cobalt/90 shrink-0"
        >
          <Reply className="h-4 w-4" aria-hidden="true" />
          <span>Respond to Advocate</span>
        </Link>
      </section>

      {/* Stage 1 Advocate Review States */}
      <section className="bg-white border border-ink/15 rounded-sm p-5 sm:p-6 space-y-4">
        <h2 className="font-display font-bold text-sm text-ink">
          Stage 1 Advocate Review Status
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-xs">
          {STAGE_1_STEPS.map((label, idx) => {
            const isPast = idx < activeStageIndex;
            const isCurrent = idx === activeStageIndex;
            return (
              <div
                key={label}
                className={
                  isCurrent
                    ? "p-2.5 rounded-sm bg-cobalt text-white font-semibold"
                    : isPast
                    ? "p-2.5 rounded-sm bg-ivory border border-ink/15 text-ink font-medium"
                    : "p-2.5 rounded-sm bg-white border border-ink/10 text-ink/45"
                }
              >
                {label}
              </div>
            );
          })}
        </div>

        {req.pendingAction ? (
          <div className="p-4 rounded-sm bg-lime/35 border border-ink/15 text-xs text-ink space-y-1">
            <p className="font-semibold">Pending Action from You:</p>
            <p>{req.pendingAction}</p>
          </div>
        ) : null}
      </section>

      {/* Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Associated Case Document & Proofs Shared */}
          <section className="bg-white border border-ink/15 rounded-sm p-5 sm:p-6 space-y-4">
            <h2 className="font-display font-bold text-base text-ink">
              Shared Case Document &amp; Proofs
            </h2>

            <div className="p-3.5 rounded-sm bg-ivory/60 border border-ink/15 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink truncate">
                  {req.docName}
                </p>
                <p className="text-xs text-ink/60">
                  User-Approved Case Document • {req.submissionDate}
                </p>
              </div>
              <Link
                href={`/individual/documents/${encodeURIComponent(
                  req.folderId
                )}/document/${encodeURIComponent(docId)}`}
                className="text-xs font-semibold text-cobalt hover:underline shrink-0"
              >
                Open
              </Link>
            </div>

            {folder?.proofs.slice(0, 1).map((proof) => (
              <div
                key={proof.id}
                className="p-3.5 rounded-sm bg-ivory/60 border border-ink/15 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink truncate">
                    {proof.fileName}
                  </p>
                  <p className="text-xs text-ink/60">
                    Selected Proof • Shared with consent
                  </p>
                </div>
                <Link
                  href={`/individual/documents/${encodeURIComponent(
                    req.folderId
                  )}/proof/${encodeURIComponent(proofId)}`}
                  className="text-xs font-semibold text-cobalt hover:underline shrink-0"
                >
                  View Proof
                </Link>
              </div>
            ))}
          </section>

          {/* Timeline */}
          <section className="bg-white border border-ink/15 rounded-sm p-5 sm:p-6 space-y-4">
            <h2 className="font-display font-bold text-base text-ink">
              Timeline of Events
            </h2>
            <ul className="space-y-3 text-xs border-l-2 border-ink/15 pl-4">
              {req.timeline.map((event, idx) => (
                <li key={idx}>
                  <p className="font-semibold text-ink">
                    {event.date} — {event.title}
                  </p>
                  <p className="text-ink/65">{event.detail}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Advocate Info */}
        <aside className="bg-white border border-ink/15 rounded-sm p-5 sm:p-6 space-y-4 h-fit">
          <h2 className="font-display font-bold text-base text-ink">
            Selected Advocate
          </h2>
          {req.advocateId ? (
            <>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-sm bg-ink text-ivory font-display font-bold flex items-center justify-center shrink-0">
                  {req.advocateName
                    .replace("Adv. ", "")
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <div>
                  <p className="font-display font-bold text-sm text-ink">
                    {req.advocateName}
                  </p>
                  <p className="text-xs text-ink/60">
                    {req.advocateCity} • {req.advocateExp}
                  </p>
                </div>
              </div>
              <p className="text-xs text-ink/75 leading-relaxed">
                Sample advocate profile (demo data; credentials not verified).
              </p>
              <div className="pt-2 border-t border-ink/10 flex flex-col gap-2">
                <Link
                  href={messageHref}
                  className="w-full text-center px-4 py-2 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-cobalt/90"
                >
                  Open Messages
                </Link>
                <Link
                  href={`/individual/find-advocate/${encodeURIComponent(
                    req.advocateId
                  )}`}
                  className="w-full text-center px-4 py-2 rounded-sm border border-ink/15 bg-white text-xs font-medium text-ink hover:border-cobalt"
                >
                  View Advocate Profile
                </Link>
              </div>
            </>
          ) : (
            <div className="space-y-3 text-xs text-ink/70">
              <p>No advocate selected for this draft yet.</p>
              <Link
                href="/individual/find-advocate"
                className="inline-block px-4 py-2 rounded-sm bg-cobalt text-white font-semibold hover:bg-cobalt/90"
              >
                Find an Advocate
              </Link>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
