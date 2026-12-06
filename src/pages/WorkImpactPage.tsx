import { MouseEvent } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import {
  POLICY_DELIVERY_DETAILS,
  PageId,
  WORK_PILLARS,
  WorkPillarFilter,
} from '../data/biographyData';
import { PAGE_TO_PATH } from '../config/platformConfig';
import { EditorialImage } from '../components/EditorialImage';
import { GrassrootsSignupBanner } from '../components/GrassrootsSignupBanner';
import { NextStepCountdown } from '../components/NextStepCountdown';
import { ParallaxFrame, Reveal } from '../components/Reveal';
import { SubCountyExplorer } from '../components/SubCountyExplorer';

interface WorkImpactPageProps {
  pillarFilter: WorkPillarFilter;
  onSelectFilter: (filter: WorkPillarFilter) => void;
  onNavigate: (
    page: PageId,
    options?: {
      pillarFilter?: WorkPillarFilter;
      chapterId?: string;
      scrollToId?: string;
    }
  ) => void;
}

const FILTER_TABS: { id: WorkPillarFilter; label: string }[] = [
  { id: 'all', label: 'All Pillars' },
  { id: 'public-service', label: 'Public Service & Huduma' },
  { id: 'kilifi-ngcdf', label: 'Kilifi & Malindi NG-CDF' },
  { id: 'women-youth', label: 'Women & Youth Capital' },
];

const GOLD_UNDERLINE_LINK =
  "inline-block after:content-[''] after:block after:h-[2px] after:bg-[#D99B26] after:scale-x-0 group-hover:after:scale-x-100 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300";

