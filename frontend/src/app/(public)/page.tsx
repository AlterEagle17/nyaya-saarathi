import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Briefcase,
  CheckCircle2,
  FileText,
  FolderOpen,
  Gavel,
  Scale,
  Sparkles,
  User,
  UserSearch,
} from "lucide-react";
import { HomeServiceTopicPreview } from "@/components/home/HomeServiceTopicPreview";
import { OpenChatbotButton } from "@/components/home/OpenChatbotButton";

const PILLARS = [
  {
    number: "01",
    title: "Legal Information",
    description: "Explore general legal information.",
    borderClass: "border-electric",
    numberClass: "text-electric",
  },
  {
    number: "02",
    title: "Advocate Connection",
    description: "Connect with legal professionals.",
    borderClass: "border-violet",
    numberClass: "text-violet",
  },
  {
    number: "03",
    title: "Organized Case Management",
    description: "Keep legal matter information organized.",
    borderClass: "border-cyan",
    numberClass: "text-ink",
  },
  {
    number: "04",
    title: "AI Legal Assistance",
    description: "Explore legal information with AI-powered support.",
    borderClass: "border-ink",
    numberClass: "text-ink",
  },
];

const WORKFLOW_STEPS = [
  {
    number: "01",
    title: "Create an Account",
    description:
      "Set up your profile as an individual seeking legal support or as an advocate.",
    badgeClass: "ai-gradient text-white shadow-sm",
  },
  {
    number: "02",
    title: "Submit a Legal Request",
    description:
      "Share the key context of your legal matter in a clear, organized request.",
    badgeClass: "bg-lavender text-electric border border-electric/20",
  },
  {
    number: "03",
    title: "Lawyer Reviews the Request",
    description:
      "An advocate reviews the submitted details to understand how they can assist.",
    badgeClass: "bg-lavender text-violet border border-violet/20",
  },
  {
    number: "04",
    title: "Manage Your Legal Matter",
    description:
      "Keep matter updates, documents, and next steps structured in one place.",
    badgeClass: "bg-cyan/15 text-ink border border-cyan/30",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* 1. Asymmetric Hero + Layered AI Product Preview */}
      <section className="hero-mesh pt-14 pb-20 lg:pt-20 lg:pb-28 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Editorial Copy */}
            <div className="lg:col-span-6 flex flex-col items-start gap-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-lavender border border-violet/15">
                <span className="w-2 h-2 rounded-full bg-cyan shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide text-violet">
                  Indian Legal Assistance Platform
                </span>
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-[-0.03em] text-ink text-balance">
                Legal Assistance,{" "}
                <span className="ai-gradient-text">Made Easier</span> to Navigate.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-muted max-w-xl text-pretty">
                Connect with legal professionals, explore legal information, and manage
                your legal matters through one organized platform.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full ai-gradient text-white text-sm font-semibold shadow-lift hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white border border-line text-ink text-sm font-semibold hover:border-electric/40 hover:text-electric transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
                >
                  <span>Explore Services</span>
                </a>
              </div>

              {/* Subtle Capability Strip */}
              <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Bot className="h-4 w-4 text-electric" aria-hidden="true" />
                  AI Legal Information
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <UserSearch className="h-4 w-4 text-violet" aria-hidden="true" />
                  Advocate Connection
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FolderOpen className="h-4 w-4 text-cyan" aria-hidden="true" />
                  Matter Management
                </span>
              </div>
            </div>

            {/* Right Layered AI Workspace Preview */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl bg-lavender/80 p-4 sm:p-6 border border-violet/10">
                {/* Primary Product Preview Window */}
                <div className="rounded-2xl bg-white border border-line shadow-soft overflow-hidden">
                  {/* Window Chrome */}
                  <div className="flex items-center justify-between px-4 py-3 border-b border-line bg-canvas">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-lg ai-gradient flex items-center justify-center text-white shrink-0">
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-ink leading-tight">
                          AI Legal Information Assistant
                        </p>
                        <p className="text-[11px] text-muted leading-tight">
                          Procedural guidance • India
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-lavender text-violet text-[11px] font-semibold">
                      Guest Preview
                    </span>
                  </div>

                  {/* Conversation Preview */}
                  <div className="p-4 sm:p-5 flex flex-col gap-4">
                    {/* User Prompt */}
                    <div className="flex justify-end">
                      <div className="max-w-[85%] px-4 py-2.5 rounded-2xl rounded-br-sm bg-ink text-white text-xs sm:text-sm leading-relaxed">
                        What basic steps are involved in filing a consumer complaint?
                      </div>
                    </div>

                    {/* AI Structured Response */}
                    <div className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-full bg-lavender text-electric flex items-center justify-center shrink-0 mt-0.5">
                        <Scale className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="flex-1 rounded-2xl rounded-tl-sm bg-canvas border border-line p-3.5 text-xs sm:text-sm text-ink leading-relaxed space-y-2">
                        <p className="font-medium text-ink">
                          Standard procedural steps include:
                        </p>
                        <ul className="space-y-1.5 text-muted text-xs">
                          <li className="flex items-start gap-2">
                            <span className="w-4 h-4 rounded-full bg-electric/10 text-electric text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                              1
                            </span>
                            <span>
                              Send a written notice to the seller or service provider.
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="w-4 h-4 rounded-full bg-violet/10 text-violet text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                              2
                            </span>
                            <span>
                              Gather purchase receipts, invoices, and correspondence.
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="w-4 h-4 rounded-full bg-cyan/15 text-ink text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                              3
                            </span>
                            <span>
                              Submit a complaint to the appropriate Consumer Disputes
                              Redressal Commission.
                            </span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    {/* Quick Action Bar inside Preview */}
                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-line">
                      <span className="text-[11px] text-muted">
                        Ready to prepare a formal request?
                      </span>
                      <OpenChatbotButton className="inline-flex items-center gap-1 text-xs font-semibold text-electric hover:underline cursor-pointer">
                        <span>Open Assistant</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </OpenChatbotButton>
                    </div>
                  </div>
                </div>

                {/* Overlapping Floating Mini-Card */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-5 rounded-2xl bg-white border border-line shadow-lift p-3.5 flex items-center gap-3 max-w-xs">
                  <span className="w-10 h-10 rounded-xl bg-cyan/15 text-ink flex items-center justify-center shrink-0">
                    <FileText className="h-5 w-5 text-electric" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-ink">
                      Structured Request Format
                    </p>
                    <p className="text-[11px] text-muted">Prepared for advocate review</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Editorial Vision & Core Pillars */}
      <section id="about" className="py-20 lg:py-24 bg-white border-y border-line">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Editorial Statement */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-1 rounded-full ai-gradient" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wider text-electric">
                  Why Nyaya Saarathi
                </span>
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] text-ink text-balance">
                Legal Support, Within Reach.
              </h2>
              <p className="text-base leading-relaxed text-muted text-pretty">
                Nyaya Saarathi aims to make legal assistance easier to navigate by
                bringing legal information, access to advocates, and organized legal
                matter management together in one platform.
              </p>
            </div>

            {/* Right 2x2 Open Typographic Index */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className={`flex flex-col gap-2 pl-4 border-l-2 ${pillar.borderClass}`}
                >
                  <span className={`text-xs font-bold tracking-wider ${pillar.numberClass}`}>
                    {pillar.number}
                  </span>
                  <h3 className="font-display font-bold text-lg text-ink">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Bento Product Showcase (Services) */}
      <section id="services" className="py-20 lg:py-28 bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-violet">
                Platform Capabilities
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] text-ink text-balance">
                Explore Our Services
              </h2>
              <p className="text-base text-muted text-pretty">
                Structured tools designed to support individuals and advocates across each
                stage of a legal matter.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-electric hover:underline shrink-0"
            >
              <span>View all services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Bento Row 1: 7 + 5 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Bento 1: AI Legal Information Assistant */}
            <article className="lg:col-span-7 rounded-3xl bg-lavender/75 border border-violet/15 p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-violet text-xs font-semibold border border-violet/15">
                    <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                    AI-Powered Support
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl text-ink">
                  AI Legal Information Assistant
                </h3>
                <p className="text-sm sm:text-base text-muted max-w-xl leading-relaxed">
                  Explore general legal concepts and procedural information through an
                  accessible conversational assistant.
                </p>
              </div>

              <HomeServiceTopicPreview />

              <div>
                <Link
                  href="/resources"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric hover:underline"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Bento 2: Legal Request Submission */}
            <article className="lg:col-span-5 rounded-3xl bg-white border border-line p-7 sm:p-8 shadow-soft flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-canvas text-ink text-xs font-semibold border border-line w-fit">
                  <FileText className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
                  Structured Intake
                </span>
                <h3 className="font-display font-bold text-2xl text-ink">
                  Legal Request Submission
                </h3>
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  Outline your legal concern and supporting details in a structured format
                  prepared for professional review.
                </p>
              </div>

              {/* Mini Intake UI Preview */}
              <div className="rounded-2xl bg-canvas border border-line p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-ink">Matter Summary</span>
                  <span className="px-2 py-0.5 rounded-full bg-electric/10 text-electric font-medium">
                    Ready for Review
                  </span>
                </div>
                <div className="space-y-2" aria-hidden="true">
                  <div className="h-2.5 w-3/4 rounded-full bg-line" />
                  <div className="h-2.5 w-full rounded-full bg-line" />
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <span className="px-2.5 py-1 rounded-lg bg-white border border-line text-[11px] font-medium text-muted">
                    Category Tag
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-white border border-line text-[11px] font-medium text-muted">
                    Supporting Docs
                  </span>
                </div>
              </div>

              <div>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric hover:underline"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>

          {/* Bento Row 2: 5 + 7 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Bento 3: Advocate Connection */}
            <article className="lg:col-span-5 rounded-3xl bg-white border border-line p-7 sm:p-8 shadow-soft flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lavender text-violet text-xs font-semibold w-fit">
                  <UserSearch className="h-3.5 w-3.5" aria-hidden="true" />
                  Professional Review
                </span>
                <h3 className="font-display font-bold text-2xl text-ink">
                  Advocate Connection
                </h3>
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  Connect with advocates who can review your submitted request and guide
                  you on the next steps.
                </p>
              </div>

              {/* Mini Advocate Card Preview */}
              <div className="rounded-2xl bg-canvas border border-line p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-lavender text-violet flex items-center justify-center shrink-0">
                    <Gavel className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-ink">
                      Advocate Review Queue
                    </p>
                    <p className="text-[11px] text-muted">
                      Bar Council verified professionals
                    </p>
                  </div>
                </div>
                <span
                  className="w-2.5 h-2.5 rounded-full bg-cyan shrink-0"
                  aria-hidden="true"
                />
              </div>

              <div>
                <a
                  href="#pathways"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric hover:underline"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>

            {/* Bento 4: Case Management (High-Contrast Dark Ink Surface) */}
            <article className="lg:col-span-7 rounded-3xl bg-ink text-white p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-cyan text-xs font-semibold w-fit">
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                  Dedicated Workspace
                </span>
                <h3 className="font-display font-bold text-2xl text-white">
                  Case Management
                </h3>
                <p className="text-sm sm:text-base text-white/75 max-w-xl leading-relaxed">
                  Keep matter records, timelines, and case-related notes organized in one
                  dedicated workspace.
                </p>
              </div>

              {/* Mini Matter Timeline UI */}
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl bg-white/5 p-3 border border-white/10">
                  <span className="text-[11px] font-semibold text-cyan">Step 1</span>
                  <p className="text-xs font-medium text-white mt-1">
                    Request Submitted
                  </p>
                </div>
                <div className="rounded-xl bg-white/5 p-3 border border-white/10">
                  <span className="text-[11px] font-semibold text-violet">Step 2</span>
                  <p className="text-xs font-medium text-white mt-1">
                    Advocate Assigned
                  </p>
                </div>
                <div className="rounded-xl bg-white/5 p-3 border border-white/10">
                  <span className="text-[11px] font-semibold text-white/80">
                    Step 3
                  </span>
                  <p className="text-xs font-medium text-white mt-1">
                    Notes &amp; Documents
                  </p>
                </div>
              </div>

              <div>
                <Link
                  href="/how-it-works"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan hover:underline"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. How It Works — Interactive Process Track */}
      <section id="how-it-works" className="py-20 lg:py-28 bg-white border-y border-line">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-12">
          <div className="max-w-2xl flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-electric">
              Workflow
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] text-ink text-balance">
              A Clear Path to Legal Assistance.
            </h2>
            <p className="text-base text-muted text-pretty">
              Four straightforward steps from submitting your request to managing your
              legal matter.
            </p>
          </div>

          <div className="relative">
            {/* Connecting Gradient Line (Desktop) */}
            <div
              className="hidden lg:block absolute top-6 left-6 right-6 h-0.5 bg-gradient-to-r from-electric via-violet to-cyan opacity-30"
              aria-hidden="true"
            />

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
              {WORKFLOW_STEPS.map((step) => (
                <li key={step.number} className="flex flex-col gap-4">
                  <span
                    className={`w-12 h-12 rounded-2xl font-display font-bold text-base flex items-center justify-center ${step.badgeClass}`}
                  >
                    {step.number}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display font-bold text-lg text-ink">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 5. User Pathways — Distinct Role Experiences */}
      <section id="pathways" className="py-20 lg:py-28 bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* For Individuals */}
            <article className="rounded-3xl bg-lavender/85 border border-violet/15 p-8 sm:p-10 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-electric text-xs font-semibold w-fit border border-electric/15">
                  <User className="h-4 w-4" aria-hidden="true" />
                  Individual Portal
                </span>
                <h2 className="font-display font-bold text-3xl text-ink">
                  For Individuals
                </h2>
                <p className="text-base leading-relaxed text-muted max-w-md">
                  Looking for legal assistance? Explore the platform, submit your legal
                  request, and connect with advocates.
                </p>
                <ul className="pt-2 flex flex-col gap-2.5 text-sm text-ink">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 text-electric shrink-0"
                      aria-hidden="true"
                    />
                    <span>AI Legal Assistant &amp; Document Analysis</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 text-electric shrink-0"
                      aria-hidden="true"
                    />
                    <span>Structured Legal Request Submission</span>
                  </li>
                </ul>
              </div>
              <div>
                <Link
                  href="/register/individual"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full ai-gradient text-white text-sm font-semibold shadow-sm hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
                >
                  <span>Get Legal Assistance</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* For Advocates */}
            <article className="rounded-3xl bg-white border border-line p-8 sm:p-10 shadow-soft flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-canvas text-violet text-xs font-semibold w-fit border border-line">
                  <Gavel className="h-4 w-4" aria-hidden="true" />
                  Advocate Portal
                </span>
                <h2 className="font-display font-bold text-3xl text-ink">
                  For Advocates
                </h2>
                <p className="text-base leading-relaxed text-muted max-w-md">
                  Join the platform to review legal requests and organize your
                  professional matters.
                </p>
                <ul className="pt-2 flex flex-col gap-2.5 text-sm text-ink">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 text-violet shrink-0"
                      aria-hidden="true"
                    />
                    <span>Incoming Legal Request Queue</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 text-violet shrink-0"
                      aria-hidden="true"
                    />
                    <span>Dedicated AI Workspace &amp; Case Records</span>
                  </li>
                </ul>
              </div>
              <div>
                <Link
                  href="/register/advocate"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-ink text-ink text-sm font-semibold hover:bg-ink hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
                >
                  <span>Join as an Advocate</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 6. Final Call to Action */}
      <section id="get-started" className="pb-20 lg:pb-28 bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="relative rounded-3xl bg-ink text-white px-6 py-14 sm:px-12 sm:py-16 overflow-hidden">
            <div
              className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-electric/25 blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative max-w-2xl mx-auto text-center flex flex-col items-center gap-5">
              <span className="px-3 py-1 rounded-full bg-white/10 text-cyan text-xs font-semibold">
                Start Navigating
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] text-white text-balance">
                Take Your Next Step With Nyaya Saarathi.
              </h2>
              <p className="text-base text-white/75 text-pretty max-w-lg">
                Explore a more organized way to access legal assistance and manage your
                legal matters.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full ai-gradient text-white text-sm font-semibold shadow-lift hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <OpenChatbotButton className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 text-white text-sm font-semibold hover:bg-white/15 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric">
                  <span>Try Guest AI Assistant</span>
                </OpenChatbotButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
