import { MouseEvent, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Download, FileCheck2 } from 'lucide-react';
import {
  POLICY_DELIVERY_DETAILS,
  PageId,
  PolicyDeliveryDetail,
  WORK_PILLARS,
  WorkPillar,
  WorkPillarFilter,
} from '../data/biographyData';
import { PAGE_TO_PATH, trackConversionEvent } from '../config/platformConfig';
import { EditorialImage } from '../components/EditorialImage';
import { GrassrootsSignupBanner } from '../components/GrassrootsSignupBanner';
import { NextStepCountdown } from '../components/NextStepCountdown';
import { HeroBreadcrumbTrail, StickySubNavBreadcrumbs } from '../components/PageBreadcrumbs';
import { SectionReadingProgress } from '../components/ReadingProgress';
import { ParallaxFrame, Reveal } from '../components/Reveal';
import { SubCountyExplorer } from '../components/SubCountyExplorer';
import { downloadDeliveryRecordPdf } from '../utils/pressKitGenerator';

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

const FILTER_TABS: { id: WorkPillarFilter; label: string; tag: string }[] = [
  { id: 'all', label: 'All Pillars', tag: '03 Records' },
  { id: 'public-service', label: 'Public Service & Huduma', tag: '2022 – 2024' },
  { id: 'kilifi-ngcdf', label: 'Kilifi & Malindi NG-CDF', tag: '5 Wards' },
  { id: 'women-youth', label: 'Women & Youth Capital', tag: 'National' },
];

const HERO_SCORECARD_CELLS = [
  {
    value: '7 AM – 7 PM',
    label: 'Extended Huduma Centres',
    note: 'Plus Huduma Mashinani mobile clinics',
  },
  {
    value: '87,288 Votes',
    label: '2013 Kilifi Mandate',
    note: 'Followed by 52.31% Malindi MP win',
  },
  {
    value: '5 Wards',
    label: 'Malindi NG-CDF Delivery',
    note: 'Classrooms, science labs & bursaries',
  },
  {
    value: 'Tuinuke *222#',
    label: 'Affirmative Capital',
    note: 'County-wide chama & youth revolving funds',
  },
];

const GOLD_UNDERLINE_LINK =
  "inline-block after:content-[''] after:block after:h-[2px] after:bg-[#D99B26] after:scale-x-0 group-hover:after:scale-x-100 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300";

