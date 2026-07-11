import { Badge } from "../ui/Badge";

export interface UrgencyBadgeProps {
  tier: "critical" | "urgent" | "ongoing";
  className?: string;
}

export function UrgencyBadge({ tier, className }: UrgencyBadgeProps) {
  const variantMap = {
    critical: "urgent" as const,
    urgent: "warning" as const,
    ongoing: "ongoing" as const,
  };

  const labelMap = {
    critical: "Critical",
    urgent: "Urgent",
    ongoing: "Ongoing",
  };

  return (
    <Badge variant={variantMap[tier]} className={className} aria-label={`${labelMap[tier]} urgency`}>
      {labelMap[tier]}
    </Badge>
  );
}
