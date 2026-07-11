"use client";

import * as React from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { cn } from "../../lib/utils";

export interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "urgent" | "ongoing" | "trust" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const shouldReduceMotion = useReducedMotion();

    const baseStyles =
      "inline-flex items-center justify-center font-semibold tracking-wide transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer";

    const variants = {
      primary: "bg-ongoing text-white hover:bg-ongoing/90 active:bg-ongoing/95 rounded-pill shadow-[0_10px_22px_rgba(14,165,233,0.18)] hover:shadow-[0_14px_30px_rgba(14,165,233,0.22)]",
      secondary: "bg-zinc-100 text-text hover:bg-zinc-200 active:bg-zinc-200/80 rounded-pill shadow-sm",
      urgent: "bg-urgent text-white hover:bg-urgent/90 active:bg-urgent/95 rounded-pill shadow-[0_10px_22px_rgba(225,29,72,0.16)]",
      ongoing: "bg-ongoing text-white hover:bg-ongoing/90 active:bg-ongoing/95 rounded-pill shadow-[0_10px_22px_rgba(14,165,233,0.18)]",
      trust: "bg-trust text-white hover:bg-trust/90 active:bg-trust/95 rounded-pill shadow-[0_10px_22px_rgba(16,185,129,0.16)]",
      outline: "border border-zinc-200 bg-white/80 text-text hover:bg-zinc-50 hover:border-zinc-300 rounded-pill shadow-sm",
      ghost: "bg-transparent text-text hover:bg-zinc-50 active:bg-zinc-100 rounded-pill",
    };

    const sizes = {
      sm: "h-9 px-4 text-sm min-h-[36px]",
      md: "h-11 px-6 text-base min-h-[44px]",
      lg: "h-12 px-8 text-lg min-h-[48px]",
    };

    const animProps = shouldReduceMotion
      ? {}
      : {
          whileHover: { scale: 1.015 },
          whileTap: { scale: 0.985 },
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