export function WorkImpactPage({
  pillarFilter,
  onSelectFilter,
  onNavigate,
}: WorkImpactPageProps) {
  const activeFilterLabel =
    FILTER_TABS.find((t) => t.id === pillarFilter)?.label ?? 'All Pillars';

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
      {/* Bespoke Photo-Free High-Contrast Executive Delivery Ledger Hero */}
      <section className="border-b border-[#E4E0D8] bg-[#FAF9F6] pt-5 pb-9 text-[#1A1A1A] sm:pt-8 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E0D8] pb-3">
            <HeroBreadcrumbTrail
              pageId="work"
              pageLabel="Our Work"
              subCategoryLabel={activeFilterLabel}
              onNavigate={onNavigate}
              onResetSubCategory={() => onSelectFilter('all')}
              tone="light"
            />

            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#5C1319] tabular-nums">
              Record Period · 1997 — 2026
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: High-Contrast Serif Headline & Narrative */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7A1C24]">
                  Policy &amp; Constituency Delivery Record
                </p>
              </div>

              <h1 className="mt-3 font-serif text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.08] tracking-tight text-[#1A1A1A] text-balance">
                Huduma Reform, Malindi 5-Ward Delivery &amp; Women’s Capital
              </h1>

              <p className="mt-4 max-w-xl text-[16px] leading-[1.65] text-[#27272A] sm:text-[17px]">
                Every commitment verified by institutional delivery: extended national Huduma citizen
                service hours, equitable NG-CDF classrooms and roads across Malindi’s five wards,
                and affirmative chama credit.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    downloadDeliveryRecordPdf(POLICY_DELIVERY_DETAILS);
                    trackConversionEvent('delivery_record_pdf_downloaded');
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#5C1319] px-5 text-xs font-bold uppercase tracking-[0.13em] text-white transition-colors hover:bg-[#161618]"
                >
                  <Download className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                  <span>Download Delivery Record (.PDF)</span>
                </button>
              </div>
            </div>

            {/* Right Column: High-Contrast Pure White 2x2 Quantitative Scorecard */}
            <div className="lg:col-span-6">
              <div className="border border-[#D8D2C7] border-t-[3px] border-t-[#5C1319] bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-[#E4E0D8] bg-[#F3EFEA] px-5 py-3">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#5C1319]">
                    Quantitative Delivery Scorecard
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3F3F46]">
                    County &amp; National
                  </span>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2">
                  {HERO_SCORECARD_CELLS.map((cell, idx) => (
                    <div
                      key={cell.label}
                      className={`p-5 ${
                        idx < 2
                          ? 'border-b border-[#E4E0D8]'
                          : idx === 2
                          ? 'border-b border-[#E4E0D8] sm:border-b-0'
                          : ''
                      } ${idx % 2 === 0 ? 'sm:border-r sm:border-[#E4E0D8]' : ''}`}
                    >
                      <dt className="font-serif text-xl font-bold tabular-nums text-[#5C1319] sm:text-2xl">
                        {cell.value}
                      </dt>
                      <dd className="mt-1 text-xs font-bold uppercase tracking-[0.11em] text-[#1A1A1A]">
                        {cell.label}
                      </dd>
                      <dd className="mt-1 text-xs leading-relaxed text-[#3F3F46]">
                        {cell.note}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {/* Integrated 4-Tab Pillar Filter Dock */}
          <div className="mt-8 border-t border-[#E4E0D8] pt-6">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#3F3F46]">
              Inspect Delivery Record by Pillar
            </p>
            <div
              role="tablist"
              aria-label="Filter policy and delivery pillars"
              className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3.5"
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
                    className={`group relative flex min-h-[62px] flex-col justify-between px-4 py-3 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319] ${
                      isActive
                        ? 'border border-[#5C1319] bg-[#5C1319] text-white shadow-md'
                        : 'border border-[#CFC8BC] bg-white text-[#1A1A1A] hover:border-[#5C1319]'
                    }`}
                  >
                    <span
                      className={`text-[11px] font-bold uppercase tracking-[0.12em] tabular-nums ${
                        isActive ? 'text-[#F5C45E]' : 'text-[#7A1C24]'
                      }`}
                    >
                      {tab.tag}
                    </span>
                    <span
                      className={`mt-1 font-serif text-[14px] font-bold leading-snug sm:text-[15px] ${
                        isActive ? 'text-white' : 'text-[#1A1A1A] group-hover:text-[#5C1319]'
                      }`}
                    >
                      {tab.label}
                    </span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[3px] bg-[#D99B26]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <StickySubNavBreadcrumbs
        pageId="work"
        pageLabel="Our Work"
        activeSubCategoryLabel={pillarFilter === 'all' ? undefined : activeFilterLabel}
        onNavigateHome={() => onNavigate('home')}
        items={[
          {
            id: 'all-pillars',
            label: 'All Pillars',
            isActive: pillarFilter === 'all' ? undefined : false,
            onSelect: () => {
              onSelectFilter('all');
              window.setTimeout(() => {
                document.getElementById('public-service')?.scrollIntoView({ behavior: 'smooth' });
              }, 40);
            },
          },
          {
            id: 'public-service',
            label: 'Huduma Reform',
            sectionId: 'public-service',
            isActive: pillarFilter === 'public-service' ? true : undefined,
            onSelect: () => {
              if (pillarFilter !== 'all' && pillarFilter !== 'public-service') {
                onSelectFilter('public-service');
              }
              window.setTimeout(() => {
                document.getElementById('public-service')?.scrollIntoView({ behavior: 'smooth' });
              }, 40);
            },
          },
          {
            id: 'kilifi-ngcdf',
            label: 'Malindi NG-CDF',
            sectionId: 'kilifi-ngcdf',
            isActive: pillarFilter === 'kilifi-ngcdf' ? true : undefined,
            onSelect: () => {
              if (pillarFilter !== 'all' && pillarFilter !== 'kilifi-ngcdf') {
                onSelectFilter('kilifi-ngcdf');
              }
              window.setTimeout(() => {
                document.getElementById('kilifi-ngcdf')?.scrollIntoView({ behavior: 'smooth' });
              }, 40);
            },
          },
          {
            id: 'women-youth',
            label: 'Women & Youth',
            sectionId: 'women-youth',
            isActive: pillarFilter === 'women-youth' ? true : undefined,
            onSelect: () => {
              if (pillarFilter !== 'all' && pillarFilter !== 'women-youth') {
                onSelectFilter('women-youth');
              }
              window.setTimeout(() => {
                document.getElementById('women-youth')?.scrollIntoView({ behavior: 'smooth' });
              }, 40);
            },
          },
          {
            id: 'work-subcounty-explorer',
            label: '7 Sub-Counties',
            sectionId: 'work-subcounty-explorer',
          },
        ]}
      />

      {/* Alternating #FFFFFF / #FAF9F6 Sticky Split-Scroll Pillar Sections */}
      <div>
        {visiblePillars.map((pillar, idx) => {
          const matchedSummary = WORK_PILLARS.find(
            (w) => w.targetChapterId === pillar.targetChapterId
          );

          return (
            <PillarArticleSection
              key={pillar.id}
              pillar={pillar}
              idx={idx}
              totalCount={visiblePillars.length}
              pillarFilter={pillarFilter}
              matchedSummary={matchedSummary}
              onAnchorClick={handleAnchorClick}
            />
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

interface PillarArticleSectionProps {
  pillar: PolicyDeliveryDetail;
  idx: number;
  totalCount: number;
  pillarFilter: WorkPillarFilter;
  matchedSummary?: WorkPillar;
  onAnchorClick: (
    e: MouseEvent<HTMLAnchorElement>,
    page: PageId,
    options?: {
      pillarFilter?: WorkPillarFilter;
      chapterId?: string;
      scrollToId?: string;
    }
  ) => void;
}

function PillarArticleSection({
  pillar,
  idx,
  totalCount,
  pillarFilter,
  matchedSummary,
  onAnchorClick,
}: PillarArticleSectionProps) {
  const [evidenceExpanded, setEvidenceExpanded] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <section
      ref={sectionRef}
      id={pillar.id}
      className={`scroll-mt-28 border-b border-[#E4E0D8] py-10 md:py-14 ${
        idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF9F6]'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Sticky Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
            <div className="flex items-center justify-between gap-3 text-xs text-[#3F3F46]">
              <div className="flex flex-wrap items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-8 bg-[#D99B26]" />
                <span className="font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                  {pillar.eyebrow}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{pillar.timeframe}</span>
              </div>
              <span className="font-mono text-xs font-medium tabular-nums text-[#3F3F46] shrink-0">
                Pillar {idx + 1}/{totalCount}
              </span>
            </div>

            <h2 className="mt-4 font-serif text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold leading-[1.15] tracking-tight text-[#1A1A1A] text-balance">
              {pillar.title}
            </h2>

            <p className="mt-4 text-[16px] leading-[1.68] text-[#3F3F46] sm:text-[17px]">
              {pillar.lead}
            </p>

            <SectionReadingProgress
              targetRef={sectionRef}
              label="Reading Progress"
              resetKey={`${pillarFilter}-${evidenceExpanded}`}
              className="mt-5"
            />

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

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                      <a
                        href={PAGE_TO_PATH.biography}
                        onClick={(e) =>
                          onAnchorClick(e, 'biography', {
                            chapterId: pillar.targetChapterId,
                          })
                        }
                        className="inline-flex min-h-[48px] w-full items-center justify-between gap-2 bg-[#5C1319] px-5 text-xs font-semibold uppercase tracking-[0.13em] text-white transition-colors hover:bg-[#161618] sm:w-auto sm:justify-center whitespace-nowrap"
                      >
                        <span>Read Biography Chapter</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                      </a>

                      <a
                        href={PAGE_TO_PATH['kilifi-hub']}
                        onClick={(e) => onAnchorClick(e, 'kilifi-hub')}
                        className="group inline-flex min-h-[48px] items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] sm:justify-start whitespace-nowrap"
                      >
                        <span className={GOLD_UNDERLINE_LINK}>Access Kilifi Programs</span>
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

                    {/* Expandable Supporting Evidence & Documentary Records */}
                    <div className="border border-[#E4E0D8] bg-[#F3EFEA]/70">
                      <button
                        type="button"
                        aria-expanded={evidenceExpanded}
                        onClick={() => setEvidenceExpanded((prev) => !prev)}
                        className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F3EFEA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <FileCheck2
                            className="h-5 w-5 shrink-0 text-[#5C1319]"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-xs font-bold uppercase tracking-[0.13em] text-[#7A1C24]">
                              Supporting Evidence &amp; Documentary Records
                            </p>
                            <p className="mt-0.5 text-sm font-medium text-[#1A1A1A] tabular-nums">
                              {evidenceExpanded
                                ? 'Hide cited primary records & field verification'
                                : `Inspect ${pillar.evidenceRecords.length} cited records (Parliamentary, Gazette & Field Logs)`}
                            </p>
                          </div>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#5C1319] transition-transform duration-200 ${
                            evidenceExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {evidenceExpanded && (
                        <div className="divide-y divide-[#E4E0D8] border-t border-[#E4E0D8] bg-white px-5 py-2 sm:px-6">
                          {pillar.evidenceRecords.map((record) => (
                            <div key={record.citation} className="py-4">
                              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.12em]">
                                <span className="text-[#7A1C24]">{record.citation}</span>
                                <span className="text-[#52525B]">{record.locationOrSource}</span>
                              </div>
                              <h4 className="mt-1.5 font-serif text-lg font-bold leading-snug text-[#1A1A1A]">
                                {record.title}
                              </h4>
                              <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">
                                {record.summary}
                              </p>
                              {record.archiveArticleId && (
                                <a
                                  href={PAGE_TO_PATH.media}
                                  onClick={(e) => onAnchorClick(e, 'media')}
                                  className="mt-2.5 inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] underline decoration-[#D99B26] decoration-2 underline-offset-4 hover:text-[#1A1A1A]"
                                >
                                  <span>View Related Dispatch in Newsroom</span>
                                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </a>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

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
}
