import { ArrowRight } from 'lucide-react';
import { HERO_PORTRAIT, LEADERSHIP_NUMBERS } from '../data/biographyData';

export function HeroSection() {
  return (
    <>
      <section id="top" className="bg-[#FAF9F6] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Persuasive Leadership Pitch & CTAs */}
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
                <a
                  href="#our-work"
                  className="inline-flex items-center gap-2 rounded-full bg-[#7A1C24] px-7 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-[#5E141B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C24]"
                >
                  <span>See Her Track Record</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#stay-connected"
                  className="inline-flex items-center justify-center rounded-full border border-[#E4E0D8] bg-white px-7 py-3.5 text-sm font-semibold text-[#1A1A1A] transition-colors duration-150 hover:border-[#7A1C24] hover:text-[#7A1C24] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C24]"
                >
                  Join the Kilifi Network
                </a>
              </div>
            </div>

            {/* Right Column: Framed Portrait & Glassmorphic Credential Card */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border-2 border-[#D99B26]/65 bg-[#F3EFEA] shadow-lg">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={HERO_PORTRAIT.src}
                    alt={HERO_PORTRAIT.alt}
                    referrerPolicy="no-referrer"
                    loading="eager"
                    className="h-full w-full object-cover object-[center_20%]"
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
            </div>
          </div>
        </div>
      </section>

      {/* Immediate Leadership by the Numbers Proof Strip */}
      <section
        aria-label="Leadership by the Numbers"
        className="border-y border-[#E4E0D8] bg-white"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <dl className="grid grid-cols-1 divide-y divide-[#E4E0D8] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {LEADERSHIP_NUMBERS.map((item) => (
              <div key={item.figure} className="px-2 py-7 sm:px-6 lg:py-9">
                <dt className="font-serif text-3xl font-bold tracking-tight tabular-nums text-[#7A1C24] sm:text-[34px]">
                  {item.figure}
                </dt>
                <dd className="mt-1.5 text-sm font-medium leading-snug text-[#52525B]">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
