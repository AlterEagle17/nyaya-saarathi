"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Scale, X } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const PUBLIC_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Resources", href: "/resources" },
  { label: "Contact Us", href: "/contact" },
];

export function PublicNavbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur-sm border-b border-ink/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-20 gap-6">
          {/* Brand */}
          <Link
            href="/"
            className="inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
          >
            <span className="w-9 h-9 rounded-sm bg-ink text-ivory flex items-center justify-center shrink-0">
              <Scale className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="font-display font-bold text-lg tracking-tight text-ink leading-none">
                Nyaya Saarathi
              </span>
              <span className="text-[11px] font-medium text-ink/60 mt-1 tracking-wide">
                Legal Assistance Platform
              </span>
            </span>
          </Link>

          {/* Desktop Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {PUBLIC_LINKS.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(`${link.href}/`));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm transition-colors",
                    active
                      ? "font-semibold text-cobalt"
                      : "font-medium text-ink/75 hover:text-cobalt"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-5">
            <Link
              href="/login"
              className="text-sm font-semibold text-ink hover:text-cobalt transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-ink/20 bg-ivory text-ink hover:border-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-nav-panel"
          className="lg:hidden border-t border-ink/15 bg-ivory"
        >
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-5 py-5 flex flex-col gap-1"
          >
            {PUBLIC_LINKS.map((link, index) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(`${link.href}/`));
              const isLast = index === PUBLIC_LINKS.length - 1;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "py-2.5 text-sm font-medium transition-colors",
                    !isLast && "border-b border-ink/10",
                    active ? "text-cobalt font-semibold" : "text-ink/80 hover:text-cobalt"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-4 mt-2 border-t border-ink/15 flex flex-col gap-2.5">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-sm border border-ink/25 text-sm font-semibold text-ink hover:border-ink transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm bg-cobalt text-ivory text-sm font-semibold hover:bg-ink transition-colors"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
