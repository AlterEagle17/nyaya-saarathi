import Link from "next/link";

const SECTIONS = [
  {
    title: "Preview status",
    body: "Nyaya Saarathi is currently a frontend demonstration. Account creation, legal requests, advocate verification, document storage, messaging, and AI services are not connected to production systems in this build.",
  },
  {
    title: "General information only",
    body: "Public resources and AI interface examples are for general awareness. They are not a substitute for advice from a qualified legal professional, and using this preview does not create an advocate-client relationship.",
  },
  {
    title: "No outcome or availability guarantee",
    body: "The preview does not guarantee that an advocate is available, that a request will be accepted, that any legal information is current or complete, or that a matter will have a particular outcome.",
  },
  {
    title: "Use of the preview",
    body: "Do not enter real case details, confidential communications, identity documents, or other sensitive personal information into preview forms. Do not rely on the demonstration content for a legal deadline or decision.",
  },
  {
    title: "Production terms",
    body: "These notes are a product-preview notice, not final terms of service. Platform rules, support processes, and user rights must be documented and reviewed before any production service is offered.",
  },
];

export default function TermsPage() {
  return (
    <article className="py-section-sm lg:py-section-lg">
      <div className="max-w-4xl mx-auto px-gutter-md sm:px-page-margin space-y-gutter-xl">
        <header className="space-y-gutter-sm">
          <span className="w-12 h-0.5 bg-accent rounded-full block" aria-hidden="true" />
          <p className="font-label text-label-sm text-light-primary dark:text-dark-primary">
            Draft preview notice — not final legal terms
          </p>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background dark:text-dark-on-background">
            Terms of Use
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
            These notes explain the limits of the Nyaya Saarathi website preview.
            They are not a contract or a substitute for a reviewed production policy.
          </p>
        </header>

        <div className="p-gutter-lg rounded-md bg-amber-50 border border-amber-200 text-amber-950 font-body text-body-sm">
          This is a demonstration build. Please do not submit real legal matters or
          confidential information.
        </div>

        <div className="space-y-gutter-lg">
          {SECTIONS.map((section) => (
            <section key={section.title} className="space-y-2">
              <h2 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
                {section.title}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <nav aria-label="Related information" className="flex flex-wrap gap-gutter-md">
          <Link href="/privacy" className="font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline">
            Read the Privacy Notice
          </Link>
          <Link href="/contact" className="font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline">
            Contact
          </Link>
          <Link href="/about" className="font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline">
            About Nyaya Saarathi
          </Link>
        </nav>
      </div>
    </article>
  );
}
