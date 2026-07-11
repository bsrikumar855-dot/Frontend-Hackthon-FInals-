"use client";

import * as React from "react";
import Image from "next/image";
import { Card } from "../ui/Card";
import { Heading } from "../ui/Heading";
import { Text } from "../ui/Text";
import { formatDate } from "../../lib/utils";
import { Skeleton } from "../ui/Skeleton";

export interface UpdateCardProps {
  date?: string;
  title?: string;
  body?: string;
  imageUrl?: string;
  loading?: boolean;
}

export function UpdateCard({
  date,
  title,
  body,
  imageUrl,
  loading = false,
}: UpdateCardProps) {
  if (loading) {
    return (
      <Card className="overflow-hidden">
        <Skeleton className="h-48 w-full rounded-none" />
        <div className="p-5 space-y-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      {imageUrl && (
        <div className="relative h-48 w-full bg-zinc-100">
          <Image
            src={imageUrl}
            alt={title ?? "Crisis update image"}
            fill
            className="object-cover"
          />
        </div>
      )}
      <div className="p-5">
        {date && (
          <Text variant="caption" muted className="mb-2 font-semibold uppercase tracking-wider">
            {formatDate(date)}
          </Text>
        )}
        <Heading level={3} className="mb-2 text-[17px]">
          {title}
        </Heading>
        <Text muted className="leading-relaxed text-sm">
          {body}
        </Text>
      </div>
    </Card>
  );
}
