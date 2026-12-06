import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { BIOGRAPHY_CHAPTERS, PageId, WorkPillarFilter } from '../data/biographyData';
import { EditorialImage } from '../components/EditorialImage';
import { GrassrootsSignupBanner } from '../components/GrassrootsSignupBanner';
import { NextStepCountdown } from '../components/NextStepCountdown';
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

export function BiographyPage({
  activeChapterId,
  onSelectChapter,
  onNavigate,
}: BiographyPageProps) {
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

  const handleSelectChapter = (chapterId: string) => {
    onSelectChapter(chapterId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex min-h-[48px] items-center hover:text-[#5C1319] hover:underline"
            >
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-[#5C1319]">Biography</span>
          </nav>

          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                  Full Editorial Story
                </p>
              </div>
              <h1 className="mt-3 font-serif text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-[#1A1A1A] text-balance">
                From Takaungu Village to National Cabinet Leadership
              </h1>
            </div>
            <p className="max-w-md text-[17px] leading-[1.65] text-[#52525B]">
              Four chapters chronicling Hon. Aisha Jumwa’s coastal origins, maternal resilience,
              parliamentary mandates, and citizen-first Cabinet reforms.
            </p>
          </div>

          {/* 48px Touch-Friendly Chapter Tabs with Coastal Gold Active Indicator */}
          <div
            role="tablist"
            aria-label="Biography chapters"
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-[#E4E0D8] pt-3"
          >
            {BIOGRAPHY_CHAPTERS.map((chapter) => {
              const isSelected = chapter.id === activeChapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectChapter(chapter.id)}
                  className={`relative min-h-[48px] max-w-full inline-flex items-center text-xs font-semibold uppercase tracking-[0.11em] transition-colors duration-150 whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319] ${
                    isSelected
                      ? 'text-[#5C1319]'
                      : 'text-[#52525B] hover:text-[#1A1A1A]'
                  }`}
                >
                  <span className="truncate">{chapter.tabLabel}</span>
                  {isSelected && (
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

      {/* Sticky Split-Scroll Editorial Canvas on Warm Alabaster (#FAF9F6) */}
      <section className="bg-[#FAF9F6] py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <article
            key={activeChapter.id}
            className="animate-page-enter grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
          >
            {/* Left Column: Sticky Chapter Title, Pull-Quote & Navigation */}
            <div className="space-y-6 lg:col-span-5 lg:sticky lg:top-28 self-start">
              <div>
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-[2px] w-8 bg-[#D99B26]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                    {activeChapter.kicker}
                  </p>
                </div>

                <h2 className="mt-4 font-serif text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold leading-[1.15] tracking-tight text-[#1A1A1A] text-balance">
                  {activeChapter.title}
                </h2>
              </div>

              {pullQuote?.text && (
                <blockquote className="border-y border-[#E4E0D8] py-7">
                  <p className="font-serif text-xl italic leading-[1.5] text-[#5C1319] sm:text-2xl">
                    “{pullQuote.text}”
                  </p>
                  {pullQuote.attribution && (
                    <footer className="mt-4 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#52525B]">
                      {pullQuote.attribution}
                    </footer>
                  )}
                </blockquote>
              )}

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                {prevChapter ? (
                  <button
                    type="button"
                    onClick={() => handleSelectChapter(prevChapter.id)}
                    className="group inline-flex min-h-[48px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#52525B] transition-colors hover:text-[#5C1319]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className={GOLD_UNDERLINE_LINK}>{prevChapter.tabLabel}</span>
                  </button>
                ) : (
                  <span className="hidden sm:inline" />
                )}

                {nextChapter ? (
                  <button
                    type="button"
                    onClick={() => handleSelectChapter(nextChapter.id)}
                    className="group inline-flex min-h-[48px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] transition-colors hover:text-[#1A1A1A]"
                  >
                    <span className={GOLD_UNDERLINE_LINK}>Next: {nextChapter.tabLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('work', { pillarFilter: 'all' })}
                    className="group inline-flex min-h-[48px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] transition-colors hover:text-[#1A1A1A]"
                  >
                    <span className={GOLD_UNDERLINE_LINK}>Explore Our Work</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Right Column: Scrolling Narrative Prose & Parallax Photography */}
            <div className="space-y-10 lg:col-span-7">
              {contentBlocks.map((block, idx) => {
                if (block.type === 'photo' && block.photo) {
                  return (
                    <ParallaxFrame key={idx} range={14}>
                      <div className="group py-2">
                        <EditorialImage
                          src={block.photo.src}
                          alt={block.photo.alt}
                          caption={block.photo.caption}
                          aspectClass="aspect-[4/3]"
                          radiusClass="rounded-sm"
                          objectPositionClass="object-[center_20%]"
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

      <GrassrootsSignupBanner sectionId="biography-grassroots" />
    </div>
  );
}
