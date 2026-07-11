import * as React from "react";

/**
 * ThemeWrapper component to apply global styling configurations.
 * Aligns with the core design system tokens.
 */
export function ThemeWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="theme-vidiyal min-h-screen text-text antialiased bg-bg">
      {children}
    </div>
  );
}
