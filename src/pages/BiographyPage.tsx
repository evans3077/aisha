import { MouseEvent, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ImageOff } from 'lucide-react';
import {
  BIOGRAPHY_CHAPTERS,
  PAGE_HERO_MEDIA,
  PageId,
  WorkPillarFilter,
} from '../data/biographyData';
import { PAGE_TO_PATH } from '../config/platformConfig';
import { EditorialImage } from '../components/EditorialImage';
import { GrassrootsSignupBanner } from '../components/GrassrootsSignupBanner';
import { NextStepCountdown } from '../components/NextStepCountdown';
import { HeroBreadcrumbTrail, StickySubNavBreadcrumbs } from '../components/PageBreadcrumbs';
import { ParallaxFrame, Reveal } from '../components/Reveal';

interface BiographyPageProps {
  activeChapterId: string;
  onSelectChapter: (chapterId: string) => void;
  onNavigate: (
    page: PageId,
    options?: {
      pillarFilter?: WorkPillarFilter;
      chapterId?: string;
      scrollToId?: string;
    }
  ) => void;
}

const GOLD_UNDERLINE_LINK =
  "inline-block after:content-[''] after:block after:h-[2px] after:bg-[#D99B26] after:scale-x-0 group-hover:after:scale-x-100 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300";

interface CareerMilestone {
  year: string;
  label: string;
  chapterId: string;
  chapterOrder: number;
}

const CAREER_TIMELINE_RIBBON: CareerMilestone[] = [
  {
    year: '1975',
    label: 'Born in Takaungu',
    chapterId: 'chapter-takaungu-roots',
    chapterOrder: 0,
  },
  {
    year: '1997',
    label: 'Ward Councillor (Age 22)',
    chapterId: 'chapter-takaungu-roots',
    chapterOrder: 0,
  },
  {
    year: '2013',
    label: 'Kilifi Woman Rep (87,288)',
    chapterId: 'chapter-kilifi-mandate',
    chapterOrder: 1,
  },
  {
    year: '2017',
    label: 'Malindi MP (52.31%)',
    chapterId: 'chapter-kilifi-mandate',
    chapterOrder: 1,
  },
  {
    year: '2022–24',
    label: 'Cabinet Secretary',
    chapterId: 'chapter-public-service',
    chapterOrder: 2,
  },
  {
    year: '2023–27',
    label: 'Gender & Kilifi 2027',
    chapterId: 'chapter-women-empowerment',
    chapterOrder: 3,
  },
];

const CHAPTER_ERA_META: Record<string, { roman: string; span: string; shortTitle: string }> = {
  'chapter-takaungu-roots': {
    roman: 'Chapter I',
    span: '1975 – 2012',
    shortTitle: 'Takaungu Roots & Resilience',
  },
  'chapter-kilifi-mandate': {
    roman: 'Chapter II',
    span: '2013 – 2022',
    shortTitle: 'Kilifi & Parliamentary Mandate',
  },
  'chapter-public-service': {
    roman: 'Chapter III',
    span: 'Oct 2022 – Jul 2024',
    shortTitle: 'Cabinet & Huduma Reform',
  },
  'chapter-women-empowerment': {
    roman: 'Chapter IV',
    span: '2023 – 2027',
    shortTitle: 'Women & Youth Capital',
  },
};

