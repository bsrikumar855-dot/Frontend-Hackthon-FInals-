"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { Heading } from "../ui/Heading";
import { Text } from "../ui/Text";
import { Skeleton } from "../ui/Skeleton";

export interface BeforeAfterCardProps {
  label?: string;
  beforeImageUrl?: string;
  afterImageUrl?: string;
  beforeCaption?: string;
  afterCaption?: string;
  loading?: boolean;
}

export function BeforeAfterCard({
  label,
  beforeImageUrl,
  afterImageUrl,
  beforeCaption = "Before response",
  afterCaption = "After response",
  loading = false,
}: BeforeAfterCardProps) {
  if (loading) {
    return (
      <Card className="overflow-hidden p-5 space-y-4">
        <Skeleton className="h-5 w-40" />
        <div className="grid grid-cols-2 gap-3">
          <Skeleton className="h-36 rounded-lg" />
          <Skeleton className="h-36 rounded-lg" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      </Card>
    );
  }

  const ImagePlaceholder = ({ caption }: { caption: string }) => (
    <div className="flex h-40 items-center justify-center rounded-xl border border-zinc-200/70 bg-gradient-to-br from-zinc-50 to-white px-4 text-center text-xs font-semibold text-muted">
      {caption}
    </div>
  );

  return (
    <Card className="overflow-hidden p-5 sm:p-6">
      {label && <Heading level={4} className="mb-5 text-sm font-bold">{label}</Heading>}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
        <div>
          <div className="relative h-40 w-full overflow-hidden rounded-xl bg-zinc-100">
            {beforeImageUrl ? (
              <Image src={beforeImageUrl} alt="Before crisis response" fill className="object-cover" />
            ) : (
              <ImagePlaceholder caption="Situation before relief reached the area" />
            )}
          </div>
          <div className="mt-3 flex items-center gap-2">
            <Badge variant="urgent" className="px-2 py-0.5 text-[9px]">Before</Badge>
            <Text variant="caption" muted className="text-[11px] leading-snug">{beforeCaption}</Text>
          </div>
        </div>

        <div className="hidden h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-muted shadow-sm sm:flex" aria-hidden="true">
          <ArrowRight className="h-4 w-4" />
        </div>

        <div>
          <div className="relative h-40 w-full overflow-hidden rounded-xl bg-zinc-100">
            {afterImageUrl ? (
              <Image src={afterImageUrl} alt="After crisis response" fill className="object-cover" />
            ) : (
              <ImagePlaceholder caption="Progress after verified aid delivery" />
            )}
          </div>
          <div className="mt-3 flex items-center gap-2">
            <Badge variant="trust" className="px-2 py-0.5 text-[9px]">After</Badge>
            <Text variant="caption" muted className="text-[11px] leading-snug">{afterCaption}</Text>
          </div>
        </div>
      </div>
    </Card>
  );
}
