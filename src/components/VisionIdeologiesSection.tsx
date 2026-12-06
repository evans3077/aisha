import { MouseEvent, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  IDEOLOGY_PILLARS,
  MISSION_VISION_STATEMENT,
  PageId,
  WorkPillarFilter,
} from '../data/biographyData';
import { PAGE_TO_PATH } from '../config/platformConfig';
import { Reveal } from './Reveal';

interface VisionIdeologiesSectionProps {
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

export function VisionIdeologiesSection({ onNavigate }: VisionIdeologiesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const detailPanelRef = useRef<HTMLDivElement | null>(null);

  const activeIdeology = IDEOLOGY_PILLARS[activeIndex] ?? IDEOLOGY_PILLARS[0];

  const handleSelectPillar = (index: number) => {
    setActiveIndex(index);
    // On mobile/compact screens, smoothly bring the expanded pillar detail panel into comfortable reading position
    if (typeof window !== 'undefined' && window.innerWidth < 1024 && detailPanelRef.current) {
      window.requestAnimationFrame(() => {
        detailPanelRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
      });
    }
  };

  const handleAnchorClick = (
    e: MouseEvent<HTMLAnchorElement>,
    page: PageId,
    options?: {
      pillarFilter?: WorkPillarFilter;
      chapterId?: string;
      scrollToId?: string;
    }
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(page, options);
  };

  return (
    <section
      id="vision-ideologies"
      aria-label="Vision, Mission and Core Ideologies for Kilifi"
      className="border-b border-[#E4E0D8] bg-[#F3EFEA] py-12 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-6 flex flex-col gap-3 md:mb-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                  What I Stand For
                </p>
              </div>
              <h2 className="mt-2.5 font-serif text-[clamp(1.75rem,3.6vw,2.5rem)] font-bold leading-[1.12] tracking-tight text-[#1A1A1A] text-balance">
                My Vision &amp; Core Ideologies for Kilifi
              </h2>
            </div>

            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#52525B]">
              Select a pillar to inspect 2027 commitments
            </p>
          </div>
        </Reveal>

        {/* Mission & 2027 Vision Statement Banner */}
        <Reveal delay={0}>
          <div className="bg-[#5C1319] p-5 text-white sm:p-8">
            <div className="grid grid-cols-1 gap-6 divide-y divide-white/15 md:grid-cols-2 md:divide-x md:divide-y-0">
              <div className="pb-5 md:pb-0 md:pr-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EAB34B]">
                  {MISSION_VISION_STATEMENT.missionLabel}
                </p>
                <p className="mt-2 font-serif text-[clamp(1.1rem,2vw,1.375rem)] leading-[1.45] text-[#FAF9F6]">
                  {MISSION_VISION_STATEMENT.missionText}
                </p>
              </div>

              <div className="pt-5 md:pt-0 md:pl-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EAB34B]">
                  {MISSION_VISION_STATEMENT.visionLabel}
                </p>
                <p className="mt-2 font-serif text-[clamp(1.1rem,2vw,1.375rem)] leading-[1.45] text-[#FAF9F6]">
                  {MISSION_VISION_STATEMENT.visionText}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 4 Equal-Weight Core Ideological Pillars */}
        <div
          role="tablist"
          aria-label="Explore Hon. Aisha Jumwa's four core ideological pillars"
          className="mt-5 grid grid-cols-2 items-stretch gap-2.5 md:mt-6 md:grid-cols-4 md:gap-4"
        >
          {IDEOLOGY_PILLARS.map((pillar, idx) => {
            const isSelected = idx === activeIndex;

            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="vision-pillar-tabpanel"
                onClick={() => handleSelectPillar(idx)}
                className={`relative flex h-full min-h-[108px] flex-col justify-between p-4 text-left transition-colors duration-200 md:min-h-[172px] md:p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319] ${
                  isSelected
                    ? 'bg-[#5C1319] text-white'
                    : 'border border-[#E4E0D8] bg-[#FAF9F6] text-[#1A1A1A] hover:border-[#5C1319] hover:bg-white'
                }`}
              >
                <div>
                  <span
                    className={`font-serif text-xs font-bold tabular-nums md:text-sm ${
                      isSelected ? 'text-[#EAB34B]' : 'text-[#7A1C24]'
                    }`}
                  >
                    {pillar.indexLabel}
                  </span>
                  <h3
                    className={`mt-1 font-serif text-[15px] font-bold leading-snug sm:text-base md:mt-1.5 md:text-lg ${
                      isSelected ? 'text-white' : 'text-[#1A1A1A]'
                    }`}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className={`mt-2 hidden text-xs leading-relaxed md:block ${
                      isSelected ? 'text-[#FAF9F6]/85' : 'text-[#52525B]'
                    }`}
                  >
                    {pillar.shortDesc}
                  </p>
                </div>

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

        {/* Active Ideology Detail Panel */}
        <div
          ref={detailPanelRef}
          id="vision-pillar-tabpanel"
          key={activeIdeology.id}
          role="tabpanel"
          aria-label={activeIdeology.title}
          className="mt-4 animate-ideology-enter border border-[#E4E0D8] bg-white p-5 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                Pillar {activeIdeology.indexLabel} · {activeIdeology.title}
              </p>
              <h3 className="mt-1.5 font-serif text-[clamp(1.375rem,2.6vw,1.875rem)] font-bold leading-snug text-[#1A1A1A]">
                {activeIdeology.detailHeadline}
              </h3>
              <p className="mt-2.5 text-[16px] leading-[1.65] text-[#52525B] sm:text-[17px]">
                {activeIdeology.detailParagraph}
              </p>
              <div className="mt-4 border-t border-[#E4E0D8] pt-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                  Proven Track Record
                </p>
                <p className="mt-1 text-[15px] font-medium leading-relaxed text-[#1A1A1A] sm:text-[16px]">
                  {activeIdeology.provenPrecedent}
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between border-t border-[#E4E0D8] pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                  2027 Kilifi Priority Action
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeIdeology.kilifiFocus.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#1A1A1A] sm:text-[16px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#D99B26]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <a
                  href={`${PAGE_TO_PATH.work}#${activeIdeology.targetFilter}`}
                  onClick={(e) =>
                    handleAnchorClick(e, 'work', {
                      pillarFilter: activeIdeology.targetFilter,
                    })
                  }
                  className="inline-flex min-h-[48px] items-center gap-2 bg-[#5C1319] px-5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#161618] whitespace-nowrap"
                >
                  <span>See Delivery Record</span>
                  <ArrowRight className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                </a>

                <a
                  href={`${PAGE_TO_PATH['kilifi-hub']}#hub-subcounty-explorer`}
                  onClick={(e) =>
                    handleAnchorClick(e, 'kilifi-hub', {
                      scrollToId: 'hub-subcounty-explorer',
                    })
                  }
                  className="group inline-flex min-h-[48px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319]"
                >
                  <span className={GOLD_UNDERLINE_LINK}>Explore 7 Sub-Counties</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
