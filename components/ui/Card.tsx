import * as React from "react";
import { cn } from "../../lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export function Card({ className, hoverable = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "bg-surface border border-zinc-200/80 rounded-card shadow-sm overflow-hidden transition-all duration-200",
        hoverable && "hover:shadow-md hover:border-zinc-300",
        className
      )}
      {...props}
    />
  );
}
