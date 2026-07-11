import * as React from "react";
import { Card } from "../ui/Card";
import { formatNumber } from "../../lib/utils";
import { Skeleton } from "../ui/Skeleton";

export interface CrisisMetaProps {
  location?: string;
  peopleAffected?: number;
  loading?: boolean;
}

export function CrisisMeta({
  location,
  peopleAffected,
  loading = false,
}: CrisisMetaProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4">
          <Skeleton className="h-3 w-12 mb-1.5" />
          <Skeleton className="h-5 w-20" />
        </Card>
        <Card className="p-4">
          <Skeleton className="h-3 w-16 mb-1.5" />
          <Skeleton className="h-5 w-24" />
        </Card>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4">
      {/* Location Box */}
      <Card className="p-4 border border-zinc-200/80 bg-zinc-50/30">
        <span className="text-[10px] font-bold text-muted uppercase tracking-wider block mb-1.5 select-none">
          Location
        </span>
        <span className="text-sm font-bold text-text flex items-center gap-1.5">
          <span className="select-none">📍</span> {location}
        </span>
      </Card>

      {/* People Affected Box */}
      <Card className="p-4 border border-zinc-200/80 bg-zinc-50/30">
        <span className="text-[10px] font-bold text-muted uppercase tracking-wider block mb-1.5 select-none">
          Impact Scope
        </span>
        <span className="text-sm font-bold text-text flex items-center gap-1.5">
          <span className="select-none">👥</span> {peopleAffected ? `${formatNumber(peopleAffected)} Help Needed` : "Assistance"}
        </span>
      </Card>
    </div>
  );
}
