import * as React from "react";
import { cn } from "../../lib/utils";

export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  variant?: "body" | "caption";
  muted?: boolean;
}

export function Text({
  className,
  variant = "body",
  muted = false,
  ...props
}: TextProps) {
  // Exact type scale from Spec: Body 16/24, Caption 13/18.
  const sizeStyles = {
    body: "text-[16px] leading-[24px] font-normal",
    caption: "text-[13px] leading-[18px] font-normal",
  };

  return (
    <p
      className={cn(
        sizeStyles[variant],
        muted ? "text-muted" : "text-text",
        className
      )}
      {...props}
    />
  );
}
