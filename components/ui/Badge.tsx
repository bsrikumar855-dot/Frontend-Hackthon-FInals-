import * as React from "react";
import { cn } from "../../lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "urgent" | "warning" | "ongoing" | "trust" | "secondary";
}

export function Badge({ className, variant = "secondary", ...props }: BadgeProps) {
  const baseStyles =
    "inline-flex items-center px-2.5 py-1 text-xs font-semibold select-none border border-transparent transition-colors rounded-full";

  const variants = {
    urgent: "bg-urgent text-white", // rose-600
    warning: "bg-warning text-zinc-950", // amber-500 (black text on this bg per spec)
    ongoing: "bg-ongoing text-white", // sky-500
    trust: "bg-trust text-white", // emerald-500
    secondary: "bg-zinc-100 text-zinc-800 border-zinc-200",
  };

  return (
    <span
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    />
  );
}
