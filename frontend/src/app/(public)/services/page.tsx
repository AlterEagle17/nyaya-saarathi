import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Bot,
  Briefcase,
  FileText,
  Upload,
  UserSearch,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const SERVICES = [
  {
    icon: FileText,
    title: "Legal Request Submission",
    description:
      "Outline your legal concern and key background details in a structured format prepared for timely advocate review.",
    href: "/how-it-works",
  },
  {
    icon: UserSearch,
    title: "Advocate Connection",
    description:
      "Explore advocate profiles and prepare to request a professional review. Advocate search and verification are demonstration-only in this build.",
    href: "/how-it-works",
  },
  {
    icon: Briefcase,
    title: "Case Management",
    description:
      "Keep matter records, hearing timelines, and case-related notes organized in one dedicated, structured workspace.",
    href: "/how-it-works",
  },
  {
    icon: Bot,
    title: "AI Legal Information Assistant",
    description:
      "Explore general legal concepts, rights, and procedural steps through an accessible conversational assistant.",
    href: "/resources",
  },
  {
    icon: BookOpen,
    title: "Legal Resources and Guides",
    description:
      "Browse curated educational handbooks covering consumer rights, family law, FIR procedures, and constitutional duties.",
    href: "/resources",
  },
  {
    icon: Upload,
    badge: "Signed-In Users",
    title: "Document and Evidence Sharing",
    description:
      "A platform capability for authenticated users to securely attach agreements, notices, and supporting records for review.",
    href: "/login",
  },
];

export default function ServicesPage() {
  return (
    <div className="py-section-sm lg:py-section-lg">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin lg:px-gutter-xl space-y-gutter-xl">
        <div className="space-y-gutter-sm max-w-3xl">
          <span className="w-12 h-0.5 bg-accent rounded-full block" aria-hidden="true" />
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background dark:text-dark-on-background">
            Our Legal Assistance Services
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Structured tools designed to support individuals and advocates across each
            stage of a legal matter—from initial legal awareness to organized case
            collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {SERVICES.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="h-full flex flex-col justify-between gap-gutter-lg p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border"
              >
                <div className="space-y-gutter-md">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded flex items-center justify-center bg-light-surface-container dark:bg-dark-surface-container text-light-primary dark:text-dark-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    {item.badge ? <Badge variant="gold">{item.badge}</Badge> : null}
                  </div>
                  <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    {item.title}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {item.description}
                  </p>
                </div>
                <div>
                  <Link
                    href={item.href}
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
    </div>
  );
}
