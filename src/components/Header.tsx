import { useEffect, useState } from 'react';
import { ArrowUpRight, FolderTree, Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenDossierModal: () => void;
}

const JUMP_LINKS = [
  { label: 'Our Work', href: '#our-work' },
  { label: 'Biography', href: '#biography' },
  { label: 'Media', href: '#media' },
  { label: 'Kilifi Hub', href: '#kilifi-hub' },
];

export function Header({ onOpenDossierModal }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  const handleJump = (href: string) => {
    setDrawerOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[#E4E0D8] bg-[#FAF9F6]/85 backdrop-blur-md">
        <div className="mx-auto grid max-w-[1280px] grid-cols-[1fr_auto] items-center gap-4 px-5 py-3.5 sm:px-8 lg:grid-cols-3 lg:gap-8">
          <nav
            aria-label="Primary quick links"
            className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-[#52525B]"
          >
            {JUMP_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#7A1C24] hover:underline hover:underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A1C24]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#top"
            className="justify-self-start lg:justify-self-center font-serif text-[14px] sm:text-[15px] font-semibold uppercase tracking-[0.14em] text-[#1A1A1A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A1C24]"
          >
            THE OFFICE OF HON. AISHA JUMWA
          </a>

          <div className="flex items-center justify-self-end">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-label="Open site navigation menu"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#E4E0D8] bg-white px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#1A1A1A] transition-colors duration-150 hover:border-[#7A1C24] hover:text-[#7A1C24] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C24]"
            >
              <span>MENU</span>
              <Menu className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#161618]/50 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-sm flex-col justify-between border-l border-[#E4E0D8] bg-[#FAF9F6] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#E4E0D8] pb-4">
                <span className="font-serif text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E4E0D8] bg-white text-[#1A1A1A] transition-colors hover:border-[#7A1C24] hover:text-[#7A1C24]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav aria-label="Full site sections" className="mt-6 flex flex-col divide-y divide-[#E4E0D8]">
                {[
                  { label: 'Official Portrait & Mission', href: '#top', desc: 'Introduction & Leadership Identity' },
                  { label: 'Our Work & Impact', href: '#our-work', desc: 'Public Service, Kilifi & Women’s Capital' },
                  { label: 'Long-Form Biography', href: '#biography', desc: 'From Takaungu Roots to National Cabinet' },
                  { label: 'Speeches & Press Highlights', href: '#media', desc: 'Keynotes, Interviews & News Archive' },
                  { label: 'Kilifi Constituent Hub', href: '#kilifi-hub', desc: 'Bursaries, Liaison Offices & Updates' },
                ].map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => handleJump(item.href)}
                    className="group flex w-full items-center justify-between py-4 text-left transition-colors hover:text-[#7A1C24]"
                  >
                    <div>
                      <p className="font-serif text-lg font-semibold text-[#1A1A1A] group-hover:text-[#7A1C24]">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-xs text-[#52525B]">{item.desc}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#52525B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7A1C24]" />
                  </button>
                ))}
              </nav>
            </div>

            <div className="border-t border-[#E4E0D8] pt-6">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenDossierModal();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#E4E0D8] bg-[#F3EFEA] px-4 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#1A1A1A] transition-colors hover:border-[#7A1C24] hover:text-[#7A1C24]"
              >
                <FolderTree className="h-4 w-4 text-[#7A1C24]" aria-hidden="true" />
                <span>Research &amp; Dossier Explorer</span>
              </button>
              <p className="mt-4 text-center text-xs text-[#52525B]">
                Kilifi County · Malindi &amp; Nairobi Liaison
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
