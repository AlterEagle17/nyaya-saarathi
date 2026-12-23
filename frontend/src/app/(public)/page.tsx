import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Bot,
  FileText,
  FolderOpen,
  Gavel,
  Handshake,
  MessageSquare,
  Scale,
  User,
  UserSearch,
  Briefcase,
} from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: BookOpen,
    title: "Legal Information",
    description: "Explore general legal information.",
  },
  {
    icon: Handshake,
    title: "Advocate Connection",
    description: "Connect with legal professionals.",
  },
  {
    icon: FolderOpen,
    title: "Organized Case Management",
    description: "Keep legal matter information organized.",
  },
  {
    icon: MessageSquare,
    title: "AI Legal Assistance",
    description: "Explore legal information with AI-powered support.",
  },
];

const SERVICES = [
  {
    icon: FileText,
    title: "Legal Request Submission",
    description:
      "Preview the planned structured request flow. Submission and professional review are not connected.",
    href: "/how-it-works",
  },
  {
    icon: UserSearch,
    title: "Advocate Connection",
    description:
      "Preview sample advocate discovery. Profiles, verification, and requests are not connected.",
    href: "/services",
  },
  {
    icon: Briefcase,
    title: "Case Management",
    description:
      "Preview a sample workspace for matter records and timelines; no data is saved to a case service.",
    href: "/how-it-works",
  },
  {
    icon: Bot,
    title: "AI Legal Information Assistant",
    description:
      "Preview the assistant interface. AI responses and retrieval services are not connected.",
    href: "/resources",
  },
];

