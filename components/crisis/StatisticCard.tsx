import * as React from "react";
import { Card } from "../ui/Card";
import { Skeleton } from "../ui/Skeleton";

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
      <Card className="p-5 flex items-center justify-between">
        <div>
          <Skeleton className="h-3 w-16 mb-2" />
          <Skeleton className="h-7 w-28" />
        </div>
        <Skeleton className="h-10 w-10 rounded-full" />
      </Card>
    );
  }

  return (
    <Card className="p-5 flex items-center justify-between bg-surface border border-zinc-200/80">
      <div>
        <span className="text-[11px] font-bold text-muted uppercase tracking-wider block mb-1 select-none">
          {label}
        </span>
        <span className="text-2xl font-extrabold text-text tracking-tight">
          {value}
        </span>
      </div>
      {icon && (
        <div className="text-ongoing bg-ongoing/5 p-3 rounded-full border border-ongoing/10 flex items-center justify-center">
          {icon}
        </div>
      )}
    </Card>
  );
}
