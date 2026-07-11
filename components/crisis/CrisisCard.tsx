import Link from "next/link";
import { Crisis } from "../../lib/types";
import { Card } from "../ui/Card";
import { Heading } from "../ui/Heading";
import { Text } from "../ui/Text";
import { UrgencyBadge } from "./UrgencyBadge";
import { FundProgress } from "./FundProgress";
import { Skeleton } from "../ui/Skeleton";

export interface CrisisCardProps {
  crisis?: Crisis;
  loading?: boolean;
}

export function CrisisCard({ crisis, loading = false }: CrisisCardProps) {
  if (loading || !crisis) {
    return (
      <Card className="p-6">
        <div className="flex justify-between items-start mb-4">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-6 w-20" />
        </div>
        <Skeleton className="h-6 w-3/4 mb-3" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-5/6 mb-6" />
        <FundProgress loading />
      </Card>
    );
  }

  return (
    <Link
      href={`/crisis/${crisis.id}`}
      className="group block focus-visible:outline-none rounded-card"
      aria-label={`View details for ${crisis.title} in ${crisis.location}`}
    >
      <Card
        hoverable
        className="p-6 h-full flex flex-col justify-between group-focus-visible:ring-2 group-focus-visible:ring-ongoing group-focus-visible:ring-offset-2"
      >
        <div>
          {/* Location & Urgency */}
          <div className="flex justify-between items-start gap-4 mb-4">
            <span className="text-[11px] font-bold text-muted uppercase tracking-wider flex items-center gap-1">
              📍 {crisis.location}
            </span>
            <UrgencyBadge tier={crisis.urgencyTier} />
          </div>

          {/* Title & Summary */}
          <Heading level={3} className="mb-2 group-hover:text-ongoing transition-colors duration-150">
            {crisis.title}
          </Heading>
          <Text variant="body" muted className="line-clamp-2 mb-6">
            {crisis.summary}
          </Text>
        </div>

        {/* Fund Progress Indicator */}
        <FundProgress
          fundRaised={crisis.fundRaised}
          fundGoal={crisis.fundGoal}
          size="sm"
        />
      </Card>
    </Link>
  );
}
