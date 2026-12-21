import * as React from "react";
import type { LucideIcon } from "lucide-react";
import { Inbox } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-gutter-xl text-center flex flex-col items-center gap-gutter-sm",
        className
      )}
    >
      <div className="w-11 h-11 rounded-full bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center text-light-primary dark:text-dark-primary">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
        {title}
      </h2>
      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
        {description}
      </p>
      {action ? <div className="pt-gutter-xs">{action}</div> : null}
    </div>
  );
}
