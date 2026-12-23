import Link from "next/link";

const TOPICS = [
  {
    title: "Current preview",
    body: "This frontend uses sample content and local interface state. Authentication, contact delivery, document storage, messaging, and AI services are not connected in this build. The preview is not designed for confidential or sensitive information; please do not enter it.",
  },
  {
    title: "Information a production service may handle",
    body: "A future version may need account and profile details, legal-assistance request information, messages, document metadata and files, and AI questions or analysis inputs. The exact data collected and the purposes for each use have not yet been finalized.",
  },
  {
    title: "Access, storage, and retention",
    body: "Production access rules, storage locations, retention periods, deletion procedures, service providers, and user choices must be defined and tested before real information is collected. This preview makes no claim that those controls are active.",
  },
  {
    title: "Before production",
    body: "The completed policy must describe actual data flows and user rights, and be reviewed by qualified privacy and legal professionals. Do not treat this draft as a final privacy policy or a guarantee about data handling.",
  },
];

export default function PrivacyPage() {
  return (
    <article className="py-section-sm lg:py-section-lg">
      <div className="max-w-4xl mx-auto px-gutter-md sm:px-page-margin space-y-gutter-xl">
        <header className="space-y-gutter-sm">
          <span className="w-12 h-0.5 bg-accent rounded-full block" aria-hidden="true" />
          <p className="font-label text-label-sm text-light-primary dark:text-dark-primary">
            Draft preview notice — production policy pending
          </p>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background dark:text-dark-on-background">
            Privacy Notice
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
            This page describes the current prototype status and the privacy work
            required before Nyaya Saarathi handles real user information.
          </p>
        </header>

        <div className="p-gutter-lg rounded-md bg-amber-50 border border-amber-200 text-amber-950 font-body text-body-sm">
          Do not enter real case facts, identity documents, private communications, or
          other sensitive personal information into this preview.
        </div>

        <div className="space-y-gutter-lg">
          {TOPICS.map((topic) => (
            <section key={topic.title} className="space-y-2">
              <h2 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
                {topic.title}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {topic.body}
              </p>
            </section>
          ))}
        </div>

        <nav aria-label="Related information" className="flex flex-wrap gap-gutter-md">
          <Link href="/terms" className="font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline">
            Read the Terms of Use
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
