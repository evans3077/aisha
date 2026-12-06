import { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import {
  ARCHIVED_ARTICLES,
  CITATIONS,
  SectorId,
  TIMELINE_ENTRIES,
} from '../data/biographyData';

const SECTOR_LABELS: Record<SectorId, string> = {
  public_service: 'Public Service',
  politics: 'Politics',
  academics: 'Academics',
  philanthropy_advocacy: 'Philanthropy',
};

export function TimelineAndSources() {
  const [timelineFilter, setTimelineFilter] = useState<'all' | SectorId>('all');
  const [expandedArticleId, setExpandedArticleId] = useState<string | null>(
    ARCHIVED_ARTICLES[0]?.id ?? null,
  );

  const visibleTimeline = TIMELINE_ENTRIES.filter(
    (entry) => timelineFilter === 'all' || entry.sector === timelineFilter,
  );

  return (
    <>
      <section id="chronology" className="border-b border-[#D6CEBE] bg-[#F2EDE4]/55">
        <div className="mx-auto max-w-[1200px] px-6 py-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#9A3412]">
                Chronological Ledger
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917]">
                Verified Timeline (1975–2026)
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1 border border-[#D6CEBE] bg-[#FBF9F5] p-1">
              {(['all', 'public_service', 'politics', 'academics', 'philanthropy_advocacy'] as const).map(
                (sector) => {
                  const active = timelineFilter === sector;
                  return (
                    <button
                      key={sector}
                      type="button"
                      onClick={() => setTimelineFilter(sector)}
                      className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#1C1917] text-[#FBF9F5]'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {sector === 'all' ? 'All Events' : SECTOR_LABELS[sector]}
                    </button>
                  );
                },
              )}
            </div>
          </div>

          <div className="mt-8 overflow-x-auto border border-[#D6CEBE] bg-[#FBF9F5]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#D6CEBE] bg-[#F2EDE4] text-xs font-semibold tracking-wider uppercase text-[#57534E]">
                  <th className="px-5 py-3.5">Year</th>
                  <th className="px-5 py-3.5">Milestone &amp; Summary</th>
                  <th className="px-5 py-3.5">Institution / Arena</th>
                  <th className="px-5 py-3.5">Sector</th>
                  <th className="px-5 py-3.5 text-right">Citation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E0D3]">
                {visibleTimeline.map((row) => {
                  const citation = CITATIONS.find((c) => c.id === row.citationId);
                  return (
                    <tr key={`${row.year}-${row.title}`} className="align-top hover:bg-[#F2EDE4]/40">
                      <td className="px-5 py-4 font-mono text-xs font-semibold tabular-nums text-[#9A3412] whitespace-nowrap">
                        {row.year}
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-serif text-base font-semibold text-[#1C1917]">
                          {row.title}
                        </p>
                        <p className="mt-1 max-w-xl text-xs leading-relaxed text-[#57534E]">
                          {row.summary}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-xs font-medium text-[#292524]">
                        {row.institution}
                      </td>
                      <td className="px-5 py-4 text-xs text-[#57534E] whitespace-nowrap">
                        {SECTOR_LABELS[row.sector]}
                      </td>
                      <td className="px-5 py-4 text-right whitespace-nowrap">
                        {citation && (
                          <a
                            href={citation.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-xs text-[#9A3412] hover:underline"
                          >
                            <span>[{citation.id}]</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="sources" className="border-b border-[#D6CEBE] bg-[#FBF9F5]">
        <div className="mx-auto max-w-[1200px] px-6 py-14">
          <p className="text-xs font-semibold tracking-wide text-[#9A3412]">
            Article Archiving Standard
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917]">
            Archived Articles &amp; Primary Source Briefs
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#57534E]">
            Structured transcripts stored in sector <span className="font-mono text-xs">articles/</span>{' '}
            folders with headline, publication date, author, and source URL metadata.
          </p>

          <div className="mt-8 divide-y divide-[#D6CEBE] border-y border-[#D6CEBE]">
            {ARCHIVED_ARTICLES.map((article) => {
              const isOpen = expandedArticleId === article.id;
              return (
                <div key={article.id} className="py-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                        <span className="font-medium text-[#9A3412]">
                          {SECTOR_LABELS[article.sector]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{article.publication}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{article.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.author}</span>
                      </div>
                      <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#1C1917]">
                        {article.headline}
                      </h3>
                      <p className="mt-1 text-sm text-[#57534E]">{article.summary}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedArticleId(isOpen ? null : article.id)
                      }
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-1.5 border border-[#D6CEBE] bg-[#F2EDE4] px-3.5 py-2 text-xs font-semibold text-[#1C1917] transition-colors hover:border-[#9A3412] hover:text-[#9A3412] whitespace-nowrap shrink-0"
                    >
                      <span>{isOpen ? 'Hide Transcript' : 'Read Transcript'}</span>
                      {isOpen ? (
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="mt-4 border border-[#D6CEBE] bg-[#F2EDE4]/60 p-6">
                      <p className="mb-3 font-mono text-[11px] text-[#57534E]">
                        {article.filePath}
                      </p>
                      <div className="max-w-prose space-y-3 text-sm leading-relaxed text-[#292524]">
                        {article.transcriptBody.split('\n\n').map((block, idx) => {
                          if (block.startsWith('## ')) {
                            return (
                              <h4
                                key={idx}
                                className="pt-2 font-serif text-base font-semibold text-[#1C1917]"
                              >
                                {block.slice(3)}
                              </h4>
                            );
                          }
                          if (block.startsWith('> ')) {
                            return (
                              <blockquote
                                key={idx}
                                className="border-y border-[#D6CEBE] py-2 font-serif italic text-[#1C1917]"
                              >
                                {block.slice(2)}
                              </blockquote>
                            );
                          }
                          return <p key={idx}>{block}</p>;
                        })}
                      </div>
                      <div className="mt-4 border-t border-[#D6CEBE] pt-3 flex items-center gap-4 text-xs">
                        <a
                          href={article.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[#9A3412] hover:underline"
                        >
                          <span>Read Original Source Article</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
