import { MouseEvent, Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ArrowUp, FolderTree, HeartHandshake } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { PageId, WorkPillarFilter } from './data/biographyData';
import { HomePage } from './pages/HomePage';
import { SOCIAL_LINKS } from './config/socialLinks';
import { SocialIcon } from './components/SocialIcon';
import {
  PAGE_SEO_META,
  PAGE_TO_PATH,
  SITE_ORIGIN,
  parseRouteSelectionFromUrl,
} from './config/platformConfig';

const PAGE_IMPORTERS: Record<Exclude<PageId, 'home'>, () => Promise<unknown>> = {
  biography: () => import('./pages/BiographyPage'),
  work: () => import('./pages/WorkImpactPage'),
  media: () => import('./pages/SpeechesPressPage'),
  'kilifi-hub': () => import('./pages/KilifiHubPage'),
};

export function prefetchRoute(page: PageId): void {
  if (page !== 'home') {
    PAGE_IMPORTERS[page]?.().catch(() => {});
  }
}

const BiographyPage = lazy(() =>
  import('./pages/BiographyPage').then((m) => ({ default: m.BiographyPage }))
);
const WorkImpactPage = lazy(() =>
  import('./pages/WorkImpactPage').then((m) => ({ default: m.WorkImpactPage }))
);
const SpeechesPressPage = lazy(() =>
  import('./pages/SpeechesPressPage').then((m) => ({ default: m.SpeechesPressPage }))
);
const KilifiHubPage = lazy(() =>
  import('./pages/KilifiHubPage').then((m) => ({ default: m.KilifiHubPage }))
);
const RepositoryModal = lazy(() =>
  import('./components/RepositoryModal').then((m) => ({ default: m.RepositoryModal }))
);
const DonateReadinessModal = lazy(() =>
  import('./components/DonateReadinessModal').then((m) => ({ default: m.DonateReadinessModal }))
);

function RouteLoadingSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading page content" className="bg-[#FAF9F6]">
      <div className="border-b border-[#E4E0D8] bg-[#F3EFEA] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-3 w-36 bg-[#E4E0D8]" />
          <div className="mt-4 h-9 w-2/3 max-w-xl bg-[#DDD7CD]" />
          <div className="mt-3 h-4 w-full max-w-2xl bg-[#E4E0D8]" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="h-44 border border-[#E4E0D8] bg-white" />
          <div className="h-44 border border-[#E4E0D8] bg-white" />
          <div className="h-44 border border-[#E4E0D8] bg-white" />
        </div>
      </div>
    </div>
  );
}

