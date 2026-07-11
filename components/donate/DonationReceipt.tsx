import Link from "next/link";
import { Card } from "../ui/Card";
import { Heading } from "../ui/Heading";
import { Text } from "../ui/Text";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Divider } from "../ui/Divider";
import { formatCurrency, formatDate } from "../../lib/utils";

export interface DonationReceiptProps {
  crisisId?: string;
  crisisTitle?: string;
  amount?: number;
  donorName?: string;
  transactionId?: string;
  date?: string;
}

export function DonationReceipt({
  crisisId,
  crisisTitle,
  amount,
  donorName,
  transactionId,
  date,
}: DonationReceiptProps) {
  return (
    <Card className="p-6 sm:p-8 text-center border border-trust/20 bg-trust/[0.02]">
      {/* Green Checkmark — mimics UPI confirmation screens */}
      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 rounded-full bg-trust/10 border-4 border-trust/20 flex items-center justify-center">
          <svg
            className="w-10 h-10 text-trust"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </div>

      <Badge variant="trust" className="mb-4 mx-auto">
        Payment Confirmed
      </Badge>

      <Heading level={2} className="mb-1 text-text">
        Thank you{donorName ? `, ${donorName.split(" ")[0]}` : ""}!
      </Heading>
      <Text muted className="mb-6 text-sm">
        Your contribution is already making a difference.
      </Text>

      {/* Receipt Detail Box */}
      <div className="bg-white border border-zinc-200/80 rounded-card p-4 mb-6 text-left space-y-3">
        {crisisTitle && (
          <div className="flex justify-between items-start gap-4">
            <span className="text-xs font-bold text-muted uppercase tracking-wide shrink-0">Campaign</span>
            <span className="text-sm font-semibold text-text text-right leading-tight">{crisisTitle}</span>
          </div>
        )}
        {amount !== undefined && (
          <>
            <Divider className="my-0" />
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-muted uppercase tracking-wide">Amount</span>
              <span className="text-lg font-extrabold text-trust">{formatCurrency(amount)}</span>
            </div>
          </>
        )}
        {transactionId && (
          <>
            <Divider className="my-0" />
            <div className="flex justify-between items-center gap-4">
              <span className="text-xs font-bold text-muted uppercase tracking-wide shrink-0">Txn ID</span>
              <span className="text-xs font-mono font-semibold text-zinc-600 truncate">{transactionId}</span>
            </div>
          </>
        )}
        {date && (
          <>
            <Divider className="my-0" />
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-muted uppercase tracking-wide">Date</span>
              <span className="text-xs font-semibold text-text">{formatDate(date)}</span>
            </div>
          </>
        )}
      </div>

      <Text variant="caption" muted className="mb-6 block">
        An 80G tax deduction receipt will be emailed to you within 7 business days.
      </Text>

      {crisisId && (
        <Link href={`/crisis/${crisisId}/impact`}>
          <Button variant="primary" size="lg" className="w-full">
            See Your Impact Updates →
          </Button>
        </Link>
      )}
    </Card>
  );
}
