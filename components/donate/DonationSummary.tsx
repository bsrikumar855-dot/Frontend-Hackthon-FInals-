import { Card } from "../ui/Card";
import { Divider } from "../ui/Divider";
import { formatCurrency } from "../../lib/utils";

export interface DonationSummaryProps {
  crisisTitle?: string;
  amount?: number;
  donorName?: string;
  upiId?: string;
  className?: string;
}

export function DonationSummary({
  crisisTitle,
  amount,
  donorName,
  upiId,
  className,
}: DonationSummaryProps) {
  const rows = [
    { label: "Campaign", value: crisisTitle },
    { label: "Donor", value: donorName },
    { label: "UPI ID", value: upiId },
  ].filter((r) => r.value);

  return (
    <Card className={`p-5 border border-zinc-200/80 bg-zinc-50/50 ${className ?? ""}`}>
      <span className="text-[10px] font-bold text-muted uppercase tracking-wider block mb-3 select-none">
        Donation Summary
      </span>

      <div className="space-y-2">
        {rows.map((row) => (
          <div key={row.label} className="flex justify-between items-center text-sm">
            <span className="text-muted font-medium">{row.label}</span>
            <span className="font-semibold text-text text-right max-w-[60%] truncate">{row.value}</span>
          </div>
        ))}
      </div>

      {amount !== undefined && (
        <>
          <Divider className="my-3" />
          <div className="flex justify-between items-center">
            <span className="text-sm font-bold text-text">Total</span>
            <span className="text-xl font-extrabold text-ongoing">{formatCurrency(amount)}</span>
          </div>
        </>
      )}
    </Card>
  );
}
