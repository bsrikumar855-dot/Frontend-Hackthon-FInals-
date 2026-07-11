import * as React from "react";
import { cn } from "../../lib/utils";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-shimmer bg-gradient-to-r from-zinc-100 via-zinc-200/70 to-zinc-100 bg-[length:220%_100%] rounded-md",
        className
      )}
      {...props}
    />
  );
}
