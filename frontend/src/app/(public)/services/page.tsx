import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  FileText,
  Upload,
  UserSearch,
} from "lucide-react";
import { ServicesTopicSelector } from "@/components/services/ServicesTopicSelector";

const ECOSYSTEM_STAGES = [
  {
    number: "01",
    title: "Information & Guides",
    description: "AI Legal Information Assistant & curated educational handbooks",
    badgeClass: "bg-lime text-ink",
  },
  {
    number: "02",
    title: "Advocate Connection",
    description: "Structured Legal Request Submission for timely advocate review",
    badgeClass: "bg-cobalt text-ivory",
  },
  {
    number: "03",
    title: "Matter Management",
    description: "Case records, timelines, and authenticated document sharing",
    badgeClass: "bg-ivory/15 text-ivory",
  },
];

export default function ServicesPage() {
  return (
    <div>
      {/* B. Hero — Our Services */}
      <section className="min-h-[calc(100dvh-5rem)] flex items-center py-12 lg:py-16 border-b border-ink/15">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column */}
            <div className="lg:col-span-7 flex flex-col items-start gap-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-lime text-ink">
                <span className="w-1.5 h-1.5 rounded-sm bg-ink shrink-0" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em]">
                  Our Services
                </span>
              </div>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[54px] leading-[1.06] tracking-[-0.03em] text-ink text-balance">
                Legal Support, Structured Around Your Needs.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-ink/75 max-w-xl text-pretty">
                Explore the tools and services designed to make legal information easier to
                access, advocate connections easier to navigate, and legal matters easier
                to organize.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/get-started"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#services-overview"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm border border-ink/25 text-ink text-sm font-semibold hover:border-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                >
                  <span>Browse All 6 Services</span>
                </a>
              </div>
            </div>

            {/* Right Column: Midnight Ink Legal-Service Ecosystem Visual */}
            <div className="lg:col-span-5">
              <div className="bg-ink text-ivory rounded-sm border border-ink overflow-hidden">
                <div className="px-5 py-4 border-b border-ivory/15 flex items-center justify-between">
                  <div>
                    <p className="font-display font-semibold text-xs text-ivory">
                      Legal-Service Ecosystem
                    </p>
                    <p className="text-[11px] text-ivory/65 mt-0.5">
                      Connected workflow across each stage
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded-sm bg-lime text-ink text-[10px] font-semibold uppercase tracking-wider">
                    3 Stages
                  </span>
                </div>

                <div className="p-5 space-y-3">
                  {ECOSYSTEM_STAGES.map((stage) => (
                    <div
                      key={stage.number}
                      className="p-4 rounded-sm border border-ivory/15 bg-ivory/5 flex items-start gap-3"
                    >
                      <span
                        className={`px-2 py-0.5 rounded-sm text-[10px] font-bold shrink-0 mt-0.5 ${stage.badgeClass}`}
                      >
                        {stage.number}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-ivory">{stage.title}</p>
                        <p className="text-[11px] text-ivory/70 mt-1">
                          {stage.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C & D. Services Overview (Varied Editorial Composition) */}
      <section id="services-overview" className="scroll-mt-20 py-16 lg:py-24 border-b border-ink/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-16">
          {/* 1. Prominent Feature Area: AI Legal Information Assistant (Midnight Ink) */}
          <article className="bg-ink text-ivory rounded-sm border border-ink p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded-sm bg-lime text-ink text-[11px] font-semibold uppercase tracking-wider">
                  01 / Featured Service
                </span>
                <span className="text-xs text-ivory/65">Guest &amp; Signed-In Access</span>
              </div>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.02em] text-ivory">
                AI Legal Information Assistant
              </h2>
              <p className="text-base text-ivory/80 leading-relaxed max-w-lg">
                Explore general legal concepts, rights, and procedural steps through an
                accessible conversational assistant.
              </p>
              <div className="pt-2">
                <Link
                  href="/resources"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-lime hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <ServicesTopicSelector />
          </article>

          {/* 2. Asymmetric Two-Column Editorial Split: Legal Request Submission & Advocate Connection */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* 02. Legal Request Submission */}
            <article className="lg:col-span-6 pt-7 border-t-2 border-cobalt flex flex-col justify-between gap-7">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cobalt">
                    02 / Structured Intake
                  </span>
                  <FileText className="h-5 w-5 text-ink/60" aria-hidden="true" />
                </div>
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-ink">
                  Legal Request Submission
                </h2>
                <p className="text-base text-ink/75 leading-relaxed">
                  Outline your legal concern and key background details in a structured
                  format prepared for timely advocate review.
                </p>
              </div>

              <div className="border border-ink/15 rounded-sm p-4 bg-ivory space-y-2.5 text-xs">
                <div className="flex justify-between pb-2 border-b border-ink/10">
                  <span className="font-semibold text-ink">Structured Intake Fields</span>
                  <span className="px-2 py-0.5 rounded-sm bg-lime text-ink font-semibold">
                    Prepared
                  </span>
                </div>
                <div className="flex justify-between text-ink/75">
                  <span>Legal Concern &amp; Category</span>
                  <span className="text-ink font-medium">Required</span>
                </div>
                <div className="flex justify-between text-ink/75">
                  <span>Key Background Details</span>
                  <span className="text-ink font-medium">Chronological</span>
                </div>
              </div>

              <div>
                <Link
                  href="/how-it-works"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt hover:underline"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* 03. Advocate Connection */}
            <article className="lg:col-span-6 border border-ink/20 rounded-sm p-7 sm:p-8 flex flex-col justify-between gap-7">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cobalt">
                    03 / Professional Guidance
                  </span>
                  <UserSearch className="h-5 w-5 text-ink/60" aria-hidden="true" />
                </div>
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-ink">
                  Advocate Connection
                </h2>
                <p className="text-base text-ink/75 leading-relaxed">
                  Connect with advocates who can review your submitted legal request and
                  guide you on appropriate procedural next steps.
                </p>
              </div>

              <div className="border-t border-ink/15 pt-4 flex items-center justify-between gap-2 text-xs">
                <span className="text-ink/70 font-medium">
                  Qualified advocates across India
                </span>
                <Link
                  href="/how-it-works"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt hover:underline"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>

          {/* 3. Structured Editorial Service Index: Services 04, 05, 06 */}
          <div className="border-t border-ink/20">
            {/* 04. Case Management */}
            <article className="py-8 border-b border-ink/15 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-1 text-xs font-bold text-cobalt">04</div>
              <div className="lg:col-span-4 flex items-center gap-3">
                <Briefcase className="h-5 w-5 text-ink shrink-0" aria-hidden="true" />
                <h2 className="font-display font-semibold text-xl text-ink">
                  Case Management
                </h2>
              </div>
              <p className="lg:col-span-5 text-sm sm:text-base text-ink/75 leading-relaxed">
                Keep matter records, hearing timelines, and case-related notes organized in
                one dedicated, structured workspace.
              </p>
              <div className="lg:col-span-2 lg:text-right">
                <Link
                  href="/how-it-works"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt hover:underline"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* 05. Legal Resources and Guides */}
            <article className="py-8 border-b border-ink/15 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-1 text-xs font-bold text-cobalt">05</div>
              <div className="lg:col-span-4 flex items-center gap-3">
                <BookOpen className="h-5 w-5 text-ink shrink-0" aria-hidden="true" />
                <h2 className="font-display font-semibold text-xl text-ink">
                  Legal Resources and Guides
                </h2>
              </div>
              <p className="lg:col-span-5 text-sm sm:text-base text-ink/75 leading-relaxed">
                Browse curated educational handbooks covering consumer rights, family law,
                FIR procedures, and constitutional duties.
              </p>
              <div className="lg:col-span-2 lg:text-right">
                <Link
                  href="/resources"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt hover:underline"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* 06. Document and Evidence Sharing */}
            <article className="py-8 border-b border-ink/15 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-1 text-xs font-bold text-cobalt">06</div>
              <div className="lg:col-span-4 flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <Upload className="h-5 w-5 text-ink shrink-0" aria-hidden="true" />
                  <h2 className="font-display font-semibold text-xl text-ink">
                    Document and Evidence Sharing
                  </h2>
                </div>
                <span className="px-2.5 py-0.5 rounded-sm bg-lime text-ink text-[11px] font-semibold uppercase tracking-wider w-fit ml-8">
                  Signed-In Users
                </span>
              </div>
              <p className="lg:col-span-5 text-sm sm:text-base text-ink/75 leading-relaxed">
                A platform capability for authenticated users to securely attach
                agreements, notices, and supporting records for review.
              </p>
              <div className="lg:col-span-2 lg:text-right">
                <Link
                  href="/get-started/login"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt hover:underline"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* E. Closing CTA */}
      <section className="bg-ink text-ivory py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-2xl flex flex-col gap-4">
              <span className="px-2.5 py-1 rounded-sm bg-lime text-ink text-[11px] font-semibold uppercase tracking-wider w-fit">
                Next Step
              </span>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.02em] text-ivory text-balance">
                Find the Right Starting Point for Your Legal Matter.
              </h2>
              <p className="text-base text-ivory/75 leading-relaxed text-pretty">
                Explore the platform and choose the service that matches your needs.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Link
                href="/get-started"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-lime hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm border border-ivory/30 text-ivory text-sm font-semibold hover:border-ivory transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