export function App() {
  const initialRoute =
    typeof window !== 'undefined'
      ? parseRouteSelectionFromUrl(
          window.location.pathname,
          window.location.search,
          window.location.hash
        )
      : { page: 'home' as PageId };

  const [currentPage, setCurrentPage] = useState<PageId>(initialRoute.page);
  const [pillarFilter, setPillarFilter] = useState<WorkPillarFilter>(
    initialRoute.pillarFilter ?? 'all'
  );
  const [activeChapterId, setActiveChapterId] = useState<string>(
    initialRoute.chapterId ?? 'chapter-takaungu-roots'
  );
  const [dossierModalOpen, setDossierModalOpen] = useState(false);
  const [donateModalOpen, setDonateModalOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const hasMountedMetaRef = useRef(false);

  // Sync page title, canonical URL, Open Graph, Twitter meta, & Schema.org JSON-LD cleanly across routes
  useEffect(() => {
    const meta = PAGE_SEO_META[currentPage];
    const canonicalUrl = `${SITE_ORIGIN}${PAGE_TO_PATH[currentPage]}`;
    document.title = meta.title;

    const updateMetaTag = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl);
    }

    updateMetaTag('meta[name="description"]', meta.description);
    updateMetaTag('meta[property="og:url"]', canonicalUrl);
    updateMetaTag('meta[property="og:title"]', meta.title);
    updateMetaTag('meta[property="og:description"]', meta.description);
    updateMetaTag('meta[name="twitter:title"]', meta.title);
    updateMetaTag('meta[name="twitter:description"]', meta.description);

    // Initial mount already has prerendered JSON-LD embedded in HTML; lazy-load generator on route/filter updates
    if (!hasMountedMetaRef.current) {
      hasMountedMetaRef.current = true;
      if (!initialRoute.chapterId && !initialRoute.pillarFilter) {
        return;
      }
    }

    let cancelled = false;
    import('./config/seoSchemas').then(({ buildRouteJsonLdGraph }) => {
      if (cancelled) return;
      const ldScript = document.getElementById('structured-data-ldjson');
      if (ldScript) {
        const graph = buildRouteJsonLdGraph(currentPage, {
          activeChapterId,
          pillarFilter,
        });
        ldScript.textContent = JSON.stringify(graph);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [currentPage, activeChapterId, pillarFilter]);

  // Honor URL hash sections (e.g. /speeches-press#media-press-kit or /kilifi-hub#liaison-offices) on mount
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    const onPopState = () => {
      const parsed = parseRouteSelectionFromUrl(
        window.location.pathname,
        window.location.search,
        window.location.hash
      );
      setCurrentPage(parsed.page);
      if (parsed.pillarFilter) {
        setPillarFilter(parsed.pillarFilter);
      } else if (parsed.page === 'work') {
        setPillarFilter('all');
      }
      if (parsed.chapterId) {
        setActiveChapterId(parsed.chapterId);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('popstate', onPopState);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  const handleSelectChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    if (typeof window !== 'undefined' && currentPage === 'biography') {
      const nextUrl = `${PAGE_TO_PATH.biography}?chapter=${encodeURIComponent(chapterId)}`;
      if (window.location.pathname + window.location.search !== nextUrl) {
        window.history.replaceState({ page: 'biography', chapterId }, '', nextUrl);
      }
    }
  };

  const handleSelectPillarFilter = (nextFilter: WorkPillarFilter) => {
    setPillarFilter(nextFilter);
    if (typeof window !== 'undefined' && currentPage === 'work') {
      const nextUrl =
        nextFilter === 'all'
          ? PAGE_TO_PATH.work
          : `${PAGE_TO_PATH.work}?pillar=${encodeURIComponent(nextFilter)}`;
      if (window.location.pathname + window.location.search !== nextUrl) {
        window.history.replaceState({ page: 'work', pillarFilter: nextFilter }, '', nextUrl);
      }
    }
  };

  const handleNavigate = (
    page: PageId,
    options?: {
      pillarFilter?: WorkPillarFilter;
      chapterId?: string;
      scrollToId?: string;
    }
  ) => {
    setCurrentPage(page);

    let nextPillar = pillarFilter;
    if (options?.pillarFilter) {
      nextPillar = options.pillarFilter;
      setPillarFilter(options.pillarFilter);
    } else if (page === 'work') {
      nextPillar = 'all';
      setPillarFilter('all');
    }

    if (options?.chapterId) {
      setActiveChapterId(options.chapterId);
    }

    const basePath = PAGE_TO_PATH[page];
    let queryString = '';
    if (page === 'biography' && options?.chapterId) {
      queryString = `?chapter=${encodeURIComponent(options.chapterId)}`;
    } else if (page === 'work' && nextPillar !== 'all') {
      queryString = `?pillar=${encodeURIComponent(nextPillar)}`;
    }

    const nextUrl = options?.scrollToId
      ? `${basePath}${queryString}#${options.scrollToId}`
      : `${basePath}${queryString}`;
    if (window.location.pathname + window.location.search + window.location.hash !== nextUrl) {
      window.history.pushState({ page }, '', nextUrl);
    }

    if (options?.scrollToId) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      window.setTimeout(() => {
        const target = document.getElementById(options.scrollToId as string);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 90);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleFooterLinkClick = (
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
    handleNavigate(page, options);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip bg-[#FAF9F6] text-[#1A1A1A]">
      <Navbar
        currentPage={currentPage}
        forceVisible={dossierModalOpen || donateModalOpen}
        onNavigate={handleNavigate}
        onOpenDonate={() => setDonateModalOpen(true)}
      />

      <main className="flex-1">
        <div key={currentPage}>
          <Suspense fallback={<RouteLoadingSkeleton />}>
            {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}

            {currentPage === 'biography' && (
              <BiographyPage
                activeChapterId={activeChapterId}
                onSelectChapter={handleSelectChapter}
                onNavigate={handleNavigate}
              />
            )}

            {currentPage === 'work' && (
              <WorkImpactPage
                pillarFilter={pillarFilter}
                onSelectFilter={handleSelectPillarFilter}
                onNavigate={handleNavigate}
              />
            )}

            {currentPage === 'media' && (
              <SpeechesPressPage onNavigate={handleNavigate} />
            )}

            {currentPage === 'kilifi-hub' && (
              <KilifiHubPage
                onNavigate={handleNavigate}
                onOpenDonate={() => setDonateModalOpen(true)}
              />
            )}
          </Suspense>
        </div>
      </main>

      <footer className="border-t border-white/10 bg-[#161618] text-[#FAF9F6]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
          <div className="grid grid-cols-1 gap-8 border-b border-white/15 pb-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-serif text-sm font-bold uppercase tracking-[0.14em] text-white">
                  HON. AISHA JUMWA
                </span>
                <span aria-hidden="true" className="h-4 w-[1.5px] bg-[#D99B26]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D99B26]">
                  OFFICE &amp; KILIFI HUB
                </span>
              </div>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#FAF9F6]/85">
                Daughter of Takaungu. Official leadership platform for citizen-first public
                service, girls’ education, women’s enterprise, and Kilifi County development ahead
                of 2027.
              </p>

              <p className="mt-3 text-xs leading-relaxed text-[#FAF9F6]/70">
                Malindi Liaison Office (Civic Rd, P.O. Box 420–80200) · Kilifi Coordinating Office
                (Mombasa–Malindi Hwy, P.O. Box 118–80108)
              </p>

              <div
                aria-label="Official social media channels"
                className="mt-5 flex flex-wrap items-center gap-2.5"
              >
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target={social.target}
                    rel={social.rel}
                    aria-label={social.ariaLabel}
                    title={`${social.platform} · ${social.handle}`}
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-full shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:ring-2 hover:ring-[#D99B26] hover:ring-offset-2 hover:ring-offset-[#161618] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26] ${social.brandSurfaceClass}`}
                  >
                    <SocialIcon platform={social.id} className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8 md:col-span-8">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D99B26]">
                  Platform
                </h3>
                <ul className="mt-3 space-y-1 text-sm text-[#FAF9F6]/85">
                  <li>
                    <a
                      href={PAGE_TO_PATH.home}
                      onClick={(e) => handleFooterLinkClick(e, 'home')}
                      className="inline-flex min-h-[44px] items-center hover:text-white hover:underline"
                    >
                      Home
                    </a>
                  </li>
                  <li>
                    <a
                      href={PAGE_TO_PATH.biography}
                      onClick={(e) => handleFooterLinkClick(e, 'biography')}
                      className="inline-flex min-h-[44px] items-center hover:text-white hover:underline"
                    >
                      Biography
                    </a>
                  </li>
                  <li>
                    <a
                      href={PAGE_TO_PATH.work}
                      onClick={(e) =>
                        handleFooterLinkClick(e, 'work', { pillarFilter: 'all' })
                      }
                      className="inline-flex min-h-[44px] items-center hover:text-white hover:underline"
                    >
                      Our Work
                    </a>
                  </li>
                  <li>
                    <a
                      href={PAGE_TO_PATH.media}
                      onClick={(e) => handleFooterLinkClick(e, 'media')}
                      className="inline-flex min-h-[44px] items-center hover:text-white hover:underline"
                    >
                      Highlights &amp; Press
                    </a>
                  </li>
                  <li>
                    <a
                      href={PAGE_TO_PATH['kilifi-hub']}
                      onClick={(e) => handleFooterLinkClick(e, 'kilifi-hub')}
                      className="inline-flex min-h-[44px] items-center hover:text-white hover:underline"
                    >
                      Kilifi Hub
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D99B26]">
                  Biography
                </h3>
                <ul className="mt-3 space-y-1 text-sm text-[#FAF9F6]/85">
                  <li>
                    <a
                      href={PAGE_TO_PATH.biography}
                      onClick={(e) =>
                        handleFooterLinkClick(e, 'biography', {
                          chapterId: 'chapter-takaungu-roots',
                        })
                      }
                      className="inline-flex min-h-[44px] items-center hover:text-white hover:underline"
                    >
                      Takaungu Origins
                    </a>
                  </li>
                  <li>
                    <a
                      href={PAGE_TO_PATH.biography}
                      onClick={(e) =>
                        handleFooterLinkClick(e, 'biography', {
                          chapterId: 'chapter-kilifi-mandate',
                        })
                      }
                      className="inline-flex min-h-[44px] items-center hover:text-white hover:underline"
                    >
                      Kilifi &amp; Parliament
                    </a>
                  </li>
                  <li>
                    <a
                      href={PAGE_TO_PATH.biography}
                      onClick={(e) =>
                        handleFooterLinkClick(e, 'biography', {
                          chapterId: 'chapter-public-service',
                        })
                      }
                      className="inline-flex min-h-[44px] items-center hover:text-white hover:underline"
                    >
                      Cabinet &amp; Huduma
                    </a>
                  </li>
                  <li>
                    <a
                      href={`${PAGE_TO_PATH.media}#media-press-kit`}
                      onClick={(e) =>
                        handleFooterLinkClick(e, 'media', {
                          scrollToId: 'media-press-kit',
                        })
                      }
                      className="inline-flex min-h-[44px] items-center hover:text-white hover:underline"
                    >
                      Official Press Kit
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D99B26]">
                  Delivery Record
                </h3>
                <ul className="mt-3 space-y-1 text-sm text-[#FAF9F6]/85">
                  <li>
                    <a
                      href={`${PAGE_TO_PATH.work}#public-service`}
                      onClick={(e) =>
                        handleFooterLinkClick(e, 'work', {
                          pillarFilter: 'public-service',
                        })
                      }
                      className="inline-flex min-h-[44px] items-center hover:text-white hover:underline"
                    >
                      Huduma Reform
                    </a>
                  </li>
                  <li>
                    <a
                      href={`${PAGE_TO_PATH.work}#kilifi-ngcdf`}
                      onClick={(e) =>
                        handleFooterLinkClick(e, 'work', {
                          pillarFilter: 'kilifi-ngcdf',
                        })
                      }
                      className="inline-flex min-h-[44px] items-center hover:text-white hover:underline"
                    >
                      Malindi NG-CDF
                    </a>
                  </li>
                  <li>
                    <a
                      href={`${PAGE_TO_PATH.work}#women-youth`}
                      onClick={(e) =>
                        handleFooterLinkClick(e, 'work', {
                          pillarFilter: 'women-youth',
                        })
                      }
                      className="inline-flex min-h-[44px] items-center hover:text-white hover:underline"
                    >
                      Tuinuke &amp; IGAD
                    </a>
                  </li>
                  <li>
                    <a
                      href={`${PAGE_TO_PATH['kilifi-hub']}#hub-subcounty-explorer`}
                      onClick={(e) =>
                        handleFooterLinkClick(e, 'kilifi-hub', {
                          scrollToId: 'hub-subcounty-explorer',
                        })
                      }
                      className="inline-flex min-h-[44px] items-center hover:text-white hover:underline"
                    >
                      7 Sub-Counties
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D99B26]">
                  Take Action
                </h3>
                <ul className="mt-3 space-y-1 text-sm text-[#FAF9F6]/85">
                  <li>
                    <a
                      href={`${PAGE_TO_PATH['kilifi-hub']}#grassroots-network`}
                      onClick={(e) =>
                        handleFooterLinkClick(e, 'kilifi-hub', {
                          scrollToId: 'grassroots-network',
                        })
                      }
                      className="inline-flex min-h-[44px] items-center hover:text-white hover:underline"
                    >
                      Join Movement
                    </a>
                  </li>
                  <li>
                    <a
                      href={`${PAGE_TO_PATH['kilifi-hub']}#liaison-offices`}
                      onClick={(e) =>
                        handleFooterLinkClick(e, 'kilifi-hub', {
                          scrollToId: 'liaison-offices',
                        })
                      }
                      className="inline-flex min-h-[44px] items-center hover:text-white hover:underline"
                    >
                      Constituent Desk
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setDonateModalOpen(true)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-left hover:text-white hover:underline"
                    >
                      <HeartHandshake
                        className="h-3.5 w-3.5 text-[#D99B26]"
                        aria-hidden="true"
                      />
                      <span>Support Movement</span>
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setDossierModalOpen(true)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-left hover:text-white hover:underline"
                    >
                      <FolderTree
                        className="h-3.5 w-3.5 text-[#D99B26]"
                        aria-hidden="true"
                      />
                      <span>Research Dossiers</span>
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 pr-16 text-xs text-[#FAF9F6]/80 sm:flex-row sm:items-center sm:justify-between">
            <p>Hon. Aisha Jumwa Karisa Katana · Official Public Leadership Platform</p>
            <button
              type="button"
              onClick={() => setDossierModalOpen(true)}
              className="inline-flex min-h-[48px] items-center self-start text-left text-xs font-medium text-[#FAF9F6]/90 underline decoration-white/35 underline-offset-4 transition-colors hover:text-[#EAB34B] sm:self-auto"
            >
              Open Biographical Research &amp; Dossier Explorer
            </button>
          </div>
        </div>
      </footer>

      {showBackToTop && !dossierModalOpen && !donateModalOpen && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-4 right-4 z-40 inline-flex h-12 w-12 items-center justify-center border border-[#D99B26]/55 bg-[#161618] text-[#FAF9F6] shadow-lg transition-colors duration-200 hover:border-[#D99B26] hover:bg-[#5C1319] sm:bottom-6 sm:right-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26]"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      {dossierModalOpen && (
        <Suspense fallback={null}>
          <RepositoryModal open={dossierModalOpen} onClose={() => setDossierModalOpen(false)} />
        </Suspense>
      )}
      {donateModalOpen && (
        <Suspense fallback={null}>
          <DonateReadinessModal open={donateModalOpen} onClose={() => setDonateModalOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}

export default App;
