import { useEffect, useState } from 'react';
import { ArrowRight, ChevronRight, ExternalLink, Search, X } from 'lucide-react';
import {
  ARCHIVED_ARTICLES,
  ArchivedArticle,
  FEATURED_SPEECHES,
  FeaturedSpeech,
  PageId,
  SectorId,
  WorkPillarFilter,
} from '../data/biographyData';
import { EditorialImage } from '../components/EditorialImage';
import { GrassrootsSignupBanner } from '../components/GrassrootsSignupBanner';
import { Reveal } from '../components/Reveal';

interface SpeechesPressPageProps {
  onNavigate: (
    page: PageId,
    options?: {
      pillarFilter?: WorkPillarFilter;
      chapterId?: string;
      scrollToId?: string;
    }
  ) => void;
}

type PressFilter = 'all' | 'politics' | 'public_service' | 'philanthropy_advocacy';

const PRESS_FILTERS: { id: PressFilter; label: string }[] = [
  { id: 'all', label: 'All Coverage' },
  { id: 'politics', label: 'Coastal Leadership' },
  { id: 'public_service', label: 'Public Service' },
  { id: 'philanthropy_advocacy', label: 'Empowerment' },
];

function sectorDisplayLabel(sector: SectorId): string {
  switch (sector) {
    case 'public_service':
      return 'Public Service';
    case 'politics':
      return 'Coastal Leadership';
    case 'philanthropy_advocacy':
      return 'Women & Youth';
    case 'academics':
      return 'Education';
  }
}

