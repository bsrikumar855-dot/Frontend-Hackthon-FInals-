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
import { Divider } from "@/components/ui/Divider";
import { Skeleton } from "@/components/ui/Skeleton";
import { CrisisHero } from "@/components/crisis/CrisisHero";
import { TrustPanel } from "@/components/crisis/TrustPanel";
import { FundProgress } from "@/components/crisis/FundProgress";
import { StatisticCard } from "@/components/crisis/StatisticCard";
import { CrisisCard } from "@/components/crisis/CrisisCard";
import { UpdateCard } from "@/components/impact/UpdateCard";
import { mockCrises } from "@/lib/data/mockData";
import { Crisis } from "@/lib/types";
import { formatNumber } from "@/lib/utils";

export default function CrisisDetailPage({
  params,
}: {
  params: { id: string };
}) {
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

  const related = mockCrises.filter((c) => c.id !== params.id).slice(0, 2);

  // ── 404 ──────────────────────────────────────────
  if (!loading && notFound) {
    return (
      <ThemeWrapper>
        <PageWrapper>
          <Section size="lg">
            <Container className="max-w-md text-center">
              <div className="text-6xl mb-6 select-none">🌑</div>
              <Heading level={1} className="mb-3">Crisis Not Found</Heading>
              <Text muted className="mb-8">
                This campaign may have closed or the link is incorrect.
              </Text>
              <Link href="/">
                <Button variant="primary" size="lg">← Back to Crisis Feed</Button>
              </Link>
            </Container>
          </Section>
        </PageWrapper>
      </ThemeWrapper>
    );
  }

  return (
    <ThemeWrapper>
      <PageWrapper>
        <Section size="md">
          <Container>
            {/* Back link */}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-text transition-colors mb-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing rounded-sm group"
            >
              <span className="group-hover:-translate-x-0.5 transition-transform duration-150">←</span>
              All Crises
            </Link>

            {/* Two-column layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">

              {/* ── Left: Main content ─────────────────── */}
              <div className="lg:col-span-2 space-y-10">
                <CrisisHero
                  title={crisis?.title}
                  location={crisis?.location}
                  urgencyTier={crisis?.urgencyTier}
                  summary={crisis?.summary}
                  peopleAffected={crisis?.peopleAffected}
                  loading={loading}
                />

                <Divider />

                <TrustPanel verifiedOrg={crisis?.verifiedOrg} loading={loading} />

                <Divider />

                {/* Recent updates preview */}
                {loading ? (
                  <div className="space-y-4">
                    <Skeleton className="h-6 w-48" />
                    <UpdateCard loading />
                    <UpdateCard loading />
                  </div>
                ) : (
                  <div>
                    <Heading level={3} className="mb-5">🗒️ Recent Field Updates</Heading>
                    <div className="space-y-4">
                      {crisis?.updates.slice(0, 2).map((u, i) => (
                        <UpdateCard
                          key={i}
                          date={u.date}
                          title={u.title}
                          body={u.body}
                          imageUrl={u.imageUrl}
                        />
                      ))}
                    </div>
                    {crisis && crisis.updates.length > 2 && (
                      <div className="mt-4">
                        <Link href={`/crisis/${crisis.id}/impact`}>
                          <Button variant="ghost" size="sm">
                            View all {crisis.updates.length} updates →
                          </Button>
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* ── Right: Sticky sidebar ──────────────── */}
              <div className="lg:col-span-1">
                <div className="lg:sticky lg:top-24 space-y-5">
                  {/* Fund progress + CTAs */}
                  <div className="bg-surface border border-zinc-200/80 rounded-card p-6 shadow-sm">
                    <FundProgress
                      fundRaised={crisis?.fundRaised}
                      fundGoal={crisis?.fundGoal}
                      loading={loading}
                    />

                    <div className="mt-6 space-y-3">
                      {loading ? (
                        <>
                          <Skeleton className="h-12 w-full rounded-pill" />
                          <Skeleton className="h-11 w-full rounded-pill" />
                        </>
                      ) : crisis ? (
                        <>
                          <Link href={`/crisis/${crisis.id}/donate`}>
                            <Button variant="primary" size="lg" className="w-full">
                              🤝 Donate Now
                            </Button>
                          </Link>
                          <Link href={`/crisis/${crisis.id}/impact`}>
                            <Button variant="outline" size="md" className="w-full">
                              📈 See Impact Updates
                            </Button>
                          </Link>
                        </>
                      ) : null}
                    </div>
                  </div>

                  {/* People affected stat */}
                  {loading ? (
                    <StatisticCard loading />
                  ) : crisis ? (
                    <StatisticCard
                      label="People Affected"
                      value={formatNumber(crisis.peopleAffected)}
                      icon={<span className="text-xl select-none">👥</span>}
                    />
                  ) : null}

                  {/* Critical alert */}
                  {!loading && crisis?.urgencyTier === "critical" && (
                    <div className="bg-urgent/5 border border-urgent/20 rounded-card p-4">
                      <Text variant="caption" className="text-urgent font-bold">
                        ⚠️ Critical — Every hour counts. Your donation goes to work immediately.
                      </Text>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ── Related Crises ──────────────────────── */}
            {!loading && (
              <div className="mt-16 pt-10 border-t border-zinc-200/80">
                <Heading level={3} className="mb-6">Other Active Crises</Heading>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {related.map((c) => <CrisisCard key={c.id} crisis={c} />)}
                </div>
              </div>
            )}
          </Container>
        </Section>
      </PageWrapper>
    </ThemeWrapper>
  );
}
