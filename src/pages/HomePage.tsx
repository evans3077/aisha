import { ArrowRight, Mic2 } from 'lucide-react';
import {
  FEATURED_SPEECHES,
  HERO_PORTRAIT,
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

const ANIMATED_UNDERLINE =
  "inline-block after:content-[''] after:block after:h-[1.5px] after:bg-[#7A1C24] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300";

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredSpeech = FEATURED_SPEECHES[0];

  return (
    <div>
      {/* 2-Column Split Hero */}
      <section className="bg-[#FAF9F6] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                KILIFI COUNTY · REPUBLIC OF KENYA
              </p>

              <h1 className="mt-4 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#1A1A1A] text-balance sm:text-5xl lg:text-[54px]">
                Coastal Roots. Proven Delivery. A Stronger Kilifi.
              </h1>

              <p className="mt-6 max-w-xl text-[17px] leading-[1.7] text-[#52525B] sm:text-lg">
                From Takaungu Ward Councillor to two-term national legislator and Cabinet Secretary,
                Hon. Aisha Jumwa Karisa Katana turns grassroots resolve into measurable public
                service. Across nearly three decades of leadership, she has delivered Huduma Centre
                reforms, Malindi school bursaries, women’s enterprise capital, and coastal road
                advocacy.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('work', { pillarFilter: 'all' })}
                  className="inline-flex items-center gap-2 rounded-full bg-[#7A1C24] px-7 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-[#5E141B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C24]"
                >
                  <span>See Her Track Record</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onNavigate('kilifi-hub', { scrollToId: 'grassroots-network' })
                  }
                  className="inline-flex items-center justify-center rounded-full border border-[#E4E0D8] bg-white px-7 py-3.5 text-sm font-semibold text-[#1A1A1A] transition-colors duration-150 hover:border-[#7A1C24] hover:text-[#7A1C24] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C24]"
                >
                  Join the Kilifi Network
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ParallaxFrame range={16}>
                <div className="group relative overflow-hidden rounded-3xl border-2 border-[#D99B26]/65 bg-[#F3EFEA] shadow-lg">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={HERO_PORTRAIT.src}
                      alt={HERO_PORTRAIT.alt}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      className="h-full w-full object-cover object-[center_20%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#161618]/75 via-[#161618]/25 to-transparent" />

                  <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
                    <div className="rounded-2xl border border-white/25 bg-[#161618]/75 px-5 py-3.5 text-white backdrop-blur-md shadow-md">
                      <p className="font-serif text-base font-semibold tracking-tight text-white">
                        Hon. Aisha Jumwa Karisa Katana
                      </p>
                      <p className="mt-0.5 text-xs font-medium tracking-wide text-[#FAF9F6]/90">
                        Former Cabinet Secretary · 2-Term Legislator · PSC Commissioner
                      </p>
                    </div>
                  </div>
                </div>
              </ParallaxFrame>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership by the Numbers 4-Column Proof Strip */}
      <section
        aria-label="Leadership by the Numbers"
        className="border-y border-[#E4E0D8] bg-white"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <dl className="grid grid-cols-1 divide-y divide-[#E4E0D8] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {LEADERSHIP_NUMBERS.map((item, idx) => (
              <Reveal key={item.figure} delay={idx * 80} className="px-2 py-7 sm:px-6 lg:py-9">
                <dt className="font-serif text-3xl font-bold tracking-tight tabular-nums text-[#7A1C24] sm:text-[34px]">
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

      {/* High-Level 3-Card Our Work & Impact Showcase */}
      <section className="border-b border-[#E4E0D8] bg-[#F3EFEA] py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#E4E0D8] pb-10 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                  Our Work &amp; Impact
                </p>
                <h2 className="mt-2 font-serif text-[32px] font-bold leading-[1.18] tracking-tight text-[#1A1A1A] text-balance sm:text-[40px]">
                  Proven Delivery Across Public Service, Kilifi &amp; Women’s Enterprise
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('work', { pillarFilter: 'all' })}
                className="inline-flex items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24] md:self-auto"
              >
                <span className={ANIMATED_UNDERLINE}>Explore Full Impact Report</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {WORK_PILLARS.map((pillar, idx) => {
              const targetFilter = PILLAR_TO_FILTER[pillar.id] ?? 'all';
              return (
                <Reveal key={pillar.id} delay={idx * 120} className="flex">
                  <article
                    onClick={() => onNavigate('work', { pillarFilter: targetFilter })}
                    className="group flex w-full cursor-pointer flex-col justify-between rounded-[20px] border border-[#E4E0D8] bg-white p-8 shadow-xs transition-all duration-200 hover:border-[#7A1C24] hover:shadow-md"
                  >
                    <div>
                      <EditorialImage
                        src={pillar.image.src}
                        alt={pillar.image.alt}
                        aspectClass="aspect-[16/10]"
                        radiusClass="rounded-[14px]"
                        objectPositionClass="object-[center_20%]"
                        zoomOnHover
                      />

                      <div className="mt-6 flex items-center gap-2 text-xs font-medium text-[#52525B]">
                        <span className="font-semibold text-[#7A1C24]">{pillar.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{pillar.timeframe}</span>
                      </div>

                      <h3 className="mt-2.5 font-serif text-2xl font-bold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#7A1C24]">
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

                      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7A1C24] transition-colors group-hover:text-[#1A1A1A]">
                        <span className="inline-block after:content-[''] after:block after:h-[1.5px] after:bg-[#7A1C24] after:scale-x-0 group-hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300">
                          Read Impact Brief
                        </span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured "In Her Own Words" Highlight Linking to Speeches & Press */}
      <section className="bg-[#FAF9F6] py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="group rounded-[24px] border border-[#E4E0D8] bg-white p-8 shadow-xs sm:p-12">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <EditorialImage
                    src={featuredSpeech.image.src}
                    alt={featuredSpeech.image.alt}
                    caption={featuredSpeech.image.caption}
                    aspectClass="aspect-[4/3]"
                    radiusClass="rounded-[16px]"
                    objectPositionClass="object-[center_20%]"
                    zoomOnHover
                  />
                </div>

                <div className="lg:col-span-7">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                    <Mic2 className="h-4 w-4" aria-hidden="true" />
                    <span>In Her Own Words · Speeches &amp; Press</span>
                  </div>

                  <blockquote className="mt-5 font-serif text-2xl italic leading-[1.45] text-[#1A1A1A] sm:text-3xl">
                    “{featuredSpeech.remarksExcerpt[0]}”
                  </blockquote>

                  <p className="mt-4 text-sm font-medium text-[#52525B]">
                    {featuredSpeech.title} · {featuredSpeech.venue} ({featuredSpeech.date})
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-6">
                    <button
                      type="button"
                      onClick={() => onNavigate('media')}
                      className="inline-flex items-center gap-2 rounded-full bg-[#7A1C24] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#5E141B]"
                    >
                      <span>Explore Speeches &amp; Press</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onNavigate('biography')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]"
                    >
                      <span className={ANIMATED_UNDERLINE}>Read Full Biography</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <GrassrootsSignupBanner sectionId="home-grassroots" />
    </div>
  );
}
