import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SectorDossierSection } from './components/SectorDossierSection';
import { TimelineAndSources } from './components/TimelineAndSources';
import { RepositoryExplorer } from './components/RepositoryExplorer';

export function App() {
  const scrollToRepository = () => {
    const el = document.getElementById('repository');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917]">
      <Header onOpenRepository={scrollToRepository} />

      <main>
        <HeroSection onJumpToRepository={scrollToRepository} />
        <SectorDossierSection />
        <TimelineAndSources />
        <RepositoryExplorer />
      </main>

      <footer className="border-t border-[#D6CEBE] bg-[#FBF9F5]">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 py-8 text-xs text-[#57534E] sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-serif text-sm font-semibold text-[#1C1917]">
              Hon. Aisha Jumwa Katana — Biographical Archive
            </p>
            <p className="mt-1">
              Structured in accordance with <span className="font-mono">rules.md</span> research
              and citation standards.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#profile" className="hover:text-[#9A3412] hover:underline">
              Profile
            </a>
            <a href="#dossiers" className="hover:text-[#9A3412] hover:underline">
              Dossiers
            </a>
            <a href="#chronology" className="hover:text-[#9A3412] hover:underline">
              Chronology
            </a>
            <a href="#repository" className="hover:text-[#9A3412] hover:underline">
              Repository
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
