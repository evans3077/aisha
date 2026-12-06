import { useEffect, useState } from 'react';
import { ArrowUp, FolderTree } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { RepositoryModal } from './components/RepositoryModal';
import { BRAND_LOGO_PORTRAIT, PageId, WorkPillarFilter } from './data/biographyData';
import { HomePage } from './pages/HomePage';
import { BiographyPage } from './pages/BiographyPage';
import { WorkImpactPage } from './pages/WorkImpactPage';
import { SpeechesPressPage } from './pages/SpeechesPressPage';
import { KilifiHubPage } from './pages/KilifiHubPage';

const PAGE_TO_PATH: Record<PageId, string> = {
  home: '/',
  biography: '/biography',
  work: '/impact',
  media: '/speeches-press',
  'kilifi-hub': '/kilifi-hub',
};

function getPageFromPath(pathname: string): PageId {
  switch (pathname) {
    case '/biography':
      return 'biography';
    case '/impact':
      return 'work';
    case '/speeches-press':
      return 'media';
    case '/kilifi-hub':
      return 'kilifi-hub';
    default:
      return 'home';
  }
}

export function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    getPageFromPath(window.location.pathname)
  );
  const [pillarFilter, setPillarFilter] = useState<WorkPillarFilter>('all');
  const [activeChapterId, setActiveChapterId] = useState<string>('chapter-takaungu-roots');
  const [dossierModalOpen, setDossierModalOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    const onPopState = () => {
      setCurrentPage(getPageFromPath(window.location.pathname));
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

  const handleNavigate = (
    page: PageId,
    options?: {
      pillarFilter?: WorkPillarFilter;
      chapterId?: string;
      scrollToId?: string;
    }
  ) => {
    setCurrentPage(page);

    if (options?.pillarFilter) {
      setPillarFilter(options.pillarFilter);
    } else if (page === 'work' && !options?.pillarFilter) {
      setPillarFilter('all');
    }

    if (options?.chapterId) {
      setActiveChapterId(options.chapterId);
    }

    const nextPath = PAGE_TO_PATH[page];
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ page }, '', nextPath);
    }

    if (options?.scrollToId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.setTimeout(() => {
        const target = document.getElementById(options.scrollToId as string);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 90);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#1A1A1A]">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        <div key={currentPage} className="animate-page-enter">
          {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}

          {currentPage === 'biography' && (
            <BiographyPage
              activeChapterId={activeChapterId}
              onSelectChapter={setActiveChapterId}
              onNavigate={handleNavigate}
            />
          )}

          {currentPage === 'work' && (
            <WorkImpactPage
              pillarFilter={pillarFilter}
              onSelectFilter={setPillarFilter}
              onNavigate={handleNavigate}
            />
          )}

          {currentPage === 'media' && <SpeechesPressPage onNavigate={handleNavigate} />}

          {currentPage === 'kilifi-hub' && <KilifiHubPage onNavigate={handleNavigate} />}
        </div>
      </main>

      <footer className="bg-[#161618] text-[#FAF9F6]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-[#D99B26]/85 bg-[#2A2A2E]"
                >
                  <img
                    src={BRAND_LOGO_PORTRAIT.src}
                    alt=""
                    className="h-full w-full object-cover object-[32%_20%] scale-[1.7] origin-[50%_18%]"
                  />
                </span>
                <div>
                  <p className="font-serif text-sm font-semibold uppercase tracking-[0.14em] text-[#D99B26]">
                    THE OFFICE OF HON. AISHA JUMWA
                  </p>
                  <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF9F6]/55">
                    KILIFI · REPUBLIC OF KENYA
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAF9F6]/75">
                Official public leadership platform celebrating citizen-first public service,
                women’s economic empowerment, and inclusive development across Kilifi County and
                Kenya.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:col-span-8">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D99B26]">
                  Pages
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#FAF9F6]/80">
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavigate('home')}
                      className="text-left hover:text-white hover:underline"
                    >
                      Home
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavigate('biography')}
                      className="text-left hover:text-white hover:underline"
                    >
                      Biography
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavigate('work', { pillarFilter: 'all' })}
                      className="text-left hover:text-white hover:underline"
                    >
                      Our Work &amp; Impact
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavigate('media')}
                      className="text-left hover:text-white hover:underline"
                    >
                      Speeches &amp; Press
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavigate('kilifi-hub')}
                      className="text-left hover:text-white hover:underline"
                    >
                      Kilifi Hub
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D99B26]">
                  Biography Chapters
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#FAF9F6]/80">
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        handleNavigate('biography', { chapterId: 'chapter-takaungu-roots' })
                      }
                      className="text-left hover:text-white hover:underline"
                    >
                      Takaungu Origins
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        handleNavigate('biography', { chapterId: 'chapter-kilifi-mandate' })
                      }
                      className="text-left hover:text-white hover:underline"
                    >
                      Kilifi &amp; Parliament
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        handleNavigate('biography', { chapterId: 'chapter-public-service' })
                      }
                      className="text-left hover:text-white hover:underline"
                    >
                      Cabinet &amp; Huduma
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D99B26]">
                  Key Initiatives
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#FAF9F6]/80">
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        handleNavigate('work', { pillarFilter: 'public-service' })
                      }
                      className="text-left hover:text-white hover:underline"
                    >
                      Huduma Modernization
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        handleNavigate('work', { pillarFilter: 'kilifi-ngcdf' })
                      }
                      className="text-left hover:text-white hover:underline"
                    >
                      Malindi NG-CDF &amp; Roads
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        handleNavigate('work', { pillarFilter: 'women-youth' })
                      }
                      className="text-left hover:text-white hover:underline"
                    >
                      Tuinuke &amp; IGAD Peace
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D99B26]">
                  Constituent Desk
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#FAF9F6]/80">
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavigate('kilifi-hub')}
                      className="text-left hover:text-white hover:underline"
                    >
                      Bursaries &amp; Offices
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        handleNavigate('kilifi-hub', { scrollToId: 'grassroots-network' })
                      }
                      className="text-left hover:text-white hover:underline"
                    >
                      Join Movement
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setDossierModalOpen(true)}
                      className="inline-flex items-center gap-1.5 text-left hover:text-white hover:underline"
                    >
                      <FolderTree className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                      <span>Research Dossiers</span>
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 text-xs text-[#FAF9F6]/65 sm:flex-row sm:items-center sm:justify-between">
            <p>Hon. Aisha Jumwa Karisa Katana · Official Public Leadership Platform</p>
            <button
              type="button"
              onClick={() => setDossierModalOpen(true)}
              className="self-start text-left text-xs font-medium text-[#FAF9F6]/75 underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#D99B26] sm:self-auto"
            >
              Open Biographical Research &amp; Dossier Explorer
            </button>
          </div>
        </div>
      </footer>

      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-6 left-6 z-30 inline-flex items-center gap-1.5 rounded-full border border-[#E4E0D8] bg-[#161618] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#FAF9F6] opacity-85 shadow-lg transition-all hover:opacity-100 hover:bg-[#7A1C24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C24]"
        >
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Top</span>
        </button>
      )}

      <RepositoryModal open={dossierModalOpen} onClose={() => setDossierModalOpen(false)} />
    </div>
  );
}

export default App;
