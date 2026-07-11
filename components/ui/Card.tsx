import * as React from "react";
import { cn } from "../../lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export function Card({ className, hoverable = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "bg-surface border border-zinc-200/70 rounded-card shadow-[0_1px_2px_rgba(24,24,27,0.04),0_12px_32px_rgba(24,24,27,0.04)] overflow-hidden transition-[border-color,box-shadow,transform,background-color] duration-200 ease-out",
        hoverable && "hover:-translate-y-0.5 hover:border-zinc-300/90 hover:shadow-[0_10px_28px_rgba(24,24,27,0.08)]",
        className
      )}
      {...props}
    />
  );
}
