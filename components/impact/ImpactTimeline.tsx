"use client";

import { ImpactTimelineCard } from "./ImpactTimelineCard";
import { Heading } from "../ui/Heading";
import { Text } from "../ui/Text";
import { Skeleton } from "../ui/Skeleton";

export interface ImpactTimelineProps {
  updates?: {
    date: string;
    title: string;
    body: string;
    imageUrl?: string;
  }[];
  loading?: boolean;
}

export function ImpactTimeline({ updates = [], loading = false }: ImpactTimelineProps) {
  // Loading state — show 3 skeleton cards
  if (loading) {
    return (
      <div className="space-y-0">
        {[0, 1, 2].map((i) => (
          <ImpactTimelineCard key={i} loading isLast={i === 2} />
        ))}
      </div>
    );
  }

  // Empty state per spec — specific, empathetic copy
  if (updates.length === 0) {
    return (
      <div className="py-20 text-center">
        <div className="text-5xl mb-4 select-none" role="img" aria-label="Clock">
          🕐
        </div>
        <Heading level={3} className="mb-2 text-text">
          No Updates Yet
        </Heading>
        <Text muted>
          Updates delayed — next check-in expected within 24 hours.
          <br />
          Follow this cause to receive notifications when new updates are posted.
        </Text>
      </div>
    );
  }

  return (
    <div className="space-y-0">
      {updates.map((update, index) => (
        <ImpactTimelineCard
          key={`${update.date}-${index}`}
          date={update.date}
          title={update.title}
          body={update.body}
          imageUrl={update.imageUrl}
          isLast={index === updates.length - 1}
        />
      ))}
    </div>
  );
}
