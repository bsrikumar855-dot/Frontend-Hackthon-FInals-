"use client";

import * as React from "react";
import Image from "next/image";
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
    <div className="flex h-36 items-center justify-center rounded-lg bg-zinc-100 text-xs text-muted font-medium text-center px-2">
      {caption}
    </div>
  );

  return (
    <Card className="overflow-hidden p-5">
      {label && (
        <Heading level={4} className="mb-4 text-sm font-bold">
          {label}
        </Heading>
      )}
      <div className="grid grid-cols-2 gap-3">
        {/* Before */}
        <div>
          <div className="relative h-36 w-full overflow-hidden rounded-lg bg-zinc-100">
            {beforeImageUrl ? (
              <Image src={beforeImageUrl} alt="Before crisis response" fill className="object-cover" />
            ) : (
              <ImagePlaceholder caption="Before" />
            )}
          </div>
          <div className="flex items-center gap-1.5 mt-2">
            <Badge variant="urgent" className="text-[9px] px-1.5 py-0.5">Before</Badge>
            <Text variant="caption" muted className="text-[11px]">{beforeCaption}</Text>
          </div>
        </div>

        {/* After */}
        <div>
          <div className="relative h-36 w-full overflow-hidden rounded-lg bg-zinc-100">
            {afterImageUrl ? (
              <Image src={afterImageUrl} alt="After crisis response" fill className="object-cover" />
            ) : (
              <ImagePlaceholder caption="After" />
            )}
          </div>
          <div className="flex items-center gap-1.5 mt-2">
            <Badge variant="trust" className="text-[9px] px-1.5 py-0.5">After</Badge>
            <Text variant="caption" muted className="text-[11px]">{afterCaption}</Text>
          </div>
        </div>
      </div>
    </Card>
  );
}
