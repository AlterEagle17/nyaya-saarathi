import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-label text-label-sm border",
  {
    variants: {
      variant: {
        default:
          "bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border-light-border dark:border-dark-border",
        primary:
          "bg-primary-95 text-light-primary border-primary-90 dark:bg-dark-surface-container dark:text-dark-primary dark:border-dark-border",
        gold: "bg-tertiary-95 text-on-accent border-accent/40 dark:bg-dark-surface-container dark:text-tertiary-90",
        success:
          "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-200 dark:border-emerald-800",
        warning:
          "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-200 dark:border-amber-800",
        danger:
          "bg-red-50 text-red-800 border-red-200 dark:bg-red-950/40 dark:text-red-200 dark:border-red-800",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
