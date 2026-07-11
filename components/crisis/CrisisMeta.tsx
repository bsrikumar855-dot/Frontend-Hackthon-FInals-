import { MapPin, Users } from "lucide-react";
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
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2" aria-label="Preparing crisis details">
        <Card className="p-4 min-h-[92px]">
          <Skeleton className="h-3 w-12 mb-1.5" />
          <Skeleton className="h-5 w-28" />
        </Card>
        <Card className="p-4 min-h-[92px]">
          <Skeleton className="h-3 w-16 mb-1.5" />
          <Skeleton className="h-5 w-32" />
        </Card>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Card className="p-4 border border-zinc-200/80 bg-zinc-50/30 min-h-[92px]">
        <span className="text-[10px] font-bold text-muted uppercase tracking-wider block mb-1.5 select-none">
          Location
        </span>
        <span className="text-sm font-bold text-text flex items-start gap-1.5 leading-relaxed break-words">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ongoing" aria-hidden="true" />
          {location}
        </span>
      </Card>

      <Card className="p-4 border border-zinc-200/80 bg-zinc-50/30 min-h-[92px]">
        <span className="text-[10px] font-bold text-muted uppercase tracking-wider block mb-1.5 select-none">
          Impact scope
        </span>
        <span className="text-sm font-bold text-text flex items-start gap-1.5 leading-relaxed break-words">
          <Users className="mt-0.5 h-4 w-4 shrink-0 text-ongoing" aria-hidden="true" />
          {peopleAffected ? `${formatNumber(peopleAffected)} people need support` : "Assistance needed"}
        </span>
      </Card>
    </div>
  );
}
