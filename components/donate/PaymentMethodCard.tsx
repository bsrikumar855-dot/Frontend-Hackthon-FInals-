"use client";

import * as React from "react";
import { Banknote, Building2, Smartphone } from "lucide-react";
import { cn } from "../../lib/utils";

export type PaymentMethod = "upi" | "card" | "netbanking";

export interface PaymentMethodCardProps {
  method: PaymentMethod;
  selected?: boolean;
  onSelect?: (method: PaymentMethod) => void;
  disabled?: boolean;
}

const METHOD_META: Record<PaymentMethod, { label: string; icon: React.ComponentType<{ className?: string }>; description: string }> = {
  upi: {
    label: "UPI",
    icon: Smartphone,
    description: "Google Pay, PhonePe, Paytm, or any UPI app",
  },
  card: {
    label: "Debit / Credit Card",
    icon: Banknote,
    description: "Visa, Mastercard, and RuPay cards",
  },
  netbanking: {
    label: "Net Banking",
    icon: Building2,
    description: "Major Indian banks supported",
  },
};

export function PaymentMethodCard({
  method,
  selected = false,
  onSelect,
  disabled = false,
}: PaymentMethodCardProps) {
  const meta = METHOD_META[method];
  const Icon = meta.icon;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={`Pay via ${meta.label}`}
      disabled={disabled}
      onClick={() => onSelect?.(method)}
      className={cn(
        "w-full p-4 flex items-center gap-4 text-left transition-all duration-150 min-h-[64px]",
        "rounded-card border bg-surface shadow-sm overflow-hidden",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing focus-visible:ring-offset-2",
        selected ? "border-ongoing ring-1 ring-ongoing bg-ongoing/[0.03]" : "border-zinc-200/80 hover:shadow-md hover:border-zinc-300 hover:bg-zinc-50/40",
        disabled && "opacity-50 pointer-events-none cursor-not-allowed"
      )}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ongoing/10 bg-ongoing/5 text-ongoing" aria-hidden="true">
        <Icon className="h-5 w-5" />
      </span>
      <div className="flex-1 min-w-0">
        <span className="block text-sm font-bold text-text leading-tight">{meta.label}</span>
        <span className="block text-xs text-muted mt-0.5 leading-relaxed">{meta.description}</span>
      </div>
      <div
        className={cn(
          "w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors duration-150",
          selected ? "border-ongoing bg-ongoing" : "border-zinc-300 bg-white"
        )}
        aria-hidden="true"
      >
        {selected && <div className="w-2 h-2 rounded-full bg-white" />}
      </div>
    </button>
  );
}

