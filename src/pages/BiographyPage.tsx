import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { BIOGRAPHY_CHAPTERS, PageId, WorkPillarFilter } from '../data/biographyData';
import { EditorialImage } from '../components/EditorialImage';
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

const ANIMATED_UNDERLINE =
  "inline-block after:content-[''] after:block after:h-[1.5px] after:bg-[#7A1C24] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300";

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

  const photos = activeChapter.blocks.filter((b) => b.type === 'photo' && b.photo);
  const pullQuote = activeChapter.blocks.find((b) => b.type === 'pullquote');
  const paragraphs = activeChapter.blocks.filter((b) => b.type === 'paragraph' && b.text);

  const [photoIdx, setPhotoIdx] = useState(0);

  useEffect(() => {
    setPhotoIdx(0);
  }, [activeChapter.id]);

  const currentPhotoBlock = photos[photoIdx] ?? photos[0];
  const prevChapter = activeIndex > 0 ? BIOGRAPHY_CHAPTERS[activeIndex - 1] : null;
  const nextChapter =
    activeIndex < BIOGRAPHY_CHAPTERS.length - 1 ? BIOGRAPHY_CHAPTERS[activeIndex + 1] : null;

  return (
    <div className="bg-[#FAF9F6] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 text-xs font-medium text-[#52525B]"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-[#7A1C24] hover:underline"
          >
            Home
          </button>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-semibold text-[#7A1C24]">Biography</span>
        </nav>

        {/* Page Intro */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E4E0D8] pb-10 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
              Full Editorial Story
            </p>
            <h1 className="mt-2 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-[#1A1A1A] text-balance sm:text-5xl">
              From Takaungu Village to National Cabinet Leadership
            </h1>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#52525B]">
            Explore four chapters chronicling Hon. Aisha Jumwa’s coastal roots, maternal resilience,
            parliamentary mandates, and citizen-first Cabinet reforms.
          </p>
        </div>

        {/* 4 Interactive Chapter Selector Tabs */}
        <div
          role="tablist"
          aria-label="Biography chapters"
          className="mt-8 flex flex-wrap items-center gap-2.5 border-b border-[#E4E0D8] pb-6"
        >
          {BIOGRAPHY_CHAPTERS.map((chapter) => {
            const isSelected = chapter.id === activeChapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectChapter(chapter.id)}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C24] ${
                  isSelected
                    ? 'bg-[#7A1C24] text-white shadow-xs ring-1 ring-[#D99B26]/60'
                    : 'border border-[#E4E0D8] bg-white text-[#1A1A1A] hover:border-[#7A1C24] hover:text-[#7A1C24]'
                }`}
              >
                {chapter.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Balanced 2-Column Editorial Spread */}
        <article
          key={activeChapter.id}
          className="animate-page-enter mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14"
        >
          {/* Left Column: Parallax Chapter Photography & Centered Pull-Quote */}
          <div className="space-y-8 lg:col-span-5">
            {currentPhotoBlock?.photo && (
              <ParallaxFrame range={16}>
                <div className="group">
                  <EditorialImage
                    src={currentPhotoBlock.photo.src}
                    alt={currentPhotoBlock.photo.alt}
                    caption={currentPhotoBlock.photo.caption}
                    aspectClass="aspect-[4/3]"
                    radiusClass="rounded-[16px]"
                    objectPositionClass="object-[center_20%]"
                    zoomOnHover
                  />

                  {photos.length > 1 && (
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {photos.map((_p, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setPhotoIdx(idx)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                            idx === photoIdx
                              ? 'bg-[#1A1A1A] text-white'
                              : 'border border-[#E4E0D8] bg-white text-[#52525B] hover:border-[#7A1C24] hover:text-[#7A1C24]'
                          }`}
                        >
                          Photo {idx + 1} of {photos.length}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </ParallaxFrame>
            )}

            {pullQuote?.text && (
              <Reveal delay={120}>
                <blockquote className="border-y border-[#E4E0D8] py-8 text-center">
                  <p className="font-serif text-xl italic leading-[1.5] text-[#7A1C24] sm:text-2xl">
                    “{pullQuote.text}”
                  </p>
                  {pullQuote.attribution && (
                    <footer className="mt-4 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#52525B]">
                      {pullQuote.attribution}
                    </footer>
                  )}
                </blockquote>
              </Reveal>
            )}
          </div>

          {/* Right Column: Drop-Cap Narrative Story */}
          <Reveal delay={80} className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
              {activeChapter.kicker}
            </p>
            <h2 className="mt-3 font-serif text-[30px] font-bold leading-[1.18] tracking-tight text-[#1A1A1A] text-balance sm:text-[38px]">
              {activeChapter.title}
            </h2>

            <div className="mt-7 space-y-6">
              {paragraphs.map((block, idx) => (
                <p
                  key={idx}
                  className={`max-w-[65ch] text-[17px] leading-[1.78] text-[#1A1A1A] sm:text-[18px] ${
                    block.dropCap ? 'editorial-dropcap' : ''
                  }`}
                >
                  {block.text}
                </p>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E0D8] pt-6">
              {prevChapter ? (
                <button
                  type="button"
                  onClick={() => onSelectChapter(prevChapter.id)}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#52525B] transition-colors hover:text-[#7A1C24]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className={ANIMATED_UNDERLINE}>{prevChapter.tabLabel}</span>
                </button>
              ) : (
                <span />
              )}

              {nextChapter ? (
                <button
                  type="button"
                  onClick={() => onSelectChapter(nextChapter.id)}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#7A1C24] transition-colors hover:text-[#1A1A1A]"
                >
                  <span className={ANIMATED_UNDERLINE}>Next: {nextChapter.tabLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('work', { pillarFilter: 'all' })}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#7A1C24] transition-colors hover:text-[#1A1A1A]"
                >
                  <span className={ANIMATED_UNDERLINE}>Explore Our Work &amp; Impact</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </Reveal>
        </article>
      </div>
    </div>
  );
}
