import { CheckCircle2 } from "lucide-react";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { Heading } from "../ui/Heading";
import { formatDate } from "../../lib/utils";
import { Skeleton } from "../ui/Skeleton";

export interface VerifiedOrganizationProps {
  name?: string;
  verifiedDate?: string;
  fundAllocation?: { label: string; percent: number }[];
  loading?: boolean;
}

export function VerifiedOrganization({
  name,
  verifiedDate,
  fundAllocation = [],
  loading = false,
}: VerifiedOrganizationProps) {
  if (loading) {
    return (
      <Card className="p-6 min-h-[252px]">
        <div className="flex items-center gap-3 mb-4">
          <Skeleton className="h-10 w-10 rounded-full" />
          <div className="flex-1">
            <Skeleton className="h-5 w-1/2 mb-1" />
            <Skeleton className="h-4 w-1/3" />
          </div>
        </div>
        <Skeleton className="h-4 w-full mb-3" />
        <Skeleton className="h-8 w-full" />
      </Card>
    );
  }

  return (
    <Card className="p-6 border border-zinc-200/80 bg-surface">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between mb-6">
        <div>
          <Heading level={3} className="text-[18px] font-bold text-text mb-1">{name}</Heading>
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
            <span>Verified alliance partner</span>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-trust">Secured disbursement</span>
          </div>
        </div>
        <Badge variant="trust" className="self-start sm:self-auto gap-1.5 font-semibold">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          Active since {verifiedDate && formatDate(verifiedDate)}
        </Badge>
      </div>

      <div>
        <span className="text-[11px] font-bold text-muted uppercase tracking-wider block mb-3 select-none">
          Transparent fund allocation
        </span>
        <div className="space-y-3">
          {fundAllocation.map((item) => (
            <div key={item.label} className="space-y-1">
              <div className="flex justify-between gap-4 text-xs font-semibold text-text">
                <span>{item.label}</span>
                <span className="text-trust font-bold">{item.percent}%</span>
              </div>
              <div className="w-full bg-zinc-100 h-2 rounded-full overflow-hidden border border-zinc-200/20" aria-hidden="true">
                <div className="bg-trust h-full rounded-full transition-all duration-500 ease-out" style={{ width: `${item.percent}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
