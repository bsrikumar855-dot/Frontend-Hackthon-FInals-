"use client";

import * as React from "react";
import { cn } from "../../lib/utils";

export type PaymentMethod = "upi" | "card" | "netbanking";

export interface PaymentMethodCardProps {
  method: PaymentMethod;
  selected?: boolean;
  onSelect?: (method: PaymentMethod) => void;
  disabled?: boolean;
}

const METHOD_META: Record<PaymentMethod, { label: string; icon: string; description: string }> = {
  upi: {
    label: "UPI",
    icon: "📱",
    description: "Google Pay / PhonePe / Paytm",
  },
  card: {
    label: "Debit / Credit Card",
    icon: "💳",
    description: "Visa, Mastercard, RuPay",
  },
  netbanking: {
    label: "Net Banking",
    icon: "🏦",
    description: "All Indian banks supported",
  },
};

export function PaymentMethodCard({
  method,
  selected = false,
  onSelect,
  disabled = false,
}: PaymentMethodCardProps) {
  const meta = METHOD_META[method];

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={`Pay via ${meta.label}`}
      disabled={disabled}
      onClick={() => onSelect?.(method)}
      className={cn(
        "w-full p-4 flex items-center gap-4 text-left transition-all duration-150 min-h-[60px]",
        "rounded-card border bg-surface shadow-sm overflow-hidden",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing focus-visible:ring-offset-2",
        selected
          ? "border-ongoing ring-1 ring-ongoing bg-ongoing/[0.03]"
          : "border-zinc-200/80 hover:shadow-md hover:border-zinc-300",
        disabled && "opacity-50 pointer-events-none cursor-not-allowed"
      )}
    >
      <span className="text-2xl select-none" role="img" aria-hidden="true">
        {meta.icon}
      </span>
      <div className="flex-1 min-w-0">
        <span className="block text-sm font-bold text-text leading-tight">{meta.label}</span>
        <span className="block text-xs text-muted mt-0.5">{meta.description}</span>
      </div>
      {/* Radio indicator */}
      <div
        className={cn(
          "w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors duration-150",
          selected ? "border-ongoing bg-ongoing" : "border-zinc-300 bg-white"
        )}
      >
        {selected && <div className="w-2 h-2 rounded-full bg-white" />}
      </div>
    </button>
  );
}
