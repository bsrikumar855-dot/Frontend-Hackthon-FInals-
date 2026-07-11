import { formatCurrency, formatPercentage, calculateProgress } from "../../lib/utils";
import { Skeleton } from "../ui/Skeleton";

export interface FundProgressProps {
  fundRaised?: number;
  fundGoal?: number;
  loading?: boolean;
  className?: string;
  size?: "sm" | "md";
}

export function FundProgress({
  fundRaised = 0,
  fundGoal = 0,
  loading = false,
  className,
  size = "md",
}: FundProgressProps) {
  if (loading) {
    return (
      <div className={className} aria-label="Preparing funding progress">
        <div className="flex justify-between items-end mb-2">
          <div>
            <Skeleton className="h-3 w-12 mb-1" />
            <Skeleton className="h-6 w-24" />
          </div>
          <div className="flex flex-col items-end">
            <Skeleton className="h-3 w-10 mb-1" />
            <Skeleton className="h-5 w-20" />
          </div>
        </div>
        <Skeleton className="h-3 w-full rounded-full" />
        <div className="flex justify-between items-center mt-1.5">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-3 w-28" />
        </div>
      </div>
    );
  }

  const progress = calculateProgress(fundRaised, fundGoal);

  return (
    <div className={className} aria-label={`${formatPercentage(progress)} funded`}>
      <div className="flex justify-between items-end mb-2">
        <div>
          <span className="text-[11px] text-muted block uppercase tracking-wider font-bold">Raised</span>
          <span className={size === "sm" ? "text-base font-bold text-ongoing" : "text-xl font-extrabold text-ongoing"}>
            {formatCurrency(fundRaised)}
          </span>
        </div>
        <div className="text-right">
          <span className="text-[11px] text-muted block uppercase tracking-wider font-bold">Goal</span>
          <span className="text-sm font-semibold text-text">{formatCurrency(fundGoal)}</span>
        </div>
      </div>

      <div className="w-full bg-zinc-100 rounded-full h-3 overflow-hidden border border-zinc-200/50 shadow-inner" aria-hidden="true">
        <div
          className="bg-gradient-to-r from-ongoing to-trust h-full rounded-full transition-all duration-700 ease-out"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <div className="flex justify-between items-center mt-1.5">
        <span className="text-xs font-semibold text-muted">{formatPercentage(progress)} funded</span>
        <span className="text-[10px] text-muted uppercase tracking-wider font-bold">Verified aid target</span>
      </div>
    </div>
  );
}
