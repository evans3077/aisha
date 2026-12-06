import { ArrowRight, ChevronRight } from 'lucide-react';
import {
  POLICY_DELIVERY_DETAILS,
  PageId,
  WorkPillarFilter,
} from '../data/biographyData';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';

interface WorkImpactPageProps {
  pillarFilter: WorkPillarFilter;
  onSelectFilter: (filter: WorkPillarFilter) => void;
  onNavigate: (
    page: PageId,
    options?: {
      pillarFilter?: WorkPillarFilter;
      chapterId?: string;
      scrollToId?: string;
    }
  ) => void;
}

const FILTER_TABS: { id: WorkPillarFilter; label: string }[] = [
  { id: 'all', label: 'All Pillars' },
  { id: 'public-service', label: 'Public Service & Huduma' },
  { id: 'kilifi-ngcdf', label: 'Kilifi & Malindi NG-CDF' },
  { id: 'women-youth', label: 'Women & Youth Capital' },
];

const ANIMATED_UNDERLINE =
  "inline-block after:content-[''] after:block after:h-[1.5px] after:bg-[#7A1C24] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300";

export function WorkImpactPage({
  pillarFilter,
  onSelectFilter,
  onNavigate,
}: WorkImpactPageProps) {
  const visiblePillars =
    pillarFilter === 'all'
      ? POLICY_DELIVERY_DETAILS
      : POLICY_DELIVERY_DETAILS.filter((p) => p.id === pillarFilter);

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
          <span className="font-semibold text-[#7A1C24]">Our Work &amp; Impact</span>
        </nav>

        {/* Page Intro */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E4E0D8] pb-10 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
              Policy &amp; Constituency Delivery Record
            </p>
            <h1 className="mt-2 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-[#1A1A1A] text-balance sm:text-5xl">
              Huduma Reform, Malindi 5-Ward Delivery &amp; Women’s Capital
            </h1>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#52525B]">
            Detailed record of ministerial public-service modernization, ward-level Malindi NG-CDF
            investments, and national affirmative capital initiatives.
          </p>
        </div>

        {/* Interactive Pillar Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter policy and delivery pillars"
          className="mt-8 flex flex-wrap items-center gap-2.5 border-b border-[#E4E0D8] pb-6"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = pillarFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectFilter(tab.id)}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C24] ${
                  isActive
                    ? 'bg-[#7A1C24] text-white shadow-xs ring-1 ring-[#D99B26]/60'
                    : 'border border-[#E4E0D8] bg-white text-[#1A1A1A] hover:border-[#7A1C24] hover:text-[#7A1C24]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Deep Policy Breakdown Blocks */}
        <div className="mt-14 space-y-20">
          {visiblePillars.map((pillar, idx) => (
            <section
              key={pillar.id}
              id={pillar.id}
              className={idx > 0 ? 'border-t border-[#E4E0D8] pt-16' : ''}
            >
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
                {/* Narrative & Program Breakdown */}
                <div className="lg:col-span-7">
                  <Reveal>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#52525B]">
                      <span className="font-semibold uppercase tracking-[0.12em] text-[#7A1C24]">
                        {pillar.eyebrow}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{pillar.timeframe}</span>
                    </div>

                    <h2 className="mt-3 font-serif text-3xl font-bold leading-[1.18] tracking-tight text-[#1A1A1A] text-balance sm:text-[36px]">
                      {pillar.title}
                    </h2>

                    <p className="mt-4 max-w-[65ch] text-[16px] leading-[1.75] text-[#52525B]">
                      {pillar.lead}
                    </p>
                  </Reveal>

                  <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {pillar.programs.map((program, pIdx) => (
                      <Reveal key={program.name} delay={(pIdx % 2) * 120}>
                        <div className="h-full rounded-[16px] border border-[#E4E0D8] bg-white p-6 shadow-xs transition-colors hover:border-[#7A1C24]/50">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A1C24]">
                            {program.scope}
                          </p>
                          <h3 className="mt-2 font-serif text-lg font-bold leading-snug text-[#1A1A1A]">
                            {program.name}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                            {program.detail}
                          </p>
                        </div>
                      </Reveal>
                    ))}
                  </div>

                  {/* Ward-by-Ward Breakdown for Malindi NG-CDF */}
                  {pillar.wardBreakdown && (
                    <Reveal delay={120}>
                      <div className="mt-8 rounded-[18px] border border-[#E4E0D8] bg-[#F3EFEA] p-6 sm:p-8">
                        <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">
                          Malindi Constituency Five-Ward Delivery
                        </h3>
                        <p className="mt-1 text-sm text-[#52525B]">
                          Equitable classrooms, bursaries, clean water, and REREC school wiring
                          across all five electoral wards.
                        </p>

                        <dl className="mt-5 divide-y divide-[#E4E0D8]">
                          {pillar.wardBreakdown.map((item) => (
                            <div
                              key={item.ward}
                              className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4"
                            >
                              <dt className="font-serif text-sm font-bold text-[#7A1C24] sm:col-span-4">
                                {item.ward}
                              </dt>
                              <dd className="text-sm leading-relaxed text-[#1A1A1A] sm:col-span-8">
                                {item.highlights}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </Reveal>
                  )}

                  <div className="mt-8 flex flex-wrap items-center gap-6">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('biography', { chapterId: pillar.targetChapterId })
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-[#7A1C24] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#5E141B]"
                    >
                      <span>Read Full Biography Chapter</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onNavigate('kilifi-hub')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]"
                    >
                      <span className={ANIMATED_UNDERLINE}>Access Constituent Programs</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Paired Editorial Photography with Hover Zoom */}
                <div className="space-y-8 lg:col-span-5">
                  <Reveal delay={120}>
                    <div className="group">
                      <EditorialImage
                        src={pillar.image.src}
                        alt={pillar.image.alt}
                        caption={pillar.image.caption}
                        aspectClass="aspect-[4/3]"
                        radiusClass="rounded-[16px]"
                        objectPositionClass="object-[center_20%]"
                        zoomOnHover
                      />
                    </div>
                  </Reveal>

                  <Reveal delay={240}>
                    <div className="group">
                      <EditorialImage
                        src={pillar.secondaryImage.src}
                        alt={pillar.secondaryImage.alt}
                        caption={pillar.secondaryImage.caption}
                        aspectClass="aspect-[4/3]"
                        radiusClass="rounded-[16px]"
                        objectPositionClass="object-[center_20%]"
                        zoomOnHover
                      />
                    </div>
                  </Reveal>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
