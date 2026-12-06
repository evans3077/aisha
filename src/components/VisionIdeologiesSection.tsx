import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  IDEOLOGY_PILLARS,
  MISSION_VISION_STATEMENT,
  PageId,
  WorkPillarFilter,
} from '../data/biographyData';
import { Reveal } from './Reveal';

interface VisionIdeologiesSectionProps {
  onNavigate: (
    page: PageId,
    options?: {
      pillarFilter?: WorkPillarFilter;
      chapterId?: string;
      scrollToId?: string;
    }
  ) => void;
}

const AUTO_ADVANCE_MS = 14000;
const ARRIVAL_GRACE_MS = 3500;
const TICK_INTERVAL_MS = 100;

const GOLD_UNDERLINE_LINK =
  "inline-block after:content-[''] after:block after:h-[2px] after:bg-[#D99B26] after:scale-x-0 group-hover:after:scale-x-100 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300";

export function VisionIdeologiesSection({ onNavigate }: VisionIdeologiesSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(false);

  // Manual & reader-aware pause states
  const [isManualPaused, setIsManualPaused] = useState(false);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isFocusPaused, setIsFocusPaused] = useState(false);
  const [isTouchPaused, setIsTouchPaused] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(
    () => typeof document !== 'undefined' && document.hidden
  );

  const [graceElapsedMs, setGraceElapsedMs] = useState(0);
  const [cycleElapsedMs, setCycleElapsedMs] = useState(0);

  const touchTimerRef = useRef<number | undefined>(undefined);
  const scrollTimerRef = useRef<number | undefined>(undefined);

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

  // Observe whether section is currently visible in viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setInView(entry.isIntersecting);
        if (!entry.isIntersecting) {
          // Give a fresh reading grace period when visitor returns to this section
          setGraceElapsedMs(0);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pause during active page scroll & tab switches
  useEffect(() => {
    const onScroll = () => {
      setIsScrolling(true);
      if (scrollTimerRef.current) {
        window.clearTimeout(scrollTimerRef.current);
      }
      scrollTimerRef.current = window.setTimeout(() => {
        setIsScrolling(false);
      }, 1200);
    };

    const onVisibility = () => {
      setIsTabHidden(document.hidden);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
      if (touchTimerRef.current) window.clearTimeout(touchTimerRef.current);
    };
  }, []);

  const isReaderInteracting = isHoverPaused || isFocusPaused || isTouchPaused || isScrolling;
  const isTimerPaused =
    !inView || isManualPaused || isReaderInteracting || isTabHidden || prefersReducedMotion;

  const isInGracePeriod = inView && graceElapsedMs < ARRIVAL_GRACE_MS;

  // Smart timer: waits out arrival grace period, then counts 14s before advancing
  useEffect(() => {
    if (isTimerPaused) return;

    let lastTick = performance.now();
    const intervalId = window.setInterval(() => {
      const now = performance.now();
      const delta = now - lastTick;
      lastTick = now;

      if (graceElapsedMs < ARRIVAL_GRACE_MS) {
        setGraceElapsedMs((prev) => Math.min(ARRIVAL_GRACE_MS, prev + delta));
        return;
      }

      setCycleElapsedMs((prev) => {
        const next = prev + delta;
        if (next >= AUTO_ADVANCE_MS) {
          setActiveIndex((idx) => (idx + 1) % IDEOLOGY_PILLARS.length);
          return 0;
        }
        return next;
      });
    }, TICK_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [isTimerPaused, graceElapsedMs < ARRIVAL_GRACE_MS]);

  const handleTouchInteraction = () => {
    setIsTouchPaused(true);
    if (touchTimerRef.current) {
      window.clearTimeout(touchTimerRef.current);
    }
    touchTimerRef.current = window.setTimeout(() => {
      setIsTouchPaused(false);
    }, 3500);
  };

  const handleManualSelect = (index: number) => {
    setActiveIndex(index);
    setCycleElapsedMs(0);
    setIsManualPaused(true);
  };

  const handleResumeAuto = () => {
    setIsManualPaused(false);
    setCycleElapsedMs(0);
    setGraceElapsedMs(ARRIVAL_GRACE_MS);
  };

  const activeIdeology = IDEOLOGY_PILLARS[activeIndex] ?? IDEOLOGY_PILLARS[0];
  const cycleProgress = Math.max(0.04, Math.min(1, cycleElapsedMs / AUTO_ADVANCE_MS));
  const secondsLeft = Math.max(1, Math.ceil((AUTO_ADVANCE_MS - cycleElapsedMs) / 1000));

  return (
    <section
      ref={sectionRef}
      id="vision-ideologies"
      aria-label="Vision, Mission and Core Ideologies for Kilifi"
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
      onFocusCapture={() => setIsFocusPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocusPaused(false);
        }
      }}
      onTouchStart={handleTouchInteraction}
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

            <div className="flex items-center gap-3">
              {isManualPaused && !prefersReducedMotion ? (
                <button
                  type="button"
                  onClick={handleResumeAuto}
                  className="inline-flex min-h-[40px] items-center gap-2 border border-[#5C1319]/25 bg-white px-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] transition-colors hover:border-[#5C1319] hover:bg-[#5C1319] hover:text-white"
                >
                  <span>Pinned · Resume auto-cycle</span>
                </button>
              ) : (
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#52525B] tabular-nums">
                  {prefersReducedMotion
                    ? 'Tap any pillar to explore'
                    : isReaderInteracting
                    ? 'Paused while reading'
                    : isInGracePeriod
                    ? 'Reading pause · Auto-advances in 14s'
                    : `Next pillar in ${secondsLeft}s · Hover or tap to pin`}
                </p>
              )}
            </div>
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
                : isInGracePeriod
                ? 0.04
                : cycleProgress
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
                      className="block h-full w-full origin-left bg-[#D99B26] transition-transform duration-150 ease-linear will-change-transform"
                    />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Ideology Panel */}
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
  );
}
