import * as React from "react";
import { cn } from "../../lib/utils";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-shimmer bg-gradient-to-r from-zinc-100 via-zinc-200/80 to-zinc-100 bg-[length:200%_100%] rounded-md",
        className
      )}
      {...props}
    />
  );
}
