"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, HeartHandshake, IndianRupee, TrendingUp, Users } from "lucide-react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ThemeWrapper } from "@/components/layout/ThemeWrapper";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";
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
import { calculateProgress, formatCurrency, formatNumber, formatPercentage } from "@/lib/utils";

const primaryLinkClass =
  "inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-pill bg-ongoing px-5 text-sm font-semibold tracking-wide text-white shadow-[0_12px_28px_rgba(14,165,233,0.20)] transition-[background-color,box-shadow,transform] hover:-translate-y-0.5 hover:bg-ongoing/90 hover:shadow-[0_16px_34px_rgba(14,165,233,0.24)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing focus-visible:ring-offset-2";
const secondaryInlineClass =
  "inline-flex items-center gap-2 rounded-sm text-sm font-bold text-ongoing transition-[color,transform] hover:-translate-y-0.5 hover:text-ongoing/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing";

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
    }, 600);
    return () => clearTimeout(t);
  }, [params.id]);

  if (!loading && notFound) {
    return (
      <ThemeWrapper>
        <PageWrapper>
          <Section size="lg">
            <Container className="max-w-md text-center">
              <Heading level={1} className="mb-3">Impact report not found</Heading>
              <Text muted className="mb-8">We could not load updates for this campaign. Browse active verified responses instead.</Text>
              <Link href="/" className={primaryLinkClass}>Back to crisis feed</Link>
            </Container>
          </Section>
        </PageWrapper>
      </ThemeWrapper>
    );
  }

  const progress = crisis ? calculateProgress(crisis.fundRaised, crisis.fundGoal) : 0;
  const milestones = crisis?.verifiedOrg?.fundAllocation?.map((item, index) => ({
    milestone: item.label,
    achievedOn: crisis.updates[index % crisis.updates.length]?.date ?? "",
    description: `${item.percent}% of funds planned for this part of the response.`,
    achieved: index < 2,
  })) ?? [];

  return (
    <ThemeWrapper>
      <PageWrapper>
        <Section size="md">
          <Container>
            <Link
              href={crisis ? `/crisis/${crisis.id}` : "/"}
              className="mb-8 inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to crisis
            </Link>

            <header className="fade-up-soft mb-12">
              {loading ? (
                <div className="space-y-4">
                  <Skeleton className="h-5 w-24" />
                  <Skeleton className="h-14 w-3/4" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              ) : (
                <div className="grid gap-8 lg:grid-cols-[1fr_320px] lg:items-end">
                  <div>
                    <Badge variant="trust" className="mb-5 gap-1.5">
                      <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
                      Verified impact report
                    </Badge>
                    <Heading
                      level={1}
                      font="serif"
                      className="mb-4 text-[34px] font-normal leading-[40px] tracking-tight sm:text-[44px] sm:leading-[52px]"
                    >
                      The proof of help, told gently
                    </Heading>
                    <Text muted className="max-w-2xl text-[17px] leading-relaxed">
                      Field updates, milestones, and visible progress for <span className="font-semibold text-text">{crisis?.title}</span>, gathered into one hopeful record.
                    </Text>
                  </div>
                  {crisis && (
                    <div className="premium-panel rounded-card p-5">
                      <Text variant="caption" muted className="mb-4 block leading-relaxed">
                        The work continues in small, visible steps. Support the next one when you are ready.
                      </Text>
                      <Link href={`/crisis/${crisis.id}/donate`} className={primaryLinkClass}>
                        Donate again
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </header>

            <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {loading ? (
                [0, 1, 2].map((i) => <StatisticCard key={i} loading />)
              ) : (
                <>
                  <StatisticCard label="People supported" value={formatNumber(crisis?.peopleAffected ?? 0)} icon={<Users className="h-5 w-5" aria-hidden="true" />} />
                  <StatisticCard label="Funds deployed" value={formatCurrency(crisis?.fundRaised ?? 0)} icon={<IndianRupee className="h-5 w-5" aria-hidden="true" />} />
                  <StatisticCard label="Goal progress" value={formatPercentage(progress)} icon={<TrendingUp className="h-5 w-5" aria-hidden="true" />} />
                </>
              )}
            </div>

            <Divider className="mb-12" />

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-14">
              <main className="space-y-12 lg:col-span-2">
                <section aria-labelledby="field-timeline-heading">
                  <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <Heading id="field-timeline-heading" level={2} className="mb-2">Field update timeline</Heading>
                      <Text muted>Each update answers one quiet question: what changed because support arrived?</Text>
                    </div>
                    {crisis && (
                      <Link href={`/crisis/${crisis.id}/donate`} className={secondaryInlineClass}>
                        Support the next step
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                  <ImpactTimeline updates={crisis?.updates ?? []} loading={loading} />
                </section>

                <Divider />

                {!loading && crisis && (
                  <section aria-labelledby="field-story-heading">
                    <Heading id="field-story-heading" level={2} className="mb-6">A note from the field</Heading>
                    <StoryCard title={crisis.updates[0]?.title ?? crisis.title} body={crisis.updates[0]?.body ?? crisis.summary} imageUrl={crisis.updates[0]?.imageUrl} tag="Field report" />
                  </section>
                )}

                {!loading && crisis && (
                  <section aria-labelledby="before-after-heading">
                    <Heading id="before-after-heading" level={2} className="mb-6">Before and after aid arrived</Heading>
                    <BeforeAfterCard
                      label={`${crisis.title} situation change`}
                      beforeCaption="Before relief deployment"
                      afterCaption="After verified aid delivery"
                    />
                  </section>
                )}
              </main>

              <aside className="lg:col-span-1" aria-label="Aid milestones and next action">
                <div className="space-y-5 lg:sticky lg:top-24">
                  <div>
                    <Heading level={3} className="mb-2">Aid milestones</Heading>
                    <Text variant="caption" muted className="mb-4 block leading-relaxed">
                      Milestones turn allocation into visible progress, separating what is complete from what still needs care.
                    </Text>
                  </div>

                  {loading ? (
                    [0, 1, 2].map((i) => <MilestoneCard key={i} loading />)
                  ) : (
                    milestones.map((m) => (
                      <MilestoneCard key={m.milestone} milestone={m.milestone} achievedOn={m.achievedOn} description={m.description} achieved={m.achieved} />
                    ))
                  )}

                  {!loading && crisis && (
                    <div className="rounded-card border border-ongoing/15 bg-gradient-to-br from-ongoing/10 to-white p-5 shadow-sm">
                      <Heading level={4} className="mb-2">The next update begins with continued support.</Heading>
                      <Text variant="caption" muted className="mb-4 block leading-relaxed">
                        Give again or share this verified campaign with someone who wants to see proof before acting.
                      </Text>
                      <Link href={`/crisis/${crisis.id}/donate`} className={primaryLinkClass}>Support again</Link>
                    </div>
                  )}
                </div>
              </aside>
            </div>
          </Container>
        </Section>
      </PageWrapper>
    </ThemeWrapper>
  );
}

