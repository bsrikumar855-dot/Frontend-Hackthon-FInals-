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
    <Card className={`p-5 border border-zinc-200/80 bg-zinc-50/50 ${className ?? ""}`} aria-label="Donation summary">
      <span className="text-[10px] font-bold text-muted uppercase tracking-wider block mb-3 select-none">
        Donation summary
      </span>

      <dl className="space-y-2">
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[88px_1fr] gap-3 text-sm sm:grid-cols-[104px_1fr]">
            <dt className="text-muted font-medium">{row.label}</dt>
            <dd className="font-semibold text-text text-right break-words">{row.value}</dd>
          </div>
        ))}
      </dl>

      {amount !== undefined && (
        <>
          <Divider className="my-3" />
          <div className="flex justify-between items-center gap-4">
            <span className="text-sm font-bold text-text">Total</span>
            <span className="text-xl font-extrabold text-ongoing text-right">{formatCurrency(amount)}</span>
          </div>
        </>
      )}
    </Card>
  );
}
