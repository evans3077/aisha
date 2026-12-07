import { MouseEvent, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import {
  ARCHIVED_ARTICLES,
  HERO_MOSAIC_PHOTOS,
  HUMANIZING_MILESTONES,
  LEADERSHIP_NUMBERS,
  PERSONAL_LETTER,
  PageId,
  WORK_PILLARS,
  WorkPillarFilter,
} from '../data/biographyData';
import { PAGE_TO_PATH } from '../config/platformConfig';
import { EditorialImage } from '../components/EditorialImage';
import { GrassrootsSignupBanner } from '../components/GrassrootsSignupBanner';
import { ParallaxFrame, Reveal } from '../components/Reveal';
import { VisionIdeologiesSection } from '../components/VisionIdeologiesSection';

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
  const [letterExpanded, setLetterExpanded] = useState(false);
  const topHighlights = ARCHIVED_ARTICLES.slice(0, 3);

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
    <div>
      {/* 1. Deep Coastal Burgundy Hero: Dominant Join CTA + Balanced Landscape Framing */}
      <section className="flex items-center overflow-hidden bg-[#5C1319] py-10 text-[#FAF9F6] md:min-h-[min(74dvh,720px)] md:py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10 lg:gap-12">
            <div className="md:col-span-6">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#EAB34B] sm:text-xs">
                  KILIFI COUNTY · DAUGHTER OF TAKAUNGU
                </p>
              </div>

              <h1 className="mt-3.5 font-serif text-[clamp(1.9rem,4.5vw,3.4rem)] font-bold leading-[1.08] tracking-tight text-white text-balance sm:mt-4">
                Coastal Roots. Proven Delivery. A Stronger Kilifi.
              </h1>

              <p className="mt-4 max-w-xl text-[16px] leading-[1.62] text-[#FAF9F6]/90 sm:text-[18px] sm:leading-[1.65]">
                From Takaungu Ward Councillor at 22 to Malindi MP and Cabinet Secretary, Hon. Aisha
                Jumwa fights for mama mboga capital, girls’ education, and coastal roads that deliver
                in every ward.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <a
                  href="#home-grassroots"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('home-grassroots')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex min-h-[48px] w-full items-center justify-between gap-3 bg-[#D99B26] px-6 text-xs font-bold uppercase tracking-[0.14em] text-[#161618] shadow-md transition-colors duration-200 hover:bg-white sm:w-auto sm:justify-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26]"
                >
                  <span>Join 2027 Movement</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={PAGE_TO_PATH.work}
                  onClick={(e) => handleAnchorClick(e, 'work', { pillarFilter: 'all' })}
                  className="inline-flex min-h-[48px] w-full items-center justify-center border border-[#FAF9F6]/55 px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:border-[#D99B26] hover:text-[#EAB34B] sm:w-auto whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26]"
                >
                  Explore Track Record
                </a>
              </div>

              <p className="mt-5 border-t border-white/15 pt-4 text-xs font-medium tracking-wide text-[#FAF9F6]/80">
                Active grassroots network across all 7 Kilifi sub-counties &amp; 35 wards ·{' '}
                <a
                  href="#personal-message"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('personal-message')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="font-semibold text-[#EAB34B] underline underline-offset-4 hover:text-white"
                >
                  Read her personal message
                </a>
              </p>
            </div>

            {/* Right Column: Balanced Native-Landscape Editorial Mosaic */}
            <div className="md:col-span-6">
              {/* Compact Mobile Hero Photos */}
              <div className="md:hidden">
                <div className="overflow-hidden rounded-sm border border-[#D99B26]/55 bg-[#460D12] shadow-xl">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={HERO_MOSAIC_PHOTOS.primary.src}
                      alt={HERO_MOSAIC_PHOTOS.primary.alt}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      className="h-full w-full object-cover object-[center_18%]"
                    />
                  </div>
                </div>

                <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                  <div className="overflow-hidden rounded-sm border border-[#D99B26]/40 bg-[#460D12]">
                    <div className="aspect-[3/2] w-full overflow-hidden">
                      <img
                        src={HERO_MOSAIC_PHOTOS.secondaryTop.src}
                        alt={HERO_MOSAIC_PHOTOS.secondaryTop.alt}
                        referrerPolicy="no-referrer"
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover object-[center_18%]"
                      />
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-sm border border-[#D99B26]/40 bg-[#460D12]">
                    <div className="aspect-[3/2] w-full overflow-hidden">
                      <img
                        src={HERO_MOSAIC_PHOTOS.secondaryBottom.src}
                        alt={HERO_MOSAIC_PHOTOS.secondaryBottom.alt}
                        referrerPolicy="no-referrer"
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover object-[center_18%]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Tablet & Desktop Balanced 16:10 Over Dual 3:2 Parallax Mosaic */}
              <div className="hidden space-y-3.5 md:block">
                <ParallaxFrame range={10}>
                  <div className="group overflow-hidden rounded-sm border border-[#D99B26]/55 bg-[#460D12] shadow-2xl">
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={HERO_MOSAIC_PHOTOS.primary.src}
                        alt={HERO_MOSAIC_PHOTOS.primary.alt}
                        referrerPolicy="no-referrer"
                        loading="eager"
                        decoding="async"
                        fetchPriority="high"
                        className="h-full w-full object-cover object-[center_18%] transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                  </div>
                </ParallaxFrame>

                <div className="grid grid-cols-2 gap-3.5">
                  <ParallaxFrame range={-10}>
                    <div className="group overflow-hidden rounded-sm border border-[#D99B26]/40 bg-[#460D12] shadow-xl">
                      <div className="aspect-[3/2] w-full overflow-hidden">
                        <img
                          src={HERO_MOSAIC_PHOTOS.secondaryTop.src}
                          alt={HERO_MOSAIC_PHOTOS.secondaryTop.alt}
                          referrerPolicy="no-referrer"
                          loading="eager"
                          decoding="async"
                          className="h-full w-full object-cover object-[center_18%] transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </ParallaxFrame>

                  <ParallaxFrame range={12}>
                    <div className="group overflow-hidden rounded-sm border border-[#D99B26]/40 bg-[#460D12] shadow-xl">
                      <div className="aspect-[3/2] w-full overflow-hidden">
                        <img
                          src={HERO_MOSAIC_PHOTOS.secondaryBottom.src}
                          alt={HERO_MOSAIC_PHOTOS.secondaryBottom.alt}
                          referrerPolicy="no-referrer"
                          loading="eager"
                          decoding="async"
                          className="h-full w-full object-cover object-[center_18%] transition-transform duration-700 ease-out group-hover:scale-105"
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

      {/* 2. Instant-Render Credibility Stats Bar on Pure White (#FFFFFF) */}
      <section aria-label="Leadership by the Numbers" className="border-b border-[#E4E0D8] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-2 md:grid-cols-4">
            {LEADERSHIP_NUMBERS.map((item, idx) => {
              const borderClasses =
                idx === 0
                  ? 'border-b border-r border-[#E4E0D8] md:border-b-0'
                  : idx === 1
                  ? 'border-b border-[#E4E0D8] md:border-b-0 md:border-r'
                  : idx === 2
                  ? 'border-r border-[#E4E0D8]'
                  : '';

              return (
                <div
                  key={item.figure}
                  className={`px-3.5 py-5 sm:px-6 md:py-7 ${borderClasses}`}
                >
                  <dt className="font-serif text-[clamp(1.375rem,3vw,2.25rem)] font-bold leading-tight tracking-tight tabular-nums text-[#5C1319]">
                    {item.figure}
                  </dt>
                  <dd className="mt-1 text-xs font-medium leading-snug text-[#52525B] sm:text-sm">
                    {item.label}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      {/* 3. In Her Own Words — Personal Message with Sticky Left Rail & Progressive Disclosure */}
      <section
        id="personal-message"
        aria-label="In Her Own Words — A Personal Message"
        className="border-b border-[#E4E0D8] bg-[#FAF9F6] py-12 md:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Sticky Left Column: Candid Community Portrait + Highlighted Pull Quote */}
            <div className="lg:col-span-5 lg:sticky lg:top-20 self-start">
              <div className="group overflow-hidden rounded-sm border border-[#D99B26]/55 bg-[#F3EFEA] p-1.5">
                <EditorialImage
                  src={PERSONAL_LETTER.portrait.src}
                  alt={PERSONAL_LETTER.portrait.alt}
                  aspectClass="aspect-[16/9] lg:max-h-[34dvh]"
                  radiusClass="rounded-sm"
                  objectPositionClass="object-[center_18%]"
                  zoomOnHover
                  curtainReveal={false}
                />
              </div>

              <blockquote className="mt-4 border border-[#E4E0D8] border-t-2 border-t-[#D99B26] bg-[#F3EFEA] p-4 sm:p-5">
                <p className="font-serif text-[clamp(1.02rem,1.4vw,1.2rem)] italic leading-[1.46] text-[#5C1319]">
                  “{PERSONAL_LETTER.pullQuote}”
                </p>
                <footer className="mt-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                  Takaungu · Malindi · Kilifi County
                </footer>
              </blockquote>
            </div>

            {/* Right Column: First-Person Letter with Streamlined Read-More Toggle */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                  {PERSONAL_LETTER.eyebrow}
                </p>
              </div>

              <h2 className="mt-2.5 font-serif text-[clamp(1.75rem,3.6vw,2.5rem)] font-bold leading-[1.12] tracking-tight text-[#1A1A1A] text-balance">
                {PERSONAL_LETTER.headline}
              </h2>

              <div className="mt-5 space-y-4">
                <p className="editorial-dropcap text-[16px] leading-[1.7] text-[#1A1A1A] sm:text-[17px]">
                  {PERSONAL_LETTER.paragraphs[0]}
                </p>

                {letterExpanded ? (
                  PERSONAL_LETTER.paragraphs.slice(1).map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-[16px] leading-[1.7] text-[#1A1A1A] sm:text-[17px]"
                    >
                      {paragraph}
                    </p>
                  ))
                ) : (
                  <p className="text-[16px] leading-[1.7] text-[#52525B] sm:text-[17px]">
                    {PERSONAL_LETTER.paragraphs[1]}
                  </p>
                )}

                <div className="pt-1">
                  <button
                    type="button"
                    aria-expanded={letterExpanded}
                    onClick={() => setLetterExpanded((prev) => !prev)}
                    className="inline-flex min-h-[48px] items-center gap-2 border border-[#E4E0D8] bg-white px-5 text-xs font-semibold uppercase tracking-[0.13em] text-[#5C1319] transition-colors hover:border-[#5C1319] hover:bg-[#5C1319] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
                  >
                    <span>
                      {letterExpanded ? 'Show shorter message' : 'Read full personal message'}
                    </span>
                    {letterExpanded ? (
                      <ChevronUp className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {/* Calligraphic Signature Block */}
              <div className="mt-6 border-t border-[#E4E0D8] pt-5">
                <p className="font-serif text-[26px] italic font-semibold tracking-tight text-[#5C1319] sm:text-[30px]">
                  {PERSONAL_LETTER.signature}
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#52525B]">
                  <span aria-hidden="true" className="h-[1.5px] w-8 bg-[#D99B26]" />
                  <span>{PERSONAL_LETTER.signatureTitle}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. My Vision & Core Ideologies for Kilifi (Equal-Weight Interactive Pillars) */}
      <VisionIdeologiesSection onNavigate={onNavigate} />

      {/* 5. The Woman Behind the Leadership — 3 Visual Entry Cards into Biography */}
      <section
        aria-label="The Woman Behind the Leadership"
        className="border-b border-[#E4E0D8] bg-white py-12 md:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-6 flex flex-col gap-4 border-b border-[#E4E0D8] pb-5 md:mb-8 md:flex-row md:items-end md:justify-between md:pb-6">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                    Who She Is
                  </p>
                </div>
                <h2 className="mt-2.5 font-serif text-[clamp(1.75rem,3.5vw,2.375rem)] font-bold leading-[1.14] tracking-tight text-[#1A1A1A] text-balance">
                  The Woman Behind the Leadership
                </h2>
              </div>

              <a
                href={PAGE_TO_PATH.biography}
                onClick={(e) => handleAnchorClick(e, 'biography')}
                className="inline-flex min-h-[48px] items-center gap-2 self-start bg-[#5C1319] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#161618] md:self-auto whitespace-nowrap"
              >
                <span>Read Her Full Story</span>
                <ArrowRight className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {HUMANIZING_MILESTONES.map((milestone, idx) => (
              <Reveal key={milestone.title} delay={idx * 100}>
                <article className="group flex h-full flex-col justify-between border-b border-[#E4E0D8] pb-6 md:border-b-0 md:pb-0">
                  <div>
                    <a
                      href={PAGE_TO_PATH.biography}
                      onClick={(e) =>
                        handleAnchorClick(e, 'biography', {
                          chapterId: milestone.chapterId,
                        })
                      }
                      className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
                    >
                      <EditorialImage
                        src={milestone.image.src}
                        alt={milestone.image.alt}
                        aspectClass="aspect-[3/2]"
                        radiusClass="rounded-sm"
                        objectPositionClass="object-[center_18%]"
                        zoomOnHover
                      />
                    </a>

                    <div className="mt-4 flex items-center gap-2.5">
                      <span className="font-serif text-base font-bold tabular-nums text-[#8A5D0A]">
                        {milestone.index}
                      </span>
                      <span aria-hidden="true" className="text-[#52525B]">
                        ·
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.13em] text-[#7A1C24]">
                        {milestone.subtitle}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-serif text-[21px] font-bold leading-snug text-[#1A1A1A] sm:text-[22px]">
                      <a
                        href={PAGE_TO_PATH.biography}
                        onClick={(e) =>
                          handleAnchorClick(e, 'biography', {
                            chapterId: milestone.chapterId,
                          })
                        }
                        className="transition-colors group-hover:text-[#5C1319] hover:text-[#5C1319]"
                      >
                        {milestone.title}
                      </a>
                    </h3>

                    <p className="mt-2 text-[16px] leading-[1.62] text-[#52525B]">
                      {milestone.detail}
                    </p>
                  </div>

                  <div className="mt-4">
                    <a
                      href={PAGE_TO_PATH.biography}
                      onClick={(e) =>
                        handleAnchorClick(e, 'biography', {
                          chapterId: milestone.chapterId,
                        })
                      }
                      className="inline-flex min-h-[48px] items-center gap-2 text-sm font-semibold text-[#5C1319] transition-colors hover:text-[#1A1A1A]"
                    >
                      <span className={GOLD_UNDERLINE_LINK}>{milestone.readLabel}</span>
                      <ArrowRight
                        className="h-4 w-4 text-[#D99B26] transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Our Work & Impact — Hard Metrics + Prominent Pillar Links */}
      <section className="bg-[#FAF9F6] py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-6 flex flex-col gap-4 border-b border-[#E4E0D8] pb-5 md:mb-8 md:flex-row md:items-end md:justify-between md:pb-6">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                    Our Work &amp; Impact
                  </p>
                </div>
                <h2 className="mt-2.5 font-serif text-[clamp(1.65rem,3.2vw,2.25rem)] font-bold leading-[1.15] tracking-tight text-[#1A1A1A] text-balance">
                  Where Values Turn Into Measurable Results
                </h2>
              </div>

              <a
                href={PAGE_TO_PATH.work}
                onClick={(e) => handleAnchorClick(e, 'work', { pillarFilter: 'all' })}
                className="group inline-flex min-h-[48px] items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.14em] text-[#5C1319] md:self-auto"
              >
                <span className={GOLD_UNDERLINE_LINK}>Explore Full Impact Report</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {WORK_PILLARS.map((pillar, idx) => {
              const targetFilter = PILLAR_TO_FILTER[pillar.id] ?? 'all';
              const keyMetric = pillar.metrics[0];
              return (
                <Reveal key={pillar.id} delay={idx * 100}>
                  <article className="group flex h-full flex-col justify-between border border-[#E4E0D8] bg-white p-5 sm:p-6">
                    <div>
                      <a
                        href={`${PAGE_TO_PATH.work}#${targetFilter}`}
                        onClick={(e) =>
                          handleAnchorClick(e, 'work', { pillarFilter: targetFilter })
                        }
                        className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
                      >
                        <EditorialImage
                          src={pillar.image.src}
                          alt={pillar.image.alt}
                          aspectClass="aspect-[3/2]"
                          radiusClass="rounded-sm"
                          objectPositionClass="object-[center_18%]"
                          zoomOnHover
                        />
                      </a>

                      {keyMetric && (
                        <div className="mt-4 flex items-baseline justify-between gap-3 border-y border-[#E4E0D8] bg-[#FAF9F6] px-3.5 py-2.5">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#52525B]">
                            {keyMetric.label}
                          </span>
                          <span className="font-serif text-lg font-bold tabular-nums text-[#5C1319]">
                            {keyMetric.value}
                          </span>
                        </div>
                      )}

                      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                        {pillar.category} · <span className="tabular-nums">{pillar.timeframe}</span>
                      </p>

                      <h3 className="mt-1.5 font-serif text-[20px] font-bold leading-snug text-[#1A1A1A] sm:text-[21px]">
                        <a
                          href={`${PAGE_TO_PATH.work}#${targetFilter}`}
                          onClick={(e) =>
                            handleAnchorClick(e, 'work', { pillarFilter: targetFilter })
                          }
                          className="transition-colors group-hover:text-[#5C1319] hover:text-[#5C1319]"
                        >
                          {pillar.title}
                        </a>
                      </h3>

                      <p className="mt-2 text-[15px] leading-[1.62] text-[#52525B] sm:text-[16px]">
                        {pillar.summary}
                      </p>
                    </div>

                    <div className="mt-5 pt-2">
                      <a
                        href={`${PAGE_TO_PATH.work}#${targetFilter}`}
                        onClick={(e) =>
                          handleAnchorClick(e, 'work', { pillarFilter: targetFilter })
                        }
                        className="inline-flex min-h-[48px] w-full items-center justify-between gap-2 border border-[#5C1319] bg-white px-4 text-xs font-semibold uppercase tracking-[0.13em] text-[#5C1319] transition-colors hover:bg-[#5C1319] hover:text-white"
                      >
                        <span>View Pillar Record</span>
                        <ArrowRight className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Highlights & Press Strip on Warm Coastal Sand (#F3EFEA) */}
      <section className="border-t border-[#E4E0D8] bg-[#F3EFEA] py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-6 flex flex-col gap-4 border-b border-[#E4E0D8] pb-5 md:mb-8 md:flex-row md:items-end md:justify-between md:pb-6">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                    Latest Press
                  </p>
                </div>
                <h2 className="mt-2.5 font-serif text-[clamp(1.65rem,3.2vw,2.25rem)] font-bold leading-[1.15] tracking-tight text-[#1A1A1A] text-balance">
                  Keynote Remarks &amp; National Coverage
                </h2>
              </div>

              <a
                href={PAGE_TO_PATH.media}
                onClick={(e) => handleAnchorClick(e, 'media')}
                className="group inline-flex min-h-[48px] items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.14em] text-[#5C1319] md:self-auto"
              >
                <span className={GOLD_UNDERLINE_LINK}>Explore Highlights &amp; Press</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {topHighlights.map((article, idx) => (
              <Reveal key={article.id} delay={idx * 100}>
                <article className="group flex h-full flex-col justify-between border-b border-[#E4E0D8] pb-6 md:border-b-0 md:pb-0">
                  <div>
                    <a
                      href={PAGE_TO_PATH.media}
                      onClick={(e) => handleAnchorClick(e, 'media')}
                      className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
                    >
                      <EditorialImage
                        src={article.image.src}
                        alt={article.image.alt}
                        aspectClass="aspect-[3/2]"
                        radiusClass="rounded-sm"
                        objectPositionClass="object-[center_18%]"
                        zoomOnHover
                      />
                    </a>

                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                      {article.publication} · <span className="tabular-nums">{article.date}</span>
                    </p>

                    <h3 className="mt-1.5 font-serif text-[20px] font-bold leading-snug text-[#1A1A1A] sm:text-[21px]">
                      <a
                        href={PAGE_TO_PATH.media}
                        onClick={(e) => handleAnchorClick(e, 'media')}
                        className="transition-colors group-hover:text-[#5C1319] hover:text-[#5C1319]"
                      >
                        {article.headline}
                      </a>
                    </h3>

                    <p className="mt-2 text-[16px] leading-[1.62] text-[#52525B]">
                      {article.summary}
                    </p>
                  </div>

                  <div className="mt-3">
                    <a
                      href={PAGE_TO_PATH.media}
                      onClick={(e) => handleAnchorClick(e, 'media')}
                      className="inline-flex min-h-[48px] items-center gap-2 text-sm font-semibold text-[#5C1319] transition-colors hover:text-[#1A1A1A]"
                    >
                      <span className={GOLD_UNDERLINE_LINK}>Read dispatch</span>
                      <ArrowRight
                        className="h-4 w-4 text-[#D99B26] transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <GrassrootsSignupBanner sectionId="home-grassroots" />

      {/* Clean Static Monograph Continuation Band */}
      <section
        aria-label="Continue Reading Official Biography"
        className="border-t border-[#D99B26]/40 bg-[#5C1319] text-white"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EAB34B]">
              Continue Exploring · Official Monograph
            </p>
            <h2 className="mt-1 font-serif text-xl font-bold text-white sm:text-2xl">
              From Takaungu Councillor to National Cabinet Leadership
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={PAGE_TO_PATH.biography}
              onClick={(e) => handleAnchorClick(e, 'biography')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#D99B26] px-6 text-xs font-bold uppercase tracking-[0.14em] text-[#161618] transition-colors hover:bg-white whitespace-nowrap"
            >
              <span>Read Official Biography</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PAGE_TO_PATH.work}
              onClick={(e) => handleAnchorClick(e, 'work', { pillarFilter: 'all' })}
              className="inline-flex min-h-[48px] items-center justify-center border border-[#FAF9F6]/45 px-5 text-xs font-semibold uppercase tracking-[0.13em] text-white transition-colors hover:border-[#D99B26] hover:text-[#EAB34B] whitespace-nowrap"
            >
              View Impact Record
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
