import { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, Mic2, X } from 'lucide-react';
import {
  ARCHIVED_ARTICLES,
  ArchivedArticle,
  FEATURED_SPEECHES,
  FeaturedSpeech,
  SectorId,
} from '../data/biographyData';
import { EditorialImage } from './EditorialImage';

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

export function MediaAndPressSection() {
  const [pressFilter, setPressFilter] = useState<PressFilter>('all');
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

  const filteredArticles =
    pressFilter === 'all'
      ? ARCHIVED_ARTICLES
      : ARCHIVED_ARTICLES.filter((art) => art.sector === pressFilter);

  return (
    <section
      id="media"
      className="border-t border-[#E4E0D8] bg-[#F3EFEA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E4E0D8] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
              Speeches, Media &amp; Press Highlights
            </p>
            <h2 className="mt-2 font-serif text-[32px] font-bold leading-[1.18] tracking-tight text-[#1A1A1A] text-balance sm:text-[40px]">
              In Her Own Words &amp; National Coverage
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#52525B]">
            Key parliamentary addresses, regional ministerial briefings, and full press transcripts
            chronicling service across Kilifi and Kenya.
          </p>
        </div>

        {/* Featured Speeches & Broadcasts */}
        <div className="mt-12">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">
              Featured Speeches &amp; Broadcasts
            </h3>
            <span className="hidden sm:inline text-xs font-medium text-[#52525B]">
              Select any address for key takeaways &amp; remarks
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {FEATURED_SPEECHES.map((speech) => (
              <article
                key={speech.id}
                className="flex flex-col justify-between rounded-[16px] border border-[#E4E0D8] bg-white p-5 shadow-xs transition-colors hover:border-[#7A1C24]/60"
              >
                <div>
                  <EditorialImage
                    src={speech.image.src}
                    alt={speech.image.alt}
                    aspectClass="aspect-[4/3]"
                    radiusClass="rounded-[12px]"
                    objectPositionClass="object-[center_20%]"
                  />

                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#52525B]">
                    <span className="font-semibold text-[#7A1C24]">{speech.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{speech.date}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{speech.duration}</span>
                  </div>

                  <h4 className="mt-2 font-serif text-xl font-bold leading-snug text-[#1A1A1A]">
                    {speech.title}
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-[#52525B]">{speech.summary}</p>
                </div>

                <div className="mt-5 border-t border-[#E4E0D8] pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveSpeech(speech)}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24] transition-colors hover:text-[#1A1A1A]"
                  >
                    <Mic2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Read Remarks &amp; Takeaways</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Press Highlights Grid */}
        <div className="mt-16 border-t border-[#E4E0D8] pt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">Press Highlights</h3>
              <p className="mt-1 text-sm text-[#52525B]">
                Cleanly archived dispatches from Kenya News Agency, People Daily, and Citizen
                Digital.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter press highlights"
              className="flex flex-wrap items-center gap-1.5 rounded-full border border-[#E4E0D8] bg-white p-1 self-start"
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

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="group flex flex-col justify-between rounded-[16px] border border-[#E4E0D8] bg-white p-5 shadow-xs transition-colors hover:border-[#7A1C24]"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#52525B]">
                    <span className="font-semibold text-[#7A1C24]">{article.publication}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{sectorDisplayLabel(article.sector)}</span>
                  </div>

                  <h4 className="mt-3 font-serif text-xl font-bold leading-snug text-[#1A1A1A] group-hover:text-[#7A1C24] transition-colors">
                    {article.headline}
                  </h4>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E4E0D8] pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#7A1C24] transition-colors hover:text-[#1A1A1A]"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
            ))}
          </div>
        </div>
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
                  {activeArticle.publication} · <span className="tabular-nums">{activeArticle.date}</span>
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

            <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8 space-y-8">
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
    </section>
  );
}
