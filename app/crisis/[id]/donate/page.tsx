"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ThemeWrapper } from "@/components/layout/ThemeWrapper";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";
import { Button } from "@/components/ui/Button";
import { Divider } from "@/components/ui/Divider";
import { Spinner } from "@/components/ui/Spinner";
import { DonationProgress } from "@/components/donate/DonationProgress";
import { DonationAmountSelector } from "@/components/donate/DonationAmountSelector";
import { DonationSummary } from "@/components/donate/DonationSummary";
import { PaymentMethodCard, PaymentMethod } from "@/components/donate/PaymentMethodCard";
import { DonationReceipt } from "@/components/donate/DonationReceipt";
import { mockCrises } from "@/lib/data/mockData";
import { Crisis } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

type Step = 1 | 2 | 3;

function generateTxnId() {
  return "VDY" + Math.random().toString(36).substring(2, 10).toUpperCase();
}

export default function DonatePage({ params }: { params: { id: string } }) {
  const [crisis, setCrisis] = useState<Crisis | null>(null);
  const [step, setStep] = useState<Step>(1);
  const [selectedAmount, setSelectedAmount] = useState(500);
  const [customAmount, setCustomAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [upiId, setUpiId] = useState("");
  const [processing, setProcessing] = useState(false);
  const [paymentFailed, setPaymentFailed] = useState(false);
  const [txnId, setTxnId] = useState("");

  useEffect(() => {
    const found = mockCrises.find((c) => c.id === params.id);
    if (found) setCrisis(found);
  }, [params.id]);

  const finalAmount = customAmount ? parseInt(customAmount, 10) : selectedAmount;
  const isAmountValid = finalAmount > 0 && !isNaN(finalAmount);
  const isStep2Valid = name.trim().length > 1 && phone.trim().length >= 10;

  function handlePresetSelect(amount: number) {
    setSelectedAmount(amount);
    setCustomAmount("");
  }

  function goToStep2() {
    if (isAmountValid) setStep(2);
  }

  async function handleSubmitPayment() {
    if (!isStep2Valid) return;
    setProcessing(true);
    setPaymentFailed(false);
    await new Promise((r) => setTimeout(r, 1800)); // simulate network

    // 10% random failure per spec
    if (Math.random() < 0.1) {
      setProcessing(false);
      setPaymentFailed(true);
      return;
    }

    setTxnId(generateTxnId());
    setProcessing(false);
    setStep(3);
  }

  return (
    <ThemeWrapper>
      <PageWrapper>
        <Section size="md">
          <Container className="max-w-lg">
            {/* Back link */}
            {step < 3 && (
              <Link
                href={crisis ? `/crisis/${crisis.id}` : "/"}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-text transition-colors mb-6 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing rounded-sm"
              >
                <span className="group-hover:-translate-x-0.5 transition-transform duration-150">←</span>
                Back to Crisis
              </Link>
            )}

            {/* Header */}
            {step < 3 && (
              <>
                <Heading level={2} className="mb-1">
                  Support this Crisis
                </Heading>
                {crisis && (
                  <Text muted className="mb-4 text-sm truncate">
                    📍 {crisis.location} — {crisis.title}
                  </Text>
                )}
              </>
            )}

            {/* Step Progress tracker */}
            {step < 3 && <DonationProgress currentStep={step} />}

            <Divider className={step < 3 ? "mb-8" : "hidden"} />

            {/* ── STEP 1: Amount ─────────────────────── */}
            {step === 1 && (
              <div className="space-y-6">
                <DonationAmountSelector
                  selectedAmount={selectedAmount}
                  customAmount={customAmount}
                  onPresetSelect={handlePresetSelect}
                  onCustomAmountChange={setCustomAmount}
                />

                {isAmountValid && (
                  <div className="p-4 bg-ongoing/5 border border-ongoing/15 rounded-xl">
                    <Text variant="caption" className="text-ongoing font-bold">
                      Your contribution: {formatCurrency(finalAmount)}
                    </Text>
                  </div>
                )}

                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  disabled={!isAmountValid}
                  onClick={goToStep2}
                >
                  Continue →
                </Button>

                <Text variant="caption" muted className="text-center block">
                  Secure · 80G Eligible · FCRA Compliant
                </Text>
              </div>
            )}

            {/* ── STEP 2: Payment ────────────────────── */}
            {step === 2 && (
              <div className="space-y-5">
                {/* Donation summary at top */}
                <DonationSummary
                  crisisTitle={crisis?.title}
                  amount={finalAmount}
                />

                {/* Payment method */}
                <div>
                  <span className="text-[11px] font-bold text-muted uppercase tracking-wider block mb-3 select-none">
                    Payment Method
                  </span>
                  <div className="space-y-3" role="radiogroup" aria-label="Select payment method">
                    {(["upi", "card", "netbanking"] as PaymentMethod[]).map((m) => (
                      <PaymentMethodCard
                        key={m}
                        method={m}
                        selected={paymentMethod === m}
                        onSelect={setPaymentMethod}
                        disabled={processing}
                      />
                    ))}
                  </div>
                </div>

                <Divider />

                {/* Donor details */}
                <div className="space-y-3">
                  <span className="text-[11px] font-bold text-muted uppercase tracking-wider block select-none">
                    Your Details
                  </span>
                  <div>
                    <label htmlFor="donor-name" className="block text-sm font-semibold text-text mb-1.5">
                      Full Name <span className="text-urgent">*</span>
                    </label>
                    <input
                      id="donor-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Priya Rajagopal"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={processing}
                      className="w-full h-11 px-3.5 text-sm bg-surface border border-zinc-200 rounded-xl focus-visible:border-ongoing focus-visible:ring-1 focus-visible:ring-ongoing placeholder:text-zinc-400 disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label htmlFor="donor-phone" className="block text-sm font-semibold text-text mb-1.5">
                      Phone Number <span className="text-urgent">*</span>
                    </label>
                    <input
                      id="donor-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                      disabled={processing}
                      className="w-full h-11 px-3.5 text-sm bg-surface border border-zinc-200 rounded-xl focus-visible:border-ongoing focus-visible:ring-1 focus-visible:ring-ongoing placeholder:text-zinc-400 disabled:opacity-50"
                    />
                  </div>

                  {paymentMethod === "upi" && (
                    <div>
                      <label htmlFor="upi-id" className="block text-sm font-semibold text-text mb-1.5">
                        UPI ID
                      </label>
                      <input
                        id="upi-id"
                        type="text"
                        autoComplete="off"
                        placeholder="yourname@upi"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        disabled={processing}
                        className="w-full h-11 px-3.5 text-sm bg-surface border border-zinc-200 rounded-xl focus-visible:border-ongoing focus-visible:ring-1 focus-visible:ring-ongoing placeholder:text-zinc-400 disabled:opacity-50"
                      />
                    </div>
                  )}
                </div>

                {/* Error state */}
                {paymentFailed && (
                  <div className="p-4 bg-urgent/5 border border-urgent/20 rounded-xl" role="alert">
                    <Text variant="caption" className="text-urgent font-bold">
                      ⚠️ Payment failed — please check your details and try again.
                    </Text>
                  </div>
                )}

                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  disabled={!isStep2Valid || processing}
                  onClick={handleSubmitPayment}
                >
                  {processing ? (
                    <span className="flex items-center gap-2 justify-center">
                      <Spinner size="sm" />
                      Processing…
                    </span>
                  ) : (
                    `Pay ${formatCurrency(finalAmount)}`
                  )}
                </Button>

                <button
                  type="button"
                  onClick={() => { setStep(1); setPaymentFailed(false); }}
                  className="w-full text-center text-xs text-muted hover:text-text transition-colors py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing rounded"
                >
                  ← Change amount
                </button>
              </div>
            )}

            {/* ── STEP 3: Receipt ────────────────────── */}
            {step === 3 && (
              <DonationReceipt
                crisisId={params.id}
                crisisTitle={crisis?.title}
                amount={finalAmount}
                donorName={name}
                transactionId={txnId}
                date={new Date().toISOString().split("T")[0]}
              />
            )}
          </Container>
        </Section>
      </PageWrapper>
    </ThemeWrapper>
  );
}
