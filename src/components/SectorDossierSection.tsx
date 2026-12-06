import { useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { CITATIONS, SECTOR_DOSSIERS, SectorId } from '../data/biographyData';
import { EditorialImage } from './EditorialImage';

type FilterOption = 'all' | SectorId;

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All Sectors' },
  { id: 'public_service', label: 'Public Service' },
  { id: 'politics', label: 'Politics' },
  { id: 'academics', label: 'Academics' },
  { id: 'philanthropy_advocacy', label: 'Philanthropy' },
];

export function SectorDossierSection() {
  const [selectedSector, setSelectedSector] = useState<FilterOption>('all');
  const [query, setQuery] = useState('');

  const filteredDossiers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SECTOR_DOSSIERS.filter((dossier) => {
      if (selectedSector !== 'all' && dossier.id !== selectedSector) {
        return false;
      }
      if (!q) return true;
      const hay = [
        dossier.title,
        dossier.subtitle,
        dossier.leadParagraph,
        ...dossier.paragraphs,
        ...dossier.keyFacts.map((f) => `${f.label} ${f.value}`),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [selectedSector, query]);

  return (
    <section id="dossiers" className="border-b border-[#D6CEBE] bg-[#FBF9F5]">
      <div className="mx-auto max-w-[1200px] px-6 py-14">
        <div className="flex flex-col gap-6 border-b border-[#D6CEBE] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#9A3412]">
              Research Dossiers
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] text-balance">
              Biographical Record by Sector
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#57534E]">
              Organized according to the directory hierarchy in{' '}
              <span className="font-mono text-xs text-[#1C1917]">rules.md</span>, prioritizing exact
              dates, statutory portfolios, and verified public records.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#78716C]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter dossiers..."
                aria-label="Filter sector dossiers by keyword"
                className="w-full border border-[#D6CEBE] bg-white py-2 pr-3 pl-9 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#9A3412] focus:outline-none sm:w-56"
              />
            </div>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter dossiers by sector"
          className="mt-6 flex flex-wrap items-center gap-1 border border-[#D6CEBE] bg-[#F2EDE4] p-1"
        >
          {FILTER_TABS.map((tab) => {
            const active = selectedSector === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedSector(tab.id)}
                className={`px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412] ${
                  active
                    ? 'bg-[#FBF9F5] text-[#9A3412] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {filteredDossiers.length === 0 ? (
          <div className="mt-10 border border-[#D6CEBE] bg-[#F2EDE4] p-10 text-center">
            <p className="font-serif text-lg text-[#1C1917]">No matching dossier records found.</p>
            <p className="mt-1 text-sm text-[#57534E]">
              Clear the search filter or select All Sectors to restore the full biography.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedSector('all');
                setQuery('');
              }}
              className="mt-4 border border-[#D6CEBE] bg-[#FBF9F5] px-4 py-2 text-xs font-semibold text-[#1C1917] hover:border-[#9A3412] hover:text-[#9A3412]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#D6CEBE]">
            {filteredDossiers.map((dossier) => {
              const relatedCitations = CITATIONS.filter((c) => dossier.citationIds.includes(c.id));
              return (
                <article key={dossier.id} className="py-12 first:pt-10 last:pb-2">
                  <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                    <span className="font-semibold tracking-wide text-[#9A3412]">
                      {dossier.indexLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-[11px]">{dossier.folderPath}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{dossier.timeframe}</span>
                  </div>

                  <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <h3 className="font-serif text-2xl font-semibold tracking-tight text-[#1C1917] text-balance sm:text-3xl">
                        {dossier.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-[#57534E]">
                        {dossier.subtitle}
                      </p>

                      <div className="mt-6 max-w-prose space-y-5 text-[15px] leading-[1.78] text-[#292524]">
                        <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-[#9A3412]">
                          {dossier.leadParagraph}
                        </p>
                        {dossier.paragraphs.map((para, idx) => (
                          <p key={idx}>{para}</p>
                        ))}
                      </div>

                      {dossier.pullQuote && (
                        <blockquote className="my-8 border-y border-[#D6CEBE] py-6">
                          <p className="font-serif text-xl italic leading-relaxed text-[#1C1917] sm:text-2xl">
                            “{dossier.pullQuote.text}”
                          </p>
                          <footer className="mt-3 text-xs font-medium tracking-wider uppercase text-[#57534E]">
                            — {dossier.pullQuote.attribution}
                          </footer>
                        </blockquote>
                      )}

                      <div className="mt-8 border-t border-[#D6CEBE] pt-5">
                        <p className="mb-3 text-xs font-semibold tracking-wide text-[#57534E]">
                          Referenced Sources
                        </p>
                        <ul className="space-y-2 text-xs text-[#44403C]">
                          {relatedCitations.map((citation) => (
                            <li key={citation.id} className="flex items-start gap-2">
                              <span className="font-mono tabular-nums text-[#9A3412]">
                                [{citation.id}]
                              </span>
                              <a
                                href={citation.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-baseline gap-1.5 hover:text-[#9A3412] hover:underline"
                              >
                                <span>
                                  {citation.title} — <em>{citation.publisher}</em> ({citation.date})
                                </span>
                                <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <aside className="flex flex-col gap-6 lg:col-span-5">
                      <EditorialImage
                        src={dossier.image.src}
                        alt={dossier.image.alt}
                        caption={dossier.image.caption}
                      />

                      {dossier.secondaryImages && dossier.secondaryImages.length > 0 && (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          {dossier.secondaryImages.map((img) => (
                            <EditorialImage
                              key={img.assetFilename}
                              src={img.src}
                              alt={img.alt}
                              caption={img.caption}
                              aspectClass="aspect-[4/3]"
                            />
                          ))}
                        </div>
                      )}

                      <div className="border border-[#D6CEBE] bg-[#F2EDE4] p-5">
                        <h4 className="border-b border-[#D6CEBE] pb-2.5 text-xs font-semibold tracking-widest uppercase text-[#57534E]">
                          Sector Verification Plate
                        </h4>
                        <dl className="divide-y divide-[#D6CEBE] text-xs">
                          {dossier.keyFacts.map((fact) => (
                            <div key={fact.label} className="py-3">
                              <dt className="font-semibold text-[#1C1917]">{fact.label}</dt>
                              <dd className="mt-0.5 leading-relaxed text-[#44403C]">
                                {fact.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </aside>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
