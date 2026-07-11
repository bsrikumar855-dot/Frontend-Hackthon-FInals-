"use client";

import * as React from "react";

export interface DonationAmountSelectorProps {
  presets?: number[];
  selectedAmount: number;
  customAmount: string;
  onPresetSelect: (amount: number) => void;
  onCustomAmountChange: (value: string) => void;
  disabled?: boolean;
}

export function DonationAmountSelector({
  presets = [100, 500, 1000, 2500],
  selectedAmount,
  customAmount,
  onPresetSelect,
  onCustomAmountChange,
  disabled = false,
}: DonationAmountSelectorProps) {
  return (
    <div className="space-y-4">
      <span className="text-[11px] font-bold text-muted uppercase tracking-wider block mb-1.5 select-none">
        Select Contribution Amount
      </span>

      {/* Preset Amount Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {presets.map((amount) => {
          // Preset is active if selectedAmount matches AND customAmount is empty
          const isActive = selectedAmount === amount && !customAmount;
          return (
            <button
              key={amount}
              type="button"
              disabled={disabled}
              onClick={() => onPresetSelect(amount)}
              className={`h-12 text-[15px] font-bold rounded-xl border transition-all select-none cursor-pointer flex items-center justify-center min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing focus-visible:ring-offset-2 ${
                isActive
                  ? "bg-ongoing/5 text-ongoing border-ongoing ring-1 ring-ongoing font-extrabold"
                  : "bg-surface text-text border-zinc-200 hover:bg-zinc-50 active:bg-zinc-100"
              } disabled:opacity-50 disabled:pointer-events-none`}
            >
              ₹{amount}
            </button>
          );
        })}
      </div>

      {/* Custom Amount Entry */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 select-none">
          <span className="text-zinc-500 font-bold text-lg">₹</span>
        </div>
        <input
          type="text"
          pattern="[0-9]*"
          inputMode="numeric"
          disabled={disabled}
          placeholder="Enter other amount"
          value={customAmount}
          onChange={(e) => {
            const numValue = e.target.value.replace(/[^0-9]/g, "");
            onCustomAmountChange(numValue);
          }}
          className="w-full h-12 pl-9 pr-4 text-[15px] font-semibold bg-surface border border-zinc-200 rounded-xl focus-visible:ring-ongoing placeholder:text-zinc-400"
        />
      </div>
    </div>
  );
}
