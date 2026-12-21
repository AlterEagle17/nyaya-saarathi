import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface LoadingStateProps {
  title?: string;
  description?: string;
  className?: string;
}

export function LoadingState({
  title = "Loading...",
  description = "Preparing content for viewing.",
  className,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-gutter-xl text-center flex flex-col items-center gap-gutter-sm",
        className
      )}
    >
      <Loader2 className="h-6 w-6 animate-spin text-light-primary dark:text-dark-primary" aria-hidden="true" />
      <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
        {title}
      </p>
      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
        {description}
      </p>
    </div>
  );
}