export function SpeechesPressPage({ onNavigate }: SpeechesPressPageProps) {
  const [pressFilter, setPressFilter] = useState<PressFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<ArchivedArticle | null>(null);
  const [activeSpeech, setActiveSpeech] = useState<FeaturedSpeech | null>(null);

  useEffect(() => {
    if (!activeArticle && !activeSpeech) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveArticle(null);
        setActiveSpeech(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeArticle, activeSpeech]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredArticles = ARCHIVED_ARTICLES.filter((article) => {
    const matchesSector = pressFilter === 'all' || article.sector === pressFilter;
    if (!matchesSector) return false;
    if (!normalizedQuery) return true;
    return (
      article.headline.toLowerCase().includes(normalizedQuery) ||
      article.publication.toLowerCase().includes(normalizedQuery) ||
      article.summary.toLowerCase().includes(normalizedQuery) ||
      article.transcriptBody.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <div>
      {/* Warm Coastal Sand Header Band */}
      <section className="border-b border-[#E4E0D8] bg-[#F3EFEA] pt-8 pb-8 sm:pt-12 sm:pb-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-medium text-[#52525B]"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex min-h-[48px] items-center transition-colors hover:text-[#7A1C24] hover:underline"
            >
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
            <span className="font-semibold text-[#5C1319]">Highlights &amp; Press</span>
          </nav>

          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <div className="mb-3 h-[2px] w-10 bg-[#D99B26]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                Highlights &amp; Official Newsroom
              </p>
              <h1 className="mt-2 font-serif text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-[#1A1A1A] text-balance">
                Keynote Addresses &amp; Verified Press Dispatches
              </h1>
            </div>
            <p className="max-w-md text-[17px] leading-[1.65] text-[#52525B]">
              Explore parliamentary vetting remarks, IGAD regional speeches, and searchable coverage
              from People Daily, Citizen Digital, and Kenya News Agency.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Speeches: Crisp White Surface with 3-Column Editorial Grid */}
      <section
        aria-label="Featured Speeches and Broadcasts"
        className="border-b border-[#E4E0D8] bg-white py-12 sm:py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-3 border-b border-[#E4E0D8] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                Public Addresses
              </p>
              <h2 className="mt-1.5 font-serif text-[clamp(1.5rem,3vw,2.25rem)] font-bold text-[#1A1A1A]">
                Featured Speeches &amp; Keynotes
              </h2>
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#52525B]">
              Select any address to read remarks &amp; takeaways
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
            {FEATURED_SPEECHES.map((speech, idx) => (
              <Reveal key={speech.id} delay={idx * 120}>
                <article className="group flex h-full flex-col justify-between border-b border-[#E4E0D8] pb-8 lg:border-b-0 lg:pb-0">
                  <div>
                    <div
                      className="cursor-pointer"
                      onClick={() => setActiveSpeech(speech)}
                    >
                      <EditorialImage
                        src={speech.image.src}
                        alt={speech.image.alt}
                        aspectClass="aspect-[4/3]"
                        radiusClass="rounded-sm"
                        objectPositionClass="object-[center_20%]"
                        zoomOnHover
                      />
                    </div>

                    <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                      {speech.topic} · <span className="tabular-nums text-[#52525B]">{speech.date}</span>
                    </p>

                    <h3
                      onClick={() => setActiveSpeech(speech)}
                      className="mt-2 cursor-pointer font-serif text-[22px] font-bold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#7A1C24] sm:text-[24px]"
                    >
                      {speech.title}
                    </h3>

                    <p className="mt-3 text-[17px] leading-[1.65] text-[#52525B]">
                      {speech.summary}
                    </p>
                  </div>

                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => setActiveSpeech(speech)}
                      className="inline-flex min-h-[48px] items-center gap-2 text-sm font-semibold text-[#5C1319] transition-colors hover:text-[#1A1A1A]"
                    >
                      <span className="inline-block after:block after:h-[2px] after:origin-left after:scale-x-0 after:bg-[#D99B26] after:transition-transform after:duration-300 after:content-[''] group-hover:after:scale-x-100">
                        Read more
                      </span>
                      <ArrowRight
                        className="h-4 w-4 text-[#D99B26] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#5C1319]"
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

      {/* Searchable Highlights & Press Newsroom on Warm Alabaster */}
      <section aria-label="Press Highlights Archive" className="bg-[#FAF9F6] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 border-b border-[#E4E0D8] pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                Verified Media Record
              </p>
              <h2 className="mt-1.5 font-serif text-[clamp(1.5rem,3vw,2.25rem)] font-bold text-[#1A1A1A]">
                Press Dispatches Archive
              </h2>
              <p className="mt-2 text-[17px] leading-[1.65] text-[#52525B]">
                Search by keyword or filter by coverage area to read archived dispatches.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A1C24]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search press coverage..."
                  aria-label="Search press articles"
                  className="min-h-[48px] w-full rounded-none border-0 border-b border-[#1A1A1A]/25 bg-transparent pl-7 pr-2 text-sm text-[#1A1A1A] placeholder:text-[#52525B]/60 transition-colors focus:border-[#D99B26] focus:outline-none sm:w-56"
                />
              </div>

              <div
                role="tablist"
                aria-label="Filter press highlights"
                className="flex flex-wrap items-center gap-x-5 gap-y-2"
              >
                {PRESS_FILTERS.map((filter) => {
                  const isActive = pressFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setPressFilter(filter.id)}
                      className={`relative inline-flex min-h-[48px] shrink-0 items-center whitespace-nowrap text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                        isActive
                          ? 'text-[#5C1319]'
                          : 'text-[#52525B] hover:text-[#1A1A1A]'
                      }`}
                    >
                      <span>{filter.label}</span>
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
          </div>

          {filteredArticles.length === 0 ? (
            <div className="mt-10 border-y border-[#E4E0D8] bg-[#F3EFEA]/60 py-12 text-center">
              <p className="font-serif text-2xl font-bold text-[#1A1A1A]">
                No matching dispatches found
              </p>
              <p className="mt-2 text-[17px] text-[#52525B]">
                Try clearing your search term or selecting “All Coverage”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setPressFilter('all');
                }}
                className="mt-6 min-h-[48px] bg-[#5C1319] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#7A1C24]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
              {filteredArticles.map((article, idx) => (
                <Reveal key={article.id} delay={(idx % 3) * 120}>
                  <article className="group flex h-full flex-col justify-between border-b border-[#E4E0D8] pb-8">
                    <div>
                      <div
                        className="cursor-pointer"
                        onClick={() => setActiveArticle(article)}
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

                      <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                        {article.publication} · {sectorDisplayLabel(article.sector)} ·{' '}
                        <span className="tabular-nums text-[#52525B]">{article.date}</span>
                      </p>

                      <h3
                        onClick={() => setActiveArticle(article)}
                        className="mt-2 cursor-pointer font-serif text-[22px] font-bold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#7A1C24] sm:text-[24px]"
                      >
                        {article.headline}
                      </h3>

                      <p className="mt-3 text-[17px] leading-[1.65] text-[#52525B]">
                        {article.summary}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="inline-flex min-h-[48px] items-center gap-2 text-sm font-semibold text-[#5C1319] transition-colors hover:text-[#1A1A1A]"
                      >
                        <span className="inline-block after:block after:h-[2px] after:origin-left after:scale-x-0 after:bg-[#D99B26] after:transition-transform after:duration-300 after:content-[''] group-hover:after:scale-x-100">
                          Read more
                        </span>
                        <ArrowRight
                          className="h-4 w-4 text-[#D99B26] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#5C1319]"
                          aria-hidden="true"
                        />
                      </button>

                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open original ${article.publication} source`}
                        className="inline-flex min-h-[48px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#52525B] transition-colors hover:text-[#7A1C24]"
                      >
                        <span>Source</span>
                        <ExternalLink className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <GrassrootsSignupBanner sectionId="media-grassroots" />

      {/* Slide-over Article Reader Drawer */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#161618]/65 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.headline}
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-[#E4E0D8] bg-[#FAF9F6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E4E0D8] bg-[#F3EFEA] px-5 py-4 sm:px-8">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]">
                  {activeArticle.publication} ·{' '}
                  <span className="tabular-nums text-[#52525B]">{activeArticle.date}</span>
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-bold leading-snug text-[#1A1A1A] sm:text-2xl">
                  {activeArticle.headline}
                </h3>
                <p className="mt-1 text-xs text-[#52525B]">By {activeArticle.author}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article reader"
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-[#E4E0D8] bg-[#FAF9F6] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8">
              <EditorialImage
                src={activeArticle.image.src}
                alt={activeArticle.image.alt}
                caption={activeArticle.image.caption}
                aspectClass="aspect-[4/3]"
                radiusClass="rounded-sm"
                objectPositionClass="object-[center_20%]"
              />

              <div className="mt-8 space-y-5">
                {activeArticle.transcriptBody
                  .split('\n\n')
                  .map((p) => p.trim())
                  .filter(Boolean)
                  .map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={`text-[17px] leading-[1.65] text-[#1A1A1A] sm:text-[18px] ${
                        idx === 0 ? 'editorial-dropcap' : ''
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E0D8] bg-[#F3EFEA] px-5 py-4 sm:px-8">
              <span className="text-xs font-medium text-[#52525B]">Official Press Archive</span>
              <a
                href={activeArticle.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 bg-[#5C1319] px-5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#7A1C24]"
              >
                <span>Open Original Dispatch</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Slide-over Speech Remarks Drawer */}
      {activeSpeech && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#161618]/65 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={activeSpeech.title}
          onClick={() => setActiveSpeech(null)}
        >
          <div
            className="flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-[#E4E0D8] bg-[#FAF9F6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E4E0D8] bg-[#F3EFEA] px-5 py-4 sm:px-8">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]">
                  {activeSpeech.topic} ·{' '}
                  <span className="tabular-nums text-[#52525B]">{activeSpeech.date}</span>
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-bold leading-snug text-[#1A1A1A] sm:text-2xl">
                  {activeSpeech.title}
                </h3>
                <p className="mt-1 text-xs text-[#52525B]">
                  {activeSpeech.venue} · {activeSpeech.duration}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveSpeech(null)}
                aria-label="Close speech highlights"
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-[#E4E0D8] bg-[#FAF9F6] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-8 overflow-y-auto px-5 py-6 sm:px-8">
              <EditorialImage
                src={activeSpeech.image.src}
                alt={activeSpeech.image.alt}
                caption={activeSpeech.image.caption}
                aspectClass="aspect-[4/3]"
                radiusClass="rounded-sm"
                objectPositionClass="object-[center_20%]"
              />

              <div className="border-y border-[#E4E0D8] py-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                  Key Address Takeaways
                </h4>
                <ul className="mt-4 space-y-3">
                  {activeSpeech.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="text-[17px] leading-[1.65] text-[#1A1A1A]">
                      <span className="mr-1.5 font-serif font-bold text-[#D99B26]">{idx + 1}.</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#52525B]">
                  Selected Remarks
                </h4>
                {activeSpeech.remarksExcerpt.map((quote, idx) => (
                  <blockquote
                    key={idx}
                    className="border-b border-[#E4E0D8] pb-5 font-serif text-xl italic leading-relaxed text-[#1A1A1A]"
                  >
                    “{quote}”
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
