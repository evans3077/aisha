import { ArrowDown } from 'lucide-react';
import {
  HERO_MISSION_STATEMENT,
  HERO_PORTRAIT,
  PERSONA_PILLS,
  PersonaPill,
} from '../data/biographyData';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  activePersona: PersonaPill['id'];
  onSelectPersona: (pill: PersonaPill) => void;
}

export function HeroSection({ activePersona, onSelectPersona }: HeroSectionProps) {
  const currentPill =
    PERSONA_PILLS.find((p) => p.id === activePersona) ?? PERSONA_PILLS[0];

  const handleJumpToChapter = () => {
    const el = document.getElementById(currentPill.targetChapterId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="top" className="bg-[#FAF9F6] pt-6 pb-16 sm:pt-10 sm:pb-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mb-6 flex flex-col items-center text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
            Kilifi County &amp; Republic of Kenya
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#1A1A1A] text-balance sm:text-5xl">
            Hon. Aisha Jumwa Karisa Katana
          </h1>
        </div>

        <EditorialImage
          src={HERO_PORTRAIT.src}
          alt={HERO_PORTRAIT.alt}
          caption={HERO_PORTRAIT.caption}
          aspectClass="aspect-[3/2] lg:aspect-[16/9]"
          radiusClass="rounded-[24px]"
          objectPositionClass="object-[center_20%]"
          captionAlign="center"
          priority
        />

        <div className="mx-auto mt-10 max-w-[880px] text-center sm:mt-12">
          <p className="font-serif text-[20px] italic leading-[1.4] text-[#1A1A1A] sm:text-[26px] lg:text-[31px]">
            {HERO_MISSION_STATEMENT}
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center">
          <div
            role="tablist"
            aria-label="Leadership identity focus"
            className="flex flex-wrap items-center justify-center gap-3"
          >
            {PERSONA_PILLS.map((pill) => {
              const isActive = pill.id === activePersona;
              return (
                <button
                  key={pill.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectPersona(pill)}
                  className={`relative rounded-full px-5 py-2.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C24] ${
                    isActive
                      ? 'bg-[#7A1C24] text-white shadow-sm ring-2 ring-[#D99B26]/60'
                      : 'border border-[#E4E0D8] bg-white text-[#1A1A1A] hover:border-[#7A1C24] hover:text-[#7A1C24]'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-col items-center gap-3 text-center">
            <p className="max-w-2xl text-sm text-[#52525B]">{currentPill.tagline}</p>
            <button
              type="button"
              onClick={handleJumpToChapter}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24] underline decoration-[#D99B26] decoration-2 underline-offset-4 transition-colors hover:text-[#1A1A1A]"
            >
              <span>Read Her Full Story</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
