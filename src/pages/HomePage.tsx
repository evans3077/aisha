import { ArrowRight } from 'lucide-react';
import {
  ARCHIVED_ARTICLES,
  HERO_MOSAIC_PHOTOS,
  LEADERSHIP_NUMBERS,
  PageId,
  WORK_PILLARS,
  WorkPillarFilter,
} from '../data/biographyData';
import { EditorialImage } from '../components/EditorialImage';
import { GrassrootsSignupBanner } from '../components/GrassrootsSignupBanner';
import { ParallaxFrame, Reveal } from '../components/Reveal';

interface HomePageProps {
  onNavigate: (
    page: PageId,
    options?: {
      pillarFilter?: WorkPillarFilter;
      chapterId?: string;
      scrollToId?: string;
    }
  ) => void;
}

const PILLAR_TO_FILTER: Record<string, WorkPillarFilter> = {
  'pillar-public-service': 'public-service',
  'pillar-kilifi-development': 'kilifi-ngcdf',
  'pillar-women-youth': 'women-youth',
};

const GOLD_UNDERLINE_LINK =
  "inline-block after:content-[''] after:block after:h-[2px] after:bg-[#D99B26] after:scale-x-0 group-hover:after:scale-x-100 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300";

export function HomePage({ onNavigate }: HomePageProps) {
  const topHighlights = ARCHIVED_ARTICLES.slice(0, 3);

  return (
    <div>
      {/* 1. Full-Bleed Deep Coastal Burgundy Hero with Staggered 3-Photo Parallax Mosaic */}
      <section className="flex min-h-[82vh] items-center overflow-hidden bg-[#5C1319] py-14 text-[#FAF9F6] sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-12 bg-[#D99B26]" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D99B26]">
                  KILIFI COUNTY · REPUBLIC OF KENYA
                </p>
              </div>

              <h1 className="mt-5 font-serif text-[clamp(2.125rem,5vw,3.625rem)] font-bold leading-[1.08] tracking-tight text-white text-balance">
                Coastal Roots. Proven Delivery. A Stronger Kilifi.
              </h1>

              <p className="mt-6 max-w-xl text-[17px] leading-[1.68] text-[#FAF9F6]/85 sm:text-[18px]">
                From Takaungu Ward Councillor to Cabinet Secretary and Parliamentary Service
                Commissioner, Hon. Aisha Jumwa Karisa Katana turns grassroots conviction into
                measurable public delivery. Across nearly three decades of service, she has driven
                Huduma Centre reforms, Malindi bursaries, women’s enterprise capital, and coastal
                road development.
              </p>

              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('work', { pillarFilter: 'all' })}
                  className="inline-flex min-h-[48px] w-full items-center justify-between gap-3 bg-[#D99B26] px-7 text-xs font-semibold uppercase tracking-[0.14em] text-[#161618] transition-colors duration-200 hover:bg-white sm:w-auto sm:justify-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26]"
                >
                  <span>Explore Her Track Record</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onNavigate('kilifi-hub', { scrollToId: 'grassroots-network' })
                  }
                  className="inline-flex min-h-[48px] w-full items-center justify-center border border-[#FAF9F6]/50 px-7 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:border-[#D99B26] hover:text-[#D99B26] sm:w-auto whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26]"
                >
                  Join 2027 Movement
                </button>
              </div>
            </div>

            {/* Asymmetric Staggered 3-Photo Parallax Mosaic */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-12 items-start gap-4 sm:gap-5">
                <div className="col-span-7 pt-4 sm:pt-10">
                  <ParallaxFrame range={16}>
                    <div className="group overflow-hidden rounded-sm border border-[#D99B26]/55 bg-[#460D12] shadow-2xl">
                      <div className="aspect-[3/4] w-full overflow-hidden">
                        <img
                          src={HERO_MOSAIC_PHOTOS.primary.src}
                          alt={HERO_MOSAIC_PHOTOS.primary.alt}
                          referrerPolicy="no-referrer"
                          loading="eager"
                          className="h-full w-full object-cover object-[44%_18%] transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </ParallaxFrame>
                </div>

                <div className="col-span-5 space-y-4 sm:space-y-5">
                  <ParallaxFrame range={-22}>
                    <div className="group overflow-hidden rounded-sm border border-[#D99B26]/40 bg-[#460D12] shadow-xl">
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <img
                          src={HERO_MOSAIC_PHOTOS.secondaryTop.src}
                          alt={HERO_MOSAIC_PHOTOS.secondaryTop.alt}
                          referrerPolicy="no-referrer"
                          loading="eager"
                          className="h-full w-full object-cover object-[center_20%] transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </ParallaxFrame>

                  <ParallaxFrame range={24}>
                    <div className="group overflow-hidden rounded-sm border border-[#D99B26]/40 bg-[#460D12] shadow-xl">
                      <div className="aspect-[4/5] w-full overflow-hidden">
                        <img
                          src={HERO_MOSAIC_PHOTOS.secondaryBottom.src}
                          alt={HERO_MOSAIC_PHOTOS.secondaryBottom.alt}
                          referrerPolicy="no-referrer"
                          loading="eager"
                          className="h-full w-full object-cover object-[center_20%] transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </ParallaxFrame>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4-Metric Proof Bar on Pure White (#FFFFFF) */}
      <section aria-label="Leadership by the Numbers" className="border-b border-[#E4E0D8] bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-1 divide-y divide-[#E4E0D8] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {LEADERSHIP_NUMBERS.map((item, idx) => (
              <Reveal key={item.figure} delay={idx * 120} className="py-7 sm:px-7 lg:py-10">
                <dt className="font-serif text-[clamp(1.875rem,3vw,2.375rem)] font-bold tracking-tight tabular-nums text-[#5C1319]">
                  {item.figure}
                </dt>
                <dd className="mt-1.5 text-sm font-medium leading-snug text-[#52525B]">
                  {item.label}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. Architectural 3-Column Our Work Grid on Warm Alabaster (#FAF9F6) */}
      <section className="bg-[#FAF9F6] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-5 border-b border-[#E4E0D8] pb-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                    Our Work &amp; Impact
                  </p>
                </div>
                <h2 className="mt-3 font-serif text-[clamp(1.75rem,3.5vw,2.625rem)] font-bold leading-[1.14] tracking-tight text-[#1A1A1A] text-balance">
                  Proven Delivery Across Public Service, Kilifi &amp; Women’s Capital
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('work', { pillarFilter: 'all' })}
                className="group inline-flex min-h-[48px] items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.14em] text-[#5C1319] md:self-auto"
              >
                <span className={GOLD_UNDERLINE_LINK}>Explore Full Impact Report</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
            {WORK_PILLARS.map((pillar, idx) => {
              const targetFilter = PILLAR_TO_FILTER[pillar.id] ?? 'all';
              return (
                <Reveal key={pillar.id} delay={idx * 120}>
                  <article className="group flex h-full flex-col justify-between border-b border-[#E4E0D8] pb-8 lg:border-b-0 lg:pb-0">
                    <div>
                      <div
                        className="cursor-pointer"
                        onClick={() => onNavigate('work', { pillarFilter: targetFilter })}
                      >
                        <EditorialImage
                          src={pillar.image.src}
                          alt={pillar.image.alt}
                          aspectClass="aspect-[4/3]"
                          radiusClass="rounded-sm"
                          objectPositionClass="object-[center_18%]"
                          zoomOnHover
                        />
                      </div>

                      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                        {pillar.category} · <span className="tabular-nums">{pillar.timeframe}</span>
                      </p>

                      <h3
                        onClick={() => onNavigate('work', { pillarFilter: targetFilter })}
                        className="mt-2.5 cursor-pointer font-serif text-[22px] font-bold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#5C1319] sm:text-[24px]"
                      >
                        {pillar.title}
                      </h3>

                      <p className="mt-3 text-[17px] leading-[1.65] text-[#52525B]">
                        {pillar.summary}
                      </p>
                    </div>

                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => onNavigate('work', { pillarFilter: targetFilter })}
                        className="inline-flex min-h-[48px] items-center gap-2 text-sm font-semibold text-[#5C1319] transition-colors hover:text-[#1A1A1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
                      >
                        <span className={GOLD_UNDERLINE_LINK}>Read more</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Architectural Highlights & Press Band on Warm Coastal Sand (#F3EFEA) */}
      <section className="border-t border-[#E4E0D8] bg-[#F3EFEA] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-5 border-b border-[#E4E0D8] pb-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                    Highlights &amp; Press
                  </p>
                </div>
                <h2 className="mt-3 font-serif text-[clamp(1.75rem,3.5vw,2.625rem)] font-bold leading-[1.14] tracking-tight text-[#1A1A1A] text-balance">
                  Keynote Remarks &amp; Verified National Coverage
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('media')}
                className="group inline-flex min-h-[48px] items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.14em] text-[#5C1319] md:self-auto"
              >
                <span className={GOLD_UNDERLINE_LINK}>Explore Highlights &amp; Press</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
            {topHighlights.map((article, idx) => (
              <Reveal key={article.id} delay={idx * 120}>
                <article className="group flex h-full flex-col justify-between border-b border-[#E4E0D8] pb-8 lg:border-b-0 lg:pb-0">
                  <div>
                    <div
                      className="cursor-pointer"
                      onClick={() => onNavigate('media')}
                    >
                      <EditorialImage
                        src={article.image.src}
                        alt={article.image.alt}
                        aspectClass="aspect-[4/3]"
                        radiusClass="rounded-sm"
                        objectPositionClass="object-[center_20%]"
                        zoomOnHover
                      />
                    </div>

                    <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                      {article.publication} · <span className="tabular-nums">{article.date}</span>
                    </p>

                    <h3
                      onClick={() => onNavigate('media')}
                      className="mt-2.5 cursor-pointer font-serif text-[22px] font-bold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#5C1319] sm:text-[24px]"
                    >
                      {article.headline}
                    </h3>

                    <p className="mt-3 text-[17px] leading-[1.65] text-[#52525B]">
                      {article.summary}
                    </p>
                  </div>

                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('media')}
                      className="inline-flex min-h-[48px] items-center gap-2 text-sm font-semibold text-[#5C1319] transition-colors hover:text-[#1A1A1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
                    >
                      <span className={GOLD_UNDERLINE_LINK}>Read more</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <GrassrootsSignupBanner sectionId="home-grassroots" />
    </div>
  );
}
