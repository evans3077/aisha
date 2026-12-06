import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ARCHIVED_ARTICLES,
  HERO_MOSAIC_PHOTOS,
  HUMANIZING_MILESTONES,
  IDEOLOGY_PILLARS,
  IdeologyPillar,
  LEADERSHIP_NUMBERS,
  MISSION_VISION_STATEMENT,
  PERSONAL_LETTER,
  PageId,
  WORK_PILLARS,
  WorkPillarFilter,
} from '../data/biographyData';
import { EditorialImage } from '../components/EditorialImage';
import { GrassrootsSignupBanner } from '../components/GrassrootsSignupBanner';
import { ParallaxFrame, Reveal } from '../components/Reveal';

interface HomePageProps {
  onNavigate: (
    page: PageId,
    options?: {
      pillarFilter?: WorkPillarFilter;
      chapterId?: string;
      scrollToId?: string;
    }
  ) => void;
}

const PILLAR_TO_FILTER: Record<string, WorkPillarFilter> = {
  'pillar-public-service': 'public-service',
  'pillar-kilifi-development': 'kilifi-ngcdf',
  'pillar-women-youth': 'women-youth',
};

const GOLD_UNDERLINE_LINK =
  "inline-block after:content-[''] after:block after:h-[2px] after:bg-[#D99B26] after:scale-x-0 group-hover:after:scale-x-100 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300";

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeIdeologyId, setActiveIdeologyId] =
    useState<IdeologyPillar['id']>('economic-dignity');

  const activeIdeology =
    IDEOLOGY_PILLARS.find((pillar) => pillar.id === activeIdeologyId) ??
    IDEOLOGY_PILLARS[0];
  const topHighlights = ARCHIVED_ARTICLES.slice(0, 3);

  return (
    <div>
      {/* 1. Full-Bleed Deep Coastal Burgundy Hero with Staggered 3-Photo Parallax Mosaic */}
      <section className="flex min-h-[82vh] items-center overflow-hidden bg-[#5C1319] py-14 text-[#FAF9F6] sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-12 bg-[#D99B26]" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D99B26]">
                  KILIFI COUNTY · REPUBLIC OF KENYA
                </p>
              </div>

              <h1 className="mt-5 font-serif text-[clamp(2.125rem,5vw,3.625rem)] font-bold leading-[1.08] tracking-tight text-white text-balance">
                Coastal Roots. Proven Delivery. A Stronger Kilifi.
              </h1>

              <p className="mt-6 max-w-xl text-[17px] leading-[1.68] text-[#FAF9F6]/85 sm:text-[18px]">
                Born in Takaungu and forged in nearly three decades of grassroots and national
                service, Hon. Aisha Jumwa Karisa Katana stands for economic dignity, girls’
                education, and government that works in every Kilifi village.
              </p>

              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById('personal-message')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex min-h-[48px] w-full items-center justify-between gap-3 bg-[#D99B26] px-7 text-xs font-semibold uppercase tracking-[0.14em] text-[#161618] transition-colors duration-200 hover:bg-white sm:w-auto sm:justify-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26]"
                >
                  <span>Read Her Personal Message</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onNavigate('kilifi-hub', { scrollToId: 'grassroots-network' })
                  }
                  className="inline-flex min-h-[48px] w-full items-center justify-center border border-[#FAF9F6]/50 px-7 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:border-[#D99B26] hover:text-[#D99B26] sm:w-auto whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26]"
                >
                  Join 2027 Movement
                </button>
              </div>
            </div>

            {/* Asymmetric Staggered 3-Photo Parallax Mosaic */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-12 items-start gap-4 sm:gap-5">
                <div className="col-span-7 pt-4 sm:pt-10">
                  <ParallaxFrame range={16}>
                    <div className="group overflow-hidden rounded-sm border border-[#D99B26]/55 bg-[#460D12] shadow-2xl">
                      <div className="aspect-[3/4] w-full overflow-hidden">
                        <img
                          src={HERO_MOSAIC_PHOTOS.primary.src}
                          alt={HERO_MOSAIC_PHOTOS.primary.alt}
                          referrerPolicy="no-referrer"
                          loading="eager"
                          className="h-full w-full object-cover object-[44%_18%] transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </ParallaxFrame>
                </div>

                <div className="col-span-5 space-y-4 sm:space-y-5">
                  <ParallaxFrame range={-22}>
                    <div className="group overflow-hidden rounded-sm border border-[#D99B26]/40 bg-[#460D12] shadow-xl">
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <img
                          src={HERO_MOSAIC_PHOTOS.secondaryTop.src}
                          alt={HERO_MOSAIC_PHOTOS.secondaryTop.alt}
                          referrerPolicy="no-referrer"
                          loading="eager"
                          className="h-full w-full object-cover object-[center_20%] transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </ParallaxFrame>

                  <ParallaxFrame range={24}>
                    <div className="group overflow-hidden rounded-sm border border-[#D99B26]/40 bg-[#460D12] shadow-xl">
                      <div className="aspect-[4/5] w-full overflow-hidden">
                        <img
                          src={HERO_MOSAIC_PHOTOS.secondaryBottom.src}
                          alt={HERO_MOSAIC_PHOTOS.secondaryBottom.alt}
                          referrerPolicy="no-referrer"
                          loading="eager"
                          className="h-full w-full object-cover object-[center_20%] transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </ParallaxFrame>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4-Metric Proof Bar on Pure White (#FFFFFF) */}
      <section aria-label="Leadership by the Numbers" className="border-b border-[#E4E0D8] bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-1 divide-y divide-[#E4E0D8] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {LEADERSHIP_NUMBERS.map((item, idx) => (
              <Reveal key={item.figure} delay={idx * 120} className="py-7 sm:px-7 lg:py-10">
                <dt className="font-serif text-[clamp(1.875rem,3vw,2.375rem)] font-bold tracking-tight tabular-nums text-[#5C1319]">
                  {item.figure}
                </dt>
                <dd className="mt-1.5 text-sm font-medium leading-snug text-[#52525B]">
                  {item.label}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. In Her Own Words — A Personal Message on Warm Alabaster (#FAF9F6) */}
      <section
        id="personal-message"
        aria-label="In Her Own Words — A Personal Message"
        className="border-b border-[#E4E0D8] bg-[#FAF9F6] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Candid Community Portrait + Centered Pull-Quote */}
            <div className="lg:col-span-5">
              <Reveal>
                <ParallaxFrame range={12}>
                  <div className="group overflow-hidden rounded-sm border border-[#D99B26]/55 bg-[#F3EFEA] p-1.5">
                    <EditorialImage
                      src={PERSONAL_LETTER.portrait.src}
                      alt={PERSONAL_LETTER.portrait.alt}
                      aspectClass="aspect-[4/3]"
                      radiusClass="rounded-sm"
                      objectPositionClass="object-[center_20%]"
                      zoomOnHover
                    />
                  </div>
                </ParallaxFrame>

                <blockquote className="mt-8 border-y border-[#E4E0D8] py-7 text-center">
                  <div className="mx-auto mb-4 h-[2px] w-10 bg-[#D99B26]" aria-hidden="true" />
                  <p className="font-serif text-[clamp(1.25rem,2vw,1.5rem)] italic leading-[1.5] text-[#5C1319]">
                    “{PERSONAL_LETTER.pullQuote}”
                  </p>
                  <footer className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                    Takaungu · Malindi · Kilifi County
                  </footer>
                </blockquote>
              </Reveal>
            </div>

            {/* Right Column: First-Person Letter & Calligraphic Signature */}
            <div className="lg:col-span-7">
              <Reveal delay={120}>
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                    {PERSONAL_LETTER.eyebrow}
                  </p>
                </div>

                <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.6vw,2.75rem)] font-bold leading-[1.12] tracking-tight text-[#1A1A1A] text-balance">
                  {PERSONAL_LETTER.headline}
                </h2>

                <div className="mt-7 space-y-5">
                  {PERSONAL_LETTER.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={`text-[17px] leading-[1.72] text-[#1A1A1A]/90 sm:text-[18px] ${
                        idx === 0 ? 'editorial-dropcap' : ''
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Calligraphic Signature Block */}
                <div className="mt-9 border-t border-[#E4E0D8] pt-6">
                  <p className="font-serif text-[28px] italic font-semibold tracking-tight text-[#5C1319] sm:text-[32px]">
                    {PERSONAL_LETTER.signature}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#52525B]">
                    <span aria-hidden="true" className="h-[1.5px] w-8 bg-[#D99B26]" />
                    <span>{PERSONAL_LETTER.signatureTitle}</span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. My Vision & Core Ideologies for Kilifi on Warm Coastal Sand (#F3EFEA) */}
      <section
        id="vision-ideologies"
        aria-label="Vision, Mission and Core Ideologies for Kilifi"
        className="border-b border-[#E4E0D8] bg-[#F3EFEA] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                  What I Stand For
                </p>
              </div>
              <h2 className="mt-3 font-serif text-[clamp(1.75rem,3.6vw,2.65rem)] font-bold leading-[1.12] tracking-tight text-[#1A1A1A] text-balance">
                My Vision &amp; Core Ideologies for Kilifi
              </h2>
            </div>
          </Reveal>

          {/* Mission & 2027 Vision Statement Banner */}
          <Reveal delay={120}>
            <div className="mt-8 bg-[#5C1319] p-7 text-white sm:p-10">
              <div className="grid grid-cols-1 gap-8 divide-y divide-white/15 md:grid-cols-2 md:divide-x md:divide-y-0">
                <div className="pb-6 md:pb-0 md:pr-8">
                  <div className="mb-3 h-[2px] w-10 bg-[#D99B26]" aria-hidden="true" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D99B26]">
                    {MISSION_VISION_STATEMENT.missionLabel}
                  </p>
                  <p className="mt-3 font-serif text-[clamp(1.2rem,2.2vw,1.5rem)] leading-[1.45] text-[#FAF9F6]">
                    {MISSION_VISION_STATEMENT.missionText}
                  </p>
                </div>

                <div className="pt-6 md:pt-0 md:pl-8">
                  <div className="mb-3 h-[2px] w-10 bg-[#D99B26]" aria-hidden="true" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D99B26]">
                    {MISSION_VISION_STATEMENT.visionLabel}
                  </p>
                  <p className="mt-3 font-serif text-[clamp(1.2rem,2.2vw,1.5rem)] leading-[1.45] text-[#FAF9F6]">
                    {MISSION_VISION_STATEMENT.visionText}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 4 Core Ideological Pillars (Interactive Card Tabs) */}
          <div
            role="tablist"
            aria-label="Explore Hon. Aisha Jumwa's four core ideological pillars"
            className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {IDEOLOGY_PILLARS.map((pillar) => {
              const isSelected = pillar.id === activeIdeology.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIdeologyId(pillar.id)}
                  className={`relative flex min-h-[168px] flex-col justify-between p-6 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319] ${
                    isSelected
                      ? 'bg-[#5C1319] text-white'
                      : 'border border-[#E4E0D8] bg-[#FAF9F6] text-[#1A1A1A] hover:border-[#5C1319]'
                  }`}
                >
                  <div>
                    <span
                      className={`font-serif text-sm font-bold tabular-nums ${
                        isSelected ? 'text-[#D99B26]' : 'text-[#7A1C24]'
                      }`}
                    >
                      {pillar.indexLabel}
                    </span>
                    <h3
                      className={`mt-2 font-serif text-xl font-bold leading-snug ${
                        isSelected ? 'text-white' : 'text-[#1A1A1A]'
                      }`}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        isSelected ? 'text-[#FAF9F6]/85' : 'text-[#52525B]'
                      }`}
                    >
                      {pillar.shortDesc}
                    </p>
                  </div>

                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-[#D99B26]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Ideology Detail Panel */}
          <div
            key={activeIdeology.id}
            role="tabpanel"
            aria-label={activeIdeology.title}
            className="mt-6 animate-page-enter border border-[#E4E0D8] bg-white p-6 sm:p-10"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                  Pillar {activeIdeology.indexLabel} · {activeIdeology.title}
                </p>
                <h3 className="mt-2 font-serif text-[clamp(1.5rem,2.8vw,2rem)] font-bold leading-snug text-[#1A1A1A]">
                  {activeIdeology.detailHeadline}
                </h3>
                <p className="mt-3 text-[17px] leading-[1.68] text-[#52525B]">
                  {activeIdeology.detailParagraph}
                </p>
                <div className="mt-6 border-t border-[#E4E0D8] pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                    Proven Track Record
                  </p>
                  <p className="mt-1.5 text-[16px] font-medium leading-relaxed text-[#1A1A1A]">
                    {activeIdeology.provenPrecedent}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between border-t border-[#E4E0D8] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                    2027 Kilifi Priority Action
                  </p>
                  <ul className="mt-4 space-y-3.5">
                    {activeIdeology.kilifiFocus.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[16px] leading-relaxed text-[#1A1A1A]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#D99B26]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('work', { pillarFilter: activeIdeology.targetFilter })
                    }
                    className="inline-flex min-h-[48px] items-center gap-2 bg-[#5C1319] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#161618] whitespace-nowrap"
                  >
                    <span>See Delivery Record</span>
                    <ArrowRight className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('kilifi-hub', { scrollToId: 'hub-subcounty-explorer' })
                    }
                    className="group inline-flex min-h-[48px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319]"
                  >
                    <span className={GOLD_UNDERLINE_LINK}>Explore 7 Sub-Counties</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. The Woman Behind the Leadership — Humanizing Milestones Strip on White (#FFFFFF) */}
      <section
        aria-label="The Woman Behind the Leadership"
        className="border-b border-[#E4E0D8] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-5 border-b border-[#E4E0D8] pb-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                    Who She Is
                  </p>
                </div>
                <h2 className="mt-3 font-serif text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold leading-[1.14] tracking-tight text-[#1A1A1A] text-balance">
                  The Woman Behind the Leadership
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('biography')}
                className="inline-flex min-h-[48px] items-center gap-2 self-start bg-[#5C1319] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#161618] md:self-auto whitespace-nowrap"
              >
                <span>Read Her Full Story</span>
                <ArrowRight className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-8 divide-y divide-[#E4E0D8] lg:grid-cols-3 lg:gap-10 lg:divide-x lg:divide-y-0">
            {HUMANIZING_MILESTONES.map((milestone, idx) => (
              <Reveal
                key={milestone.title}
                delay={idx * 120}
                className={
                  idx === 0
                    ? 'pt-2 lg:pt-0 lg:pr-6'
                    : idx === 1
                    ? 'pt-7 lg:px-6 lg:pt-0'
                    : 'pt-7 lg:pl-6 lg:pt-0'
                }
              >
                <article className="group flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-serif text-xl font-bold tabular-nums text-[#D99B26]">
                        {milestone.index}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                        {milestone.subtitle}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-[22px] font-bold leading-snug text-[#1A1A1A] sm:text-[24px]">
                      {milestone.title}
                    </h3>
                    <p className="mt-3 text-[17px] leading-[1.65] text-[#52525B]">
                      {milestone.detail}
                    </p>
                  </div>

                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('biography', { chapterId: milestone.chapterId })
                      }
                      className="inline-flex min-h-[48px] items-center gap-2 text-sm font-semibold text-[#5C1319] transition-colors hover:text-[#1A1A1A]"
                    >
                      <span className={GOLD_UNDERLINE_LINK}>Read chapter</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Streamlined Our Work & Impact 3-Pillar Summary on Warm Alabaster (#FAF9F6) */}
      <section className="bg-[#FAF9F6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-5 border-b border-[#E4E0D8] pb-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                    Our Work &amp; Impact
                  </p>
                </div>
                <h2 className="mt-3 font-serif text-[clamp(1.65rem,3.2vw,2.35rem)] font-bold leading-[1.15] tracking-tight text-[#1A1A1A] text-balance">
                  Where Values Turn Into Measurable Results
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('work', { pillarFilter: 'all' })}
                className="group inline-flex min-h-[48px] items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.14em] text-[#5C1319] md:self-auto"
              >
                <span className={GOLD_UNDERLINE_LINK}>Explore Full Impact Report</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
            {WORK_PILLARS.map((pillar, idx) => {
              const targetFilter = PILLAR_TO_FILTER[pillar.id] ?? 'all';
              return (
                <Reveal key={pillar.id} delay={idx * 120}>
                  <article className="group flex h-full flex-col justify-between border-b border-[#E4E0D8] pb-8 lg:border-b-0 lg:pb-0">
                    <div>
                      <div
                        className="cursor-pointer"
                        onClick={() => onNavigate('work', { pillarFilter: targetFilter })}
                      >
                        <EditorialImage
                          src={pillar.image.src}
                          alt={pillar.image.alt}
                          aspectClass="aspect-[4/3]"
                          radiusClass="rounded-sm"
                          objectPositionClass="object-[center_18%]"
                          zoomOnHover
                        />
                      </div>

                      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                        {pillar.category} · <span className="tabular-nums">{pillar.timeframe}</span>
                      </p>

                      <h3
                        onClick={() => onNavigate('work', { pillarFilter: targetFilter })}
                        className="mt-2 cursor-pointer font-serif text-[21px] font-bold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#5C1319]"
                      >
                        {pillar.title}
                      </h3>

                      <p className="mt-2.5 text-[16px] leading-[1.65] text-[#52525B]">
                        {pillar.summary}
                      </p>
                    </div>

                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => onNavigate('work', { pillarFilter: targetFilter })}
                        className="inline-flex min-h-[48px] items-center gap-2 text-sm font-semibold text-[#5C1319] transition-colors hover:text-[#1A1A1A]"
                      >
                        <span className={GOLD_UNDERLINE_LINK}>View pillar</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Streamlined Highlights & Press Strip on Warm Coastal Sand (#F3EFEA) */}
      <section className="border-t border-[#E4E0D8] bg-[#F3EFEA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-5 border-b border-[#E4E0D8] pb-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                    Latest Press
                  </p>
                </div>
                <h2 className="mt-3 font-serif text-[clamp(1.65rem,3.2vw,2.35rem)] font-bold leading-[1.15] tracking-tight text-[#1A1A1A] text-balance">
                  Keynote Remarks &amp; National Coverage
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('media')}
                className="group inline-flex min-h-[48px] items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.14em] text-[#5C1319] md:self-auto"
              >
                <span className={GOLD_UNDERLINE_LINK}>Explore Highlights &amp; Press</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
            {topHighlights.map((article, idx) => (
              <Reveal key={article.id} delay={idx * 120}>
                <article className="group flex h-full flex-col justify-between border-b border-[#E4E0D8] pb-8 lg:border-b-0 lg:pb-0">
                  <div>
                    <div
                      className="cursor-pointer"
                      onClick={() => onNavigate('media')}
                    >
                      <EditorialImage
                        src={article.image.src}
                        alt={article.image.alt}
                        aspectClass="aspect-[4/3]"
                        radiusClass="rounded-sm"
                        objectPositionClass="object-[center_20%]"
                        zoomOnHover
                      />
                    </div>

                    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                      {article.publication} · <span className="tabular-nums">{article.date}</span>
                    </p>

                    <h3
                      onClick={() => onNavigate('media')}
                      className="mt-2 cursor-pointer font-serif text-[21px] font-bold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#5C1319]"
                    >
                      {article.headline}
                    </h3>

                    <p className="mt-2.5 text-[16px] leading-[1.65] text-[#52525B]">
                      {article.summary}
                    </p>
                  </div>

                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('media')}
                      className="inline-flex min-h-[48px] items-center gap-2 text-sm font-semibold text-[#5C1319] transition-colors hover:text-[#1A1A1A]"
                    >
                      <span className={GOLD_UNDERLINE_LINK}>Read coverage</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <GrassrootsSignupBanner sectionId="home-grassroots" />
    </div>
  );
}
