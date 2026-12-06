import { useEffect, useState } from 'react';
import { ArrowRight, ChevronRight, ExternalLink, Mic2, Search, X } from 'lucide-react';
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
          <span className="font-semibold text-[#7A1C24]">Speeches &amp; Press</span>
        </nav>

        {/* Page Intro */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E4E0D8] pb-10 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
              Media Theater &amp; Official Newsroom
            </p>
            <h1 className="mt-2 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-[#1A1A1A] text-balance sm:text-5xl">
              Keynote Addresses &amp; Verified Press Dispatches
            </h1>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#52525B]">
            Explore parliamentary vetting remarks, IGAD regional speeches, and searchable coverage
            from People Daily, Citizen Digital, and Kenya News Agency.
          </p>
        </div>

        {/* Media Theater: 3 Keynote & Broadcast Cards */}
        <section aria-label="Featured Speeches and Broadcasts" className="mt-12">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-serif text-2xl font-bold text-[#1A1A1A] sm:text-3xl">
              Featured Speeches &amp; Broadcasts
            </h2>
            <span className="hidden sm:inline text-xs font-medium text-[#52525B]">
              Select any address for key takeaways &amp; remarks
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {FEATURED_SPEECHES.map((speech, idx) => (
              <Reveal key={speech.id} delay={idx * 120} className="flex">
                <article
                  onClick={() => setActiveSpeech(speech)}
                  className="group flex w-full cursor-pointer flex-col justify-between rounded-[20px] border border-[#E4E0D8] bg-white p-6 shadow-xs transition-all hover:border-[#7A1C24]/60 hover:shadow-md"
                >
                  <div>
                    <EditorialImage
                      src={speech.image.src}
                      alt={speech.image.alt}
                      aspectClass="aspect-[4/3]"
                      radiusClass="rounded-[14px]"
                      objectPositionClass="object-[center_20%]"
                      zoomOnHover
                    />

                    <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[#52525B]">
                      <span className="font-semibold text-[#7A1C24]">{speech.topic}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{speech.date}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{speech.duration}</span>
                    </div>

                    <h3 className="mt-2 font-serif text-xl font-bold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#7A1C24]">
                      {speech.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                      {speech.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#E4E0D8] pt-4">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24] transition-colors group-hover:text-[#1A1A1A]">
                      <Mic2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="inline-block after:content-[''] after:block after:h-[1.5px] after:bg-[#7A1C24] after:scale-x-0 group-hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300">
                        Read Remarks &amp; Takeaways
                      </span>
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Searchable, Category-Filtered Press Highlights Newsroom */}
        <section
          aria-label="Press Highlights Archive"
          className="mt-20 border-t border-[#E4E0D8] pt-14"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#1A1A1A] sm:text-3xl">
                Press Highlights Newsroom
              </h2>
              <p className="mt-1.5 text-sm text-[#52525B]">
                Search by keyword or filter by coverage area to read full archived dispatches.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52525B]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search press coverage..."
                  aria-label="Search press articles"
                  className="w-full rounded-full border border-[#E4E0D8] bg-white py-2 pl-10 pr-4 text-xs text-[#1A1A1A] placeholder:text-[#52525B]/70 focus:border-[#7A1C24] focus:outline-none sm:w-64"
                />
              </div>

              <div
                role="tablist"
                aria-label="Filter press highlights"
                className="flex flex-wrap items-center gap-1 rounded-full border border-[#E4E0D8] bg-white p-1"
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
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#7A1C24] text-white'
                          : 'text-[#52525B] hover:text-[#1A1A1A]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="mt-10 rounded-[20px] border border-[#E4E0D8] bg-white p-10 text-center">
              <p className="font-serif text-xl font-bold text-[#1A1A1A]">
                No matching dispatches found
              </p>
              <p className="mt-2 text-sm text-[#52525B]">
                Try clearing your search term or selecting “All Coverage”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setPressFilter('all');
                }}
                className="mt-5 rounded-full bg-[#7A1C24] px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article, idx) => (
                <Reveal key={article.id} delay={(idx % 3) * 120} className="flex">
                  <article className="group flex w-full flex-col justify-between rounded-[20px] border border-[#E4E0D8] bg-white p-6 shadow-xs transition-all hover:border-[#7A1C24] hover:shadow-md">
                    <div>
                      <div
                        className="cursor-pointer"
                        onClick={() => setActiveArticle(article)}
                      >
                        <EditorialImage
                          src={article.image.src}
                          alt={article.image.alt}
                          aspectClass="aspect-[16/10]"
                          radiusClass="rounded-[12px]"
                          objectPositionClass="object-[center_20%]"
                          zoomOnHover
                        />
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[#52525B]">
                        <span className="font-semibold text-[#7A1C24]">
                          {article.publication}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{article.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{sectorDisplayLabel(article.sector)}</span>
                      </div>

                      <h3
                        onClick={() => setActiveArticle(article)}
                        className="mt-2.5 cursor-pointer font-serif text-xl font-bold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#7A1C24]"
                      >
                        {article.headline}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                        {article.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#E4E0D8] pt-4">
                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#7A1C24] transition-colors hover:text-[#1A1A1A]"
                      >
                        <span className="inline-block after:content-[''] after:block after:h-[1.5px] after:bg-[#7A1C24] after:scale-x-0 group-hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300">
                          Read Full Article
                        </span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>

                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open original ${article.publication} source`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#52525B] hover:text-[#7A1C24]"
                      >
                        <span>Source</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Slide-over Article Reader Drawer */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#161618]/60 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.headline}
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-[#E4E0D8] bg-[#FAF9F6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E4E0D8] bg-white px-6 py-5 sm:px-8">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]">
                  {activeArticle.publication} ·{' '}
                  <span className="tabular-nums">{activeArticle.date}</span>
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-bold leading-snug text-[#1A1A1A]">
                  {activeArticle.headline}
                </h3>
                <p className="mt-1 text-xs text-[#52525B]">By {activeArticle.author}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article reader"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E4E0D8] bg-[#FAF9F6] text-[#1A1A1A] hover:border-[#7A1C24] hover:text-[#7A1C24]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8">
              <EditorialImage
                src={activeArticle.image.src}
                alt={activeArticle.image.alt}
                caption={activeArticle.image.caption}
                aspectClass="aspect-[16/10]"
                radiusClass="rounded-[16px]"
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
                      className={`text-[17px] leading-[1.75] text-[#1A1A1A] ${
                        idx === 0 ? 'editorial-dropcap' : ''
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E0D8] bg-white px-6 py-4 sm:px-8">
              <span className="text-xs text-[#52525B]">Official Press Archive</span>
              <a
                href={activeArticle.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#7A1C24] px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#5E141B]"
              >
                <span>Open Original Dispatch</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Slide-over Speech Remarks Drawer */}
      {activeSpeech && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#161618]/60 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={activeSpeech.title}
          onClick={() => setActiveSpeech(null)}
        >
          <div
            className="flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-[#E4E0D8] bg-[#FAF9F6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E4E0D8] bg-white px-6 py-5 sm:px-8">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]">
                  {activeSpeech.topic} · <span className="tabular-nums">{activeSpeech.date}</span>
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-bold leading-snug text-[#1A1A1A]">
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
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E4E0D8] bg-[#FAF9F6] text-[#1A1A1A] hover:border-[#7A1C24] hover:text-[#7A1C24]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-8 overflow-y-auto px-6 py-7 sm:px-8">
              <EditorialImage
                src={activeSpeech.image.src}
                alt={activeSpeech.image.alt}
                caption={activeSpeech.image.caption}
                aspectClass="aspect-[16/10]"
                radiusClass="rounded-[16px]"
                objectPositionClass="object-[center_20%]"
              />

              <div className="rounded-[16px] border border-[#E4E0D8] bg-white p-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                  Key Address Takeaways
                </h4>
                <ul className="mt-4 space-y-3">
                  {activeSpeech.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="text-[15px] leading-relaxed text-[#1A1A1A]">
                      {idx + 1}. {point}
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
                    className="border-y border-[#E4E0D8] py-5 font-serif text-xl italic leading-relaxed text-[#1A1A1A]"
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
