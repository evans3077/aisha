import { useEffect, useState } from 'react';
import { ArrowUp, FolderTree } from 'lucide-react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { WorkImpactSection } from './components/WorkImpactSection';
import { NarrativeBiographySection } from './components/NarrativeBiographySection';
import { MediaAndPressSection } from './components/MediaAndPressSection';
import { KilifiConstituentHub } from './components/KilifiConstituentHub';
import { RepositoryModal } from './components/RepositoryModal';

export function App() {
  const [activeChapterId, setActiveChapterId] = useState<string>('chapter-takaungu-roots');
  const [dossierModalOpen, setDossierModalOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleJumpToChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    const bioEl = document.getElementById('biography');
    if (bioEl) {
      bioEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A]">
      <Header />

      <main>
        <HeroSection />
        <WorkImpactSection onSelectChapter={setActiveChapterId} />
        <NarrativeBiographySection
          activeChapterId={activeChapterId}
          onSelectChapter={setActiveChapterId}
        />
        <MediaAndPressSection />
        <KilifiConstituentHub />
      </main>

      <footer className="bg-[#161618] text-[#FAF9F6]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="font-serif text-sm font-semibold uppercase tracking-[0.14em] text-[#D99B26]">
                THE OFFICE OF HON. AISHA JUMWA
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAF9F6]/75">
                Official public showcase celebrating citizen-first public service, women’s economic
                empowerment, and inclusive leadership across Kilifi County and the Republic of
                Kenya.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:col-span-8">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D99B26]">
                  Biography
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#FAF9F6]/80">
                  <li>
                    <button
                      type="button"
                      onClick={() => handleJumpToChapter('chapter-takaungu-roots')}
                      className="text-left hover:text-white hover:underline"
                    >
                      Takaungu Origins
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleJumpToChapter('chapter-kilifi-mandate')}
                      className="text-left hover:text-white hover:underline"
                    >
                      Kilifi &amp; Parliament
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleJumpToChapter('chapter-public-service')}
                      className="text-left hover:text-white hover:underline"
                    >
                      Cabinet Service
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
                    <a href="#pillar-public-service" className="hover:text-white hover:underline">
                      Huduma Modernization
                    </a>
                  </li>
                  <li>
                    <a
                      href="#pillar-kilifi-development"
                      className="hover:text-white hover:underline"
                    >
                      Malindi NG-CDF &amp; Roads
                    </a>
                  </li>
                  <li>
                    <a href="#pillar-women-youth" className="hover:text-white hover:underline">
                      Tuinuke &amp; IGAD Peace
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D99B26]">
                  Press &amp; Speeches
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#FAF9F6]/80">
                  <li>
                    <a href="#media" className="hover:text-white hover:underline">
                      Featured Addresses
                    </a>
                  </li>
                  <li>
                    <a href="#media" className="hover:text-white hover:underline">
                      Press Highlights
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setDossierModalOpen(true)}
                      className="inline-flex items-center gap-1.5 text-left hover:text-white hover:underline"
                    >
                      <FolderTree className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                      <span>Dossier Explorer</span>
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
                    <a href="#kilifi-hub" className="hover:text-white hover:underline">
                      Bursary Guide
                    </a>
                  </li>
                  <li>
                    <a href="#kilifi-hub" className="hover:text-white hover:underline">
                      Malindi Liaison Office
                    </a>
                  </li>
                  <li>
                    <a href="#stay-connected" className="hover:text-white hover:underline">
                      Join Movement
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 text-xs text-[#FAF9F6]/65 sm:flex-row sm:items-center sm:justify-between">
            <p>Hon. Aisha Jumwa Karisa Katana · Official Public Showcase</p>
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
