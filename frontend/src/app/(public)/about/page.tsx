import Link from "next/link";
import { Accessibility, Eye, Flag, Gavel, ShieldCheck } from "lucide-react";

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Trust & Integrity",
    description:
      "Respecting confidentiality and presenting clear, honest boundaries between general legal information and formal legal counsel.",
  },
  {
    icon: Accessibility,
    title: "Plain-Spoken Clarity",
    description:
      "Replacing unnecessary legal jargon with structured, readable explanations so citizens can take informed next steps.",
  },
  {
    icon: Gavel,
    title: "Dignified Craft",
    description:
      "Thoughtful, distraction-free tools designed for serious legal matters and dependable collaboration.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="py-section-sm lg:py-section-lg border-b border-light-border dark:border-dark-border">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin lg:px-gutter-xl space-y-gutter-md">
          <span className="w-12 h-0.5 bg-accent rounded-full block" aria-hidden="true" />
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background dark:text-dark-on-background max-w-3xl">
            About Nyaya Saarathi
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-3xl">
            Nyaya Saarathi is an Indian digital legal assistance platform built to make
            legal information, advocate discovery, and matter organization simpler and
            more approachable for both individuals and legal professionals.
          </p>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-lg bg-light-surface-container dark:bg-dark-surface border-b border-light-border dark:border-dark-border">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin lg:px-gutter-xl grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <article className="p-gutter-xl rounded-md bg-light-surface dark:bg-dark-surface-container border border-light-border dark:border-dark-border space-y-gutter-sm">
            <div className="w-10 h-10 rounded flex items-center justify-center bg-light-surface-container dark:bg-dark-surface text-light-primary dark:text-dark-primary">
              <Flag className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Our Mission
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              To bridge the gap between citizens seeking reliable legal support and
              qualified advocates in India by offering clear legal awareness, structured
              request intake, and organized matter workflows.
            </p>
          </article>

          <article className="p-gutter-xl rounded-md bg-light-surface dark:bg-dark-surface-container border border-light-border dark:border-dark-border space-y-gutter-sm">
            <div className="w-10 h-10 rounded flex items-center justify-center bg-light-surface-container dark:bg-dark-surface text-light-primary dark:text-dark-primary">
              <Eye className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Our Vision
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              A more transparent, navigable legal ecosystem where every individual
              understands their fundamental rights and every advocate can focus on
              meaningful legal guidance rather than fragmented paperwork.
            </p>
          </article>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-lg border-b border-light-border dark:border-dark-border">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin lg:px-gutter-xl space-y-gutter-md max-w-4xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-background dark:text-dark-on-background">
            Why Nyaya Saarathi?
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Navigating legal procedures in India can feel overwhelming when critical
            information is scattered and initial consultations lack structure. Nyaya
            Saarathi brings clarity to the first steps—helping individuals understand
            general legal concepts, organize their request details, and connect with
            advocates through a calm, dependable digital environment.
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            For advocates, the platform offers a disciplined way to review incoming
            legal requests, keep case notes and milestones structured, and communicate
            clearly with clients.
          </p>
        </div>
      </section>

      <section
        id="values"
        className="py-section-sm lg:py-section-lg bg-light-surface-container dark:bg-dark-surface border-b border-light-border dark:border-dark-border"
      >
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin lg:px-gutter-xl space-y-gutter-xl">
          <div className="space-y-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-background dark:text-dark-on-background">
              Our Core Values
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Principles that guide how we design legal information and assistance workflows.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <article
                  key={val.title}
                  className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface-container border border-light-border dark:border-dark-border space-y-gutter-sm"
                >
                  <div className="w-10 h-10 rounded flex items-center justify-center bg-light-surface-container dark:bg-dark-surface text-light-primary dark:text-dark-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {val.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {val.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-lg">
        <div className="max-w-4xl mx-auto px-gutter-md text-center space-y-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
            Our Commitment to Accessible Legal Assistance
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Whether you are exploring your rights through our public legal guides or
            preparing a formal request for an advocate, Nyaya Saarathi is committed to
            keeping legal knowledge and professional support within reach across India.
          </p>
          <div className="flex flex-wrap justify-center gap-gutter-md pt-gutter-xs">
            <Link
              href="/services"
              className="px-gutter-lg py-2.5 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors"
            >
              Explore Services
            </Link>
            <Link
              href="/contact"
              className="px-gutter-lg py-2.5 rounded border border-light-primary dark:border-dark-primary text-light-primary dark:text-dark-primary font-label text-label-lg hover:bg-light-surface-container transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
