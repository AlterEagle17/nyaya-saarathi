import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MessageSquare } from "lucide-react";
import { HomeServiceTopicPreview } from "@/components/home/HomeServiceTopicPreview";
import { OpenChatbotButton } from "@/components/home/OpenChatbotButton";

const LEDGER_ITEMS = [
  {
    number: "01",
    title: "Legal Information",
    description: "Explore general legal information.",
  },
  {
    number: "02",
    title: "Advocate Connection",
    description: "Connect with legal professionals.",
  },
  {
    number: "03",
    title: "Organized Case Management",
    description: "Keep legal matter information organized.",
  },
  {
    number: "04",
    title: "AI Legal Assistance",
    description: "Explore legal information with AI-powered support.",
    id: "ai-assistant",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "STEP 01",
    title: "Create an Account",
    description:
      "Set up your profile as an individual seeking legal support or as an advocate.",
    isPrimary: true,
  },
  {
    step: "STEP 02",
    title: "Submit a Legal Request",
    description:
      "Share the key context of your legal matter in a clear, organized request.",
    isPrimary: false,
  },
  {
    step: "STEP 03",
    title: "Lawyer Reviews the Request",
    description:
      "An advocate reviews the submitted details to understand how they can assist.",
    isPrimary: false,
  },
  {
    step: "STEP 04",
    title: "Manage Your Legal Matter",
    description:
      "Keep matter updates, documents, and next steps structured in one place.",
    isPrimary: false,
  },
];

