import { ClipboardCheck, Landmark, ShieldCheck } from "lucide-react";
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
        <ShieldCheck className="h-5 w-5 text-trust" aria-hidden="true" />
        <Heading level={3} className="text-[18px] font-bold">Trust and verification</Heading>
      </div>

      <VerifiedOrganization name={verifiedOrg.name} verifiedDate={verifiedOrg.verifiedDate} fundAllocation={verifiedOrg.fundAllocation} />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Card className="p-4 bg-zinc-50/50 border border-zinc-200/50 flex gap-3 items-start">
          <Landmark className="mt-0.5 h-5 w-5 shrink-0 text-ongoing" aria-hidden="true" />
          <div>
            <span className="text-[10px] font-bold text-muted uppercase tracking-wider block select-none">Tax relief</span>
            <span className="text-xs font-bold text-text block mt-0.5">Eligible for 80G deductions</span>
            <Text variant="caption" muted className="mt-1 leading-relaxed">
              Donation receipts are prepared for 80G-style tax documentation in the mock flow.
            </Text>
          </div>
        </Card>

        <Card className="p-4 bg-zinc-50/50 border border-zinc-200/50 flex gap-3 items-start">
          <ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-ongoing" aria-hidden="true" />
          <div>
            <span className="text-[10px] font-bold text-muted uppercase tracking-wider block select-none">Governance</span>
            <span className="text-xs font-bold text-text block mt-0.5">FCRA clear and audited</span>
            <Text variant="caption" muted className="mt-1 leading-relaxed">
              Fund movement is represented with clear allocation and impact updates for donor confidence.
            </Text>
          </div>
        </Card>
      </div>
    </div>
  );
}
