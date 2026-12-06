import { ArrowRight } from 'lucide-react';
import { WORK_PILLARS } from '../data/biographyData';
import { EditorialImage } from './EditorialImage';

interface WorkImpactSectionProps {
  onSelectChapter: (chapterId: string) => void;
}

export function WorkImpactSection({ onSelectChapter }: WorkImpactSectionProps) {
  const handleReadBrief = (chapterId: string) => {
    onSelectChapter(chapterId);
    const el = document.getElementById('biography');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="our-work"
      className="border-b border-[#E4E0D8] bg-[#F3EFEA] py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E4E0D8] pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
              Our Work &amp; Impact
            </p>
            <h2 className="mt-2 font-serif text-[32px] font-bold leading-[1.18] tracking-tight text-[#1A1A1A] text-balance sm:text-[40px]">
              Proven Delivery Across Public Service, Kilifi &amp; Women’s Enterprise
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#52525B]">
            Three core pillars defined by extended citizen service hours, ward-level schools and
            roads, and collateral-free capital for families.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {WORK_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              id={pillar.id}
              className="flex flex-col justify-between rounded-[20px] border border-[#E4E0D8] bg-white p-8 shadow-xs transition-all duration-200 hover:border-[#7A1C24]/60 hover:shadow-md"
            >
              <div>
                <EditorialImage
                  src={pillar.image.src}
                  alt={pillar.image.alt}
                  aspectClass="aspect-[16/10]"
                  radiusClass="rounded-[14px]"
                  objectPositionClass="object-[center_20%]"
                />

                <div className="mt-6 flex items-center gap-2 text-xs font-medium text-[#52525B]">
                  <span className="font-semibold text-[#7A1C24]">{pillar.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{pillar.timeframe}</span>
                </div>

                <h3 className="mt-2.5 font-serif text-2xl font-bold leading-snug text-[#1A1A1A] text-balance">
                  {pillar.title}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.7] text-[#52525B]">
                  {pillar.summary}
                </p>
              </div>

              <div className="mt-7 border-t border-[#E4E0D8] pt-5">
                <dl className="grid grid-cols-2 gap-4">
                  {pillar.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt className="text-[11px] font-medium text-[#52525B]">
                        {metric.label}
                      </dt>
                      <dd className="mt-0.5 font-serif text-base font-bold tabular-nums text-[#1A1A1A]">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <button
                  type="button"
                  onClick={() => handleReadBrief(pillar.targetChapterId)}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7A1C24] transition-colors hover:text-[#1A1A1A]"
                >
                  <span>Read Impact Brief</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