const STEPS = [
  {
    step: 1,
    title: "Create an Account",
    description:
      "The planned experience includes individual and advocate profiles; registration is not active in this preview.",
  },
  {
    step: 2,
    title: "Submit a Legal Request",
    description:
      "A future request flow will collect key context in an organized format.",
  },
  {
    step: 3,
    title: "Lawyer Reviews the Request",
    description:
      "The planned workflow allows an advocate to review a submitted request.",
  },
  {
    step: 4,
    title: "Manage Your Legal Matter",
    description:
      "A future workspace will organize matter updates, documents, and next steps.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="py-section-sm lg:py-section-lg border-b border-light-border dark:border-dark-border">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-section-sm items-center">
            <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
              <div className="inline-flex items-center gap-gutter-sm px-3 py-1.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-border dark:border-dark-border">
                <span className="w-2 h-2 rounded-full bg-accent shrink-0" aria-hidden="true" />
                <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                  Frontend Preview • Indian Legal Assistance Concept
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background dark:text-dark-on-background text-balance max-w-2xl">
                Legal Assistance, Made Easier to Navigate.
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
                Explore sample legal information, advocate discovery, and matter
                management screens for a planned legal-assistance platform.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-lg hover:bg-light-secondary dark:hover:bg-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors duration-state-change ease-state-change"
                >
                  Get Started
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-light-primary dark:border-dark-primary text-light-primary dark:text-dark-primary bg-transparent hover:bg-light-surface-container dark:hover:bg-dark-surface-container font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors duration-state-change ease-state-change"
                >
                  Explore Services
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-lg overflow-hidden border border-light-border dark:border-dark-border bg-light-surface-container dark:bg-dark-surface">
                <Image
                  src="/images/landing/hero-judicial-pillars.png"
                  alt="Indian advocate in black coat and white neckband guiding a client through legal documents in a warm sunlit law chamber"
                  width={900}
                  height={660}
                  priority
                  className="w-full h-80 sm:h-96 lg:h-[440px] object-cover"
                />
                <div
                  className="absolute inset-0 bg-light-primary/10 dark:bg-dark-background/30 pointer-events-none"
                  aria-hidden="true"
                />
                <div
                  className="absolute bottom-0 inset-x-0 h-1 bg-accent/70 pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Highlights */}
      <section
        aria-label="Platform Highlights"
        className="py-gutter-xl lg:py-section-sm bg-light-surface-container dark:bg-dark-surface border-b border-light-border dark:border-dark-border"
      >
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin lg:px-gutter-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-lg items-stretch">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="h-full flex flex-col gap-gutter-sm p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface-container border border-light-border dark:border-dark-border"
                >
                  <div className="w-10 h-10 rounded flex items-center justify-center bg-light-surface-container dark:bg-dark-surface text-light-primary dark:text-dark-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {item.title}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-section-sm lg:py-section-lg border-b border-light-border dark:border-dark-border">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin lg:px-gutter-xl">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-gutter-md">
            <span className="w-12 h-0.5 bg-accent rounded-full" aria-hidden="true" />
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-background dark:text-dark-on-background text-balance">
              Legal Support, Within Reach.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
              Nyaya Saarathi aims to make legal assistance easier to navigate by
              bringing legal information, access to advocates, and organized legal
              matter management together in one platform.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-section-sm lg:py-section-lg bg-light-surface-container dark:bg-dark-surface border-b border-light-border dark:border-dark-border">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-background dark:text-dark-on-background">
              Explore Our Services
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Structured tools designed to support individuals and advocates across each
              stage of a legal matter.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="h-full flex flex-col justify-between gap-gutter-lg p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface-container border border-light-border dark:border-dark-border"
                >
                  <div className="flex flex-col gap-gutter-md">
                    <div className="w-10 h-10 rounded flex items-center justify-center bg-light-surface-container dark:bg-dark-surface text-light-primary dark:text-dark-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                      {service.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {service.description}
                    </p>
                  </div>
                  <div>
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-section-sm lg:py-section-lg border-b border-light-border dark:border-dark-border">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-background dark:text-dark-on-background">
              A Clear Path to Legal Assistance.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Four straightforward steps from submitting your request to managing your
              legal matter.
            </p>
          </div>

          <ol className="grid grid-cols-1 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {STEPS.map((item) => (
              <li
                key={item.step}
                className="flex flex-col gap-gutter-md p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="w-8 h-8 rounded-full bg-light-primary dark:bg-cta text-light-on-primary flex items-center justify-center font-label text-label-sm shrink-0">
                    {item.step}
                  </span>
                  <span
                    className="h-px flex-1 bg-light-border dark:bg-dark-border"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* User Pathways */}
      <section className="py-section-sm lg:py-section-lg bg-light-surface-container dark:bg-dark-surface border-b border-light-border dark:border-dark-border">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin lg:px-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            <article className="h-full flex flex-col justify-between gap-gutter-xl p-gutter-xl rounded-lg bg-light-surface dark:bg-dark-surface-container border border-light-border dark:border-dark-border">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-12 h-12 rounded-md flex items-center justify-center bg-light-surface-container dark:bg-dark-surface border border-light-border dark:border-dark-border text-light-primary dark:text-dark-primary">
                  <User className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  For Individuals
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
                  Looking for legal assistance? Explore the platform, submit your legal
                  request, and explore advocate profiles. Verification is not active in
                  this preview.
                </p>
              </div>
              <div>
                <Link
                  href="/register/individual"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors duration-state-change"
                >
                  Get Legal Assistance
                </Link>
              </div>
            </article>

            <article className="h-full flex flex-col justify-between gap-gutter-xl p-gutter-xl rounded-lg bg-light-surface dark:bg-dark-surface-container border border-light-border dark:border-dark-border">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-12 h-12 rounded-md flex items-center justify-center bg-light-surface-container dark:bg-dark-surface border border-light-border dark:border-dark-border text-light-primary dark:text-dark-primary">
                  <Gavel className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  For Advocates
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
                  Join the platform to review incoming legal requests, complete Bar
                  Council verification, and organize your professional matters.
                </p>
              </div>
              <div>
                <Link
                  href="/register/advocate"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-light-primary dark:border-dark-primary text-light-primary dark:text-dark-primary bg-transparent hover:bg-light-surface-container dark:hover:bg-dark-surface font-label text-label-lg transition-colors duration-state-change"
                >
                  Join as an Advocate
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-section-sm lg:py-section-lg bg-light-primary dark:bg-dark-surface border-b border-light-border dark:border-dark-border">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin lg:px-gutter-xl">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-gutter-lg">
            <span className="w-12 h-0.5 bg-accent rounded-full" aria-hidden="true" />
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-primary dark:text-dark-on-surface text-balance">
              Take Your Next Step With Nyaya Saarathi.
            </h2>
            <p className="font-body text-body-lg text-light-on-primary/90 dark:text-dark-on-surface-variant max-w-prose">
              Explore a more organized way to access legal assistance and manage your
              legal matters.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-gutter-md">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-light-surface dark:bg-cta text-light-primary dark:text-on-cta font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change"
              >
                Get Started
              </Link>
              <Link
                href="/individual/dashboard"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded border border-light-on-primary/40 text-light-on-primary dark:border-dark-border dark:text-dark-on-surface font-label text-label-lg hover:bg-light-on-primary/10 transition-colors duration-state-change"
              >
                <Scale className="h-4 w-4" aria-hidden="true" />
                <span>Explore Portal Previews</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
