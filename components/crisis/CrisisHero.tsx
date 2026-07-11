import * as React from "react";
import { Heading } from "../ui/Heading";
import { Text } from "../ui/Text";
import { UrgencyBadge } from "./UrgencyBadge";
import { CrisisMeta } from "./CrisisMeta";
import { Skeleton } from "../ui/Skeleton";

export interface CrisisHeroProps {
  title?: string;
  location?: string;
  urgencyTier?: "critical" | "urgent" | "ongoing";
  summary?: string;
  peopleAffected?: number;
  loading?: boolean;
}

export function CrisisHero({
  title,
  location,
  urgencyTier,
  summary,
  peopleAffected,
  loading = false,
}: CrisisHeroProps) {
  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-6 w-24" />
        <Skeleton className="h-12 w-11/12 md:w-3/4" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
        </div>
        <CrisisMeta loading />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Urgency Badge Indicator */}
      {urgencyTier && (
        <div className="flex">
          <UrgencyBadge tier={urgencyTier} />
        </div>
      )}

      {/* Main Editorial Heading */}
      {/* Spec: Crisis Detail hero H1 is font-serif (Instrument Serif) */}
      <Heading
        level={1}
        font="serif"
        className="text-[32px] sm:text-[40px] md:text-[48px] leading-[38px] sm:leading-[48px] md:leading-[56px] font-normal text-text tracking-tight"
      >
        {title}
      </Heading>

      {/* Summary Description */}
      <Text variant="body" className="text-[17px] sm:text-[19px] leading-[26px] sm:leading-[30px] text-muted max-w-3xl">
        {summary}
      </Text>

      {/* Meta grid */}
      <CrisisMeta location={location} peopleAffected={peopleAffected} />
    </div>
  );
}
