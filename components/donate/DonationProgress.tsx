import { Check } from "lucide-react";
import { cn } from "../../lib/utils";

export interface DonationProgressProps {
  currentStep: 1 | 2 | 3;
  steps?: string[];
  className?: string;
}

export function DonationProgress({
  currentStep,
  steps = ["Amount", "Details", "Receipt"],
  className,
}: DonationProgressProps) {
  return (
    <div className={cn("w-full py-4", className)} aria-label={`Donation step ${currentStep} of ${steps.length}`}>
      <div className="flex items-center justify-between relative max-w-[300px] mx-auto">
        <div className="absolute top-[15px] left-0 right-0 h-[2px] bg-zinc-200/80 -translate-y-1/2 z-0" />
        <div
          className="absolute top-[15px] left-0 h-[2px] bg-ongoing -translate-y-1/2 transition-all duration-300 ease-out z-0"
          style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
        />

        {steps.map((label, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isActive = stepNumber === currentStep;

          return (
            <div key={label} className="relative z-10 flex flex-col items-center">
              <div
                className={cn(
                  "w-[30px] h-[30px] rounded-full flex items-center justify-center font-bold text-xs border transition-all duration-200 select-none",
                  isCompleted && "bg-trust border-trust text-white",
                  isActive && "bg-ongoing border-ongoing text-white ring-4 ring-ongoing/15",
                  !isActive && !isCompleted && "bg-surface border-zinc-200 text-muted"
                )}
                aria-hidden="true"
              >
                {isCompleted ? <Check className="h-4 w-4" /> : stepNumber}
              </div>
              <span
                className={cn(
                  "text-[9px] font-extrabold uppercase tracking-wider mt-1.5 select-none",
                  isActive ? "text-ongoing" : isCompleted ? "text-trust" : "text-muted"
                )}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
