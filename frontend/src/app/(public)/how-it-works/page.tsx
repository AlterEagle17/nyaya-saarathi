import Link from "next/link";
import { ArrowRight, FileEdit, FolderOpen, Handshake, UserPlus } from "lucide-react";

const PROGRESSION_OVERVIEW = [
  {
    number: "01",
    title: "Create Your Account",
    tag: "Profile",
    badgeClass: "bg-lime text-ink",
  },
  {
    number: "02",
    title: "Submit a Legal Request",
    tag: "Intake",
    badgeClass: "bg-cobalt text-ivory",
  },
  {
    number: "03",
    title: "Connect with an Advocate",
    tag: "Review",
    badgeClass: "bg-ivory/15 text-ivory",
  },
  {
    number: "04",
    title: "Manage Your Legal Matter",
    tag: "Workspace",
    badgeClass: "bg-ivory/15 text-ivory",
  },
];

const PROCESS_STEPS = [
  {
    number: "01",
    badge: "Step 01",
    icon: UserPlus,
    title: "Create Your Account",
    description:
      "Sign up as an individual seeking legal assistance or register as an advocate ready to review incoming matters.",
    metaTitle: "Role-Based Portal",
    metaValue: "Individual / Advocate",
    isStep1: true,
    isStep4: false,
  },
  {
    number: "02",
    badge: "Step 02",
    icon: FileEdit,
    title: "Submit a Legal Request",
    description:
      "Share the key context, category, and relevant background of your legal matter in a clear, structured request.",
    metaTitle: "Structured Request Form",
    metaValue: "Category & Context",
    isStep1: false,
    isStep4: false,
  },
  {
    number: "03",
    badge: "Step 03",
    icon: Handshake,
    title: "Connect with an Advocate",
    description:
      "An advocate reviews your request details, evaluates how they can assist, and guides you on the next procedural steps.",
    metaTitle: "Advocate Review",
    metaValue: "Procedural Guidance",
    isStep1: false,
    isStep4: false,
  },
  {
    number: "04",
    badge: "Step 04",
    icon: FolderOpen,
    title: "Manage Your Legal Matter",
    description:
      "Keep matter updates, timelines, documents, and next steps organized in one structured workspace.",
    metaTitle: "Dedicated Workspace",
    metaValue: "Organized",
    isStep1: false,
    isStep4: true,
  },
];

export default function HowItWorksPage() {
  return (
    <div>
      {/* Asymmetric Editorial Hero */}
      <section className="min-h-[calc(100dvh-5rem)] flex items-center py-12 lg:py-16 border-b border-ink/15">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column */}
            <div className="lg:col-span-7 flex flex-col items-start gap-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-lime text-ink">
                <span className="w-1.5 h-1.5 rounded-sm bg-ink shrink-0" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em]">
                  How It Works
                </span>
              </div>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[54px] leading-[1.06] tracking-[-0.03em] text-ink text-balance">
                A Clear Path to Legal Assistance
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-ink/75 max-w-xl text-pretty">
                Four straightforward steps from creating your profile to organizing and
                managing your legal matter with an advocate.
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
                  href="#process"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm border border-ink/25 text-ink text-sm font-semibold hover:border-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                >
                  <span>View 4-Step Process</span>
                </a>
              </div>
            </div>

            {/* Right Column: Midnight Ink Workflow Overview */}
            <div className="lg:col-span-5">
              <div className="bg-ink text-ivory rounded-sm border border-ink overflow-hidden">
                <div className="px-5 py-4 border-b border-ivory/15 flex items-center justify-between">
                  <div>
                    <p className="font-display font-semibold text-xs text-ivory">
                      Matter Progression
                    </p>
                    <p className="text-[11px] text-ivory/65 mt-0.5">
                      End-to-end platform flow
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded-sm bg-lime text-ink text-[10px] font-semibold uppercase tracking-wider">
                    4 Steps
                  </span>
                </div>

                <div className="p-5 space-y-2.5 text-xs">
                  {PROGRESSION_OVERVIEW.map((item) => (
                    <div
                      key={item.number}
                      className="p-3.5 rounded-sm border border-ivory/15 bg-ivory/5 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-0.5 rounded-sm font-bold ${item.badgeClass}`}>
                          {item.number}
                        </span>
                        <span className="font-medium text-ivory">{item.title}</span>
                      </div>
                      <span className="text-ivory/60">{item.tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step User Journey (Editorial Index) */}
      <section id="process" className="scroll-mt-20 py-16 lg:py-24 border-b border-ink/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-12">
          <div className="max-w-2xl flex flex-col gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cobalt">
              Step-by-Step
            </span>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.02em] text-ink text-balance">
              From First Question to Organized Matter.
            </h2>
          </div>

          <ol className="border-t border-ink/20">
            {PROCESS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.number}
                  className="py-9 border-b border-ink/15 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                >
                  <div className="lg:col-span-2 flex items-center gap-3">
                    <span className="font-display font-bold text-2xl text-cobalt">
                      {item.number}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-sm text-[10px] font-semibold uppercase tracking-wider ${
                        item.isStep1
                          ? "bg-lime text-ink"
                          : "bg-ink/10 text-ink"
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <div className="lg:col-span-6 flex flex-col gap-2.5">
                    <div className="flex items-center gap-2.5">
                      <Icon className="h-5 w-5 text-ink shrink-0" aria-hidden="true" />
                      <h3 className="font-display font-semibold text-xl sm:text-2xl text-ink">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base text-ink/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="lg:col-span-4 border border-ink/15 rounded-sm p-4 bg-ivory text-xs flex items-center justify-between">
                    <span className="font-medium text-ink">{item.metaTitle}</span>
                    {item.isStep4 ? (
                      <span className="px-2 py-0.5 rounded-sm bg-lime text-ink font-semibold">
                        {item.metaValue}
                      </span>
                    ) : (
                      <span
                        className={
                          item.isStep1
                            ? "text-cobalt font-semibold"
                            : "text-ink/65"
                        }
                      >
                        {item.metaValue}
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Role Explanations: Individuals & Advocates (Contrasting Split) */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 border border-ink/20 rounded-sm overflow-hidden">
            {/* For Individuals (Midnight Ink) */}
            <article className="bg-ink text-ivory p-8 sm:p-12 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-4">
                <span className="px-2.5 py-1 rounded-sm bg-lime text-ink text-[11px] font-semibold uppercase tracking-wider w-fit">
                  Individual Experience
                </span>
                <h2 className="font-display font-semibold text-3xl text-ivory">
                  For Individuals
                </h2>
                <p className="text-base leading-relaxed text-ivory/80">
                  Start by exploring general legal guides or asking our guest assistant a
                  basic question. When you are ready for personal assistance, create an
                  account to submit a structured legal request, share supporting records
                  securely, and track your matter with an advocate.
                </p>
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

            {/* For Advocates (Warm Ivory) */}
            <article className="bg-ivory text-ink p-8 sm:p-12 flex flex-col justify-between gap-8 border-t md:border-t-0 md:border-l border-ink/20">
              <div className="flex flex-col gap-4">
                <span className="px-2.5 py-1 rounded-sm bg-cobalt text-ivory text-[11px] font-semibold uppercase tracking-wider w-fit">
                  Advocate Experience
                </span>
                <h2 className="font-display font-semibold text-3xl text-ink">
                  For Advocates
                </h2>
                <p className="text-base leading-relaxed text-ink/75">
                  Receive well-organized legal requests with clear context before your
                  first consultation. Review submitted details, collaborate with clients on
                  documents and timelines, and keep every matter&apos;s progress structured
                  in one place.
                </p>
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
    </div>
  );
}
