import * as React from "react";
import { cn } from "../../lib/utils";

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4;
  font?: "sans" | "serif";
}

export function Heading({
  className,
  level = 2,
  font = "sans",
  ...props
}: HeadingProps) {
  const Tag = `h${level}` as const;

  // Instrument Serif is font-serif (Georgia/serif fallback). Inter is font-sans.
  const fontStyles = font === "serif" ? "font-serif" : "font-sans";

  // Exact type scale from Spec: H1 32/40, H2 24/32.
  const sizeStyles = {
    1: "text-[28px] md:text-[32px] leading-[36px] md:leading-[40px] font-medium tracking-tight text-text",
    2: "text-[22px] md:text-[24px] leading-[28px] md:leading-[32px] font-bold tracking-tight text-text",
    3: "text-[18px] md:text-[20px] leading-[24px] md:leading-[28px] font-bold text-text",
    4: "text-[16px] leading-[24px] font-semibold text-text",
  };

  return (
    <Tag
      className={cn(fontStyles, sizeStyles[level], className)}
      {...props}
    />
  );
}
