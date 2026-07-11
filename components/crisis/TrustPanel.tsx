import * as React from "react";
import { Card } from "../ui/Card";
import { Heading } from "../ui/Heading";
import { Text } from "../ui/Text";
import { VerifiedOrganization } from "./VerifiedOrganization";
import { Skeleton } from "../ui/Skeleton";

export interface TrustPanelProps {
  verifiedOrg?: {
    name: string;
    verifiedDate: string;
    fundAllocation: { label: string; percent: number }[];
  };
  loading?: boolean;
}

export function TrustPanel({ verifiedOrg, loading = false }: TrustPanelProps) {
  if (loading || !verifiedOrg) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Skeleton className="h-6 w-8 rounded-full" />
          <Skeleton className="h-6 w-48" />
        </div>
        <VerifiedOrganization loading />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="text-lg select-none" role="img" aria-label="Shield">🛡️</span>
        <Heading level={3} className="text-[18px] font-bold">
          Trust & Verification Panel
        </Heading>
      </div>

      <VerifiedOrganization
        name={verifiedOrg.name}
        verifiedDate={verifiedOrg.verifiedDate}
        fundAllocation={verifiedOrg.fundAllocation}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {/* Tax Exemption Card */}
        <Card className="p-4 bg-zinc-50/50 border border-zinc-200/50 flex gap-3 items-start">
          <span className="text-lg mt-0.5 select-none" role="img" aria-label="India flag">🇮🇳</span>
          <div>
            <span className="text-[10px] font-bold text-muted uppercase tracking-wider block select-none">
              Tax Relief
            </span>
            <span className="text-xs font-bold text-text block mt-0.5">
              Eligible for 80G Deductions
            </span>
            <Text variant="caption" muted className="mt-1 leading-relaxed">
              Donations are eligible for 50% tax deduction under Section 80G of the IT Act.
            </Text>
          </div>
        </Card>

        {/* FCRA Audited Compliance Card */}
        <Card className="p-4 bg-zinc-50/50 border border-zinc-200/50 flex gap-3 items-start">
          <span className="text-lg mt-0.5 select-none" role="img" aria-label="Compliance Check">📋</span>
          <div>
            <span className="text-[10px] font-bold text-muted uppercase tracking-wider block select-none">
              Governance
            </span>
            <span className="text-xs font-bold text-text block mt-0.5">
              FCRA Clear & Audited
            </span>
            <Text variant="caption" muted className="mt-1 leading-relaxed">
              Full FCRA clearances are active. Funds are under strict real-time audit control.
            </Text>
          </div>
        </Card>
      </div>
    </div>
  );
}
