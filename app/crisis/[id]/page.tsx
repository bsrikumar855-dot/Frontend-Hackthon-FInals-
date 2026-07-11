"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2, ShieldCheck, Users } from "lucide-react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ThemeWrapper } from "@/components/layout/ThemeWrapper";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";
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
import { formatDate, formatNumber } from "@/lib/utils";

const primaryLinkClass =
  "inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-pill bg-ongoing px-6 text-base font-semibold tracking-wide text-white shadow-[0_12px_28px_rgba(14,165,233,0.22)] transition-[background-color,box-shadow,transform] hover:-translate-y-0.5 hover:bg-ongoing/90 hover:shadow-[0_16px_34px_rgba(14,165,233,0.26)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing focus-visible:ring-offset-2";
const secondaryLinkClass =
  "inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-pill border border-zinc-200 bg-white/90 px-5 text-sm font-semibold tracking-wide text-text shadow-sm transition-[background-color,border-color,transform] hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing focus-visible:ring-offset-2";

export default function CrisisDetailPage({ params }: { params: { id: string } }) {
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

  const related = mockCrises.filter((c) => c.id !== params.id).slice(0, 2);
  const firstUpdate = crisis?.updates[0];

  if (!loading && notFound) {
    return (
      <ThemeWrapper>
        <PageWrapper>
          <Section size="lg">
            <Container className="max-w-md text-center">
              <Heading level={1} className="mb-3">Crisis not found</Heading>
              <Text muted className="mb-8">
                This campaign may have closed or the link may be outdated. You can still browse active verified responses.
              </Text>
              <Link href="/" className={primaryLinkClass}>Back to crisis feed</Link>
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
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All crises
            </Link>

            <div className="fade-up-soft grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-12">
              <main className="space-y-10 lg:col-span-2">
                <CrisisHero
                  title={crisis?.title}
                  location={crisis?.location}
                  urgencyTier={crisis?.urgencyTier}
                  summary={crisis?.summary}
                  peopleAffected={crisis?.peopleAffected}
                  loading={loading}
                />

                {!loading && crisis && (
                  <div className="grid gap-4 sm:grid-cols-3" aria-label="Crisis quick facts">
                    <StatisticCard
                      label="People affected"
                      value={formatNumber(crisis.peopleAffected)}
                      icon={<Users className="h-5 w-5" aria-hidden="true" />}
                    />
                    <StatisticCard
                      label="Verified by"
                      value="NGO partner"
                      icon={<ShieldCheck className="h-5 w-5" aria-hidden="true" />}
                    />
                    <StatisticCard
                      label="Latest update"
                      value={firstUpdate ? formatDate(firstUpdate.date) : "Pending"}
                      icon={<CalendarDays className="h-5 w-5" aria-hidden="true" />}
                    />
                  </div>
                )}

                <Divider />

                <section aria-labelledby="trust-heading" className="space-y-4">
                  <div>
                    <Heading id="trust-heading" level={2} className="mb-2">Verified response partner</Heading>
                    <Text muted className="max-w-2xl">
                      Before anyone gives, the response partner and fund plan stay visible, simple, and easy to verify.
                    </Text>
                  </div>
                  <TrustPanel verifiedOrg={crisis?.verifiedOrg} loading={loading} />
                </section>

                <Divider />

                <section aria-labelledby="timeline-preview-heading">
                  {loading ? (
                    <div className="space-y-4">
                      <Skeleton className="h-6 w-48" />
                      <UpdateCard loading />
                      <UpdateCard loading />
                    </div>
                  ) : (
                    <div>
                      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                          <Heading id="timeline-preview-heading" level={2} className="mb-2">Latest field movement</Heading>
                          <Text muted>Short field notes keep the story grounded in what has already changed.</Text>
                        </div>
                        {crisis && (
                          <Link href={`/crisis/${crisis.id}/impact`} className="inline-flex items-center gap-2 text-sm font-bold text-ongoing hover:text-ongoing/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ongoing rounded-sm">
                            Follow the impact trail
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                      <div className="space-y-4">
                        {crisis?.updates.slice(0, 2).map((u) => (
                          <UpdateCard key={`${u.date}-${u.title}`} date={u.date} title={u.title} body={u.body} imageUrl={u.imageUrl} />
                        ))}
                      </div>
                    </div>
                  )}
                </section>
              </main>

              <aside className="lg:col-span-1" aria-label="Donation summary and actions">
                <div className="space-y-5 lg:sticky lg:top-24">
                  <div className="premium-panel rounded-card p-6">
                    <FundProgress fundRaised={crisis?.fundRaised} fundGoal={crisis?.fundGoal} loading={loading} />

                    {!loading && crisis && (
                      <div className="mt-5 rounded-xl border border-trust/15 bg-trust/5 p-4">
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-trust" aria-hidden="true" />
                          <Text variant="caption" className="block leading-relaxed text-text">
                            Verified allocation stays visible before payment. Receipts and field updates continue after the donation.
                          </Text>
                        </div>
                      </div>
                    )}

                    <div className="mt-6 space-y-3">
                      {loading ? (
                        <>
                          <Skeleton className="h-12 w-full rounded-pill" />
                          <Skeleton className="h-11 w-full rounded-pill" />
                        </>
                      ) : crisis ? (
                        <>
                          <Link href={`/crisis/${crisis.id}/donate`} className={primaryLinkClass}>
                            Donate now
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                          <Link href={`/crisis/${crisis.id}/impact`} className={secondaryLinkClass}>
                            See impact updates
                          </Link>
                        </>
                      ) : null}
                    </div>
                  </div>

                  {!loading && crisis?.urgencyTier === "critical" && (
                    <div className="rounded-card border border-urgent/20 bg-urgent/5 p-4">
                      <Text variant="caption" className="font-bold leading-relaxed text-urgent">
                        Critical response: early funds prioritize food, water, shelter, and medical needs.
                      </Text>
                    </div>
                  )}
                </div>
              </aside>
            </div>

            {!loading && (
              <section className="mt-16 border-t border-zinc-200/80 pt-10" aria-labelledby="related-crises-heading">
                <Heading id="related-crises-heading" level={2} className="mb-2">More verified responses</Heading>
                <Text muted className="mb-6">Each campaign follows the same path: understand, verify, act, then return for impact.</Text>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {related.map((c) => <CrisisCard key={c.id} crisis={c} />)}
                </div>
              </section>
            )}
          </Container>
        </Section>
      </PageWrapper>
    </ThemeWrapper>
  );
}

