import Link from "next/link";
import { Logo } from "@/components/common/Logo";

export function PublicFooter() {
  return (
    <footer className="bg-light-background dark:bg-dark-background border-t border-light-border dark:border-dark-border pt-section-sm pb-24">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-light-border dark:border-dark-border">
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
            <Logo href="/" compact />
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-sm">
              A frontend preview of a planned Indian digital legal-assistance platform.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-light-on-background dark:text-dark-on-background">
              Platform
            </h3>
            <ul className="flex flex-col gap-gutter-xs">
              <li>
                <Link
                  href="/about"
                  className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
                >
                  Legal Resources
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-light-on-background dark:text-dark-on-background">
              Governance &amp; Legal
            </h3>
            <ul className="flex flex-col gap-gutter-xs">
              <li>
                <Link
                  href="/privacy"
                  className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
                >
                  Privacy Notice (Preview)
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
                >
                  Terms of Use (Preview)
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
                >
                  Public Legal Knowledge Library
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
                >
                  Get Started (Individual / Advocate)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            © 2026 Nyaya Saarathi. All rights reserved.
          </p>
          <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Informational platform; not a substitute for formal legal counsel.
          </p>
        </div>
      </div>
    </footer>
  );
}
