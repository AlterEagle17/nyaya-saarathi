"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Info } from "lucide-react";
import {
  DEMO_ADVOCATES,
  type PortalCaseFolder,
  getApprovedCaseFolders,
} from "@/features/individual/portal-store";

export default function AdvocateProfilePage() {
  const params = useParams<{ advocateId: string }>();
  const advocateId = decodeURIComponent(
    params.advocateId ?? "vikramaditya-nair"
  );
  const [approvedFolders, setApprovedFolders] = React.useState<
    PortalCaseFolder[]
  >([]);

  React.useEffect(() => {
    setApprovedFolders(getApprovedCaseFolders());
  }, []);

  const adv = React.useMemo(
    () => DEMO_ADVOCATES.find((a) => a.id === advocateId),
    [advocateId]
  );

  if (!adv) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 text-ink">
        <div>
          <Link
            href="/individual/find-advocate"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cobalt hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Find an Advocate</span>
          </Link>
        </div>

        <section className="bg-white border border-ink/15 rounded-sm p-6 sm:p-8 space-y-3">
          <h1 className="font-display font-bold text-xl text-ink">
            Advocate Profile Not Found
          </h1>
          <p className="text-sm text-ink/70">
            The requested advocate profile could not be found in the sample
            directory.
          </p>
          <Link
            href="/individual/find-advocate"
            className="inline-flex items-center px-4 py-2 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-cobalt/90"
          >
            Browse Sample Advocates
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 text-ink">
      <div>
        <Link
          href="/individual/find-advocate"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cobalt hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Find an Advocate</span>
        </Link>
      </div>

      <section className="bg-white border border-ink/15 rounded-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 border-b border-ink/10 pb-6">
          <div className="flex items-start gap-4">
            <div className="w-20 h-20 rounded-sm bg-ink text-ivory font-display font-bold text-xl flex items-center justify-center shrink-0">
              {adv.initials}
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display font-bold text-xl sm:text-2xl text-ink">
                  {adv.name}
                </h1>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-ivory border border-ink/15 text-ink text-xs font-semibold">
                  <Info className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
                  <span>Sample Profile (Demo)</span>
                </span>
              </div>
              <p className="text-xs text-ink/65">
                Enrollment: {adv.enrollment} • Experience: {adv.experienceYears}{" "}
                Years
              </p>
              <p className="text-xs text-ink/65">
                Location: {adv.location} • Languages: {adv.languages.join(", ")}
              </p>
            </div>
          </div>

          {approvedFolders.length > 0 ? (
            <Link
              href={`/individual/find-advocate?advocate=${encodeURIComponent(adv.id)}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-cobalt text-white text-sm font-semibold hover:bg-cobalt/90 shrink-0"
            >
              <span>Select Advocate &amp; Share</span>
            </Link>
          ) : (
            <Link
              href="/individual/ai/assistant"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-sm border border-ink/15 bg-ivory text-ink text-xs font-semibold hover:border-cobalt shrink-0"
            >
              <span>Approve Case Document First</span>
            </Link>
          )}
        </div>

        {approvedFolders.length === 0 ? (
          <div className="p-4 rounded-sm bg-ivory/70 border border-ink/15 flex flex-wrap items-center justify-between gap-3 text-xs">
            <p className="text-ink/80">
              You need to approve your Case Document before sending an advocate
              request.
            </p>
            <div className="flex items-center gap-3">
              <Link
                href="/individual/ai/assistant"
                className="font-semibold text-cobalt hover:underline"
              >
                AI Legal Assistant
              </Link>
              <Link
                href="/individual/documents"
                className="font-semibold text-cobalt hover:underline"
              >
                My Documents
              </Link>
            </div>
          </div>
        ) : null}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            <div>
              <h2 className="font-display font-bold text-sm text-ink mb-1.5">
                Professional Introduction
              </h2>
              <p className="text-sm text-ink/80 leading-relaxed">{adv.bio}</p>
            </div>

            <div>
              <h2 className="font-display font-bold text-sm text-ink mb-2">
                Practice Areas
              </h2>
              <div className="flex flex-wrap gap-2">
                {adv.practiceAreas.map((area) => (
                  <span
                    key={area}
                    className="px-2.5 py-1 rounded-sm bg-ivory border border-ink/15 text-xs text-ink"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <aside className="bg-ivory/60 border border-ink/15 rounded-sm p-4 space-y-3 h-fit text-xs">
            <h2 className="font-display font-bold text-sm text-ink">
              Consultation Information
            </h2>
            <p className="text-ink/75">
              <strong>Stage 1 Review:</strong> Reviews your shared Case
              Document before confirming consultation availability.
            </p>
            <p className="text-ink/75">
              <strong>Consultation Modes:</strong> {adv.consultationModes}
            </p>
            <p className="text-ink/75">
              <strong>Typical Response:</strong> {adv.typicalResponse}
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}
