import { ArrowRight } from 'lucide-react';
import { PersonaPill, WORK_PILLARS } from '../data/biographyData';
import { EditorialImage } from './EditorialImage';

interface WorkImpactSectionProps {
  activePersona: PersonaPill['id'];
}

export function WorkImpactSection({ activePersona }: WorkImpactSectionProps) {
  const handleScrollToChapter = (chapterId: string) => {
    const el = document.getElementById(chapterId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="our-work"
      className="border-y border-[#E4E0D8] bg-[#F3EFEA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E4E0D8] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
              Our Work &amp; Impact
            </p>
            <h2 className="mt-2 font-serif text-[32px] font-bold leading-[1.18] tracking-tight text-[#1A1A1A] text-balance sm:text-[40px]">
              Delivering Citizen-First Reform, Infrastructure &amp; Economic Dignity
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#52525B]">
            Three decades of measurable public service across Huduma Kenya modernization, Malindi
            and Kilifi county infrastructure, and national women’s enterprise programs.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {WORK_PILLARS.map((pillar) => {
            const isHighlighted = pillar.personaId === activePersona;
            return (
              <article
                key={pillar.id}
                id={pillar.id}
                className={`flex flex-col justify-between rounded-[16px] bg-white p-6 transition-all duration-200 ${
                  isHighlighted
                    ? 'border border-[#7A1C24] shadow-md ring-1 ring-[#D99B26]/50'
                    : 'border border-[#E4E0D8] shadow-xs hover:border-[#7A1C24]/50'
                }`}
              >
                <div>
                  <EditorialImage
                    src={pillar.image.src}
                    alt={pillar.image.alt}
                    aspectClass="aspect-[4/3]"
                    radiusClass="rounded-[12px]"
                    objectPositionClass="object-[center_20%]"
                  />

                  <div className="mt-5 flex items-center gap-2 text-xs font-medium text-[#52525B]">
                    <span className="font-semibold text-[#7A1C24]">{pillar.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{pillar.timeframe}</span>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl font-bold leading-snug text-[#1A1A1A] text-balance">
                    {pillar.title}
                  </h3>

                  <p className="mt-3 text-[15px] leading-[1.7] text-[#52525B]">
                    {pillar.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E4E0D8] pt-5">
                  <dl className="grid grid-cols-3 gap-3">
                    {pillar.metrics.map((metric) => (
                      <div key={metric.label}>
                        <dt className="text-[11px] font-medium text-[#52525B]">
                          {metric.label}
                        </dt>
                        <dd className="mt-0.5 font-sans text-xs font-bold tabular-nums text-[#1A1A1A]">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <button
                    type="button"
                    onClick={() => handleScrollToChapter(pillar.targetChapterId)}
                    className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24] transition-colors hover:text-[#1A1A1A]"
                  >
                    <span>Explore Full Story</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