export default function HomePage() {
  return (
    <div>
      {/* B. Asymmetric Editorial Hero */}
      <section className="pt-14 pb-16 lg:pt-20 lg:pb-24 border-b border-ink/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Editorial Headline & Actions */}
            <div className="lg:col-span-7 flex flex-col items-start gap-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-lime text-ink">
                <span className="w-1.5 h-1.5 rounded-sm bg-ink shrink-0" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em]">
                  Indian Legal Assistance Platform
                </span>
              </div>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] tracking-[-0.03em] text-ink text-balance">
                Legal Assistance, Made Easier to Navigate.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-ink/75 max-w-xl text-pretty">
                Connect with legal professionals, explore legal information, and manage
                your legal matters through one organized platform.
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
                  href="#services"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm border border-ink/25 text-ink text-sm font-semibold hover:border-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                >
                  <span>Explore Services</span>
                </a>
              </div>

              {/* Editorial Feature Strip */}
              <div className="w-full pt-6 mt-2 border-t border-ink/15 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="flex items-center gap-2 text-ink/80 font-medium">
                  <span className="w-2 h-2 rounded-sm bg-cobalt shrink-0" aria-hidden="true" />
                  <span>AI Legal Information</span>
                </div>
                <div className="flex items-center gap-2 text-ink/80 font-medium">
                  <span className="w-2 h-2 rounded-sm bg-ink shrink-0" aria-hidden="true" />
                  <span>Advocate Connection</span>
                </div>
                <div className="flex items-center gap-2 text-ink/80 font-medium">
                  <span
                    className="w-2 h-2 rounded-sm bg-lime border border-ink/30 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Matter Management</span>
                </div>
              </div>
            </div>

            {/* Right Column: Crisp AI Legal Assistant Product Preview */}
            <div className="lg:col-span-5">
              <div className="border border-ink/20 rounded-sm bg-ivory">
                {/* Window Header */}
                <div className="flex items-center justify-between px-4 py-3.5 bg-ink text-ivory border-b border-ink">
                  <div className="flex items-center gap-2.5">
                    <MessageSquare className="h-4 w-4 text-lime shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-display font-semibold text-xs leading-tight">
                        AI Legal Information Assistant
                      </p>
                      <p className="text-[11px] text-ivory/65 leading-tight mt-0.5">
                        Procedural guidance • India
                      </p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-sm bg-lime text-ink text-[10px] font-semibold uppercase tracking-wider">
                    Guest Preview
                  </span>
                </div>

                {/* Conversation Body */}
                <div className="p-5 flex flex-col gap-4">
                  {/* User Query */}
                  <div className="flex justify-end">
                    <div className="max-w-[88%] px-3.5 py-2.5 rounded-sm bg-cobalt text-ivory text-xs leading-relaxed">
                      What basic steps are involved in filing a consumer complaint?
                    </div>
                  </div>

                  {/* AI Structured Reply */}
                  <div className="border border-ink/15 rounded-sm p-4 bg-ivory space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-ink/60">
                        Procedural Outline
                      </span>
                      <span className="text-[11px] font-medium text-cobalt">
                        Text Only
                      </span>
                    </div>
                    <ol className="space-y-2 text-xs text-ink/85 leading-relaxed">
                      <li className="flex items-start gap-2.5">
                        <span className="px-1.5 py-0.5 rounded-sm bg-lime text-ink text-[10px] font-bold shrink-0 mt-0.5">
                          01
                        </span>
                        <span>
                          Send a written notice to the seller or service provider.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="px-1.5 py-0.5 rounded-sm bg-lime text-ink text-[10px] font-bold shrink-0 mt-0.5">
                          02
                        </span>
                        <span>
                          Gather purchase receipts, invoices, and correspondence.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="px-1.5 py-0.5 rounded-sm bg-lime text-ink text-[10px] font-bold shrink-0 mt-0.5">
                          03
                        </span>
                        <span>
                          Submit a complaint to the appropriate Consumer Disputes
                          Redressal Commission.
                        </span>
                      </li>
                    </ol>
                  </div>

                  {/* Preview Footer Action */}
                  <div className="flex items-center justify-between pt-3 border-t border-ink/15">
                    <span className="text-[11px] text-ink/65">
                      Explore general legal concepts
                    </span>
                    <OpenChatbotButton className="inline-flex items-center gap-1 text-xs font-semibold text-cobalt hover:underline cursor-pointer">
                      <span>Open Guest Assistant</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </OpenChatbotButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. Why Nyaya Saarathi (Editorial 4-Capability Ledger) */}
      <section id="about" className="py-16 lg:py-24 border-b border-ink/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Editorial Intro */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cobalt">
                Why Nyaya Saarathi
              </span>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.02em] text-ink text-balance">
                Legal Support, Within Reach.
              </h2>
              <p className="text-base leading-relaxed text-ink/75 text-pretty">
                Nyaya Saarathi aims to make legal assistance easier to navigate by
                bringing legal information, access to advocates, and organized legal
                matter management together in one platform.
              </p>
            </div>

            {/* Right 4-Row Structured Ledger */}
            <div className="lg:col-span-7 border-t border-ink/20">
              {LEDGER_ITEMS.map((item) => (
                <div
                  key={item.number}
                  id={item.id}
                  className="py-5 border-b border-ink/15 grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline"
                >
                  <span className="sm:col-span-2 text-xs font-semibold text-cobalt">
                    {item.number}
                  </span>
                  <h3 className="sm:col-span-4 font-display font-semibold text-base text-ink">
                    {item.title}
                  </h3>
                  <p className="sm:col-span-6 text-sm text-ink/75">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* D. Services (Midnight Ink Band + Warm Ivory Split) */}
      <section id="services" className="py-16 lg:py-24 border-b border-ink/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl flex flex-col gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cobalt">
                Services
              </span>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.02em] text-ink text-balance">
                Explore Our Services
              </h2>
              <p className="text-base text-ink/75 text-pretty">
                Structured tools designed to support individuals and advocates across each
                stage of a legal matter.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt hover:underline shrink-0"
            >
              <span>View all services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Band 1: Midnight Ink Split (AI Assistant + Legal Request Submission) */}
          <div className="bg-ink text-ivory rounded-sm border border-ink grid grid-cols-1 lg:grid-cols-12">
            {/* Service 1: AI Legal Information Assistant */}
            <article className="lg:col-span-7 p-7 sm:p-10 lg:border-r border-b lg:border-b-0 border-ivory/15 flex flex-col justify-between gap-7">
              <div className="flex flex-col gap-3">
                <span className="px-2.5 py-1 rounded-sm bg-lime text-ink text-[11px] font-semibold uppercase tracking-wider w-fit">
                  Conversational Support
                </span>
                <h3 className="font-display font-semibold text-2xl text-ivory">
                  AI Legal Information Assistant
                </h3>
                <p className="text-sm sm:text-base text-ivory/75 max-w-xl leading-relaxed">
                  Explore general legal concepts and procedural information through an
                  accessible conversational assistant.
                </p>
              </div>

              <HomeServiceTopicPreview />

              <div>
                <Link
                  href="/resources"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-lime hover:underline"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Service 2: Legal Request Submission */}
            <article className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-7">
              <div className="flex flex-col gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ivory/65">
                  Structured Intake
                </span>
                <h3 className="font-display font-semibold text-2xl text-ivory">
                  Legal Request Submission
                </h3>
                <p className="text-sm sm:text-base text-ivory/75 leading-relaxed">
                  Outline your legal concern and supporting details in a structured format
                  prepared for professional review.
                </p>
              </div>

              {/* Structured Intake Preview */}
              <div className="border border-ivory/20 rounded-sm p-4 bg-ivory/5 space-y-3 text-xs">
                <div className="flex items-center justify-between pb-2.5 border-b border-ivory/15">
                  <span className="font-semibold text-ivory">Request Summary</span>
                  <span className="px-2 py-0.5 rounded-sm bg-cobalt text-ivory text-[10px] font-semibold">
                    Prepared
                  </span>
                </div>
                <div className="flex justify-between text-ivory/75">
                  <span>Matter Category</span>
                  <span className="text-ivory font-medium">Civil / Consumer</span>
                </div>
                <div className="flex justify-between text-ivory/75">
                  <span>Supporting Context</span>
                  <span className="text-ivory font-medium">Timeline &amp; Notes</span>
                </div>
              </div>

              <div>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-lime hover:underline"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>

          {/* Band 2: Warm Ivory Editorial Split (Advocate Connection + Case Management) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Service 3: Advocate Connection */}
            <article className="lg:col-span-6 border border-ink/20 rounded-sm bg-ivory flex flex-col justify-between overflow-hidden">
              <div className="grid grid-cols-1 sm:grid-cols-12 flex-1">
                <div className="sm:col-span-5 border-b sm:border-b-0 sm:border-r border-ink/15 bg-ivory relative min-h-56 overflow-hidden">
                  <Image
                    src="/images/landing/w.jpg"
                    alt="Editorial character illustration of an Indian advocate in a formal black coat and white neck bands holding a legal case file"
                    width={600}
                    height={800}
                    className="w-full h-64 sm:h-full object-cover object-top"
                  />
                </div>
                <div className="sm:col-span-7 p-7 flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cobalt">
                      Professional Review
                    </span>
                    <h3 className="font-display font-semibold text-2xl text-ink">
                      Advocate Connection
                    </h3>
                    <p className="text-sm text-ink/75 leading-relaxed">
                      Connect with advocates who can review your submitted request and
                      guide you on the next steps.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-ink/15 flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-ink/70">
                      Bar Council verified
                    </span>
                    <a
                      href="#pathways"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-cobalt hover:underline"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>

            {/* Service 4: Case Management */}
            <article className="lg:col-span-6 border border-ink/20 rounded-sm bg-ivory p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cobalt">
                  Dedicated Workspace
                </span>
                <h3 className="font-display font-semibold text-2xl text-ink">
                  Case Management
                </h3>
                <p className="text-sm sm:text-base text-ink/75 leading-relaxed">
                  Keep matter records, timelines, and case-related notes organized in one
                  dedicated workspace.
                </p>
              </div>

              {/* Matter Timeline Preview */}
              <div className="border-t border-ink/15 text-xs">
                <div className="py-2.5 border-b border-ink/10 flex items-center justify-between">
                  <span className="font-medium text-ink">01. Request Submitted</span>
                  <span className="px-2 py-0.5 rounded-sm bg-lime text-ink font-semibold">
                    Logged
                  </span>
                </div>
                <div className="py-2.5 border-b border-ink/10 flex items-center justify-between">
                  <span className="font-medium text-ink">02. Advocate Assigned</span>
                  <span className="text-cobalt font-semibold">Active Review</span>
                </div>
                <div className="py-2.5 border-b border-ink/10 flex items-center justify-between">
                  <span className="font-medium text-ink">03. Notes &amp; Documents</span>
                  <span className="text-ink/65">Organized</span>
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
          </div>
        </div>
      </section>

      {/* E. How It Works */}
      <section id="how-it-works" className="py-16 lg:py-24 border-b border-ink/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-12">
          <div className="max-w-2xl flex flex-col gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cobalt">
              How It Works
            </span>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.02em] text-ink text-balance">
              A Clear Path to Legal Assistance.
            </h2>
            <p className="text-base text-ink/75 text-pretty">
              Four straightforward steps from submitting your request to managing your
              legal matter.
            </p>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WORKFLOW_STEPS.map((item) => (
              <li
                key={item.step}
                className={`pt-5 border-t-2 flex flex-col gap-3 ${
                  item.isPrimary ? "border-cobalt" : "border-ink/25"
                }`}
              >
                <span
                  className={`px-2 py-0.5 rounded-sm font-display font-bold text-xs w-fit ${
                    item.isPrimary
                      ? "bg-lime text-ink"
                      : "bg-ink/10 text-ink"
                  }`}
                >
                  {item.step}
                </span>
                <h3 className="font-display font-semibold text-lg text-ink">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink/75">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* F. Separate User Pathways */}
      <section id="pathways" className="py-16 lg:py-24 border-b border-ink/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 border border-ink/20 rounded-sm overflow-hidden">
            {/* For Individuals (Dark Midnight Ink) */}
            <article className="bg-ink text-ivory p-8 sm:p-12 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-4">
                <span className="px-2.5 py-1 rounded-sm bg-lime text-ink text-[11px] font-semibold uppercase tracking-wider w-fit">
                  Individual Portal
                </span>
                <h2 className="font-display font-semibold text-3xl text-ivory">
                  For Individuals
                </h2>
                <p className="text-base leading-relaxed text-ivory/75 max-w-md">
                  Looking for legal assistance? Explore the platform, submit your legal
                  request, and connect with advocates.
                </p>
                <ul className="pt-3 border-t border-ivory/15 flex flex-col gap-2.5 text-sm text-ivory/90">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-lime shrink-0" aria-hidden="true" />
                    <span>AI Legal Assistant &amp; Document Analysis</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-lime shrink-0" aria-hidden="true" />
                    <span>Structured Legal Request Submission</span>
                  </li>
                </ul>
              </div>
              <div>
                <Link
                  href="/get-started/register/individual"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-lime text-ink text-sm font-semibold hover:bg-ivory transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
                >
                  <span>Get Legal Assistance</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* For Advocates (Light Warm Ivory) */}
            <article className="bg-ivory text-ink p-8 sm:p-12 flex flex-col justify-between gap-8 border-t md:border-t-0 md:border-l border-ink/20">
              <div className="flex flex-col gap-4">
                <span className="px-2.5 py-1 rounded-sm bg-cobalt text-ivory text-[11px] font-semibold uppercase tracking-wider w-fit">
                  Advocate Portal
                </span>
                <h2 className="font-display font-semibold text-3xl text-ink">
                  For Advocates
                </h2>
                <p className="text-base leading-relaxed text-ink/75 max-w-md">
                  Join the platform to review legal requests and organize your
                  professional matters.
                </p>
                <ul className="pt-3 border-t border-ink/15 flex flex-col gap-2.5 text-sm text-ink/90">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-cobalt shrink-0" aria-hidden="true" />
                    <span>Incoming Legal Request Queue</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-cobalt shrink-0" aria-hidden="true" />
                    <span>Dedicated AI Workspace &amp; Case Records</span>
                  </li>
                </ul>
              </div>
              <div>
                <Link
                  href="/get-started/register/advocate"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                >
                  <span>Join as an Advocate</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* G. Final Call to Action */}
      <section id="get-started" className="py-16 lg:py-24 border-b border-ink/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl flex flex-col gap-3">
              <span className="w-10 h-1 bg-lime block" aria-hidden="true" />
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] text-ink text-balance">
                Take Your Next Step With Nyaya Saarathi.
              </h2>
              <p className="text-base text-ink/75 text-pretty">
                Explore a more organized way to access legal assistance and manage your
                legal matters.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Link
                href="/get-started"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <OpenChatbotButton className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm border border-ink/25 text-ink text-sm font-semibold hover:border-ink transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt">
                <span>Try Guest AI Assistant</span>
              </OpenChatbotButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
