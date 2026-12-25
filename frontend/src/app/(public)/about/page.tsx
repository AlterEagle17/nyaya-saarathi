import Link from "next/link";
import { ArrowRight, Eye, Flag, Scale } from "lucide-react";

const ARCHITECTURE_PILLARS = [
  {
    number: "01",
    title: "Legal Information",
    description:
      "Clear, plain-spoken awareness of general legal concepts and procedures.",
    badgeClass: "bg-lime text-ink",
  },
  {
    number: "02",
    title: "Advocate Discovery",
    description:
      "Structured request intake connecting individuals with legal professionals.",
    badgeClass: "bg-cobalt text-ivory",
  },
  {
    number: "03",
    title: "Matter Organization",
    description:
      "Disciplined workflows for case notes, milestones, and supporting records.",
    badgeClass: "bg-ink text-ivory",
  },
];

const CORE_VALUES = [
  {
    number: "01",
    title: "Trust & Integrity",
    description:
      "Respecting confidentiality and presenting clear, honest boundaries between general legal information and formal legal counsel.",
  },
  {
    number: "02",
    title: "Plain-Spoken Clarity",
    description:
      "Replacing unnecessary legal jargon with structured, readable explanations so citizens can take informed next steps.",
  },
  {
    number: "03",
    title: "Dignified Craft",
    description:
      "Thoughtful, distraction-free tools designed for serious legal matters and dependable collaboration.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* 5. Asymmetric Editorial Hero */}
      <section className="pt-14 pb-16 lg:pt-20 lg:pb-24 border-b border-ink/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Editorial Introduction */}
            <div className="lg:col-span-7 flex flex-col items-start gap-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-lime text-ink">
                <span className="w-1.5 h-1.5 rounded-sm bg-ink shrink-0" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em]">
                  Indian Digital Legal Platform
                </span>
              </div>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] tracking-[-0.03em] text-ink text-balance">
                About Nyaya Saarathi
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-ink/75 max-w-xl text-pretty">
                Nyaya Saarathi is an Indian digital legal assistance platform built to
                make legal information, advocate discovery, and matter organization
                simpler and more approachable for both individuals and legal
                professionals.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#mission-vision"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm border border-ink/25 text-ink text-sm font-semibold hover:border-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                >
                  <span>Mission &amp; Vision</span>
                </a>
              </div>
            </div>

            {/* Right Column: Legal Navigation Architecture */}
            <div className="lg:col-span-5">
              <div className="border border-ink/20 rounded-sm bg-ivory">
                {/* Header Bar */}
                <div className="flex items-center justify-between px-4 py-3.5 bg-ink text-ivory border-b border-ink">
                  <div className="flex items-center gap-2.5">
                    <Scale className="h-4 w-4 text-lime shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-display font-semibold text-xs leading-tight">
                        Legal Navigation Architecture
                      </p>
                      <p className="text-[11px] text-ivory/65 leading-tight mt-0.5">
                        Structured access for citizens &amp; advocates
                      </p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-sm bg-lime text-ink text-[10px] font-semibold uppercase tracking-wider">
                    India
                  </span>
                </div>

                {/* Three Connected Pillars */}
                <div className="divide-y divide-ink/15">
                  {ARCHITECTURE_PILLARS.map((pillar) => (
                    <div key={pillar.number} className="p-4 sm:p-5 flex items-start gap-3.5">
                      <span
                        className={`px-2 py-0.5 rounded-sm text-[11px] font-bold shrink-0 mt-0.5 ${pillar.badgeClass}`}
                      >
                        {pillar.number}
                      </span>
                      <div>
                        <h2 className="font-display font-semibold text-sm text-ink">
                          {pillar.title}
                        </h2>
                        <p className="text-xs text-ink/75 mt-1 leading-relaxed">
                          {pillar.description}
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

      {/* 6. Mission & Vision (Asymmetric Editorial Split: Warm Ivory vs. Midnight Ink) */}
      <section id="mission-vision" className="py-16 lg:py-24 border-b border-ink/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Our Mission: Open Editorial Layout on Warm Ivory (7 cols) */}
            <article className="lg:col-span-7 pt-7 border-t-2 border-cobalt flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cobalt">
                    01 / Our Mission
                  </span>
                  <Flag className="h-5 w-5 text-ink/60" aria-hidden="true" />
                </div>
                <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.02em] text-ink">
                  Our Mission
                </h2>
                <p className="text-base sm:text-lg leading-relaxed text-ink/80 max-w-2xl text-pretty">
                  To bridge the gap between citizens seeking reliable legal support and
                  qualified advocates in India by offering clear legal awareness,
                  structured request intake, and organized matter workflows.
                </p>
              </div>

              {/* Supporting Principles */}
              <div className="pt-6 border-t border-ink/15 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold text-ink">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-sm bg-cobalt shrink-0" aria-hidden="true" />
                  <span>Clear Legal Awareness</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-sm bg-ink shrink-0" aria-hidden="true" />
                  <span>Structured Request Intake</span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-sm bg-lime border border-ink/30 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Organized Workflows</span>
                </div>
              </div>
            </article>

            {/* Our Vision: Prominent Midnight Ink Panel (5 cols) */}
            <article className="lg:col-span-5 bg-ink text-ivory rounded-sm p-8 sm:p-10 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-sm bg-lime text-ink text-[11px] font-semibold uppercase tracking-wider">
                    02 / Our Vision
                  </span>
                  <Eye className="h-5 w-5 text-lime" aria-hidden="true" />
                </div>
                <h2 className="font-display font-semibold text-3xl tracking-[-0.02em] text-ivory">
                  Our Vision
                </h2>
                <p className="text-base leading-relaxed text-ivory/80 text-pretty">
                  A more transparent, navigable legal ecosystem where every individual
                  understands their fundamental rights and every advocate can focus on
                  meaningful legal guidance rather than fragmented paperwork.
                </p>
              </div>

              <div className="pt-5 border-t border-ivory/15 flex items-center gap-2.5 text-xs font-medium text-lime">
                <span className="w-1.5 h-1.5 rounded-sm bg-lime shrink-0" aria-hidden="true" />
                <span>Clarity for individuals, focus for advocates.</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 7. Why Nyaya Saarathi? (Two-Audience Editorial Composition) */}
      <section className="py-16 lg:py-24 border-b border-ink/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Anchor */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cobalt">
                Purpose &amp; Design
              </span>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.02em] text-ink text-balance">
                Why Nyaya Saarathi?
              </h2>
              <p className="text-base leading-relaxed text-ink/75 text-pretty">
                Designed around the real first-step challenges faced by both citizens and
                advocates across India.
              </p>
            </div>

            {/* Right Two-Audience Editorial Content */}
            <div className="lg:col-span-7 flex flex-col gap-10">
              {/* For Individuals */}
              <div className="pl-6 border-l-2 border-cobalt flex flex-col gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cobalt">
                  For Individuals
                </span>
                <p className="text-base leading-relaxed text-ink/85 text-pretty">
                  Navigating legal procedures in India can feel overwhelming when critical
                  information is scattered and initial consultations lack structure. Nyaya
                  Saarathi brings clarity to the first steps—helping individuals understand
                  general legal concepts, organize their request details, and connect with
                  advocates through a calm, dependable digital environment.
                </p>
              </div>

              {/* For Advocates */}
              <div className="pl-6 border-l-2 border-ink flex flex-col gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
                  For Advocates
                </span>
                <p className="text-base leading-relaxed text-ink/85 text-pretty">
                  For advocates, the platform offers a disciplined way to review incoming
                  legal requests, keep case notes and milestones structured, and
                  communicate clearly with clients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Our Core Values (Typographic Editorial Index) */}
      <section id="values" className="py-16 lg:py-24 border-b border-ink/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cobalt">
                Guiding Principles
              </span>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.02em] text-ink text-balance">
                Our Core Values
              </h2>
            </div>
            <p className="lg:col-span-5 text-base text-ink/75 text-pretty">
              Principles that guide how we design legal information and assistance
              workflows.
            </p>
          </div>

          <div className="border-t border-ink/20">
            {CORE_VALUES.map((val) => (
              <article
                key={val.number}
                className="py-8 border-b border-ink/15 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <span className="md:col-span-2 font-display font-bold text-2xl text-cobalt">
                  {val.number}
                </span>
                <h3 className="md:col-span-4 font-display font-semibold text-xl text-ink">
                  {val.title}
                </h3>
                <p className="md:col-span-6 text-sm sm:text-base leading-relaxed text-ink/75 text-pretty">
                  {val.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Our Commitment (Midnight Ink Closing Section) */}
      <section className="bg-ink text-ivory py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-2xl flex flex-col gap-4">
              <span className="px-2.5 py-1 rounded-sm bg-lime text-ink text-[11px] font-semibold uppercase tracking-wider w-fit">
                Our Commitment
              </span>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.02em] text-ivory text-balance">
                Our Commitment to Accessible Legal Assistance
              </h2>
              <p className="text-base text-ivory/75 leading-relaxed text-pretty">
                Whether you are exploring your rights through our public legal guides or
                preparing a formal request for an advocate, Nyaya Saarathi is committed to
                keeping legal knowledge and professional support within reach across India.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-lime hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
              >
                <span>Explore Services</span>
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
