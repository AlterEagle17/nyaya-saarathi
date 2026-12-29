"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Bot, FolderOpen, Info, Search, X } from "lucide-react";
import {
  DEFAULT_CASE_FOLDERS,
  DEMO_ADVOCATES,
  type PortalAdvocate,
  type PortalCaseFolder,
  getApprovedCaseFolders,
  linkRequestToConversation,
  loadLegalRequests,
  saveLegalRequests,
} from "@/features/individual/portal-store";

function FindAdvocateContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramCaseId = searchParams.get("caseId");
  const paramAdvocateId = searchParams.get("advocate");

  const [folders, setFolders] = React.useState<PortalCaseFolder[]>(
    DEFAULT_CASE_FOLDERS
  );
  const [selectedCaseId, setSelectedCaseId] = React.useState("CASE-001");
  const [previewNoDoc, setPreviewNoDoc] = React.useState(false);

  const [search, setSearch] = React.useState("");
  const [locationFilter, setLocationFilter] = React.useState("");
  const [specFilter, setSpecFilter] = React.useState("");
  const [minExp, setMinExp] = React.useState(0);

  const [modalAdvocate, setModalAdvocate] =
    React.useState<PortalAdvocate | null>(null);
  const [consentChecked, setConsentChecked] = React.useState(false);
  const [consentError, setConsentError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const approved = getApprovedCaseFolders();
    setFolders(approved);
    if (paramCaseId && approved.some((f) => f.id === paramCaseId)) {
      setSelectedCaseId(paramCaseId);
    } else if (approved[0]) {
      setSelectedCaseId(approved[0].id);
    }
    if (paramAdvocateId && approved.length > 0) {
      const targetAdv = DEMO_ADVOCATES.find((a) => a.id === paramAdvocateId);
      if (targetAdv) {
        setModalAdvocate(targetAdv);
        setConsentChecked(false);
        setConsentError(null);
      }
    }
  }, [paramCaseId, paramAdvocateId]);

  const selectedFolder = React.useMemo(
    () => folders.find((f) => f.id === selectedCaseId) ?? folders[0],
    [folders, selectedCaseId]
  );

  const filteredAdvocates = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return DEMO_ADVOCATES.filter((adv) => {
      const matchesName =
        !q ||
        adv.name.toLowerCase().includes(q) ||
        adv.practiceAreas.some((p) => p.toLowerCase().includes(q));
      const matchesLoc = !locationFilter || adv.cityFilter === locationFilter;
      const matchesSpec =
        !specFilter ||
        adv.practiceAreas.some((p) =>
          p.toLowerCase().includes(specFilter.toLowerCase())
        );
      const matchesExp = adv.experienceYears >= minExp;
      return matchesName && matchesLoc && matchesSpec && matchesExp;
    });
  }, [search, locationFilter, specFilter, minExp]);

  const handleSubmitRequest = () => {
    if (!consentChecked) {
      setConsentError(
        "Please confirm your explicit consent before submitting your request."
      );
      return;
    }
    if (!modalAdvocate || !selectedFolder || previewNoDoc) return;
    const isFolderApproved = selectedFolder.documents.some(
      (d) =>
        d.status === "User-Approved" || d.status === "User-Approved (Demo)"
    );
    if (!isFolderApproved) {
      setConsentError(
        "You need to approve your Case Document before sending an advocate request."
      );
      return;
    }

    const existing = loadLegalRequests();
    const newId = `REQ-2026-${String(Math.floor(160 + Math.random() * 800))}`;
    const docName =
      selectedFolder.documents[0]?.fileName ?? `${selectedFolder.code}.pdf`;
    const newReq = {
      id: newId,
      caseName: selectedFolder.documents[0]?.title ?? selectedFolder.title,
      category: selectedFolder.category,
      folderId: selectedFolder.id,
      docName,
      submissionDate: "Today",
      status: "Awaiting Advocate Review" as const,
      advocateId: modalAdvocate.id,
      advocateName: modalAdvocate.name,
      advocateCity: modalAdvocate.location,
      advocateExp: `${modalAdvocate.experienceYears} yrs exp.`,
      lastUpdated: "Just now",
      pendingAction: `Demo request for ${selectedFolder.code} recorded for ${modalAdvocate.name}.`,
      conversationId: selectedFolder.conversationId,
      timeline: [
        {
          date: "Today",
          title: "Request Sent (Demo Preview)",
          detail: `Submitted ${selectedFolder.code} (${docName}) with ${selectedFolder.proofs.length} supporting proof(s) to ${modalAdvocate.name}.`,
        },
      ],
    };
    saveLegalRequests([newReq, ...existing]);
    linkRequestToConversation(selectedFolder.conversationId, newId);
    setModalAdvocate(null);
    router.push(`/individual/requests/${encodeURIComponent(newId)}`);
  };

  return (
    <div className="space-y-6 text-ink">
      {/* Approved Case Document Selector */}
      {!previewNoDoc && folders.length > 0 ? (
        <section className="bg-ink text-ivory rounded-sm p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-lime">
                Approved Case Document
              </p>
              <button
                type="button"
                onClick={() => setPreviewNoDoc(true)}
                className="text-[11px] text-ivory/65 hover:text-ivory underline ml-2 cursor-pointer"
              >
                Preview: No Approved Document
              </button>
            </div>
            <h1 className="font-display font-bold text-lg text-ivory">
              Select an Approved Case Document to Share
            </h1>
            <p className="text-xs text-ivory/75">
              Only approved Case Documents with a valid Case ID and My Documents
              folder can be submitted to advocates.
            </p>
            {selectedFolder ? (
              <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
                <span className="px-2 py-0.5 rounded-sm bg-white/10 text-ivory font-semibold">
                  Case ID: {selectedFolder.code}
                </span>
                <span className="px-2 py-0.5 rounded-sm bg-lime text-ink font-semibold">
                  Status: Approved
                </span>
              </div>
            ) : null}
          </div>
          <div className="shrink-0">
            <select
              aria-label="Select approved case document"
              value={selectedCaseId}
              onChange={(e) => setSelectedCaseId(e.target.value)}
              className="px-3.5 py-2.5 rounded-sm bg-white/10 border border-white/20 text-xs font-medium text-ivory focus:outline-none focus:border-lime"
            >
              {folders.map((f) => (
                <option key={f.id} value={f.id} className="text-ink">
                  {f.code} — {f.documents[0]?.title ?? f.title} (Approved)
                </option>
              ))}
            </select>
          </div>
        </section>
      ) : (
        <section className="bg-white border border-ink/20 rounded-sm p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <span className="w-9 h-9 rounded-sm bg-lime text-ink flex items-center justify-center shrink-0">
              <Info className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display font-bold text-base text-ink">
                  You need to approve your Case Document before sending an advocate request.
                </h1>
                {folders.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => setPreviewNoDoc(false)}
                    className="text-xs text-cobalt hover:underline ml-1 cursor-pointer"
                  >
                    Back to Approved View
                  </button>
                ) : null}
              </div>
              <p className="text-xs text-ink/75 mt-1 max-w-2xl leading-relaxed">
                Draft cases and cases pending approval cannot be submitted to
                advocates. Complete your review in the{" "}
                <strong>AI Legal Assistant</strong> or check your approved
                folders in <strong>My Documents</strong>.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              href="/individual/documents"
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-sm border border-ink/15 bg-ivory text-ink text-xs font-semibold hover:border-cobalt"
            >
              <FolderOpen className="h-4 w-4" aria-hidden="true" />
              <span>My Documents</span>
            </Link>
            <Link
              href="/individual/ai/assistant"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-cobalt/90"
            >
              <Bot className="h-4 w-4" aria-hidden="true" />
              <span>AI Legal Assistant</span>
            </Link>
          </div>
        </section>
      )}

      {/* Search & Filters */}
      <div className="bg-white border border-ink/15 rounded-sm p-4 grid grid-cols-1 sm:grid-cols-4 gap-3">
        <div className="relative">
          <Search
            className="h-4 w-4 text-ink/45 absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search advocate by name..."
            aria-label="Search advocate by name"
            className="w-full pl-9 pr-3 py-2 rounded-sm bg-ivory/40 border border-ink/15 text-sm text-ink focus:outline-none focus:border-cobalt"
          />
        </div>
        <select
          aria-label="Filter by location"
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
          className="px-3 py-2 rounded-sm bg-white border border-ink/15 text-xs font-medium text-ink"
        >
          <option value="">Location: All</option>
          <option value="Pune">Pune, Maharashtra</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Bengaluru">Bengaluru</option>
        </select>
        <select
          aria-label="Filter by specialization"
          value={specFilter}
          onChange={(e) => setSpecFilter(e.target.value)}
          className="px-3 py-2 rounded-sm bg-white border border-ink/15 text-xs font-medium text-ink"
        >
          <option value="">Specialization: All</option>
          <option value="Consumer">Consumer Protection</option>
          <option value="Tenancy">Tenancy &amp; Lease Disputes</option>
          <option value="Commercial">Commercial Contracts</option>
          <option value="Property">Property Law</option>
          <option value="Employment">Employment &amp; Labour</option>
        </select>
        <select
          aria-label="Filter by experience"
          value={String(minExp)}
          onChange={(e) => setMinExp(Number(e.target.value))}
          className="px-3 py-2 rounded-sm bg-white border border-ink/15 text-xs font-medium text-ink"
        >
          <option value="0">Experience: Any</option>
          <option value="5">5+ Years</option>
          <option value="10">10+ Years</option>
        </select>
      </div>

      {/* Advocate Cards */}
      {filteredAdvocates.length === 0 ? (
        <div className="bg-white border border-ink/15 rounded-sm p-8 text-center text-xs text-ink/65">
          No sample advocates match your current filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredAdvocates.map((adv) => (
            <article
              key={adv.id}
              className="bg-white border border-ink/15 rounded-sm p-5 sm:p-6 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-sm bg-ink text-ivory font-display font-bold text-sm flex items-center justify-center shrink-0">
                      {adv.initials}
                    </div>
                    <div>
                      <h2 className="font-display font-bold text-base text-ink">
                        {adv.name}
                      </h2>
                      <p className="text-xs text-ink/60">
                        {adv.location} • {adv.experienceYears} Years Experience
                      </p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-sm bg-ivory border border-ink/15 text-[11px] font-medium text-ink/75 shrink-0">
                    Sample Profile (Demo)
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {adv.practiceAreas.map((area) => (
                    <span
                      key={area}
                      className="px-2 py-0.5 rounded-sm bg-ivory border border-ink/10 text-[11px] text-ink/80"
                    >
                      {area}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-ink/75 leading-relaxed">
                  {adv.bio}
                </p>
              </div>

              <div className="pt-3 border-t border-ink/10 flex flex-wrap items-center justify-between gap-2">
                <Link
                  href={`/individual/find-advocate/${encodeURIComponent(
                    adv.id
                  )}`}
                  className="text-xs font-semibold text-cobalt hover:underline"
                >
                  View Profile →
                </Link>
                <button
                  type="button"
                  disabled={previewNoDoc || folders.length === 0}
                  onClick={() => {
                    setModalAdvocate(adv);
                    setConsentChecked(false);
                    setConsentError(null);
                  }}
                  className="px-4 py-2 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-ink disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  Select &amp; Share Case
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Share Consent Modal */}
      {modalAdvocate && selectedFolder ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40"
          role="dialog"
          aria-modal="true"
          aria-labelledby="share-consent-title"
        >
          <div className="w-full max-w-md bg-white border border-ink/15 rounded-sm shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-ink/10 flex items-center justify-between">
              <h2
                id="share-consent-title"
                className="font-display font-bold text-base text-ink"
              >
                Share Case Document with {modalAdvocate.name}
              </h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setModalAdvocate(null)}
                className="text-ink/50 hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-ink/75">
                  Case ID: <strong className="text-cobalt">{selectedFolder.code}</strong>
                </p>
                <span className="px-2 py-0.5 rounded-sm bg-lime text-ink text-[11px] font-semibold">
                  Approved
                </span>
              </div>
              <p className="text-ink/75">
                Selected case:{" "}
                <strong>{selectedFolder.documents[0]?.title ?? selectedFolder.title}</strong>
              </p>
              <div className="p-3 rounded-sm bg-ivory/60 border border-ink/15 space-y-2">
                <p className="font-semibold text-ink">
                  Documents included (Demo):
                </p>
                <p className="text-ink/80">
                  • Approved Case Document:{" "}
                  {selectedFolder.documents[0]?.fileName ?? selectedFolder.title}
                </p>
                {selectedFolder.proofs.map((p) => (
                  <p key={p.id} className="text-ink/75">
                    • Proof: {p.fileName}
                  </p>
                ))}
              </div>

              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentChecked}
                  onChange={(e) => {
                    setConsentChecked(e.target.checked);
                    if (e.target.checked) setConsentError(null);
                  }}
                  className="mt-0.5 w-4 h-4 accent-cobalt"
                />
                <span className="text-ink leading-relaxed">
                  I consent to share this approved Case Document with{" "}
                  <strong>{modalAdvocate.name}</strong> for Stage 1 review
                  (frontend demo preview).
                </span>
              </label>

              {consentError ? (
                <p role="alert" className="text-red-700 font-medium">
                  {consentError}
                </p>
              ) : null}
            </div>
            <div className="px-5 py-3.5 bg-ivory/60 border-t border-ink/10 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setModalAdvocate(null)}
                className="px-4 py-2 rounded-sm border border-ink/15 bg-white text-xs font-medium text-ink"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmitRequest}
                className="px-4 py-2 rounded-sm bg-cobalt text-white text-xs font-semibold hover:bg-cobalt/90 cursor-pointer"
              >
                Send Request (Demo)
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default function FindAdvocatePage() {
  return (
    <React.Suspense fallback={null}>
      <FindAdvocateContent />
    </React.Suspense>
  );
}
