import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Impact', href: '#our-work' },
  { label: 'Story', href: '#biography' },
  { label: 'Media', href: '#media' },
  { label: 'Kilifi Hub', href: '#kilifi-hub' },
];

export function Header() {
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
      <header className="sticky top-0 z-30 border-b border-[#E4E0D8] bg-[#FAF9F6]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3.5 sm:px-8">
          <a
            href="#top"
            className="font-serif text-[13px] sm:text-[15px] font-semibold uppercase tracking-[0.14em] text-[#1A1A1A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A1C24]"
          >
            THE OFFICE OF HON. AISHA JUMWA
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#52525B]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#7A1C24] hover:underline hover:underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A1C24]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#stay-connected"
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#7A1C24] px-5 py-2 text-xs font-semibold tracking-[0.06em] text-white transition-colors duration-150 hover:bg-[#5E141B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C24]"
            >
              Join Movement
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-label="Open navigation menu"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#E4E0D8] bg-white px-4 py-2 text-xs font-semibold text-[#1A1A1A] transition-colors duration-150 hover:border-[#7A1C24] hover:text-[#7A1C24] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C24]"
            >
              <span>Menu</span>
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
                  { label: 'Leadership Overview', href: '#top', desc: 'Vision & Coastal Mandate' },
                  { label: 'Our Work & Impact', href: '#our-work', desc: 'Huduma Reform, Schools & Women’s Capital' },
                  { label: 'Her Story in Four Chapters', href: '#biography', desc: 'From Takaungu Roots to National Cabinet' },
                  { label: 'Speeches & Press Highlights', href: '#media', desc: 'Keynotes, Interviews & News Archive' },
                  { label: 'Kilifi Constituent Hub', href: '#kilifi-hub', desc: 'Bursaries, Liaison Offices & 2027 Vision' },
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
                onClick={() => handleJump('#stay-connected')}
                className="flex w-full items-center justify-center rounded-full bg-[#7A1C24] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#5E141B]"
              >
                Stand With Hon. Aisha Jumwa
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
