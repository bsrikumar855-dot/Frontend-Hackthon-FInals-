"use client";

import { Clock3 } from "lucide-react";
import { ImpactTimelineCard } from "./ImpactTimelineCard";
import { Heading } from "../ui/Heading";
import { Text } from "../ui/Text";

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
  if (loading) {
    return (
      <div className="space-y-0" aria-label="Preparing verified impact updates">
        {[0, 1, 2].map((i) => <ImpactTimelineCard key={i} loading isLast={i === 2} />)}
      </div>
    );
  }

  if (updates.length === 0) {
    return (
      <div className="rounded-card border border-zinc-200/80 bg-surface px-6 py-16 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-muted" aria-hidden="true">
          <Clock3 className="h-6 w-6" />
        </div>
        <Heading level={3} className="mb-2 text-text">No updates yet</Heading>
        <Text muted className="mx-auto max-w-md">
          Updates are delayed. The next check-in is expected within 24 hours, and this space will show verified field progress when it arrives.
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