export function WorkImpactPage({
  pillarFilter,
  onSelectFilter,
  onNavigate,
}: WorkImpactPageProps) {
  const visiblePillars =
    pillarFilter === 'all'
      ? POLICY_DELIVERY_DETAILS
      : POLICY_DELIVERY_DETAILS.filter((p) => p.id === pillarFilter);

  const handleAnchorClick = (
    e: MouseEvent<HTMLAnchorElement>,
    page: PageId,
    options?: {
      pillarFilter?: WorkPillarFilter;
      chapterId?: string;
      scrollToId?: string;
    }
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(page, options);
  };

  return (
    <div>
      {/* Warm Coastal Sand Header Band */}
      <section className="border-b border-[#E4E0D8] bg-[#F3EFEA] pt-6 pb-6 sm:pt-10 sm:pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-xs font-medium text-[#52525B]"
          >
            <a
              href={PAGE_TO_PATH.home}
              onClick={(e) => handleAnchorClick(e, 'home')}
              className="inline-flex min-h-[48px] items-center hover:text-[#5C1319] hover:underline"
            >
              Home
            </a>
            <ChevronRight className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
            <span className="font-semibold text-[#5C1319]">Our Work</span>
          </nav>

          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                  Policy &amp; Constituency Delivery Record
                </p>
              </div>
              <h1 className="mt-3 font-serif text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-[#1A1A1A] text-balance">
                Huduma Reform, Malindi 5-Ward Delivery &amp; Women’s Capital
              </h1>
            </div>
            <p className="max-w-md text-[16px] leading-[1.65] text-[#52525B] sm:text-[17px]">
              Detailed record of ministerial public-service modernization, ward-level Malindi
              NG-CDF investments, and national affirmative capital initiatives.
            </p>
          </div>

          {/* 48px Filter Tabs with Gold Active Indicator */}
          <div
            role="tablist"
            aria-label="Filter policy and delivery pillars"
            className="mt-6 flex items-center gap-6 overflow-x-auto no-scrollbar border-t border-[#E4E0D8] pt-2 md:flex-wrap md:gap-y-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = pillarFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectFilter(tab.id)}
                  className={`relative min-h-[48px] shrink-0 inline-flex items-center text-xs font-semibold uppercase tracking-[0.11em] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319] ${
                    isActive
                      ? 'text-[#5C1319]'
                      : 'text-[#52525B] hover:text-[#1A1A1A]'
                  }`}
                >
                  <span>{tab.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#D99B26]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Alternating #FFFFFF / #FAF9F6 Sticky Split-Scroll Pillar Sections */}
      <div>
        {visiblePillars.map((pillar, idx) => {
          const matchedSummary = WORK_PILLARS.find(
            (w) => w.targetChapterId === pillar.targetChapterId
          );

          return (
            <section
              key={pillar.id}
              id={pillar.id}
              className={`border-b border-[#E4E0D8] py-12 md:py-16 ${
                idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF9F6]'
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* Sticky Left Column */}
                  <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#52525B]">
                      <span aria-hidden="true" className="h-[2px] w-8 bg-[#D99B26]" />
                      <span className="font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                        {pillar.eyebrow}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{pillar.timeframe}</span>
                    </div>

                    <h2 className="mt-4 font-serif text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold leading-[1.15] tracking-tight text-[#1A1A1A] text-balance">
                      {pillar.title}
                    </h2>

                    <p className="mt-4 text-[16px] leading-[1.68] text-[#52525B] sm:text-[17px]">
                      {pillar.lead}
                    </p>

                    {matchedSummary && matchedSummary.metrics.length > 0 && (
                      <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[#E4E0D8] py-4">
                        {matchedSummary.metrics.map((metric) => (
                          <div key={metric.label}>
                            <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A1C24]">
                              {metric.label}
                            </dt>
                            <dd className="mt-1 font-serif text-lg font-bold tabular-nums text-[#1A1A1A]">
                              {metric.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                      <a
                        href={PAGE_TO_PATH.biography}
                        onClick={(e) =>
                          handleAnchorClick(e, 'biography', {
                            chapterId: pillar.targetChapterId,
                          })
                        }
                        className="inline-flex min-h-[48px] w-full items-center justify-between gap-2 bg-[#5C1319] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#161618] sm:w-auto sm:justify-center"
                      >
                        <span>Read Biography Chapter</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                      </a>

                      <a
                        href={PAGE_TO_PATH['kilifi-hub']}
                        onClick={(e) => handleAnchorClick(e, 'kilifi-hub')}
                        className="group inline-flex min-h-[48px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319]"
                      >
                        <span className={GOLD_UNDERLINE_LINK}>Access Constituent Programs</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* Scrolling Right Column: Parallax Imagery & Architectural Program Ledger */}
                  <div className="space-y-12 lg:col-span-7">
                    <ParallaxFrame range={12}>
                      <div className="group">
                        <EditorialImage
                          src={pillar.image.src}
                          alt={pillar.image.alt}
                          caption={pillar.image.caption}
                          aspectClass="aspect-[3/2]"
                          radiusClass="rounded-sm"
                          objectPositionClass="object-[center_18%]"
                          zoomOnHover
                        />
                      </div>
                    </ParallaxFrame>

                    <div className="divide-y divide-[#E4E0D8] border-y border-[#E4E0D8]">
                      {pillar.programs.map((program, pIdx) => (
                        <Reveal key={program.name} delay={pIdx * 100} className="py-7">
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                            {program.scope}
                          </p>
                          <h3 className="mt-2 font-serif text-[22px] font-bold leading-snug text-[#1A1A1A] sm:text-[24px]">
                            {program.name}
                          </h3>
                          <p className="mt-2.5 max-w-2xl text-[16px] leading-[1.65] text-[#52525B] sm:text-[17px]">
                            {program.detail}
                          </p>
                        </Reveal>
                      ))}
                    </div>

                    {pillar.wardBreakdown && (
                      <Reveal delay={100}>
                        <div className="pt-2">
                          <h3 className="font-serif text-[22px] font-bold text-[#1A1A1A] sm:text-[24px]">
                            Malindi Constituency Five-Ward Delivery
                          </h3>
                          <p className="mt-1.5 text-[16px] leading-[1.65] text-[#52525B] sm:text-[17px]">
                            Equitable classrooms, bursaries, clean water, and REREC school wiring
                            across all five electoral wards.
                          </p>

                          <dl className="mt-5 divide-y divide-[#E4E0D8] border-y border-[#E4E0D8]">
                            {pillar.wardBreakdown.map((item) => (
                              <div
                                key={item.ward}
                                className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4"
                              >
                                <dt className="font-serif text-base font-bold text-[#5C1319] sm:col-span-4">
                                  {item.ward}
                                </dt>
                                <dd className="text-base leading-relaxed text-[#1A1A1A] sm:col-span-8">
                                  {item.highlights}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      </Reveal>
                    )}

                    <ParallaxFrame range={12}>
                      <div className="group">
                        <EditorialImage
                          src={pillar.secondaryImage.src}
                          alt={pillar.secondaryImage.alt}
                          caption={pillar.secondaryImage.caption}
                          aspectClass="aspect-[3/2]"
                          radiusClass="rounded-sm"
                          objectPositionClass="object-[center_18%]"
                          zoomOnHover
                        />
                      </div>
                    </ParallaxFrame>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <SubCountyExplorer
        sectionId="work-subcounty-explorer"
        surface={visiblePillars.length % 2 === 0 ? 'white' : 'alabaster'}
        onActionClick={() =>
          onNavigate('kilifi-hub', { scrollToId: 'upcoming-town-halls' })
        }
        actionLabel="RSVP & Access Kilifi Hub"
      />

      <GrassrootsSignupBanner sectionId="work-grassroots" surface="sand" />

      <NextStepCountdown
        eyebrow="Up Next · Official Newsroom"
        targetTitle="Highlights & Press"
        onContinue={() => onNavigate('media')}
        resetKey="work"
      />
    </div>
  );
}
