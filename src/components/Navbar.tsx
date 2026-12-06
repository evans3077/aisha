import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import {
  POLICY_DELIVERY_DETAILS,
  PageId,
  WorkPillarFilter,
} from '../data/biographyData';
import { SOCIAL_LINKS } from '../config/socialLinks';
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
}

export function Navbar({ currentPage, forceVisible = false, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [workMenuOpen, setWorkMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [navHidden, setNavHidden] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const lastScrollYRef = useRef(0);
  const idleTimerRef = useRef<number | undefined>(undefined);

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

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(handleScroll);
      resizeObserver.observe(document.body);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      resizeObserver?.disconnect();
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

  // Detect any open modal/drawer anywhere in the app so the nav stays visible while dialogs are open
  useEffect(() => {
    const syncModalState = () => {
      setModalOpen(Boolean(document.querySelector('[aria-modal="true"]')));
    };

    syncModalState();

    if (typeof MutationObserver === 'undefined') return;
    const observer = new MutationObserver(syncModalState);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  // Always reveal navbar when changing pages
  useEffect(() => {
    setNavHidden(false);
    lastScrollYRef.current = typeof window !== 'undefined' ? Math.max(0, window.scrollY) : 0;
  }, [currentPage]);

  // Smart auto-hiding navbar: hides on scroll down > 80px, reveals on scroll up, < 80px, or 650ms idle stop
  useEffect(() => {
    const keepVisible = forceVisible || modalOpen || mobileOpen || workMenuOpen;
    if (keepVisible) {
      setNavHidden(false);
      if (idleTimerRef.current) {
        window.clearTimeout(idleTimerRef.current);
        idleTimerRef.current = undefined;
      }
      return;
    }

    lastScrollYRef.current = Math.max(0, window.scrollY);

    const handleNavScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const deltaY = currentY - lastScrollYRef.current;
      lastScrollYRef.current = currentY;

      if (idleTimerRef.current) {
        window.clearTimeout(idleTimerRef.current);
      }

      if (currentY < 80) {
        setNavHidden(false);
      } else if (deltaY > 4) {
        setNavHidden(true);
      } else if (deltaY < -2) {
        setNavHidden(false);
      }

      idleTimerRef.current = window.setTimeout(() => {
        setNavHidden(false);
        idleTimerRef.current = undefined;
      }, 650);
    };

    window.addEventListener('scroll', handleNavScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleNavScroll);
      if (idleTimerRef.current) {
        window.clearTimeout(idleTimerRef.current);
        idleTimerRef.current = undefined;
      }
    };
  }, [forceVisible, modalOpen, mobileOpen, workMenuOpen]);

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
    setNavHidden(false);
    onNavigate(page, options);
  };

  const navLinkClass = (isActive: boolean) =>
    `relative min-h-[48px] inline-flex items-center text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319] ${
      isActive
        ? 'text-[#5C1319] font-semibold'
        : 'text-[#52525B] hover:text-[#1A1A1A]'
    }`;

  const isHeaderHidden = navHidden && !forceVisible && !modalOpen && !mobileOpen && !workMenuOpen;

  return (
    <>
      {/* Fixed-Position Top Window Scroll Progress Bar (#D99B26 Gold) — Always Visible */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent"
      >
        <div
          style={{ transform: `scaleX(${scrollProgress})` }}
          className="h-full w-full origin-left bg-[#D99B26] transition-transform duration-75 ease-out will-change-transform motion-reduce:transition-none"
        />
      </div>

      <header
        className={`sticky top-0 z-40 border-b border-[#E4E0D8] bg-[#FAF9F6]/95 backdrop-blur-md transition-all duration-300 ease-out will-change-transform motion-reduce:transition-none ${
          isHeaderHidden
            ? '-translate-y-full opacity-0 pointer-events-none'
            : 'translate-y-0 opacity-100'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 sm:gap-6 sm:px-6 lg:gap-8 lg:px-8">
          {/* Left: Clean Typographic Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="inline-flex min-h-[48px] items-center font-serif text-sm font-bold uppercase tracking-[0.12em] text-[#1A1A1A] transition-colors hover:text-[#5C1319] whitespace-nowrap shrink-0 sm:text-[15px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
          >
            HON. AISHA JUMWA
          </button>

          {/* Center: Desktop 5-Page Navigation with Warm Gold Active Indicators */}
          <nav
            aria-label="Primary page navigation"
            className="hidden lg:flex items-center gap-7"
          >
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={navLinkClass(currentPage === 'home')}
            >
              <span>Home</span>
              {currentPage === 'home' && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#D99B26]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleNav('biography')}
              className={navLinkClass(currentPage === 'biography')}
            >
              <span>Biography</span>
              {currentPage === 'biography' && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#D99B26]" />
              )}
            </button>

            {/* Our Work with Desktop Hover Mega-Menu */}
            <div
              className="relative"
              onMouseEnter={() => setWorkMenuOpen(true)}
              onMouseLeave={() => setWorkMenuOpen(false)}
            >
              <button
                type="button"
                aria-expanded={workMenuOpen}
                onClick={() => handleNav('work', { pillarFilter: 'all' })}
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
              </button>

              {workMenuOpen && (
                <div className="absolute left-1/2 top-full z-50 w-[700px] -translate-x-1/2 pt-2">
                  <div className="border border-[#E4E0D8] bg-white p-6 shadow-xl">
                    <div className="mb-4 flex items-center justify-between border-b border-[#E4E0D8] pb-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                        Explore Delivery Pillars
                      </span>
                      <button
                        type="button"
                        onClick={() => handleNav('work', { pillarFilter: 'all' })}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] hover:underline"
                      >
                        <span>View All Work</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="grid grid-cols-3 divide-x divide-[#E4E0D8]">
                      {POLICY_DELIVERY_DETAILS.map((pillar, idx) => (
                        <button
                          key={pillar.id}
                          type="button"
                          onClick={() =>
                            handleNav('work', { pillarFilter: pillar.id })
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
              <span>Highlights &amp; Press</span>
              {currentPage === 'media' && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#D99B26]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleNav('kilifi-hub')}
              className={navLinkClass(currentPage === 'kilifi-hub')}
            >
              <span>Kilifi Hub</span>
              {currentPage === 'kilifi-hub' && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#D99B26]" />
              )}
            </button>
          </nav>

          {/* Right: Single Primary Action + 48px Touch-Friendly Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                handleNav('kilifi-hub', { scrollToId: 'grassroots-network' })
              }
              className="hidden lg:inline-flex min-h-[48px] items-center justify-center bg-[#5C1319] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-[#161618] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
            >
              Join Movement
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-label="Open navigation menu"
              className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center gap-2 border border-[#E4E0D8] bg-white px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1A1A] transition-colors duration-150 hover:border-[#5C1319] hover:text-[#5C1319] whitespace-nowrap shrink-0 lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
            >
              <span>Menu</span>
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

      </header>

      {/* Full-Screen Touch-Friendly Mobile Overlay Menu (Closed by Default) */}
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
                  { id: 'media', label: 'Highlights & Press', tag: 'Keynotes & Dispatches' },
                  { id: 'kilifi-hub', label: 'Kilifi Hub', tag: 'Bursaries & Liaison Offices' },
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
                    className="flex min-h-[54px] w-full items-center justify-between py-3 text-left"
                  >
                    <div>
                      <p
                        className={`font-serif text-[22px] font-bold leading-snug ${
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
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Follow Official Channels & Natural Thumb Zone Primary CTA */}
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
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-full shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:ring-2 hover:ring-[#D99B26] hover:ring-offset-2 hover:ring-offset-[#FAF9F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319] ${social.brandSurfaceClass}`}
                  >
                    <SocialIcon platform={social.id} className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                handleNav('kilifi-hub', { scrollToId: 'grassroots-network' })
              }
              className="flex min-h-[48px] w-full items-center justify-center bg-[#5C1319] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#161618]"
            >
              Join 2027 Movement
            </button>
          </div>
        </div>
      )}
    </>
  );
}
