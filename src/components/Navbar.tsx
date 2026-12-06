import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import {
  BRAND_LOGO_PORTRAIT,
  POLICY_DELIVERY_DETAILS,
  PageId,
  WorkPillarFilter,
} from '../data/biographyData';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (
    page: PageId,
    options?: {
      pillarFilter?: WorkPillarFilter;
      chapterId?: string;
      scrollToId?: string;
    }
  ) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [workMenuOpen, setWorkMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const computeProgress = () => {
      rafId = 0;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const next = Math.max(0, Math.min(1, window.scrollY / docHeight));
      setScrollProgress(next);
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeProgress);
      }
    };

    computeProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [currentPage]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNav = (
    page: PageId,
    options?: {
      pillarFilter?: WorkPillarFilter;
      chapterId?: string;
      scrollToId?: string;
    }
  ) => {
    setMobileOpen(false);
    setWorkMenuOpen(false);
    onNavigate(page, options);
  };

  const navLinkClass = (isActive: boolean) =>
    `relative py-2 text-xs lg:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A1C24] ${
      isActive
        ? 'text-[#7A1C24] font-semibold'
        : 'text-[#52525B] hover:text-[#1A1A1A]'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E4E0D8] bg-[#FAF9F6]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 lg:gap-6 px-4 py-3 sm:px-6 lg:px-8">
          {/* Left: Brand Wordmark with Circular Portrait Crest */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="group flex items-center gap-2.5 lg:gap-3 text-left shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A1C24]"
          >
            <span
              aria-hidden="true"
              className="relative h-9 w-9 lg:h-10 lg:w-10 shrink-0 overflow-hidden rounded-full border-2 border-[#D99B26] bg-[#F3EFEA] shadow-xs ring-1 ring-[#7A1C24]/15 transition-transform duration-300 group-hover:scale-105"
            >
              <img
                src={BRAND_LOGO_PORTRAIT.src}
                alt=""
                className="h-full w-full object-cover object-[32%_20%] scale-[1.7] origin-[50%_18%]"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-[12px] lg:text-[15px] font-bold uppercase tracking-[0.1em] lg:tracking-[0.12em] text-[#1A1A1A] whitespace-nowrap">
                HON. AISHA JUMWA
              </span>
              <span className="mt-1 text-[9px] lg:text-[10px] font-semibold uppercase tracking-[0.16em] lg:tracking-[0.18em] text-[#52525B] whitespace-nowrap">
                KILIFI · KENYA
              </span>
            </span>
          </button>

          {/* Center: Interactive 5-Page Navigation */}
          <nav
            aria-label="Primary page navigation"
            className="hidden md:flex items-center gap-5 lg:gap-7"
          >
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={navLinkClass(currentPage === 'home')}
            >
              <span>Home</span>
              {currentPage === 'home' && (
                <span className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#D99B26]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleNav('biography')}
              className={navLinkClass(currentPage === 'biography')}
            >
              <span>Biography</span>
              {currentPage === 'biography' && (
                <span className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#D99B26]" />
              )}
            </button>

            {/* Our Work & Impact with Desktop Hover Mega-Menu */}
            <div
              className="relative"
              onMouseEnter={() => setWorkMenuOpen(true)}
              onMouseLeave={() => setWorkMenuOpen(false)}
            >
              <button
                type="button"
                aria-expanded={workMenuOpen}
                onClick={() => handleNav('work', { pillarFilter: 'all' })}
                className={`inline-flex items-center gap-1 ${navLinkClass(
                  currentPage === 'work'
                )}`}
              >
                <span>Our Work &amp; Impact</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    workMenuOpen ? 'rotate-180 text-[#7A1C24]' : ''
                  }`}
                  aria-hidden="true"
                />
                {currentPage === 'work' && (
                  <span className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#D99B26]" />
                )}
              </button>

              {workMenuOpen && (
                <div className="absolute left-1/2 top-full z-50 w-[680px] -translate-x-1/2 pt-3">
                  <div className="rounded-[20px] border border-[#E4E0D8] bg-white p-5 shadow-xl">
                    <div className="mb-3 flex items-center justify-between border-b border-[#E4E0D8] pb-2.5">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                        Explore Delivery Pillars
                      </span>
                      <button
                        type="button"
                        onClick={() => handleNav('work', { pillarFilter: 'all' })}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#7A1C24] hover:underline"
                      >
                        <span>View All Impact</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-3.5">
                      {POLICY_DELIVERY_DETAILS.map((pillar) => (
                        <button
                          key={pillar.id}
                          type="button"
                          onClick={() =>
                            handleNav('work', { pillarFilter: pillar.id })
                          }
                          className="group flex flex-col justify-between rounded-[14px] border border-[#E4E0D8] bg-[#FAF9F6] p-4 text-left transition-colors hover:border-[#7A1C24] hover:bg-white"
                        >
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7A1C24]">
                              {pillar.timeframe}
                            </p>
                            <p className="mt-1.5 font-serif text-sm font-bold text-[#1A1A1A] group-hover:text-[#7A1C24]">
                              {pillar.megaMenuTitle}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                              {pillar.megaMenuSubtitle}
                            </p>
                          </div>
                          <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#7A1C24]">
                            <span>Open Pillar</span>
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleNav('media')}
              className={navLinkClass(currentPage === 'media')}
            >
              <span>Speeches &amp; Press</span>
              {currentPage === 'media' && (
                <span className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#D99B26]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleNav('kilifi-hub')}
              className={navLinkClass(currentPage === 'kilifi-hub')}
            >
              <span>Kilifi Hub</span>
              {currentPage === 'kilifi-hub' && (
                <span className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#D99B26]" />
              )}
            </button>
          </nav>

          {/* Right: Join Movement CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                handleNav('kilifi-hub', { scrollToId: 'grassroots-network' })
              }
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#7A1C24] px-4 py-2.5 lg:px-5 text-xs font-semibold tracking-[0.06em] text-white transition-colors duration-150 hover:bg-[#5E141B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C24]"
            >
              Join Movement
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-label="Open navigation menu"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#E4E0D8] bg-white px-4 py-2 text-xs font-semibold text-[#1A1A1A] transition-colors duration-150 hover:border-[#7A1C24] hover:text-[#7A1C24] whitespace-nowrap shrink-0 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C24]"
            >
              <span>Menu</span>
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#E4E0D8]/40"
        >
          <div
            style={{ transform: `scaleX(${scrollProgress})` }}
            className="h-full w-full origin-left bg-[#D99B26] transition-transform duration-75"
          />
        </div>
      </header>

      {/* Mobile Slide-Over Drawer (Closed by Default) */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#161618]/50 backdrop-blur-[2px] md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-sm flex-col justify-between border-l border-[#E4E0D8] bg-[#FAF9F6] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="overflow-y-auto">
              <div className="flex items-center justify-between border-b border-[#E4E0D8] pb-4">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-[#D99B26] bg-[#F3EFEA]"
                  >
                    <img
                      src={BRAND_LOGO_PORTRAIT.src}
                      alt=""
                      className="h-full w-full object-cover object-[32%_20%] scale-[1.7] origin-[50%_18%]"
                    />
                  </span>
                  <span className="font-serif text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                    Hon. Aisha Jumwa
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E4E0D8] bg-white text-[#1A1A1A] hover:border-[#7A1C24] hover:text-[#7A1C24]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav
                aria-label="Mobile page links"
                className="mt-4 flex flex-col divide-y divide-[#E4E0D8]"
              >
                {(
                  [
                    { id: 'home', label: 'Home', desc: 'Executive Overview & Numbers' },
                    { id: 'biography', label: 'Biography', desc: 'Four Chapters from Takaungu to Cabinet' },
                    { id: 'work', label: 'Our Work & Impact', desc: 'Huduma, Malindi 5-Ward NG-CDF & WEF' },
                    { id: 'media', label: 'Speeches & Press', desc: 'Keynotes, Interviews & Newsroom' },
                    { id: 'kilifi-hub', label: 'Kilifi Hub', desc: 'Bursaries, Liaison Offices & 2027 Vision' },
                  ] as const
                ).map((item) => {
                  const isActive = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        handleNav(
                          item.id,
                          item.id === 'work' ? { pillarFilter: 'all' } : undefined
                        )
                      }
                      className="flex w-full items-center justify-between py-4 text-left"
                    >
                      <div>
                        <p
                          className={`font-serif text-lg font-bold ${
                            isActive ? 'text-[#7A1C24]' : 'text-[#1A1A1A]'
                          }`}
                        >
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-xs text-[#52525B]">{item.desc}</p>
                      </div>
                      {isActive && (
                        <span className="h-2.5 w-2.5 rounded-full bg-[#D99B26]" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </nav>

              <div className="mt-5 rounded-[14px] border border-[#E4E0D8] bg-[#F3EFEA] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A1C24]">
                  Work Pillars Quick-Jump
                </p>
                <div className="mt-2.5 flex flex-col gap-2">
                  {POLICY_DELIVERY_DETAILS.map((pillar) => (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => handleNav('work', { pillarFilter: pillar.id })}
                      className="flex items-center justify-between text-left text-xs font-medium text-[#1A1A1A] hover:text-[#7A1C24]"
                    >
                      <span>{pillar.megaMenuTitle}</span>
                      <ArrowRight className="h-3 w-3 text-[#7A1C24]" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[#E4E0D8] pt-5">
              <button
                type="button"
                onClick={() =>
                  handleNav('kilifi-hub', { scrollToId: 'grassroots-network' })
                }
                className="flex w-full items-center justify-center rounded-full bg-[#7A1C24] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#5E141B]"
              >
                Join Movement
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
