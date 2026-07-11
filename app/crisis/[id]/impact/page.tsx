"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ThemeWrapper } from "@/components/layout/ThemeWrapper";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Divider } from "@/components/ui/Divider";
import { Skeleton } from "@/components/ui/Skeleton";
import { StatisticCard } from "@/components/crisis/StatisticCard";
import { ImpactTimeline } from "@/components/impact/ImpactTimeline";
import { StoryCard } from "@/components/impact/StoryCard";
import { BeforeAfterCard } from "@/components/impact/BeforeAfterCard";
import { MilestoneCard } from "@/components/impact/MilestoneCard";
import { mockCrises } from "@/lib/data/mockData";
import { Crisis } from "@/lib/types";
import { formatNumber, formatCurrency, calculateProgress, formatPercentage } from "@/lib/utils";

export default function ImpactPage({ params }: { params: { id: string } }) {
  const [loading, setLoading] = useState(true);
  const [crisis, setCrisis] = useState<Crisis | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      const found = mockCrises.find((c) => c.id === params.id);
      if (found) setCrisis(found);
      else setNotFound(true);
      setLoading(false);
    }, 700);
    return () => clearTimeout(t);
  }, [params.id]);

  if (!loading && notFound) {
    return (
      <ThemeWrapper>
        <PageWrapper>
          <Section size="lg">
            <Container className="max-w-md text-center">
              <div className="text-6xl mb-6 select-none">🌑</div>
              <Heading level={1} className="mb-3">Crisis Not Found</Heading>
              <Text muted className="mb-8">We couldn't load the impact data for this campaign.</Text>
              <Link href="/"><Button variant="primary" size="lg">← Back to Crisis Feed</Button></Link>
            </Container>
          </Section>
        </PageWrapper>
      </ThemeWrapper>
    );
  }

  const progress = crisis ? calculateProgress(crisis.fundRaised, crisis.fundGoal) : 0;

  // Derive milestones from fund allocation for demonstration
  const milestones = crisis?.verifiedOrg?.fundAllocation?.map((item, i) => ({
    milestone: item.label,
    achievedOn: crisis.updates[i % crisis.updates.length]?.date ?? "",
    description: `${item.percent}% of total funds allocated directly to this initiative.`,
    achieved: i < 2,
  })) ?? [];

  return (
    <ThemeWrapper>
      <PageWrapper>
        <Section size="md">
          <Container>
            {/* Back nav */}
            <Link
              href={crisis ? `/crisis/${crisis.id}` : "/"}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-text transition-colors mb-8 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing rounded-sm"
            >
              <span className="group-hover:-translate-x-0.5 transition-transform duration-150">←</span>
              Back to Crisis
            </Link>

            {/* ── Impact Hero ──────────────────────────── */}
            <div className="mb-12">
              {loading ? (
                <div className="space-y-4">
                  <Skeleton className="h-5 w-20" />
                  <Skeleton className="h-14 w-3/4" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              ) : (
                <>
                  <Badge variant="trust" className="mb-5">Impact Report</Badge>
                  {/* Instrument Serif heading — spec-approved for Impact Timeline screen */}
                  <Heading
                    level={1}
                    font="serif"
                    className="text-[32px] md:text-[44px] leading-[38px] md:leading-[52px] font-normal tracking-tight mb-4"
                  >
                    What your support built
                  </Heading>
                  <Text muted className="text-[17px] leading-relaxed max-w-2xl">
                    Tracking verified aid delivery for{" "}
                    <span className="font-semibold text-text">{crisis?.title}</span>.
                  </Text>
                </>
              )}
            </div>

            {/* ── Stats row ────────────────────────────── */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
              {loading ? (
                [0, 1, 2].map((i) => <StatisticCard key={i} loading />)
              ) : (
                <>
                  <StatisticCard
                    label="People Helped"
                    value={formatNumber(crisis?.peopleAffected ?? 0)}
                    icon={<span className="text-xl select-none">👥</span>}
                  />
                  <StatisticCard
                    label="Funds Deployed"
                    value={formatCurrency(crisis?.fundRaised ?? 0)}
                    icon={<span className="text-xl select-none">💰</span>}
                  />
                  <StatisticCard
                    label="Goal Progress"
                    value={formatPercentage(progress)}
                    icon={<span className="text-xl select-none">📊</span>}
                  />
                </>
              )}
            </div>

            <Divider className="mb-12" />

            {/* ── Main content: 2-column ───────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">

              {/* Left: Timeline + Story */}
              <div className="lg:col-span-2 space-y-12">
                {/* Timeline */}
                <div>
                  <Heading level={2} className="mb-8">📅 Field Update Timeline</Heading>
                  <ImpactTimeline updates={crisis?.updates ?? []} loading={loading} />
                </div>

                <Divider />

                {/* Story Card */}
                {!loading && crisis && (
                  <div>
                    <Heading level={2} className="mb-6">📖 From the Field</Heading>
                    <StoryCard
                      title={crisis.updates[0]?.title ?? crisis.title}
                      body={crisis.updates[0]?.body ?? crisis.summary}
                      imageUrl={crisis.updates[0]?.imageUrl}
                      tag="Field Report"
                    />
                  </div>
                )}

                {/* Before / After */}
                {!loading && crisis && (
                  <div>
                    <Heading level={2} className="mb-6">🔄 Before & After</Heading>
                    <BeforeAfterCard
                      label={`${crisis.title} — Situation Change`}
                      beforeCaption="Before relief deployment"
                      afterCaption="After aid delivery"
                    />
                  </div>
                )}
              </div>

              {/* Right: Milestones + CTA */}
              <div className="lg:col-span-1">
                <div className="lg:sticky lg:top-24 space-y-5">
                  <Heading level={3} className="mb-4">🏆 Aid Milestones</Heading>
                  {loading ? (
                    [0, 1, 2].map((i) => <MilestoneCard key={i} loading />)
                  ) : (
                    milestones.map((m, i) => (
                      <MilestoneCard
                        key={i}
                        milestone={m.milestone}
                        achievedOn={m.achievedOn}
                        description={m.description}
                        achieved={m.achieved}
                      />
                    ))
                  )}

                  <Divider />

                  {/* Donate again CTA */}
                  {!loading && crisis && (
                    <div className="bg-surface border border-zinc-200/80 rounded-card p-5 text-center">
                      <Text variant="caption" muted className="mb-4 block">
                        This campaign still needs support to reach its goal.
                      </Text>
                      <Link href={`/crisis/${crisis.id}/donate`}>
                        <Button variant="primary" size="md" className="w-full">
                          🤝 Donate Again
                        </Button>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Container>
        </Section>
      </PageWrapper>
    </ThemeWrapper>
  );
}