export function BiographyPage({
  activeChapterId,
  onSelectChapter,
  onNavigate,
}: BiographyPageProps) {
  const chapterSectionRef = useRef<HTMLElement | null>(null);
  const [chapterProgress, setChapterProgress] = useState(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const activeIndex = Math.max(
    0,
    BIOGRAPHY_CHAPTERS.findIndex((c) => c.id === activeChapterId)
  );
  const activeChapter = BIOGRAPHY_CHAPTERS[activeIndex] ?? BIOGRAPHY_CHAPTERS[0];

  const pullQuote = activeChapter.blocks.find((b) => b.type === 'pullquote');
  const contentBlocks = activeChapter.blocks.filter((b) => b.type !== 'pullquote');

  const prevChapter = activeIndex > 0 ? BIOGRAPHY_CHAPTERS[activeIndex - 1] : null;
  const nextChapter =
    activeIndex < BIOGRAPHY_CHAPTERS.length - 1 ? BIOGRAPHY_CHAPTERS[activeIndex + 1] : null;

  // Compute progression along the chronological track based on active chapter
  const highestActiveMilestoneIndex = (() => {
    if (activeIndex >= 3) return CAREER_TIMELINE_RIBBON.length - 1;
    let latest = 0;
    CAREER_TIMELINE_RIBBON.forEach((m, idx) => {
      if (m.chapterOrder <= activeIndex) latest = idx;
    });
    return latest;
  })();

  const timelineFillPercent =
    CAREER_TIMELINE_RIBBON.length > 1
      ? Math.round(
          (highestActiveMilestoneIndex / (CAREER_TIMELINE_RIBBON.length - 1)) * 100
        )
      : 100;

  useEffect(() => {
    let rafId = 0;

    const computeChapterProgress = () => {
      rafId = 0;
      const el = chapterSectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight * 0.65);
      const passed = Math.max(0, -rect.top + window.innerHeight * 0.25);
      const next = Math.max(0, Math.min(100, Math.round((passed / totalScrollable) * 100)));
      setChapterProgress((prev) => (prev === next ? prev : next));
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeChapterProgress);
      }
    };

    rafId = window.requestAnimationFrame(computeChapterProgress);
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [activeChapter.id]);

  const handleSelectChapter = (chapterId: string, scrollMode: 'chapter' | 'top' | 'none' = 'chapter') => {
    onSelectChapter(chapterId);
    if (scrollMode === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (scrollMode === 'chapter') {
      window.requestAnimationFrame(() => {
        chapterSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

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

  const heroPhoto = PAGE_HERO_MEDIA.biography;

  return (
    <div>
      {/* 1. Bespoke Deep Coastal Burgundy Monograph Hero */}
      <section className="bg-[#5C1319] pt-5 pb-10 text-[#FAF9F6] sm:pt-8 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-4">
            <HeroBreadcrumbTrail
              pageId="biography"
              pageLabel="Biography"
              subCategoryLabel={activeChapter.tabLabel}
              onNavigate={onNavigate}
              onResetSubCategory={() =>
                document.getElementById('bio-timeline')?.scrollIntoView({ behavior: 'smooth' })
              }
              tone="dark"
            />
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EAB34B]">
                  Official Monograph · 1975 – Present
                </p>
              </div>

              <h1 className="mt-3 font-serif text-[clamp(2rem,4.5vw,3.35rem)] font-bold leading-[1.08] tracking-tight text-white text-balance">
                From Takaungu Village to National Cabinet Leadership
              </h1>

              <p className="mt-4 max-w-2xl text-[16px] leading-[1.65] text-[#FAF9F6]/90 sm:text-[18px]">
                Four chapters chronicling Hon. Aisha Jumwa’s coastal origins, maternal resilience,
                parliamentary mandates, and citizen-first Cabinet reforms.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-4 text-xs font-semibold uppercase tracking-[0.13em] text-[#FAF9F6]/85 tabular-nums">
                <span>
                  <span className="text-[#EAB34B]">29+ Years</span> in Elected &amp; Cabinet Service
                </span>
                <span aria-hidden="true" className="hidden text-white/30 sm:inline">
                  ·
                </span>
                <span>
                  <span className="text-[#EAB34B]">
                    Reading Chapter {activeIndex + 1} of {BIOGRAPHY_CHAPTERS.length}
                  </span>
                </span>
              </div>
            </div>

            {/* Archival Framed Portrait Plate */}
            <div className="lg:col-span-5">
              <figure className="overflow-hidden rounded-sm border border-[#D99B26]/55 bg-[#460D12] p-2 shadow-2xl">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-sm">
                  {heroImgFailed ? (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#460D12] p-4 text-center text-[#FAF9F6]/80">
                      <ImageOff className="h-5 w-5 text-[#D99B26]" aria-hidden="true" />
                      <p className="max-w-xs font-serif text-xs italic">{heroPhoto.alt}</p>
                    </div>
                  ) : (
                    <img
                      src={heroPhoto.src}
                      alt={heroPhoto.alt}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      onError={() => setHeroImgFailed(true)}
                      className="h-full w-full object-cover object-[center_18%]"
                    />
                  )}
                </div>
                <figcaption className="px-1.5 pt-2.5 pb-1 text-xs leading-snug text-[#FAF9F6]/90">
                  <span className="font-semibold text-[#EAB34B]">Archival Plate · </span>
                  {heroPhoto.caption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <StickySubNavBreadcrumbs
        pageId="biography"
        pageLabel="Biography"
        activeSubCategoryLabel={activeChapter.tabLabel}
        onNavigateHome={() => onNavigate('home')}
        items={[
          {
            id: 'bio-timeline',
            label: 'Timeline',
            sectionId: 'bio-timeline',
          },
          ...BIOGRAPHY_CHAPTERS.map((ch) => ({
            id: ch.id,
            label: ch.tabLabel,
            isActive: ch.id === activeChapter.id,
            onSelect: () => handleSelectChapter(ch.id, 'chapter'),
          })),
          {
            id: 'biography-grassroots',
            label: 'Join Movement',
            sectionId: 'biography-grassroots',
          },
        ]}
      />

      {/* 2. Warm Coastal Sand Connected Career Timeline & Chapter Switcher */}
      <section
        id="bio-timeline"
        aria-label="Career chronological timeline and chapter navigation"
        className="scroll-mt-28 border-b border-[#E4E0D8] bg-[#F3EFEA] py-6 sm:py-8"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Connected Chronological Progression Line (All Screen Sizes) */}
          <div className="border border-[#E4E0D8] bg-white px-4 py-5 shadow-sm sm:px-6 md:px-8 md:py-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E0D8] pb-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#7A1C24]">
                  Confirmed Public Service Mandates · Select Any Role to Read
                </p>
                <p className="mt-0.5 text-xs text-[#3F3F46]">
                  Councillor (1997) → Woman Rep (2013) → Malindi MP (2017) → Cabinet Secretary (2022–24)
                </p>
              </div>
              <p className="font-serif text-sm font-semibold tabular-nums text-[#5C1319]">
                1975 — Present
              </p>
            </div>

            {/* Tablet 3x2 Connected Track (md to lg) */}
            <div className="hidden md:block lg:hidden">
              <ol className="grid grid-cols-3 gap-y-5">
                {CAREER_TIMELINE_RIBBON.map((item, idx) => {
                  const isCurrentChapter = item.chapterId === activeChapter.id;
                  const isTraversed = idx <= highestActiveMilestoneIndex;
                  const col = idx % 3;
                  const leftLineTraversed = col > 0 && idx <= highestActiveMilestoneIndex;
                  const rightLineTraversed = col < 2 && idx < highestActiveMilestoneIndex;

                  return (
                    <li key={`tablet-${item.year}`}>
                      <button
                        type="button"
                        onClick={() => handleSelectChapter(item.chapterId, 'chapter')}
                        aria-current={isCurrentChapter ? 'step' : undefined}
                        className="group flex w-full flex-col items-center rounded-sm py-1 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
                      >
                        <div className="flex h-7 w-full items-center">
                          <span
                            aria-hidden="true"
                            className={`h-[2px] flex-1 transition-colors duration-300 ${
                              col === 0
                                ? 'bg-transparent'
                                : leftLineTraversed
                                ? 'bg-[#5C1319]'
                                : 'bg-[#E4E0D8]'
                            }`}
                          />
                          <span
                            className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200 ${
                              isCurrentChapter
                                ? 'scale-110 border-[#5C1319] bg-[#D99B26] ring-4 ring-[#D99B26]/25'
                                : isTraversed
                                ? 'border-[#5C1319] bg-[#5C1319] group-hover:scale-105'
                                : 'border-[#CFC8BC] bg-white group-hover:border-[#5C1319]'
                            }`}
                          >
                            <span
                              className={`h-2 w-2 rounded-full transition-colors ${
                                isCurrentChapter
                                  ? 'bg-[#5C1319]'
                                  : isTraversed
                                  ? 'bg-[#D99B26]'
                                  : 'bg-[#CFC8BC] group-hover:bg-[#5C1319]'
                              }`}
                            />
                          </span>
                          <span
                            aria-hidden="true"
                            className={`h-[2px] flex-1 transition-colors duration-300 ${
                              col === 2
                                ? 'bg-transparent'
                                : rightLineTraversed
                                ? 'bg-[#5C1319]'
                                : 'bg-[#E4E0D8]'
                            }`}
                          />
                        </div>

                        <span
                          className={`mt-2 px-1.5 font-serif text-base font-bold tabular-nums leading-none transition-colors ${
                            isCurrentChapter ? 'text-[#5C1319]' : 'text-[#1A1A1A]'
                          }`}
                        >
                          {item.year}
                        </span>
                        <span
                          className={`mt-1 px-1.5 text-xs leading-snug transition-colors ${
                            isCurrentChapter ? 'font-semibold text-[#1A1A1A]' : 'text-[#52525B]'
                          }`}
                        >
                          {item.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Desktop Horizontal Connected Track (lg+) */}
            <div className="hidden lg:block">
              <ol className="grid grid-cols-6">
                {CAREER_TIMELINE_RIBBON.map((item, idx) => {
                  const isCurrentChapter = item.chapterId === activeChapter.id;
                  const isTraversed = idx <= highestActiveMilestoneIndex;
                  const leftLineTraversed = idx > 0 && idx <= highestActiveMilestoneIndex;
                  const rightLineTraversed =
                    idx < CAREER_TIMELINE_RIBBON.length - 1 &&
                    idx < highestActiveMilestoneIndex;

                  return (
                    <li key={item.year}>
                      <button
                        type="button"
                        onClick={() => handleSelectChapter(item.chapterId, 'chapter')}
                        aria-current={isCurrentChapter ? 'step' : undefined}
                        className="group flex w-full flex-col items-center rounded-sm py-1 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
                      >
                        {/* Pixel-Exact Centered Node + Connecting Line Segments */}
                        <div className="flex h-7 w-full items-center">
                          <span
                            aria-hidden="true"
                            className={`h-[2px] flex-1 transition-colors duration-300 ${
                              idx === 0
                                ? 'bg-transparent'
                                : leftLineTraversed
                                ? 'bg-[#5C1319]'
                                : 'bg-[#E4E0D8]'
                            }`}
                          />

                          <span
                            className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200 ${
                              isCurrentChapter
                                ? 'scale-110 border-[#5C1319] bg-[#D99B26] ring-4 ring-[#D99B26]/25'
                                : isTraversed
                                ? 'border-[#5C1319] bg-[#5C1319] group-hover:scale-105'
                                : 'border-[#CFC8BC] bg-white group-hover:border-[#5C1319]'
                            }`}
                          >
                            <span
                              className={`h-2 w-2 rounded-full transition-colors ${
                                isCurrentChapter
                                  ? 'bg-[#5C1319]'
                                  : isTraversed
                                  ? 'bg-[#D99B26]'
                                  : 'bg-[#CFC8BC] group-hover:bg-[#5C1319]'
                              }`}
                            />
                          </span>

                          <span
                            aria-hidden="true"
                            className={`h-[2px] flex-1 transition-colors duration-300 ${
                              idx === CAREER_TIMELINE_RIBBON.length - 1
                                ? 'bg-transparent'
                                : rightLineTraversed
                                ? 'bg-[#5C1319]'
                                : 'bg-[#E4E0D8]'
                            }`}
                          />
                        </div>

                        {/* Year */}
                        <span
                          className={`mt-2.5 px-1.5 font-serif text-lg font-bold tabular-nums leading-none transition-colors ${
                            isCurrentChapter
                              ? 'text-[#5C1319]'
                              : isTraversed
                              ? 'text-[#1A1A1A] group-hover:text-[#5C1319]'
                              : 'text-[#52525B] group-hover:text-[#1A1A1A]'
                          }`}
                        >
                          {item.year}
                        </span>

                        {/* Role Label */}
                        <span
                          className={`mt-1.5 px-1.5 text-[13px] leading-snug transition-colors ${
                            isCurrentChapter
                              ? 'font-semibold text-[#1A1A1A]'
                              : isTraversed
                              ? 'font-medium text-[#3F3F46]'
                              : 'font-normal text-[#52525B] group-hover:text-[#1A1A1A]'
                          }`}
                        >
                          {item.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Mobile Vertical Connected Spine (< md) */}
            <div className="relative md:hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[23px] bottom-[23px] left-[11px] w-[2px] bg-[#E4E0D8]"
              >
                <div
                  style={{ height: `${timelineFillPercent}%` }}
                  className="w-full bg-[#5C1319] transition-[height] duration-300 ease-out"
                />
              </div>

              <ol className="relative z-10 space-y-1">
                {CAREER_TIMELINE_RIBBON.map((item, idx) => {
                  const isCurrentChapter = item.chapterId === activeChapter.id;
                  const isTraversed = idx <= highestActiveMilestoneIndex;

                  return (
                    <li key={item.year}>
                      <button
                        type="button"
                        onClick={() => handleSelectChapter(item.chapterId, 'chapter')}
                        aria-current={isCurrentChapter ? 'step' : undefined}
                        className="group flex min-h-[48px] w-full items-center gap-3.5 py-1.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200 ${
                            isCurrentChapter
                              ? 'border-[#5C1319] bg-[#D99B26] ring-4 ring-[#D99B26]/25'
                              : isTraversed
                              ? 'border-[#5C1319] bg-[#5C1319]'
                              : 'border-[#CFC8BC] bg-white group-hover:border-[#5C1319]'
                          }`}
                        >
                          <span
                            className={`h-2 w-2 rounded-full ${
                              isCurrentChapter
                                ? 'bg-[#5C1319]'
                                : isTraversed
                                ? 'bg-[#D99B26]'
                                : 'bg-[#CFC8BC]'
                            }`}
                          />
                        </span>

                        <span className="flex min-w-0 flex-1 items-baseline gap-2.5">
                          <span
                            className={`font-serif text-base font-bold tabular-nums shrink-0 ${
                              isCurrentChapter ? 'text-[#5C1319]' : 'text-[#1A1A1A]'
                            }`}
                          >
                            {item.year}
                          </span>
                          <span
                            className={`truncate text-sm ${
                              isCurrentChapter
                                ? 'font-semibold text-[#1A1A1A]'
                                : 'font-medium text-[#3F3F46]'
                            }`}
                          >
                            {item.label}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* Editorial Chapter Selector Grid */}
          <div
            role="tablist"
            aria-label="Biography chapters"
            className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4 lg:gap-4"
          >
            {BIOGRAPHY_CHAPTERS.map((chapter) => {
              const isSelected = chapter.id === activeChapter.id;
              const meta = CHAPTER_ERA_META[chapter.id];
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectChapter(chapter.id, 'chapter')}
                  className={`group relative flex min-h-[76px] flex-col justify-between px-4 py-3.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319] ${
                    isSelected
                      ? 'border border-[#5C1319] bg-[#5C1319] text-white shadow-sm'
                      : 'border border-[#DDD7CD] bg-white text-[#1A1A1A] hover:border-[#5C1319]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.12em]">
                      <span className={isSelected ? 'text-[#EAB34B]' : 'text-[#7A1C24]'}>
                        {meta?.roman ?? chapter.tabLabel.split('.')[0]}
                        {isSelected ? ' · Reading' : ''}
                      </span>
                      <span
                        className={`tabular-nums ${
                          isSelected ? 'text-[#FAF9F6]/85' : 'text-[#52525B]'
                        }`}
                      >
                        {meta?.span ?? ''}
                      </span>
                    </div>
                    <span
                      className={`mt-1 block font-serif text-[15px] font-bold leading-snug sm:text-base ${
                        isSelected ? 'text-white' : 'text-[#1A1A1A] group-hover:text-[#5C1319]'
                      }`}
                    >
                      {meta?.shortTitle ?? chapter.tabLabel}
                    </span>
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
        </div>
      </section>

      {/* Sticky Split-Scroll Editorial Canvas on Warm Alabaster (#FAF9F6) */}
      <section
        id="bio-narrative"
        ref={chapterSectionRef}
        className="scroll-mt-28 bg-[#FAF9F6] py-10 md:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E0D8] pb-3 text-xs">
            <span className="font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
              Now Reading · {activeChapter.tabLabel}
            </span>
            <span className="font-mono text-[#3F3F46] tabular-nums">
              Chapter {activeIndex + 1} of {BIOGRAPHY_CHAPTERS.length} · All 4 Chapters Published
            </span>
          </div>

          <article
            key={activeChapter.id}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
          >
            {/* Left Column: Sticky Chapter Title, Reading Progress, Pull-Quote & Navigation */}
            <div className="space-y-6 lg:col-span-5 lg:sticky lg:top-28 self-start">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                    {activeChapter.kicker}
                  </p>
                  <span className="font-mono text-xs font-medium tabular-nums text-[#3F3F46]">
                    Chapter {activeIndex + 1}/{BIOGRAPHY_CHAPTERS.length}
                  </span>
                </div>

                <h2 className="mt-3 font-serif text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold leading-[1.15] tracking-tight text-[#1A1A1A] text-balance">
                  {activeChapter.title}
                </h2>

                {/* Chapter Reading Depth Progress Bar */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3F3F46]">
                    <span>Chapter Progress</span>
                    <span className="tabular-nums text-[#5C1319]">{chapterProgress}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden bg-[#E4E0D8]" aria-hidden="true">
                    <div
                      style={{ transform: `scaleX(${Math.max(0.04, chapterProgress / 100)})` }}
                      className="h-full w-full origin-left bg-[#D99B26] transition-transform duration-150 ease-out will-change-transform motion-reduce:transition-none"
                    />
                  </div>
                </div>
              </div>

              {pullQuote?.text && (
                <blockquote className="border border-[#E4E0D8] border-t-2 border-t-[#D99B26] bg-[#F3EFEA] p-6">
                  <p className="font-serif text-xl italic leading-[1.5] text-[#5C1319] sm:text-[22px]">
                    “{pullQuote.text}”
                  </p>
                  {pullQuote.attribution && (
                    <footer className="mt-4 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#3F3F46]">
                      {pullQuote.attribution}
                    </footer>
                  )}
                </blockquote>
              )}

              <div className="flex flex-col gap-3 border-t border-[#E4E0D8] pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                {prevChapter ? (
                  <button
                    type="button"
                    onClick={() => handleSelectChapter(prevChapter.id)}
                    className="group inline-flex min-h-[48px] w-full items-center justify-between gap-2 border border-[#E4E0D8] bg-white px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#52525B] transition-colors hover:border-[#5C1319] hover:text-[#5C1319] sm:w-auto sm:border-0 sm:bg-transparent sm:px-0"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className={GOLD_UNDERLINE_LINK}>{prevChapter.tabLabel}</span>
                  </button>
                ) : (
                  <span className="hidden sm:inline" />
                )}

                {nextChapter ? (
                  <button
                    type="button"
                    onClick={() => handleSelectChapter(nextChapter.id)}
                    className="group inline-flex min-h-[48px] w-full items-center justify-between gap-2 bg-[#5C1319] px-5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#161618] sm:w-auto sm:justify-center"
                  >
                    <span>Next: {nextChapter.tabLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                  </button>
                ) : (
                  <a
                    href={PAGE_TO_PATH.work}
                    onClick={(e) => handleAnchorClick(e, 'work', { pillarFilter: 'all' })}
                    className="group inline-flex min-h-[48px] w-full items-center justify-between gap-2 bg-[#5C1319] px-5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#161618] sm:w-auto sm:justify-center"
                  >
                    <span>Explore Our Work</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            {/* Right Column: Scrolling Narrative Prose & Varied Photo Presentations */}
            <div className="space-y-9 lg:col-span-7">
              {contentBlocks.map((block, idx) => {
                if (block.type === 'photo' && block.photo) {
                  const isFramed = (activeIndex + idx) % 2 === 0;
                  return (
                    <ParallaxFrame key={idx} range={12}>
                      <div
                        className={`group ${
                          isFramed
                            ? 'border border-[#D99B26]/45 bg-[#F3EFEA] p-2'
                            : 'border-y border-[#E4E0D8] py-4'
                        }`}
                      >
                        <EditorialImage
                          src={block.photo.src}
                          alt={block.photo.alt}
                          caption={block.photo.caption}
                          aspectClass="aspect-[3/2]"
                          radiusClass="rounded-sm"
                          objectPositionClass="object-[center_18%]"
                          zoomOnHover
                        />
                      </div>
                    </ParallaxFrame>
                  );
                }

                if (block.type === 'paragraph' && block.text) {
                  return (
                    <Reveal key={idx} delay={60}>
                      <p
                        className={`max-w-[65ch] text-[17px] leading-[1.75] text-[#1A1A1A] sm:text-[18px] ${
                          block.dropCap ? 'editorial-dropcap' : ''
                        }`}
                      >
                        {block.text}
                      </p>
                    </Reveal>
                  );
                }

                return null;
              })}
            </div>
          </article>
        </div>
      </section>

      <NextStepCountdown
        eyebrow={nextChapter ? 'Up Next · Biography Chapter' : 'Up Next · Delivery Record'}
        targetTitle={nextChapter ? nextChapter.tabLabel : 'Our Work & Impact'}
        onContinue={() =>
          nextChapter
            ? handleSelectChapter(nextChapter.id)
            : onNavigate('work', { pillarFilter: 'all' })
        }
        resetKey={activeChapter.id}
      />

      <GrassrootsSignupBanner sectionId="biography-grassroots" surface="sand" />
    </div>
  );
}
