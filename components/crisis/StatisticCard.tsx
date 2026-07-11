import * as React from "react";
import { Card } from "../ui/Card";
import { Skeleton } from "../ui/Skeleton";
import { cn } from "../../lib/utils";

export interface StatisticCardProps {
  label?: string;
  value?: string | number;
  icon?: React.ReactNode;
  loading?: boolean;
  className?: string;
}

export function StatisticCard({
  label,
  value,
  icon,
  loading = false,
  className,
}: StatisticCardProps) {
  if (loading) {
    return (
      <Card className={cn("p-5 flex items-center justify-between min-h-[104px]", className)}>
        <div>
          <Skeleton className="h-3 w-16 mb-2" />
          <Skeleton className="h-7 w-28" />
        </div>
        <Skeleton className="h-10 w-10 rounded-full" />
      </Card>
    );
  }

  return (
    <Card className={cn("p-5 flex items-center justify-between min-h-[104px] bg-surface border border-zinc-200/80", className)}>
      <div className="min-w-0 pr-3">
        <span className="text-[11px] font-bold text-muted uppercase tracking-wider block mb-1 select-none">
          {label}
        </span>
        <span className="block text-2xl font-extrabold text-text tracking-tight leading-tight break-words">
          {value}
        </span>
      </div>
      {icon && (
        <div className="text-ongoing bg-ongoing/5 p-3 rounded-full border border-ongoing/10 flex items-center justify-center shrink-0">
          {icon}
        </div>
      )}
    </Card>
  );
}
