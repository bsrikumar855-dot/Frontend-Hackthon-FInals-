"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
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
import { formatNumber, formatCurrency } from "@/lib/utils";

type FilterTier = "all" | "critical" | "urgent" | "ongoing";
const URGENCY_ORDER: Record<string, number> = { critical: 0, urgent: 1, ongoing: 2 };

const TIER_LABELS: { value: FilterTier; label: string }[] = [
  { value: "all", label: "All" },
  { value: "critical", label: "⚠️ Critical" },
  { value: "urgent", label: "⚡ Urgent" },
  { value: "ongoing", label: "⏳ Ongoing" },
];

export default function CrisisFeedPage() {
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterTier>("all");

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    let list = [...mockCrises];
    if (filter !== "all") list = list.filter((c) => c.urgencyTier === filter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.location.toLowerCase().includes(q)
      );
    }
    return list.sort((a, b) => URGENCY_ORDER[a.urgencyTier] - URGENCY_ORDER[b.urgencyTier]);
  }, [search, filter]);

  const totalPeople = mockCrises.reduce((s, c) => s + c.peopleAffected, 0);
  const totalRaised = mockCrises.reduce((s, c) => s + c.fundRaised, 0);
  const criticalCount = mockCrises.filter((c) => c.urgencyTier === "critical").length;

  return (
    <ThemeWrapper>
      <PageWrapper>
        {/* ── Hero ──────────────────────────────────── */}
        <section className="bg-gradient-to-b from-white to-bg border-b border-zinc-200/70 py-14 md:py-20">
          <Container>
            <div className="max-w-2xl">
              <Badge variant="trust" className="mb-5">✓ Verified NGOs · Direct Aid</Badge>

              <Heading
                level={1}
                className="text-[34px] md:text-[52px] leading-[40px] md:leading-[60px] font-bold tracking-tight mb-4"
              >
                Every crisis deserves a{" "}
                <span className="text-ongoing">dawn</span> of hope.
              </Heading>

              <Text className="text-[17px] md:text-[19px] text-muted leading-relaxed mb-8 max-w-xl">
                Vidiyal connects verified relief organisations with people ready to act — fast, transparent, and trusted.
              </Text>

              {/* Quick stats pills */}
              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-urgent/5 text-urgent border border-urgent/15 rounded-full text-sm font-bold">
                  <span className="w-2 h-2 rounded-full bg-urgent" />
                  {criticalCount} Critical
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-100 text-muted border border-zinc-200 rounded-full text-sm font-semibold">
                  👥 {formatNumber(totalPeople)} need help
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-trust/5 text-trust border border-trust/15 rounded-full text-sm font-bold">
                  ❤️ {formatCurrency(totalRaised)} raised
                </span>
              </div>
            </div>
          </Container>
        </section>

        {/* ── Feed ──────────────────────────────────── */}
        <Section size="md">
          <Container>
            {/* Search + Filter */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
              <div className="relative w-full sm:max-w-xs">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-zinc-400 text-sm select-none">
                  🔍
                </span>
                <input
                  type="search"
                  placeholder="Search crisis or location…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  aria-label="Search crises"
                  className="w-full h-11 pl-9 pr-4 text-sm bg-surface border border-zinc-200 rounded-pill focus-visible:border-ongoing placeholder:text-zinc-400"
                />
              </div>

              <div role="group" aria-label="Filter by urgency" className="flex gap-2 flex-wrap">
                {TIER_LABELS.map(({ value, label }) => {
                  const count =
                    value === "all"
                      ? mockCrises.length
                      : mockCrises.filter((c) => c.urgencyTier === value).length;
                  const active = filter === value;
                  return (
                    <button
                      key={value}
                      onClick={() => setFilter(value)}
                      aria-pressed={active}
                      className={`px-3.5 py-1.5 rounded-pill text-xs font-bold border transition-all duration-150 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing focus-visible:ring-offset-2 ${
                        active
                          ? "bg-text text-white border-text"
                          : "bg-surface text-muted border-zinc-200 hover:bg-zinc-50"
                      }`}
                    >
                      {label}{" "}
                      <span className={`ml-1 text-[10px] font-extrabold ${active ? "text-white/60" : "text-zinc-400"}`}>
                        ({count})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* States */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[0, 1, 2, 3].map((i) => <CrisisCard key={i} loading />)}
              </div>
            ) : filtered.length === 0 ? (
              <div className="py-24 text-center">
                <div className="text-5xl mb-4 select-none">🌤️</div>
                <Heading level={3} className="mb-2">No crises found</Heading>
                <Text muted className="mb-6">
                  {search
                    ? `No results for "${search}". Try a different search term.`
                    : "No active crises in this category right now."}
                </Text>
                <Button variant="outline" onClick={() => { setSearch(""); setFilter("all"); }}>
                  Clear filters
                </Button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filtered.map((crisis) => (
                    <CrisisCard key={crisis.id} crisis={crisis} />
                  ))}
                </div>

                <div className="mt-12 pt-8 border-t border-zinc-200/80 text-center">
                  <Text variant="caption" muted>
                    {filtered.length} active{" "}
                    {filtered.length === 1 ? "crisis" : "crises"} — all verified by Vidiyal partner NGOs.
                    100% of donations are tracked and reported.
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
