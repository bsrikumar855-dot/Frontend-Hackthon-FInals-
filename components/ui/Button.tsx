"use client";

import * as React from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { cn } from "../../lib/utils";

export interface ButtonProps
  extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "urgent" | "ongoing" | "trust" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const shouldReduceMotion = useReducedMotion();

    const baseStyles =
      "inline-flex items-center justify-center font-semibold tracking-wide transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer";

    const variants = {
      primary: "bg-ongoing text-white hover:bg-ongoing/90 active:bg-ongoing/95 rounded-pill shadow-sm shadow-ongoing/10",
      secondary: "bg-zinc-100 text-text hover:bg-zinc-200 active:bg-zinc-200/80 rounded-pill",
      urgent: "bg-urgent text-white hover:bg-urgent/90 active:bg-urgent/95 rounded-pill shadow-sm shadow-urgent/10",
      ongoing: "bg-ongoing text-white hover:bg-ongoing/90 active:bg-ongoing/95 rounded-pill shadow-sm shadow-ongoing/10",
      trust: "bg-trust text-white hover:bg-trust/90 active:bg-trust/95 rounded-pill shadow-sm shadow-trust/10",
      outline: "border border-zinc-200 bg-transparent text-text hover:bg-zinc-50 rounded-pill",
      ghost: "bg-transparent text-text hover:bg-zinc-50 active:bg-zinc-150 rounded-pill",
    };

    const sizes = {
      sm: "h-9 px-4 text-sm min-h-[36px]",
      md: "h-11 px-6 text-base min-h-[44px]", // 44px min touch target for mobile (standard interactive spec)
      lg: "h-12 px-8 text-lg min-h-[48px]",
    };

    // Tactical Hover Animation (Motion Spec Section 12): scale 1 -> 1.02 on hover, 0.98 on press
    const animProps = shouldReduceMotion
      ? {}
      : {
          whileHover: { scale: 1.02 },
          whileTap: { scale: 0.98 },
          transition: { duration: 0.15, ease: "easeOut" },
        };

    return (
      <motion.button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...animProps}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

