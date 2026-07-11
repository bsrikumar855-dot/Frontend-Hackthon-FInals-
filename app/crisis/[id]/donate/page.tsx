"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, ShieldCheck } from "lucide-react";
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
  const errorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const found = mockCrises.find((c) => c.id === params.id);
    if (found) setCrisis(found);
  }, [params.id]);

  useEffect(() => {
    if (paymentFailed) errorRef.current?.focus();
  }, [paymentFailed]);

  const finalAmount = customAmount ? parseInt(customAmount, 10) : selectedAmount;
  const isAmountValid = finalAmount >= 50 && !Number.isNaN(finalAmount);
  const isUpiValid = paymentMethod !== "upi" || upiId.trim().length === 0 || /^[\w.-]+@[\w.-]+$/.test(upiId.trim());
  const isStep2Valid = name.trim().length > 1 && phone.trim().length === 10 && isUpiValid;

  const reassurance = useMemo(() => {
    if (!isAmountValid) return "Minimum contribution is Rs 50.";
    if (finalAmount < 500) return "A small gift can help move essentials into a relief kit.";
    if (finalAmount < 2500) return "This can support food, water, or hygiene supplies for a family.";
    return "This can help relief teams cover larger shelter, transport, and local logistics needs.";
  }, [finalAmount, isAmountValid]);

  function handlePresetSelect(amount: number) {
    setSelectedAmount(amount);
    setCustomAmount("");
    setPaymentFailed(false);
  }

  function goToStep2() {
    if (isAmountValid) setStep(2);
  }

  async function handleSubmitPayment() {
    if (!isStep2Valid) return;
    setProcessing(true);
    setPaymentFailed(false);
    await new Promise((r) => setTimeout(r, 1200));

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
          <Container className="max-w-xl fade-up-soft">
            {step < 3 && (
              <Link
                href={crisis ? `/crisis/${crisis.id}` : "/"}
                className="mb-6 inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to crisis
              </Link>
            )}

            {step < 3 && (
              <header className="mb-6">
                <Heading level={1} className="mb-2">Give with clarity</Heading>
                {crisis && (
                  <Text muted className="leading-relaxed">
                    Your support for <span className="font-semibold text-text">{crisis.title}</span> is linked to a receipt and impact trail.
                  </Text>
                )}
              </header>
            )}

            {step < 3 && (
              <div className="mb-6 rounded-card border border-trust/15 bg-gradient-to-br from-trust/10 to-white p-4 shadow-sm">
                <div className="flex gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-trust" aria-hidden="true" />
                  <Text variant="caption" className="block leading-relaxed text-text">
                    UPI-first payment, calm confirmation, and a clear path back to verified field updates.
                  </Text>
                </div>
              </div>
            )}

            {step < 3 && <DonationProgress currentStep={step} />}
            <Divider className={step < 3 ? "mb-8" : "hidden"} />

            {step === 1 && (
              <div className="space-y-6">
                <DonationAmountSelector
                  selectedAmount={selectedAmount}
                  customAmount={customAmount}
                  onPresetSelect={handlePresetSelect}
                  onCustomAmountChange={(value) => { setCustomAmount(value); setPaymentFailed(false); }}
                />

                <div className={`rounded-xl border p-4 ${isAmountValid ? "border-ongoing/15 bg-ongoing/5" : "border-urgent/20 bg-urgent/5"}`}>
                  <Text variant="caption" className={`block font-bold ${isAmountValid ? "text-ongoing" : "text-urgent"}`}>
                    {isAmountValid ? `Your contribution: ${formatCurrency(finalAmount)}` : "Choose an amount of Rs 50 or more"}
                  </Text>
                  <Text variant="caption" muted className="mt-1 block leading-relaxed">
                    {reassurance}
                  </Text>
                </div>

                <Button variant="primary" size="lg" className="w-full" disabled={!isAmountValid} onClick={goToStep2}>
                  Continue securely
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <DonationSummary crisisTitle={crisis?.title} amount={finalAmount} />

                <section aria-labelledby="payment-method-heading">
                  <Heading id="payment-method-heading" level={3} className="mb-3 text-[16px]">Choose how you would like to give</Heading>
                  <div className="space-y-3" role="radiogroup" aria-label="Select payment method">
                    {(["upi", "card", "netbanking"] as PaymentMethod[]).map((method) => (
                      <PaymentMethodCard
                        key={method}
                        method={method}
                        selected={paymentMethod === method}
                        onSelect={(next) => { setPaymentMethod(next); setPaymentFailed(false); }}
                        disabled={processing}
                      />
                    ))}
                  </div>
                </section>

                <Divider />

                <section className="space-y-3" aria-labelledby="donor-details-heading">
                  <Heading id="donor-details-heading" level={3} className="text-[16px]">Receipt details</Heading>
                  <div>
                    <label htmlFor="donor-name" className="mb-1.5 block text-sm font-semibold text-text">
                      Full name <span className="text-urgent">*</span>
                    </label>
                    <input
                      id="donor-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Priya Rajagopal"
                      value={name}
                      onChange={(e) => { setName(e.target.value); setPaymentFailed(false); }}
                      disabled={processing}
                      className="h-11 w-full rounded-xl border border-zinc-200 bg-surface px-3.5 text-sm placeholder:text-zinc-400 disabled:opacity-50 focus-visible:border-ongoing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing/30"
                    />
                  </div>

                  <div>
                    <label htmlFor="donor-phone" className="mb-1.5 block text-sm font-semibold text-text">
                      Mobile number <span className="text-urgent">*</span>
                    </label>
                    <input
                      id="donor-phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      placeholder="9876543210"
                      value={phone}
                      onChange={(e) => { setPhone(e.target.value.replace(/\D/g, "").slice(0, 10)); setPaymentFailed(false); }}
                      disabled={processing}
                      aria-describedby="phone-help"
                      className="h-11 w-full rounded-xl border border-zinc-200 bg-surface px-3.5 text-sm placeholder:text-zinc-400 disabled:opacity-50 focus-visible:border-ongoing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing/30"
                    />
                    <Text id="phone-help" variant="caption" muted className="mt-1 block">Used only to prepare the receipt in this demo.</Text>
                  </div>

                  {paymentMethod === "upi" && (
                    <div>
                      <label htmlFor="upi-id" className="mb-1.5 block text-sm font-semibold text-text">
                        UPI ID <span className="text-muted font-normal">optional</span>
                      </label>
                      <input
                        id="upi-id"
                        type="text"
                        autoComplete="off"
                        placeholder="yourname@upi"
                        value={upiId}
                        onChange={(e) => { setUpiId(e.target.value); setPaymentFailed(false); }}
                        disabled={processing}
                        aria-invalid={!isUpiValid}
                        className="h-11 w-full rounded-xl border border-zinc-200 bg-surface px-3.5 text-sm placeholder:text-zinc-400 disabled:opacity-50 focus-visible:border-ongoing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing/30"
                      />
                      {!isUpiValid && (
                        <Text variant="caption" className="mt-1 block text-urgent">Enter a valid UPI ID like name@upi, or leave it blank for mock payment.</Text>
                      )}
                    </div>
                  )}
                </section>

                {paymentFailed && (
                  <div
                    ref={errorRef}
                    tabIndex={-1}
                    className="rounded-xl border border-urgent/20 bg-urgent/5 p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-urgent"
                    role="alert"
                  >
                    <div className="flex gap-3">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-urgent" aria-hidden="true" />
                      <div>
                        <Text variant="caption" className="block font-bold text-urgent">We could not confirm the payment yet.</Text>
                        <Text variant="caption" muted className="mt-1 block leading-relaxed">
                          No amount was deducted in this demo. Your details are still here, so you can retry calmly.
                        </Text>
                      </div>
                    </div>
                  </div>
                )}

                <Button variant="primary" size="lg" className="w-full" disabled={!isStep2Valid || processing} onClick={handleSubmitPayment}>
                  {processing ? (
                    <span className="flex items-center justify-center gap-2">
                      <Spinner size="sm" />
                      Confirming securely
                    </span>
                  ) : paymentFailed ? (
                    `Retry ${formatCurrency(finalAmount)}`
                  ) : (
                    `Pay ${formatCurrency(finalAmount)}`
                  )}
                </Button>

                <button
                  type="button"
                  onClick={() => { setStep(1); setPaymentFailed(false); }}
                  className="w-full rounded py-2 text-center text-xs font-semibold text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing"
                >
                  Adjust amount
                </button>
              </div>
            )}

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

