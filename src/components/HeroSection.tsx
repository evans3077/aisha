import { ArrowDownRight, FolderTree } from 'lucide-react';
import { HERO_IMAGE, PROFILE_ACCESSION, TENURE_HIGHLIGHTS } from '../data/biographyData';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  onJumpToRepository: () => void;
}

export function HeroSection({ onJumpToRepository }: HeroSectionProps) {
  return (
    <section id="profile" className="border-b border-[#D6CEBE] bg-[#FBF9F5]">
      <div className="mx-auto max-w-[1200px] px-6 py-12 lg:py-16">
        <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
          <span className="font-medium tracking-wide text-[#9A3412]">
            Biographical Archive
          </span>
          <span aria-hidden="true">·</span>
          <span>Kilifi County &amp; National Service</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">1975–2026</span>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#1C1917] text-balance sm:text-5xl">
                Hon. Aisha Jumwa Katana
              </h1>
              <p className="mt-4 max-w-xl text-base leading-[1.7] text-[#44403C]">
                Former Cabinet Secretary for Public Service, Gender and Affirmative Action; two-term
                National Assembly legislator for Kilifi County and Malindi Constituency; and civic
                leader from Kenya’s Coast region.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#dossiers"
                  className="inline-flex items-center gap-2 bg-[#1C1917] px-5 py-2.5 text-sm font-medium text-[#FBF9F5] transition-colors duration-150 hover:bg-[#9A3412] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
                >
                  <span>Read Sector Dossiers</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onJumpToRepository}
                  className="inline-flex items-center gap-2 border border-[#D6CEBE] bg-[#F2EDE4] px-5 py-2.5 text-sm font-medium text-[#1C1917] transition-colors duration-150 hover:border-[#9A3412] hover:text-[#9A3412] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
                >
                  <FolderTree className="h-4 w-4" aria-hidden="true" />
                  <span>Explore Knowledge Base</span>
                </button>
              </div>
            </div>

            <div className="mt-10 border-t border-[#D6CEBE] pt-6">
              <h2 className="mb-4 text-xs font-semibold tracking-wide text-[#57534E]">
                Accession &amp; Profile Summary
              </h2>
              <dl className="divide-y divide-[#E7E0D3] text-sm">
                {PROFILE_ACCESSION.map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="font-medium text-[#57534E] sm:col-span-4">{item.label}</dt>
                    <dd className="text-[#1C1917] sm:col-span-8">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <EditorialImage
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              caption={HERO_IMAGE.caption}
              aspectClass="aspect-[3/2]"
              priority
            />

            <div className="border border-[#D6CEBE] bg-[#F2EDE4] p-6">
              <p className="text-xs font-semibold tracking-wide text-[#57534E]">
                Archival Scope
              </p>
              <p className="mt-2 font-serif text-lg leading-relaxed text-[#292524]">
                Structured from the <span className="font-mono text-sm">rules.md</span> research
                specification into chronological, cited dossiers, archived news transcripts, and
                sector-indexed photography across Public Service, Politics, Academics, and
                Philanthropy.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 border-t border-l border-[#D6CEBE] sm:grid-cols-2 lg:grid-cols-4">
          {TENURE_HIGHLIGHTS.map((tenure) => (
            <div
              key={tenure.period}
              className="border-r border-b border-[#D6CEBE] bg-[#FBF9F5] p-5"
            >
              <p className="font-mono text-xs font-medium tabular-nums text-[#9A3412]">
                {tenure.period}
              </p>
              <p className="mt-1.5 font-serif text-lg font-semibold text-[#1C1917]">
                {tenure.role}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#57534E]">{tenure.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
