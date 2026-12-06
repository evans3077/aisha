import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ARCHIVED_ARTICLES,
  HERO_MOSAIC_PHOTOS,
  HUMANIZING_MILESTONES,
  IDEOLOGY_PILLARS,
  LEADERSHIP_NUMBERS,
  MISSION_VISION_STATEMENT,
  PERSONAL_LETTER,
  PageId,
  WORK_PILLARS,
  WorkPillarFilter,
} from '../data/biographyData';
import { EditorialImage } from '../components/EditorialImage';
import { GrassrootsSignupBanner } from '../components/GrassrootsSignupBanner';
import { NextStepCountdown } from '../components/NextStepCountdown';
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

const AUTO_ADVANCE_MS = 5500;

const PILLAR_TO_FILTER: Record<string, WorkPillarFilter> = {
  'pillar-public-service': 'public-service',
  'pillar-kilifi-development': 'kilifi-ngcdf',
  'pillar-women-youth': 'women-youth',
};

const GOLD_UNDERLINE_LINK =
  "inline-block after:content-[''] after:block after:h-[2px] after:bg-[#D99B26] after:scale-x-0 group-hover:after:scale-x-100 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300";

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isManualPaused, setIsManualPaused] = useState(false);
  const [cycleProgress, setCycleProgress] = useState(0);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const isAutoStopped = isHoverPaused || isManualPaused || prefersReducedMotion;

  useEffect(() => {
    if (isAutoStopped) return;

    let rafId = 0;
    let lastTimestamp = performance.now();
    let elapsed = cycleProgress * AUTO_ADVANCE_MS;

    const tick = (now: number) => {
      const delta = now - lastTimestamp;
      lastTimestamp = now;
      elapsed += delta;

      if (elapsed >= AUTO_ADVANCE_MS) {
        setActiveIndex((prev) => (prev + 1) % IDEOLOGY_PILLARS.length);
        setCycleProgress(0);
        return;
      }

      setCycleProgress(elapsed / AUTO_ADVANCE_MS);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [activeIndex, isAutoStopped]);

  const handleManualSelect = (index: number) => {
    setActiveIndex(index);
    setIsManualPaused(true);
    setCycleProgress(1);
  };

  const activeIdeology = IDEOLOGY_PILLARS[activeIndex] ?? IDEOLOGY_PILLARS[0];
  const topHighlights = ARCHIVED_ARTICLES.slice(0, 3);

  return (
    <div>
      {/* 1. Deep Coastal Burgundy Hero: Compact Mobile Layout -> Staggered 3-Photo Parallax Mosaic on Tablet/Desktop */}
      <section className="flex items-center overflow-hidden bg-[#5C1319] py-10 text-[#FAF9F6] md:min-h-[76vh] md:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10 lg:gap-12">
            <div className="md:col-span-6">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D99B26] sm:text-xs">
                  KILIFI COUNTY · REPUBLIC OF KENYA
                </p>
              </div>

              <h1 className="mt-3.5 font-serif text-[clamp(1.875rem,4.6vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-white text-balance sm:mt-4">
                Coastal Roots. Proven Delivery. A Stronger Kilifi.
              </h1>

              <p className="mt-4 max-w-xl text-[16px] leading-[1.62] text-[#FAF9F6]/85 sm:text-[18px] sm:leading-[1.68]">
                Born in Takaungu and forged in nearly three decades of grassroots and national
                service, Hon. Aisha Jumwa Karisa Katana stands for economic dignity, girls’
                education, and government that works in every Kilifi village.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById('personal-message')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex min-h-[48px] w-full items-center justify-between gap-3 bg-[#D99B26] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#161618] transition-colors duration-200 hover:bg-white sm:w-auto sm:justify-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26]"
                >
                  <span>Read Her Personal Message</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onNavigate('kilifi-hub', { scrollToId: 'grassroots-network' })
                  }
                  className="inline-flex min-h-[48px] w-full items-center justify-center border border-[#FAF9F6]/50 px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:border-[#D99B26] hover:text-[#D99B26] sm:w-auto whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26]"
                >
                  Join 2027 Movement
                </button>
              </div>
            </div>

            {/* Right Column: Compact Mobile Portrait + 2-Thumb Row (< 768px) & Desktop Staggered Mosaic (>= 768px) */}
            <div className="md:col-span-6">
              {/* Compact Mobile Hero Photos */}
              <div className="md:hidden">
                <div className="overflow-hidden rounded-sm border border-[#D99B26]/55 bg-[#460D12] shadow-xl">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={HERO_MOSAIC_PHOTOS.primary.src}
                      alt={HERO_MOSAIC_PHOTOS.primary.alt}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="overflow-hidden rounded-sm border border-[#D99B26]/40 bg-[#460D12]">
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={HERO_MOSAIC_PHOTOS.secondaryTop.src}
                        alt={HERO_MOSAIC_PHOTOS.secondaryTop.alt}
                        referrerPolicy="no-referrer"
                        loading="eager"
                        className="h-full w-full object-cover object-[center_20%]"
                      />
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-sm border border-[#D99B26]/40 bg-[#460D12]">
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={HERO_MOSAIC_PHOTOS.secondaryBottom.src}
                        alt={HERO_MOSAIC_PHOTOS.secondaryBottom.alt}
                        referrerPolicy="no-referrer"
                        loading="eager"
                        className="h-full w-full object-cover object-[center_20%]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Tablet & Desktop Staggered 3-Photo Parallax Mosaic */}
              <div className="hidden md:grid grid-cols-12 items-start gap-4 lg:gap-5">
                <div className="col-span-7 pt-6 lg:pt-8">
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

                <div className="col-span-5 space-y-4 lg:space-y-5">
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

      {/* 2. 2×2 Mobile / 4-Column Desktop Proof Bar on Pure White (#FFFFFF) */}
      <section aria-label="Leadership by the Numbers" className="border-b border-[#E4E0D8] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-2 md:grid-cols-4">
            {LEADERSHIP_NUMBERS.map((item, idx) => {
              const borderClasses =
                idx === 0
                  ? 'border-b border-r border-[#E4E0D8] md:border-b-0'
                  : idx === 1
                  ? 'border-b border-[#E4E0D8] md:border-b-0 md:border-r'
                  : idx === 2
                  ? 'border-r border-[#E4E0D8]'
                  : '';

              return (
                <Reveal
                  key={item.figure}
                  delay={idx * 100}
                  className={`px-3.5 py-5 sm:px-6 md:py-7 ${borderClasses}`}
                >
                  <dt className="font-serif text-[clamp(1.375rem,3vw,2.25rem)] font-bold leading-tight tracking-tight tabular-nums text-[#5C1319]">
                    {item.figure}
                  </dt>
                  <dd className="mt-1 text-xs font-medium leading-snug text-[#52525B] sm:text-sm">
                    {item.label}
                  </dd>
                </Reveal>
              );
            })}
          </dl>
        </div>
      </section>

      {/* 3. In Her Own Words — A Personal Message on Warm Alabaster (#FAF9F6) */}
      <section
        id="personal-message"
        aria-label="In Her Own Words — A Personal Message"
        className="border-b border-[#E4E0D8] bg-[#FAF9F6] py-12 md:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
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

                <blockquote className="mt-6 border-y border-[#E4E0D8] py-5 text-center">
                  <div className="mx-auto mb-3 h-[2px] w-10 bg-[#D99B26]" aria-hidden="true" />
                  <p className="font-serif text-[clamp(1.15rem,2vw,1.4rem)] italic leading-[1.48] text-[#5C1319]">
                    “{PERSONAL_LETTER.pullQuote}”
                  </p>
                  <footer className="mt-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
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

                <h2 className="mt-2.5 font-serif text-[clamp(1.75rem,3.6vw,2.625rem)] font-bold leading-[1.12] tracking-tight text-[#1A1A1A] text-balance">
                  {PERSONAL_LETTER.headline}
                </h2>

                <div className="mt-5 space-y-4">
                  {PERSONAL_LETTER.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={`text-[16px] leading-[1.68] text-[#1A1A1A]/90 sm:text-[17px] ${
                        idx === 0 ? 'editorial-dropcap' : ''
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Calligraphic Signature Block */}
                <div className="mt-6 border-t border-[#E4E0D8] pt-5">
                  <p className="font-serif text-[26px] italic font-semibold tracking-tight text-[#5C1319] sm:text-[30px]">
                    {PERSONAL_LETTER.signature}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#52525B]">
                    <span aria-hidden="true" className="h-[1.5px] w-8 bg-[#D99B26]" />
                    <span>{PERSONAL_LETTER.signatureTitle}</span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. My Vision & Core Ideologies for Kilifi (Auto-Advancing 5.5s with Pause on Hover/Tap) */}
      <section
        id="vision-ideologies"
        aria-label="Vision, Mission and Core Ideologies for Kilifi"
        onMouseEnter={() => setIsHoverPaused(true)}
        onMouseLeave={() => setIsHoverPaused(false)}
        className="border-b border-[#E4E0D8] bg-[#F3EFEA] py-12 md:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-6 flex flex-col gap-3 md:mb-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-3xl">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                    What I Stand For
                  </p>
                </div>
                <h2 className="mt-2.5 font-serif text-[clamp(1.75rem,3.6vw,2.5rem)] font-bold leading-[1.12] tracking-tight text-[#1A1A1A] text-balance">
                  My Vision &amp; Core Ideologies for Kilifi
                </h2>
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#52525B]">
                {isManualPaused
                  ? 'Pinned on selected pillar'
                  : isHoverPaused
                  ? 'Paused while reading'
                  : 'Auto-advancing every 5.5s · Tap to pin'}
              </p>
            </div>
          </Reveal>

          {/* Mission & 2027 Vision Statement Banner */}
          <Reveal delay={0}>
            <div className="bg-[#5C1319] p-5 text-white sm:p-8">
              <div className="grid grid-cols-1 gap-6 divide-y divide-white/15 md:grid-cols-2 md:divide-x md:divide-y-0">
                <div className="pb-5 md:pb-0 md:pr-8">
                  <div className="mb-2.5 h-[2px] w-9 bg-[#D99B26]" aria-hidden="true" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D99B26]">
                    {MISSION_VISION_STATEMENT.missionLabel}
                  </p>
                  <p className="mt-2 font-serif text-[clamp(1.1rem,2vw,1.375rem)] leading-[1.45] text-[#FAF9F6]">
                    {MISSION_VISION_STATEMENT.missionText}
                  </p>
                </div>

                <div className="pt-5 md:pt-0 md:pl-8">
                  <div className="mb-2.5 h-[2px] w-9 bg-[#D99B26]" aria-hidden="true" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D99B26]">
                    {MISSION_VISION_STATEMENT.visionLabel}
                  </p>
                  <p className="mt-2 font-serif text-[clamp(1.1rem,2vw,1.375rem)] leading-[1.45] text-[#FAF9F6]">
                    {MISSION_VISION_STATEMENT.visionText}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 4 Core Ideological Pillars: Compact grid-cols-2 on Mobile -> 4-Col Desktop Cards */}
          <div
            role="tablist"
            aria-label="Explore Hon. Aisha Jumwa's four core ideological pillars"
            className="mt-5 grid grid-cols-2 gap-2 md:mt-6 md:grid-cols-4 md:gap-4"
          >
            {IDEOLOGY_PILLARS.map((pillar, idx) => {
              const isSelected = idx === activeIndex;
              const fillScale = isSelected
                ? isManualPaused || prefersReducedMotion
                  ? 1
                  : Math.max(0.04, cycleProgress)
                : 0;

              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleManualSelect(idx)}
                  className={`relative flex min-h-[72px] flex-col justify-between overflow-hidden p-3.5 text-left transition-colors duration-200 md:min-h-[152px] md:p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319] ${
                    isSelected
                      ? 'bg-[#5C1319] text-white'
                      : 'border border-[#E4E0D8] bg-[#FAF9F6] text-[#1A1A1A] hover:border-[#5C1319]'
                  }`}
                >
                  <div>
                    <span
                      className={`font-serif text-xs font-bold tabular-nums md:text-sm ${
                        isSelected ? 'text-[#D99B26]' : 'text-[#7A1C24]'
                      }`}
                    >
                      {pillar.indexLabel}
                    </span>
                    <h3
                      className={`mt-1 font-serif text-sm font-bold leading-snug sm:text-base md:mt-1.5 md:text-lg ${
                        isSelected ? 'text-white' : 'text-[#1A1A1A]'
                      }`}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className={`mt-2 hidden text-xs leading-relaxed md:block ${
                        isSelected ? 'text-[#FAF9F6]/85' : 'text-[#52525B]'
                      }`}
                    >
                      {pillar.shortDesc}
                    </p>
                  </div>

                  {/* Slim Animated Coastal Gold Progress Edge */}
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-white/15"
                    >
                      <span
                        style={{ transform: `scaleX(${fillScale})` }}
                        className="block h-full w-full origin-left bg-[#D99B26] will-change-transform"
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Smooth 400ms Crossfade & Glide Active Ideology Panel */}
          <div
            key={activeIdeology.id}
            role="tabpanel"
            aria-label={activeIdeology.title}
            className="mt-4 animate-ideology-enter border border-[#E4E0D8] bg-white p-5 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                  Pillar {activeIdeology.indexLabel} · {activeIdeology.title}
                </p>
                <h3 className="mt-1.5 font-serif text-[clamp(1.375rem,2.6vw,1.875rem)] font-bold leading-snug text-[#1A1A1A]">
                  {activeIdeology.detailHeadline}
                </h3>
                <p className="mt-2.5 text-[16px] leading-[1.65] text-[#52525B] sm:text-[17px]">
                  {activeIdeology.detailParagraph}
                </p>
                <div className="mt-4 border-t border-[#E4E0D8] pt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                    Proven Track Record
                  </p>
                  <p className="mt-1 text-[15px] font-medium leading-relaxed text-[#1A1A1A] sm:text-[16px]">
                    {activeIdeology.provenPrecedent}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between border-t border-[#E4E0D8] pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                    2027 Kilifi Priority Action
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {activeIdeology.kilifiFocus.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#1A1A1A] sm:text-[16px]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#D99B26]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('work', { pillarFilter: activeIdeology.targetFilter })
                    }
                    className="inline-flex min-h-[48px] items-center gap-2 bg-[#5C1319] px-5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#161618] whitespace-nowrap"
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
        className="border-b border-[#E4E0D8] bg-white py-12 md:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-6 flex flex-col gap-4 border-b border-[#E4E0D8] pb-5 md:mb-8 md:flex-row md:items-end md:justify-between md:pb-6">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                    Who She Is
                  </p>
                </div>
                <h2 className="mt-2.5 font-serif text-[clamp(1.75rem,3.5vw,2.375rem)] font-bold leading-[1.14] tracking-tight text-[#1A1A1A] text-balance">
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

          <div className="grid grid-cols-1 gap-6 divide-y divide-[#E4E0D8] lg:grid-cols-3 lg:gap-8 lg:divide-x lg:divide-y-0">
            {HUMANIZING_MILESTONES.map((milestone, idx) => (
              <Reveal
                key={milestone.title}
                delay={idx * 120}
                className={
                  idx === 0
                    ? 'pt-1 lg:pt-0 lg:pr-6'
                    : idx === 1
                    ? 'pt-6 lg:px-6 lg:pt-0'
                    : 'pt-6 lg:pl-6 lg:pt-0'
                }
              >
                <article className="group flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-serif text-lg font-bold tabular-nums text-[#D99B26]">
                        {milestone.index}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                        {milestone.subtitle}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-[21px] font-bold leading-snug text-[#1A1A1A] sm:text-[22px]">
                      {milestone.title}
                    </h3>
                    <p className="mt-2 text-[16px] leading-[1.62] text-[#52525B]">
                      {milestone.detail}
                    </p>
                  </div>

                  <div className="mt-3">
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
      <section className="bg-[#FAF9F6] py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-6 flex flex-col gap-4 border-b border-[#E4E0D8] pb-5 md:mb-8 md:flex-row md:items-end md:justify-between md:pb-6">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                    Our Work &amp; Impact
                  </p>
                </div>
                <h2 className="mt-2.5 font-serif text-[clamp(1.65rem,3.2vw,2.25rem)] font-bold leading-[1.15] tracking-tight text-[#1A1A1A] text-balance">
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

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
            {WORK_PILLARS.map((pillar, idx) => {
              const targetFilter = PILLAR_TO_FILTER[pillar.id] ?? 'all';
              return (
                <Reveal key={pillar.id} delay={idx * 120}>
                  <article className="group flex h-full flex-col justify-between border-b border-[#E4E0D8] pb-6 lg:border-b-0 lg:pb-0">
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

                      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                        {pillar.category} · <span className="tabular-nums">{pillar.timeframe}</span>
                      </p>

                      <h3
                        onClick={() => onNavigate('work', { pillarFilter: targetFilter })}
                        className="mt-1.5 cursor-pointer font-serif text-[20px] font-bold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#5C1319] sm:text-[21px]"
                      >
                        {pillar.title}
                      </h3>

                      <p className="mt-2 text-[16px] leading-[1.62] text-[#52525B]">
                        {pillar.summary}
                      </p>
                    </div>

                    <div className="mt-3">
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
      <section className="border-t border-[#E4E0D8] bg-[#F3EFEA] py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-6 flex flex-col gap-4 border-b border-[#E4E0D8] pb-5 md:mb-8 md:flex-row md:items-end md:justify-between md:pb-6">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                    Latest Press
                  </p>
                </div>
                <h2 className="mt-2.5 font-serif text-[clamp(1.65rem,3.2vw,2.25rem)] font-bold leading-[1.15] tracking-tight text-[#1A1A1A] text-balance">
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

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
            {topHighlights.map((article, idx) => (
              <Reveal key={article.id} delay={idx * 120}>
                <article className="group flex h-full flex-col justify-between border-b border-[#E4E0D8] pb-6 lg:border-b-0 lg:pb-0">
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

                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                      {article.publication} · <span className="tabular-nums">{article.date}</span>
                    </p>

                    <h3
                      onClick={() => onNavigate('media')}
                      className="mt-1.5 cursor-pointer font-serif text-[20px] font-bold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#5C1319] sm:text-[21px]"
                    >
                      {article.headline}
                    </h3>

                    <p className="mt-2 text-[16px] leading-[1.62] text-[#52525B]">
                      {article.summary}
                    </p>
                  </div>

                  <div className="mt-3">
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

      <NextStepCountdown
        eyebrow="Up Next · Chaptered Story"
        targetTitle="Biography"
        onContinue={() => onNavigate('biography')}
        resetKey="home"
      />
    </div>
  );
}
