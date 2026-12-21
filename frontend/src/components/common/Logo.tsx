import Link from "next/link";
import { Scale } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface LogoProps {
  href?: string;
  subtitle?: string;
  compact?: boolean;
  className?: string;
}

export function Logo({
  href = "/",
  subtitle,
  compact = false,
  className,
}: LogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded",
        className
      )}
    >
      <span
        className={cn(
          "rounded bg-light-primary dark:bg-dark-surface border border-accent/40 flex items-center justify-center text-light-on-primary dark:text-dark-primary shrink-0",
          compact ? "w-9 h-9" : "w-10 h-10"
        )}
      >
        <Scale className={compact ? "h-4 w-4" : "h-5 w-5"} aria-hidden="true" />
      </span>
      <span className="flex flex-col">
        <span
          className={cn(
            "font-headline text-light-on-background dark:text-dark-on-background leading-tight",
            compact ? "text-title-md" : "text-title-lg"
          )}
        >
          Nyaya Saarathi
        </span>
        {subtitle ? (
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant leading-none">
            {subtitle}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
