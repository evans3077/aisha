import { useState } from 'react';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import {
  KILIFI_SUB_COUNTY_PROFILES,
  KilifiSubCountyId,
  SubCountyProfile,
  UPCOMING_TOWN_HALLS,
} from '../data/biographyData';
import { Reveal } from './Reveal';

interface SubCountyExplorerProps {
  sectionId?: string;
  surface?: 'white' | 'alabaster';
  onActionClick?: (subCounty: SubCountyProfile) => void;
  actionLabel?: string;
  activeSubCountyId?: KilifiSubCountyId;
  onSelectSubCounty?: (id: KilifiSubCountyId) => void;
}

export function SubCountyExplorer({
  sectionId = 'kilifi-subcounty-explorer',
  surface = 'alabaster',
  onActionClick,
  actionLabel,
  activeSubCountyId,
  onSelectSubCounty,
}: SubCountyExplorerProps) {
  const [internalId, setInternalId] = useState<KilifiSubCountyId>('Malindi');
  const selectedId = activeSubCountyId ?? internalId;
  const handleSelectId = (id: KilifiSubCountyId) => {
    setInternalId(id);
    onSelectSubCounty?.(id);
  };

  const activeProfile =
    KILIFI_SUB_COUNTY_PROFILES.find((sc) => sc.id === selectedId) ??
    KILIFI_SUB_COUNTY_PROFILES[0];

  const nextSubCountyEvent = UPCOMING_TOWN_HALLS.find(
    (ev) => ev.subCounty === activeProfile.id
  );

  const sectionBgClass =
    surface === 'white'
      ? 'border-b border-[#E4E0D8] bg-white'
      : 'border-b border-[#E4E0D8] bg-[#FAF9F6]';

  return (
    <section
      id={sectionId}
      aria-label="Kilifi County Seven Sub-County and Ward Explorer"
      className={`scroll-mt-28 ${sectionBgClass} py-12 md:py-16`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-6 flex flex-col gap-4 border-b border-[#E4E0D8] pb-5 md:mb-8 md:flex-row md:items-end md:justify-between md:pb-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                  Kilifi County · All 7 Sub-Counties
                </p>
              </div>
              <h2 className="mt-3 font-serif text-[clamp(1.75rem,3.6vw,2.65rem)] font-bold leading-[1.12] tracking-tight text-[#1A1A1A] text-balance">
                Sub-County Delivery Record &amp; 2027 Priorities
              </h2>
            </div>
            <p className="max-w-md text-[17px] leading-[1.65] text-[#52525B]">
              Select any of Kilifi County’s seven sub-counties to review delivered schools,
              bursaries, REREC wiring, Huduma Mashinani clinics, and local 2027 commitments.
            </p>
          </div>
        </Reveal>

        {/* 7 Sub-County Selector Bar */}
        <div
          role="tablist"
          aria-label="Select a Kilifi County sub-county"
          className="mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:flex-wrap md:pb-0"
        >
          {KILIFI_SUB_COUNTY_PROFILES.map((sc) => {
            const isSelected = sc.id === activeProfile.id;
            return (
              <button
                key={sc.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectId(sc.id)}
                className={`relative inline-flex min-h-[48px] items-center justify-center px-4 text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-150 whitespace-nowrap shrink-0 sm:px-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319] ${
                  isSelected
                    ? 'bg-[#5C1319] text-white'
                    : 'border border-[#E4E0D8] bg-[#F3EFEA] text-[#1A1A1A] hover:border-[#5C1319] hover:text-[#5C1319]'
                }`}
              >
                <span>{sc.id}</span>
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

        {/* Selected Sub-County Panel */}
        <div
          key={activeProfile.id}
          role="tabpanel"
          aria-label={activeProfile.name}
          className="mt-8 animate-page-enter"
        >
          {/* Sub-County Header & Unboxed Ward Strip */}
          <div className="border-b border-[#E4E0D8] pb-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#52525B]">
              <MapPin className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
              <span className="font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                Wards Covered
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeProfile.wards.join(' · ')}</span>
            </div>

            <h3 className="mt-3 font-serif text-[clamp(1.5rem,2.8vw,2.15rem)] font-bold leading-snug text-[#1A1A1A]">
              {activeProfile.name}: {activeProfile.tagline}
            </h3>
            <p className="mt-3 max-w-4xl text-[17px] leading-[1.65] text-[#52525B]">
              {activeProfile.leadershipContext}
            </p>

            {/* Distinct Sub-County Operational Snapshot */}
            <dl className="mt-6 grid grid-cols-1 gap-4 border border-[#E4E0D8] bg-white p-4 sm:grid-cols-3 sm:divide-x sm:divide-[#E4E0D8] sm:p-5">
              <div className="sm:pr-4">
                <dt className="text-[11px] font-bold uppercase tracking-[0.13em] text-[#7A1C24]">
                  Local Economic Base
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#1A1A1A]">
                  {activeProfile.economicBase}
                </dd>
              </div>
              <div className="border-t border-[#E4E0D8] pt-3 sm:border-t-0 sm:px-4 sm:pt-0">
                <dt className="text-[11px] font-bold uppercase tracking-[0.13em] text-[#7A1C24]">
                  Nearest Liaison Desk
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#1A1A1A]">
                  {activeProfile.nearestDesk}
                </dd>
              </div>
              <div className="border-t border-[#E4E0D8] pt-3 sm:border-t-0 sm:pl-4 sm:pt-0">
                <dt className="text-[11px] font-bold uppercase tracking-[0.13em] text-[#7A1C24]">
                  Coordinator Priority
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#1A1A1A]">
                  {activeProfile.coordinatorFocus}
                </dd>
              </div>
            </dl>
          </div>

          {/* 2-Column Split: Delivered Milestones & 2027 Development Priorities */}
          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Delivered Milestones */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between pb-4">
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                  Delivered Milestones &amp; Footprint
                </h4>
                <span className="text-xs font-medium tabular-nums text-[#52525B]">
                  {activeProfile.deliveredMilestones.length} Core Initiatives
                </span>
              </div>

              <div className="divide-y divide-[#E4E0D8] border-y border-[#E4E0D8]">
                {activeProfile.deliveredMilestones.map((milestone) => (
                  <div key={milestone.title} className="py-6">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                      {milestone.sector}
                    </p>
                    <h5 className="mt-1.5 font-serif text-xl font-bold leading-snug text-[#1A1A1A]">
                      {milestone.title}
                    </h5>
                    <p className="mt-2 text-[17px] leading-[1.65] text-[#52525B]">
                      {milestone.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 2027 Development Priorities (Deep Coastal Burgundy Executive Panel) */}
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between bg-[#5C1319] p-7 text-white sm:p-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EAB34B]">
                    2027 Development Priorities
                  </p>
                  <h4 className="mt-2 font-serif text-2xl font-bold leading-snug text-white">
                    Agenda for {activeProfile.id}
                  </h4>

                  <ol className="mt-6 space-y-5 border-t border-white/15 pt-6">
                    {activeProfile.priorities2027.map((priority, idx) => (
                      <li key={priority} className="flex items-start gap-3.5">
                        <span className="font-serif text-lg font-bold tabular-nums text-[#EAB34B]">
                          0{idx + 1}
                        </span>
                        <p className="text-[16px] leading-[1.6] text-[#FAF9F6]/90">
                          {priority}
                        </p>
                      </li>
                    ))}
                  </ol>

                  {nextSubCountyEvent && (
                    <div className="mt-6 border border-white/15 bg-[#460D12] p-4">
                      <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.13em] text-[#EAB34B]">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Next {activeProfile.id} Baraza</span>
                      </p>
                      <p className="mt-1.5 font-serif text-base font-bold text-white">
                        {nextSubCountyEvent.title}
                      </p>
                      <p className="mt-1 text-xs text-[#FAF9F6]/85 tabular-nums">
                        {nextSubCountyEvent.date} · {nextSubCountyEvent.venue}
                      </p>
                    </div>
                  )}
                </div>

                {onActionClick && (
                  <div className="mt-8 border-t border-white/15 pt-6">
                    <button
                      type="button"
                      onClick={() => onActionClick(activeProfile)}
                      className="inline-flex min-h-[48px] w-full items-center justify-between gap-2 bg-[#D99B26] px-6 text-xs font-bold uppercase tracking-[0.14em] text-[#1A1A1A] transition-colors duration-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>{actionLabel ?? `Submit ${activeProfile.id} Priority`}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
