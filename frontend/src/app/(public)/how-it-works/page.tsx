import Link from "next/link";
import { FileEdit, FolderOpen, Gavel, Handshake, User, UserPlus } from "lucide-react";

const WORKFLOW_STEPS = [
  {
    step: 1,
    icon: UserPlus,
    title: "Create Your Account",
    description:
      "Sign up as an individual seeking legal assistance or register as an advocate ready to review incoming matters.",
  },
  {
    step: 2,
    icon: FileEdit,
    title: "Submit a Legal Request",
    description:
      "Share the key context, category, and relevant background of your legal matter in a clear, structured request.",
  },
  {
    step: 3,
    icon: Handshake,
    title: "Connect with an Advocate",
    description:
      "An advocate may review your request and decide whether to begin a conversation. A separate case-engagement decision follows only if both sides choose to proceed.",
  },
  {
    step: 4,
    icon: FolderOpen,
    title: "Manage Your Legal Matter",
    description:
      "Keep matter updates, timelines, documents, and next steps organized in one structured workspace.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="py-section-sm lg:py-section-lg">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin lg:px-gutter-xl space-y-section-sm">
        <div className="space-y-gutter-sm max-w-3xl">
          <span className="w-12 h-0.5 bg-accent rounded-full block" aria-hidden="true" />
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background dark:text-dark-on-background">
            A Clear Path to Legal Assistance
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Four straightforward steps from creating your profile to organizing and
            managing your legal matter with an advocate.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {WORKFLOW_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.step}
                className="p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-gutter-md"
              >
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-full bg-light-primary dark:bg-cta text-light-on-primary flex items-center justify-center font-label text-label-sm">
                    {item.step}
                  </span>
                  <Icon
                    className="h-5 w-5 text-light-primary dark:text-dark-primary"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {item.title}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ol>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <article className="p-gutter-xl rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col justify-between gap-gutter-lg">
            <div className="space-y-gutter-md">
              <div className="w-11 h-11 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-border dark:border-dark-border flex items-center justify-center text-light-primary dark:text-dark-primary">
                <User className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                For Individuals
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Start by exploring general legal guides or asking our guest assistant a
                basic question. When you are ready for personal assistance, create an
                account to submit a structured legal request, share supporting records
                through the planned secure workflow, and track your matter with an
                advocate. Account and request services are not connected in this preview.
              </p>
            </div>
            <div>
              <Link
                href="/register/individual"
                className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded bg-light-primary dark:bg-cta text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors"
              >
                Get Legal Assistance
              </Link>
            </div>
          </article>

          <article className="p-gutter-xl rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col justify-between gap-gutter-lg">
            <div className="space-y-gutter-md">
              <div className="w-11 h-11 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-border dark:border-dark-border flex items-center justify-center text-light-primary dark:text-dark-primary">
                <Gavel className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                For Advocates
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Receive well-organized legal requests with clear context before your
                first consultation. Review submitted details and keep each matter&apos;s
                progress structured in one place. Verification and request services are
                not connected in this preview.
              </p>
            </div>
            <div>
              <Link
                href="/register/advocate"
                className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded border border-light-primary dark:border-dark-primary text-light-primary dark:text-dark-primary font-label text-label-lg hover:bg-light-surface-container transition-colors"
              >
                Join as an Advocate
              </Link>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
