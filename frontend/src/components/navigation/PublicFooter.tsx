import Link from "next/link";
import { Scale } from "lucide-react";

export function PublicFooter() {
  return (
    <footer id="contact" className="bg-white border-t border-line pt-14 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-line">
          <div className="md:col-span-5 flex flex-col gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric rounded-xl"
            >
              <span className="w-9 h-9 rounded-xl ai-gradient flex items-center justify-center text-white shrink-0">
                <Scale className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-display font-bold text-lg text-ink">
                Nyaya Saarathi
              </span>
            </Link>
            <p className="text-sm text-muted max-w-sm leading-relaxed">
              An Indian digital legal assistance platform bringing legal information,
              advocate connection, and organized matter management together.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-display font-bold text-sm text-ink">Platform</h3>
            <ul className="flex flex-col gap-2 text-sm text-muted">
              <li>
                <Link href="/about" className="hover:text-electric transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-electric transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="hover:text-electric transition-colors"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="hover:text-electric transition-colors"
                >
                  Legal Resources
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-electric transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            <h3 className="font-display font-bold text-sm text-ink">
              Governance &amp; Legal
            </h3>
            <ul className="flex flex-col gap-2 text-sm text-muted">
              <li>
                <Link href="/privacy" className="hover:text-electric transition-colors">
                  Privacy Policy (Preview)
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-electric transition-colors">
                  Terms and Conditions (Preview)
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="hover:text-electric transition-colors"
                >
                  Public Legal Knowledge Library
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="hover:text-electric transition-colors"
                >
                  Get Started (Individual / Advocate)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-muted">
          <p>© 2026 Nyaya Saarathi. All rights reserved.</p>
          <p>Informational platform; not a substitute for formal legal counsel.</p>
        </div>
      </div>
    </footer>
  );
}
