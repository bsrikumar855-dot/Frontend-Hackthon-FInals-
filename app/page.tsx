"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, HeartHandshake, IndianRupee, Search, ShieldCheck, Users } from "lucide-react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ThemeWrapper } from "@/components/layout/ThemeWrapper";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CrisisCard } from "@/components/crisis/CrisisCard";
import { mockCrises } from "@/lib/data/mockData";
import { formatCurrency, formatNumber } from "@/lib/utils";

type FilterTier = "all" | "critical" | "urgent" | "ongoing";
const URGENCY_ORDER: Record<string, number> = { critical: 0, urgent: 1, ongoing: 2 };

const TIER_LABELS: { value: FilterTier; label: string }[] = [
  { value: "all", label: "All" },
  { value: "critical", label: "Critical" },
  { value: "urgent", label: "Urgent" },
  { value: "ongoing", label: "Ongoing" },
];

const primaryLinkClass =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-pill bg-ongoing px-6 text-base font-semibold tracking-wide text-white shadow-[0_12px_28px_rgba(14,165,233,0.22)] transition-[background-color,box-shadow,transform] hover:-translate-y-0.5 hover:bg-ongoing/90 hover:shadow-[0_16px_34px_rgba(14,165,233,0.26)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing focus-visible:ring-offset-2";
const secondaryLinkClass =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-pill border border-zinc-200 bg-white/90 px-6 text-base font-semibold tracking-wide text-text shadow-sm transition-[background-color,border-color,transform] hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing focus-visible:ring-offset-2";

export default function CrisisFeedPage() {
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterTier>("all");

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    let list = [...mockCrises];
    if (filter !== "all") list = list.filter((c) => c.urgencyTier === filter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (c) => c.title.toLowerCase().includes(q) || c.location.toLowerCase().includes(q)
      );
    }
    return list.sort((a, b) => URGENCY_ORDER[a.urgencyTier] - URGENCY_ORDER[b.urgencyTier]);
  }, [search, filter]);

  const totalPeople = mockCrises.reduce((s, c) => s + c.peopleAffected, 0);
  const totalRaised = mockCrises.reduce((s, c) => s + c.fundRaised, 0);
  const criticalCount = mockCrises.filter((c) => c.urgencyTier === "critical").length;
  const topCrisis = mockCrises.find((c) => c.urgencyTier === "critical") ?? mockCrises[0];

  return (
    <ThemeWrapper>
      <PageWrapper>
        <section className="border-b border-zinc-200/70 bg-gradient-to-b from-white via-white to-bg py-14 md:py-20">
          <Container>
            <div className="fade-up-soft grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div className="max-w-3xl">
                <Badge variant="trust" className="mb-5 gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Verified NGOs, transparent aid, India-ready giving
                </Badge>
                <Heading
                  level={1}
                  className="mb-5 text-[34px] font-bold leading-[40px] tracking-tight sm:text-[44px] sm:leading-[52px] md:text-[52px] md:leading-[60px]"
                >
                  When trust is clear, help moves faster.
                </Heading>
                <Text className="mb-7 max-w-2xl text-[17px] leading-relaxed text-muted md:text-[19px]">
                  Vidiyal helps people understand a crisis, verify the response, give quickly, and return to see the difference their support made.
                </Text>

                <div className="mb-8 flex flex-col gap-3 sm:flex-row">
                  <Link href={topCrisis ? `/crisis/${topCrisis.id}` : "#crisis-feed"} className={primaryLinkClass}>
                    Support urgent relief
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link href="#crisis-feed" className={secondaryLinkClass}>
                    Browse verified crises
                  </Link>
                </div>

                <dl className="grid gap-3 sm:grid-cols-3" aria-label="Emergency response statistics">
                  <div className="rounded-card border border-urgent/15 bg-urgent/5 p-4">
                    <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-urgent">
                      <AlertTriangle className="h-4 w-4" aria-hidden="true" /> Critical now
                    </dt>
                    <dd className="mt-2 text-2xl font-extrabold text-text">{criticalCount}</dd>
                  </div>
                  <div className="rounded-card border border-zinc-200 bg-white p-4">
                    <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted">
                      <Users className="h-4 w-4" aria-hidden="true" /> People affected
                    </dt>
                    <dd className="mt-2 text-2xl font-extrabold text-text">{formatNumber(totalPeople)}</dd>
                  </div>
                  <div className="rounded-card border border-trust/15 bg-trust/5 p-4">
                    <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-trust">
                      <IndianRupee className="h-4 w-4" aria-hidden="true" /> Raised so far
                    </dt>
                    <dd className="mt-2 text-2xl font-extrabold text-text">{formatCurrency(totalRaised)}</dd>
                  </div>
                </dl>
              </div>

              <aside className="premium-panel rounded-card p-6" aria-label="How Vidiyal builds trust">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-ongoing/10 bg-ongoing/5 text-ongoing">
                  <HeartHandshake className="h-6 w-6" aria-hidden="true" />
                </div>
                <Heading level={2} className="mb-3 text-[22px]">
                  A calm path through urgent moments.
                </Heading>
                <div className="space-y-4">
                  {[
                    ["Understand", "See the situation, location, urgency, and people affected before you choose."],
                    ["Trust", "Review NGO verification, 80G/FCRA signals, and allocation before payment."],
                    ["Act", "Use a familiar UPI-first flow designed for quick Indian donations."],
                    ["See Impact", "Return to field updates, milestones, and receipts after the donation."],
                  ].map(([label, body]) => (
                    <div key={label} className="border-l-2 border-ongoing/30 pl-4">
                      <p className="text-sm font-bold text-text">{label}</p>
                      <Text variant="caption" muted className="mt-1 block leading-relaxed">
                        {body}
                      </Text>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          </Container>
        </section>

        <Section size="md" id="crisis-feed">
          <Container>
            <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <Heading level={2} className="mb-2">Active verified crises</Heading>
                <Text muted className="max-w-xl">
                  A focused feed for urgent action, with verification close enough for careful donors to feel confident.
                </Text>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative w-full sm:w-72">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" aria-hidden="true" />
                  <input
                    type="search"
                    placeholder="Search crisis or location"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    aria-label="Search crises"
                    className="h-11 w-full rounded-pill border border-zinc-200 bg-surface pl-10 pr-4 text-sm placeholder:text-zinc-400 focus-visible:border-ongoing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing/30"
                  />
                </div>
              </div>
            </div>

            <div role="group" aria-label="Filter by urgency" className="mb-8 flex flex-wrap gap-2">
              {TIER_LABELS.map(({ value, label }) => {
                const count = value === "all" ? mockCrises.length : mockCrises.filter((c) => c.urgencyTier === value).length;
                const active = filter === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setFilter(value)}
                    aria-pressed={active}
                    className={`min-h-[40px] rounded-pill border px-4 py-2 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing focus-visible:ring-offset-2 ${
                      active ? "border-text bg-text text-white" : "border-zinc-200 bg-surface text-muted hover:bg-zinc-50 hover:text-text"
                    }`}
                  >
                    {label} <span className={active ? "text-white/70" : "text-zinc-400"}>({count})</span>
                  </button>
                );
              })}
            </div>

            {loading ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3" aria-label="Preparing verified crisis cards">
                {[0, 1, 2, 3, 4, 5].map((i) => <CrisisCard key={i} loading />)}
              </div>
            ) : filtered.length === 0 ? (
              <div className="rounded-card border border-zinc-200/80 bg-surface px-6 py-16 text-center">
                <Heading level={3} className="mb-2">No verified match yet</Heading>
                <Text muted className="mx-auto mb-6 max-w-md">
                  No verified campaign matches that search right now. Clear the filters to return to every active response.
                </Text>
                <Button variant="outline" onClick={() => { setSearch(""); setFilter("all"); }}>
                  Clear filters
                </Button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {filtered.map((crisis) => <CrisisCard key={crisis.id} crisis={crisis} />)}
                </div>
                <div className="mt-12 border-t border-zinc-200/80 pt-8 text-center">
                  <Text variant="caption" muted>
                    Showing {filtered.length} verified {filtered.length === 1 ? "campaign" : "campaigns"}. Each donation is linked to a receipt and field impact trail.
                  </Text>
                </div>
              </>
            )}
          </Container>
        </Section>
      </PageWrapper>
    </ThemeWrapper>
  );
}


