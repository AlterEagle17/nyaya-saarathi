import { Badge, type BadgeProps } from "@/components/ui/badge";

export type StatusTone = "neutral" | "primary" | "gold" | "success" | "warning" | "danger";

const toneMap: Record<StatusTone, BadgeProps["variant"]> = {
  neutral: "default",
  primary: "primary",
  gold: "gold",
  success: "success",
  warning: "warning",
  danger: "danger",
};

interface StatusBadgeProps {
  label: string;
  tone?: StatusTone;
  className?: string;
}

export function StatusBadge({ label, tone = "neutral", className }: StatusBadgeProps) {
  return (
    <Badge variant={toneMap[tone]} className={className}>
      {label}
    </Badge>
  );
}
