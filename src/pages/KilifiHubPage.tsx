import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  X,
} from 'lucide-react';
import {
  BURSARY_PROGRAM_GUIDE,
  KILIFI_SUB_COUNTIES,
  LIAISON_OFFICES,
  MEDIA_KIT_TEXT,
  PageId,
  WorkPillarFilter,
} from '../data/biographyData';
import { EditorialImage } from '../components/EditorialImage';
import { GrassrootsSignupBanner } from '../components/GrassrootsSignupBanner';
import { Reveal } from '../components/Reveal';

interface KilifiHubPageProps {
  onNavigate: (
    page: PageId,
    options?: {
      pillarFilter?: WorkPillarFilter;
      chapterId?: string;
      scrollToId?: string;
    }
  ) => void;
}

const MODAL_INPUT_CLASS =
  'mt-1 min-h-[48px] w-full rounded-none border-0 border-b border-[#1A1A1A]/25 bg-transparent px-0 py-2.5 text-[16px] text-[#1A1A1A] placeholder:text-[#52525B]/55 transition-colors focus:border-[#7A1C24] focus:outline-none';

export function KilifiHubPage({ onNavigate }: KilifiHubPageProps) {
  const [bursaryModalOpen, setBursaryModalOpen] = useState(false);
  const [visionModalOpen, setVisionModalOpen] = useState(false);
  const [mediaKitDownloaded, setMediaKitDownloaded] = useState(false);

  const [visionFocus, setVisionFocus] = useState('Roads & Coastal Connectivity');
  const [visionWard, setVisionWard] = useState(KILIFI_SUB_COUNTIES[0]);
  const [visionNote, setVisionNote] = useState('');
  const [visionSubmitted, setVisionSubmitted] = useState(false);

  useEffect(() => {
    if (!bursaryModalOpen && !visionModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBursaryModalOpen(false);
        setVisionModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bursaryModalOpen, visionModalOpen]);

  const handleDownloadMediaKit = () => {
    const blob = new Blob([MEDIA_KIT_TEXT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'hon-aisha-jumwa-official-media-kit.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setMediaKitDownloaded(true);
    setTimeout(() => setMediaKitDownloaded(false), 3500);
  };

  const handleVisionSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!visionNote.trim()) return;
    setVisionSubmitted(true);
  };

  return (
    <div>
      {/* Warm Coastal Sand Header Band */}
      <section className="border-b border-[#E4E0D8] bg-[#F3EFEA] pt-8 pb-8 sm:pt-12 sm:pb-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-medium text-[#52525B]"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex min-h-[48px] items-center transition-colors hover:text-[#7A1C24] hover:underline"
            >
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
            <span className="font-semibold text-[#5C1319]">Kilifi Hub</span>
          </nav>

          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <div className="mb-3 h-[2px] w-10 bg-[#D99B26]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                Constituent Services &amp; 2027 Vision Portal
              </p>
              <h1 className="mt-2 font-serif text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-[#1A1A1A] text-balance">
                Serving Families Across All Seven Kilifi Sub-Counties
              </h1>
            </div>
            <p className="max-w-md text-[17px] leading-[1.65] text-[#52525B]">
              Access bursary and enterprise credit guidance, connect with local liaison offices in
              Malindi and Kilifi Town, or share your ward priorities for 2027.
            </p>
          </div>
        </div>
      </section>

      {/* Quick-Action Modules on Pure White Surface */}
      <section className="border-b border-[#E4E0D8] bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
            <Reveal delay={0}>
              <article className="group flex h-full flex-col justify-between border-b border-[#E4E0D8] pb-8 md:border-b-0 md:pb-0">
                <div>
                  <div className="mb-4 h-[2px] w-8 bg-[#D99B26]" aria-hidden="true" />
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                    Education &amp; Capital
                  </p>
                  <h2 className="mt-2 font-serif text-[22px] font-bold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#7A1C24] sm:text-[24px]">
                    Bursary &amp; Empowerment Programs
                  </h2>
                  <p className="mt-3 text-[17px] leading-[1.65] text-[#52525B]">
                    Review eligibility and application steps for secondary, TVET, and university
                    bursaries alongside Tuinuke (*222#) and NGAAF chama grants.
                  </p>
                </div>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setBursaryModalOpen(true)}
                    className="inline-flex min-h-[48px] items-center gap-2 text-sm font-semibold text-[#5C1319] transition-colors hover:text-[#1A1A1A]"
                  >
                    <span className="inline-block after:block after:h-[2px] after:origin-left after:scale-x-0 after:bg-[#D99B26] after:transition-transform after:duration-300 after:content-[''] group-hover:after:scale-x-100">
                      Read more
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-[#D99B26] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#5C1319]"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            </Reveal>

            <Reveal delay={120}>
              <article className="group flex h-full flex-col justify-between border-b border-[#E4E0D8] pb-8 md:border-b-0 md:pb-0">
                <div>
                  <div className="mb-4 h-[2px] w-8 bg-[#D99B26]" aria-hidden="true" />
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                    Community Listening
                  </p>
                  <h2 className="mt-2 font-serif text-[22px] font-bold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#7A1C24] sm:text-[24px]">
                    Share Your Vision for Kilifi 2027
                  </h2>
                  <p className="mt-3 text-[17px] leading-[1.65] text-[#52525B]">
                    Submit ward priorities on coastal feeder roads, clean water lines, school
                    infrastructure, and youth enterprise support directly to the coordination desk.
                  </p>
                </div>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setVisionSubmitted(false);
                      setVisionModalOpen(true);
                    }}
                    className="inline-flex min-h-[48px] items-center gap-2 text-sm font-semibold text-[#5C1319] transition-colors hover:text-[#1A1A1A]"
                  >
                    <span className="inline-block after:block after:h-[2px] after:origin-left after:scale-x-0 after:bg-[#D99B26] after:transition-transform after:duration-300 after:content-[''] group-hover:after:scale-x-100">
                      Read more
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-[#D99B26] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#5C1319]"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            </Reveal>

            <Reveal delay={240}>
              <article className="group flex h-full flex-col justify-between">
                <div>
                  <div className="mb-4 h-[2px] w-8 bg-[#D99B26]" aria-hidden="true" />
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                    Press &amp; Journalists
                  </p>
                  <h2 className="mt-2 font-serif text-[22px] font-bold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#7A1C24] sm:text-[24px]">
                    Download Press &amp; Media Kit
                  </h2>
                  <p className="mt-3 text-[17px] leading-[1.65] text-[#52525B]">
                    Instant download of verified biographical milestones, public service reform
                    highlights, and official liaison office contacts.
                  </p>
                </div>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={handleDownloadMediaKit}
                    className="inline-flex min-h-[48px] items-center gap-2 text-sm font-semibold text-[#5C1319] transition-colors hover:text-[#1A1A1A]"
                  >
                    <span className="inline-block after:block after:h-[2px] after:origin-left after:scale-x-0 after:bg-[#D99B26] after:transition-transform after:duration-300 after:content-[''] group-hover:after:scale-x-100">
                      {mediaKitDownloaded ? 'Media kit downloaded' : 'Download kit (.TXT)'}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-[#D99B26] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#5C1319]"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Liaison Offices & Official Channels on Warm Alabaster */}
      <section className="bg-[#FAF9F6] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {LIAISON_OFFICES.map((office, idx) => (
              <Reveal key={office.name} delay={idx * 120} className="lg:col-span-4">
                <article className="group flex h-full flex-col justify-between border-b border-[#E4E0D8] pb-8 lg:border-b-0 lg:pb-0">
                  <div>
                    <EditorialImage
                      src={office.image.src}
                      alt={office.image.alt}
                      aspectClass="aspect-[4/3]"
                      radiusClass="rounded-sm"
                      objectPositionClass="object-[center_20%]"
                      zoomOnHover
                    />

                    <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                      Constituent Office · {office.region}
                    </p>
                    <h2 className="mt-2 font-serif text-[22px] font-bold leading-snug text-[#1A1A1A] sm:text-[24px]">
                      {office.name}
                    </h2>
                    <p className="mt-3 text-[17px] leading-[1.65] text-[#52525B]">
                      {office.address} · <span className="tabular-nums">{office.hours}</span>
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-[#E4E0D8] pt-4 text-sm text-[#52525B]">
                      {office.services.map((srv) => (
                        <li key={srv}>• {srv}</li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.1em] text-[#5C1319]">
                    {office.contactNote}
                  </p>
                </article>
              </Reveal>
            ))}

            <Reveal delay={240} className="lg:col-span-4">
              <div className="flex h-full flex-col justify-between lg:border-l lg:border-[#E4E0D8] lg:pl-8">
                <div>
                  <div className="mb-4 h-[2px] w-8 bg-[#D99B26]" aria-hidden="true" />
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                    Official Channels
                  </p>
                  <h2 className="mt-2 font-serif text-[22px] font-bold text-[#1A1A1A] sm:text-[24px]">
                    Follow @HonJumwa
                  </h2>
                  <p className="mt-3 text-[17px] leading-[1.65] text-[#52525B]">
                    Stay up to date with coastal rallies, ministerial briefings, and grassroots
                    forums across verified public channels.
                  </p>
                </div>

                <div className="mt-6 flex flex-col divide-y divide-[#E4E0D8] border-y border-[#E4E0D8]">
                  {[
                    {
                      label: 'X (Twitter) · @HonJumwa',
                      href: 'https://x.com/search?q=Aisha%20Jumwa',
                    },
                    {
                      label: 'Facebook · Hon. Aisha Jumwa',
                      href: 'https://www.facebook.com/search/top?q=Aisha%20Jumwa',
                    },
                    {
                      label: 'YouTube · Speeches & Briefings',
                      href: 'https://www.youtube.com/results?search_query=Hon+Aisha+Jumwa',
                    },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[48px] items-center justify-between py-3 text-sm font-medium text-[#1A1A1A] transition-colors hover:text-[#7A1C24]"
                    >
                      <span>{social.label}</span>
                      <ExternalLink className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <GrassrootsSignupBanner sectionId="grassroots-network" />

      {/* Bursary & Empowerment Modal */}
      {bursaryModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#161618]/65 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Kilifi Bursary and Empowerment Programs Guide"
          onClick={() => setBursaryModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#E4E0D8] bg-[#FAF9F6] p-5 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E4E0D8] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                  Constituent Resource Desk
                </p>
                <h3 className="mt-1 font-serif text-2xl font-bold text-[#1A1A1A]">
                  Bursary &amp; Empowerment Programs
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setBursaryModalOpen(false)}
                aria-label="Close program guide"
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-[#E4E0D8] bg-[#F3EFEA] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 divide-y divide-[#E4E0D8]">
              {BURSARY_PROGRAM_GUIDE.map((item) => (
                <div key={item.program} className="py-5">
                  <h4 className="font-serif text-lg font-bold text-[#1A1A1A]">{item.program}</h4>
                  <p className="mt-2 text-[17px] leading-[1.65] text-[#52525B]">
                    <span className="font-semibold text-[#1A1A1A]">Eligibility:</span>{' '}
                    {item.eligibility}
                  </p>
                  <p className="mt-2 text-[17px] leading-[1.65] text-[#52525B]">
                    <span className="font-semibold text-[#7A1C24]">How to Access:</span>{' '}
                    {item.howToAccess}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Share Your Vision 2027 Modal */}
      {visionModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#161618]/65 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Share Your Vision for Kilifi 2027"
          onClick={() => setVisionModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto border border-[#E4E0D8] bg-[#FAF9F6] p-5 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E4E0D8] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                  Kilifi 2027 Listening Desk
                </p>
                <h3 className="mt-1 font-serif text-2xl font-bold text-[#1A1A1A]">
                  Share Your Vision for Kilifi
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setVisionModalOpen(false)}
                aria-label="Close vision submission form"
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-[#E4E0D8] bg-[#F3EFEA] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {visionSubmitted ? (
              <div className="mt-6 border-y border-[#E4E0D8] py-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D99B26]" />
                  <div>
                    <h4 className="font-serif text-xl font-bold text-[#1A1A1A]">
                      Priority Recorded for {visionWard}
                    </h4>
                    <p className="mt-2 text-[17px] leading-[1.65] text-[#52525B]">
                      Thank you for contributing under{' '}
                      <span className="font-semibold text-[#7A1C24]">{visionFocus}</span>. Your
                      input helps shape ward consultations across Kilifi County.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setVisionModalOpen(false);
                        setVisionNote('');
                        setVisionSubmitted(false);
                      }}
                      className="mt-5 min-h-[48px] bg-[#5C1319] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#7A1C24]"
                    >
                      Done
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleVisionSubmit} className="mt-6 space-y-6">
                <div>
                  <label
                    htmlFor="vision-ward"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]"
                  >
                    Your Sub-County / Ward
                  </label>
                  <select
                    id="vision-ward"
                    value={visionWard}
                    onChange={(e) => setVisionWard(e.target.value)}
                    className={MODAL_INPUT_CLASS}
                  >
                    {KILIFI_SUB_COUNTIES.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="vision-focus"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]"
                  >
                    Key Priority Pillar
                  </label>
                  <select
                    id="vision-focus"
                    value={visionFocus}
                    onChange={(e) => setVisionFocus(e.target.value)}
                    className={MODAL_INPUT_CLASS}
                  >
                    <option>Roads &amp; Coastal Connectivity</option>
                    <option>Schools, Science Labs &amp; Bursaries</option>
                    <option>Clean Water &amp; Rural Electrification</option>
                    <option>Women’s Chamas &amp; Youth Enterprise</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="vision-note"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]"
                  >
                    Specific Community Need or Proposal
                  </label>
                  <textarea
                    id="vision-note"
                    rows={4}
                    required
                    value={visionNote}
                    onChange={(e) => setVisionNote(e.target.value)}
                    placeholder="Describe a road, school facility, water point, or empowerment priority in your ward..."
                    className={MODAL_INPUT_CLASS}
                  />
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setVisionModalOpen(false)}
                    className="min-h-[48px] border border-[#E4E0D8] bg-[#F3EFEA] px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1A1A] transition-colors hover:border-[#1A1A1A]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-[48px] bg-[#5C1319] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#7A1C24]"
                  >
                    Submit Vision
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
