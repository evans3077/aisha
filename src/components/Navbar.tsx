import { MouseEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import {
  POLICY_DELIVERY_DETAILS,
  PageId,
  WorkPillarFilter,
} from '../data/biographyData';
import { PAGE_TO_PATH } from '../config/platformConfig';
import { SOCIAL_LINKS } from '../config/socialLinks';
import { prefetchRoute } from '../App';
import { SocialIcon } from './SocialIcon';

interface NavbarProps {
  currentPage: PageId;
  forceVisible?: boolean;
  onNavigate: (
    page: PageId,
    options?: {
      pillarFilter?: WorkPillarFilter;
      chapterId?: string;
      scrollToId?: string;
    }
  ) => void;
  onOpenDonate?: () => void;
}

export function Navbar({
  currentPage,
  forceVisible = false,
  onNavigate,
  onOpenDonate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [workMenuOpen, setWorkMenuOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const navHiddenRef = useRef(false);
  const lastScrollYRef = useRef(0);
  const idleTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    let rafId = 0;

    const computeProgress = () => {
      rafId = 0;
      const bar = progressBarRef.current;
      if (!bar) return;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const next =
        docHeight <= 0
          ? 0
          : Math.max(0, Math.min(1, window.scrollY / docHeight));
      bar.style.transform = `scaleX(${next})`;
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

  // Always reveal navbar when changing pages
  useEffect(() => {
    navHiddenRef.current = false;
    setNavHidden(false);
    lastScrollYRef.current = typeof window !== 'undefined' ? Math.max(0, window.scrollY) : 0;
  }, [currentPage]);

  // Smart auto-hiding navbar: throttled via rAF and guards redundant state writes
  useEffect(() => {
    const keepVisible = forceVisible || mobileOpen || workMenuOpen;
    if (keepVisible) {
      if (navHiddenRef.current) {
        navHiddenRef.current = false;
        setNavHidden(false);
      }
      if (idleTimerRef.current) {
        window.clearTimeout(idleTimerRef.current);
        idleTimerRef.current = undefined;
      }
      return;
    }

    lastScrollYRef.current = Math.max(0, window.scrollY);
    let scrollRaf = 0;

    const processScroll = () => {
      scrollRaf = 0;
      const anyModalOpen = Boolean(document.querySelector('[aria-modal="true"]'));
      const currentY = Math.max(0, window.scrollY);
      const deltaY = currentY - lastScrollYRef.current;
      lastScrollYRef.current = currentY;

      let nextHidden = navHiddenRef.current;
      if (anyModalOpen || currentY < 80) {
        nextHidden = false;
      } else if (deltaY > 4) {
        nextHidden = true;
      } else if (deltaY < -2) {
        nextHidden = false;
      }

      if (nextHidden !== navHiddenRef.current) {
        navHiddenRef.current = nextHidden;
        setNavHidden(nextHidden);
      }

      if (idleTimerRef.current) {
        window.clearTimeout(idleTimerRef.current);
      }
      idleTimerRef.current = window.setTimeout(() => {
        if (navHiddenRef.current) {
          navHiddenRef.current = false;
          setNavHidden(false);
        }
        idleTimerRef.current = undefined;
      }, 650);
    };

    const handleNavScroll = () => {
      if (!scrollRaf) {
        scrollRaf = window.requestAnimationFrame(processScroll);
      }
    };

    window.addEventListener('scroll', handleNavScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleNavScroll);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      if (idleTimerRef.current) {
        window.clearTimeout(idleTimerRef.current);
        idleTimerRef.current = undefined;
      }
    };
  }, [forceVisible, mobileOpen, workMenuOpen]);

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
    navHiddenRef.current = false;
    setNavHidden(false);
    onNavigate(page, options);
  };

  const handleLinkClick = (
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
    handleNav(page, options);
  };

  const buildHref = (page: PageId, hashId?: string) => {
    const base = PAGE_TO_PATH[page];
    return hashId ? `${base}#${hashId}` : base;
  };

  const navLinkClass = (isActive: boolean) =>
    `relative min-h-[48px] inline-flex items-center text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319] ${
      isActive
        ? 'text-[#5C1319] font-semibold'
        : 'text-[#52525B] hover:text-[#1A1A1A]'
    }`;

  const isHeaderHidden = navHidden && !forceVisible && !mobileOpen && !workMenuOpen;

  useEffect(() => {
    document.documentElement.style.setProperty(
      '--subnav-top',
      isHeaderHidden ? '0px' : '61px'
    );
  }, [isHeaderHidden]);

  return (
    <>
      {/* Fixed-Position Top Window Scroll Progress Bar (#D99B26 Gold) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent"
      >
        <div
          ref={progressBarRef}
          style={{ transform: 'scaleX(0)' }}
          className="h-full w-full origin-left bg-[#D99B26] transition-transform duration-75 ease-out will-change-transform motion-reduce:transition-none"
        />
      </div>

      <header
        className={`sticky top-0 z-40 border-b border-[#E4E0D8] bg-[#FAF9F6]/95 backdrop-blur-md transition-[transform,opacity] duration-300 ease-out will-change-transform motion-reduce:transition-none ${
          isHeaderHidden
            ? '-translate-y-full opacity-0 pointer-events-none'
            : 'translate-y-0 opacity-100'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-1.5 sm:gap-6 sm:px-6 lg:gap-8 lg:px-8">
          {/* Left: Clean Typographic Wordmark */}
          <a
            href={buildHref('home')}
            onClick={(e) => handleLinkClick(e, 'home')}
            className="inline-flex min-h-[48px] items-center font-serif text-xs font-bold uppercase tracking-[0.11em] text-[#1A1A1A] transition-colors hover:text-[#5C1319] whitespace-nowrap shrink-0 sm:text-[15px] sm:tracking-[0.12em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
          >
            HON. AISHA JUMWA
          </a>

          {/* Center: Desktop 5-Page Navigation */}
          <nav
            aria-label="Primary page navigation"
            className="hidden lg:flex items-center gap-7"
          >
            <a
              href={buildHref('home')}
              aria-current={currentPage === 'home' ? 'page' : undefined}
              onClick={(e) => handleLinkClick(e, 'home')}
              className={navLinkClass(currentPage === 'home')}
            >
              <span>Home</span>
              {currentPage === 'home' && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#D99B26]" />
              )}
            </a>

            <a
              href={buildHref('biography')}
              aria-current={currentPage === 'biography' ? 'page' : undefined}
              onMouseEnter={() => prefetchRoute('biography')}
              onFocus={() => prefetchRoute('biography')}
              onClick={(e) => handleLinkClick(e, 'biography')}
              className={navLinkClass(currentPage === 'biography')}
            >
              <span>Biography</span>
              {currentPage === 'biography' && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#D99B26]" />
              )}
            </a>

            {/* Our Work with Desktop Hover Mega-Menu */}
            <div
              className="relative"
              onMouseEnter={() => {
                setWorkMenuOpen(true);
                prefetchRoute('work');
              }}
              onMouseLeave={() => setWorkMenuOpen(false)}
            >
              <a
                href={buildHref('work')}
                aria-expanded={workMenuOpen}
                aria-current={currentPage === 'work' ? 'page' : undefined}
                onFocus={() => prefetchRoute('work')}
                onClick={(e) => handleLinkClick(e, 'work', { pillarFilter: 'all' })}
                className={`gap-1 ${navLinkClass(currentPage === 'work')}`}
              >
                <span>Our Work</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    workMenuOpen ? 'rotate-180 text-[#7A1C24]' : ''
                  }`}
                  aria-hidden="true"
                />
                {currentPage === 'work' && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#D99B26]" />
                )}
              </a>

              {workMenuOpen && (
                <div className="absolute left-1/2 top-full z-50 w-[700px] -translate-x-1/2 pt-2">
                  <div className="border border-[#E4E0D8] bg-white p-6 shadow-xl">
                    <div className="mb-4 flex items-center justify-between border-b border-[#E4E0D8] pb-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                        Explore Delivery Pillars
                      </span>
                      <a
                        href={buildHref('work')}
                        onClick={(e) => handleLinkClick(e, 'work', { pillarFilter: 'all' })}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] hover:underline"
                      >
                        <span>View All Work</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>

                    <div className="grid grid-cols-3 divide-x divide-[#E4E0D8]">
                      {POLICY_DELIVERY_DETAILS.map((pillar, idx) => (
                        <a
                          key={pillar.id}
                          href={buildHref('work', pillar.id)}
                          onClick={(e) =>
                            handleLinkClick(e, 'work', { pillarFilter: pillar.id })
                          }
                          className={`group flex min-h-[48px] flex-col justify-between text-left transition-colors hover:bg-[#FAF9F6] ${
                            idx === 0 ? 'pr-5 py-2' : idx === 1 ? 'px-5 py-2' : 'pl-5 py-2'
                          }`}
                        >
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A1C24]">
                              {pillar.timeframe}
                            </p>
                            <p className="mt-1.5 font-serif text-base font-bold text-[#1A1A1A] group-hover:text-[#5C1319]">
                              {pillar.megaMenuTitle}
                            </p>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#52525B]">
                              {pillar.megaMenuSubtitle}
                            </p>
                          </div>
                          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C1319]">
                            <span className="inline-block after:content-[''] after:block after:h-[1.5px] after:bg-[#D99B26] after:scale-x-0 group-hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300">
                              Explore pillar
                            </span>
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <a
              href={buildHref('media')}
              aria-current={currentPage === 'media' ? 'page' : undefined}
              onMouseEnter={() => prefetchRoute('media')}
              onFocus={() => prefetchRoute('media')}
              onClick={(e) => handleLinkClick(e, 'media')}
              className={navLinkClass(currentPage === 'media')}
            >
              <span>Highlights &amp; Press</span>
              {currentPage === 'media' && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#D99B26]" />
              )}
            </a>

            <a
              href={buildHref('kilifi-hub')}
              aria-current={currentPage === 'kilifi-hub' ? 'page' : undefined}
              onMouseEnter={() => prefetchRoute('kilifi-hub')}
              onFocus={() => prefetchRoute('kilifi-hub')}
              onClick={(e) => handleLinkClick(e, 'kilifi-hub')}
              className={navLinkClass(currentPage === 'kilifi-hub')}
            >
              <span>Kilifi Hub</span>
              {currentPage === 'kilifi-hub' && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#D99B26]" />
              )}
            </a>
          </nav>

          {/* Right: Always-Accessible Join Movement CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0 sm:gap-3">
            <a
              href={buildHref('kilifi-hub', 'grassroots-network')}
              onClick={(e) =>
                handleLinkClick(e, 'kilifi-hub', { scrollToId: 'grassroots-network' })
              }
              className="hidden lg:inline-flex min-h-[48px] items-center justify-center bg-[#5C1319] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-[#161618] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
            >
              Join Movement
            </a>

            <a
              href={buildHref('kilifi-hub', 'grassroots-network')}
              onClick={(e) =>
                handleLinkClick(e, 'kilifi-hub', { scrollToId: 'grassroots-network' })
              }
              className="inline-flex min-h-[44px] items-center justify-center bg-[#5C1319] px-3 text-[11px] font-semibold uppercase tracking-[0.11em] text-white transition-colors duration-200 hover:bg-[#161618] whitespace-nowrap shrink-0 sm:min-h-[48px] sm:px-4 sm:text-xs lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
            >
              Join
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-label="Open navigation menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 border border-[#E4E0D8] bg-white px-3 text-[11px] font-semibold uppercase tracking-[0.11em] text-[#1A1A1A] transition-colors duration-150 hover:border-[#5C1319] hover:text-[#5C1319] whitespace-nowrap shrink-0 sm:min-h-[48px] sm:px-4 sm:text-xs lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
            >
              <span>Menu</span>
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Touch-Friendly Mobile Overlay Menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[60] flex h-dvh flex-col justify-between bg-[#FAF9F6] px-4 py-4 sm:px-6 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between border-b border-[#E4E0D8] pb-3">
            <span className="font-serif text-sm font-bold uppercase tracking-[0.12em] text-[#1A1A1A]">
              HON. AISHA JUMWA
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-12 w-12 items-center justify-center border border-[#E4E0D8] bg-white text-[#1A1A1A] hover:border-[#5C1319] hover:text-[#5C1319]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile page links"
            className="flex-1 overflow-y-auto py-2"
          >
            <div className="flex flex-col divide-y divide-[#E4E0D8]">
              {(
                [
                  { id: 'home', label: 'Home', tag: 'Overview & Track Record' },
                  { id: 'biography', label: 'Biography', tag: 'Takaungu to National Cabinet' },
                  { id: 'work', label: 'Our Work', tag: 'Huduma, Malindi 5-Ward & Women’s Capital' },
                  { id: 'media', label: 'Highlights & Press', tag: 'Keynotes, News & Press Kit' },
                  { id: 'kilifi-hub', label: 'Kilifi Hub', tag: '7 Sub-Counties, Bursaries & Desks' },
                ] as const
              ).map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <a
                    key={item.id}
                    href={buildHref(item.id)}
                    onClick={(e) =>
                      handleLinkClick(
                        e,
                        item.id,
                        item.id === 'work' ? { pillarFilter: 'all' } : undefined
                      )
                    }
                    className="flex min-h-[54px] w-full items-center justify-between py-3 text-left"
                  >
                    <div>
                      <p
                        className={`font-serif text-[21px] font-bold leading-snug ${
                          isActive ? 'text-[#5C1319]' : 'text-[#1A1A1A]'
                        }`}
                      >
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-xs font-medium tracking-wide text-[#7A1C24]">
                        {item.tag}
                      </p>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 ${isActive ? 'text-[#D99B26]' : 'text-[#52525B]'}`}
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>

            {/* Secondary Utility Quick Links */}
            <div className="mt-3 flex flex-wrap gap-2 border-t border-[#E4E0D8] pt-3">
              <a
                href={buildHref('media', 'media-press-kit')}
                onClick={(e) =>
                  handleLinkClick(e, 'media', { scrollToId: 'media-press-kit' })
                }
                className="inline-flex min-h-[44px] items-center border border-[#E4E0D8] bg-white px-3.5 text-xs font-semibold uppercase tracking-[0.11em] text-[#1A1A1A] hover:border-[#5C1319]"
              >
                Press Kit
              </a>
              <a
                href={buildHref('kilifi-hub', 'liaison-offices')}
                onClick={(e) =>
                  handleLinkClick(e, 'kilifi-hub', { scrollToId: 'liaison-offices' })
                }
                className="inline-flex min-h-[44px] items-center border border-[#E4E0D8] bg-white px-3.5 text-xs font-semibold uppercase tracking-[0.11em] text-[#1A1A1A] hover:border-[#5C1319]"
              >
                Constituent Desk
              </a>
              {onOpenDonate && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenDonate();
                  }}
                  className="inline-flex min-h-[44px] items-center border border-[#D99B26] bg-[#F3EFEA] px-3.5 text-xs font-semibold uppercase tracking-[0.11em] text-[#5C1319]"
                >
                  Support Movement
                </button>
              )}
            </div>
          </nav>

          {/* Follow Official Channels & Primary Thumb-Zone CTA */}
          <div className="space-y-4 border-t border-[#E4E0D8] pt-4 pb-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                Follow Official Channels
              </p>
              <div
                aria-label="Official social media channels"
                className="mt-2.5 flex flex-wrap items-center gap-2.5"
              >
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target={social.target}
                    rel={social.rel}
                    aria-label={social.ariaLabel}
                    title={`${social.platform} · ${social.handle}`}
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-full shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:ring-2 hover:ring-[#D99B26] hover:ring-offset-2 hover:ring-offset-[#FAF9F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319] ${social.brandSurfaceClass}`}
                  >
                    <SocialIcon platform={social.id} className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </div>

            <a
              href={buildHref('kilifi-hub', 'grassroots-network')}
              onClick={(e) =>
                handleLinkClick(e, 'kilifi-hub', { scrollToId: 'grassroots-network' })
              }
              className="flex min-h-[48px] w-full items-center justify-center bg-[#5C1319] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#161618]"
            >
              Join 2027 Movement
            </a>
          </div>
        </div>
      )}
    </>
  );
}
