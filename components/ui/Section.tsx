import * as React from "react";
import { cn } from "../../lib/utils";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  size?: "sm" | "md" | "lg" | "none";
}

export function Section({ className, size = "md", ...props }: SectionProps) {
  const sizes = {
    sm: "py-8 md:py-12",
    md: "py-12 md:py-20",
    lg: "py-16 md:py-28",
    none: "py-0",
  };

  return (
    <section
      className={cn(sizes[size], className)}
      {...props}
    />
  );
}
