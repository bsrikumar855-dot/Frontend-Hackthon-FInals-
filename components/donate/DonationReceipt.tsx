import Link from "next/link";
import { Check } from "lucide-react";
import { Card } from "../ui/Card";
import { Heading } from "../ui/Heading";
import { Text } from "../ui/Text";
import { Badge } from "../ui/Badge";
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

const impactLinkClass =
  "inline-flex min-h-[48px] w-full items-center justify-center rounded-pill bg-ongoing px-6 text-base font-semibold tracking-wide text-white shadow-[0_12px_28px_rgba(14,165,233,0.22)] transition-[background-color,box-shadow,transform] hover:-translate-y-0.5 hover:bg-ongoing/90 hover:shadow-[0_16px_34px_rgba(14,165,233,0.26)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing focus-visible:ring-offset-2";

export function DonationReceipt({
  crisisId,
  crisisTitle,
  amount,
  donorName,
  transactionId,
  date,
}: DonationReceiptProps) {
  return (
    <Card className="p-6 sm:p-8 text-center border border-trust/20 bg-gradient-to-b from-trust/10 via-white to-white shadow-[0_18px_48px_rgba(16,185,129,0.10)]">
      <div className="flex justify-center mb-6" aria-hidden="true">
        <div className="w-20 h-20 rounded-full bg-white border-4 border-trust/20 flex items-center justify-center shadow-[0_16px_36px_rgba(16,185,129,0.18)]">
          <Check className="h-10 w-10 text-trust" strokeWidth={2.5} />
        </div>
      </div>

      <Badge variant="trust" className="mb-4 mx-auto">Your support is confirmed</Badge>

      <Heading level={1} className="mb-1 text-text">
        Thank you{donorName ? `, ${donorName.split(" ")[0]}` : ""}
      </Heading>
      <Text muted className="mb-6 text-sm">
        Your support is already part of the response. The next step is seeing where it goes.
      </Text>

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

      <Text variant="caption" muted className="mb-6 block leading-relaxed">
        In a production payment flow, the tax receipt would be sent after confirmation. For this demo, your impact trail is ready now.
      </Text>

      {crisisId && (
        <Link href={`/crisis/${crisisId}/impact`} className={impactLinkClass}>
          See what your support helps next
        </Link>
      )}
    </Card>
  );
}

