import { FormEvent, MouseEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Copy,
  ExternalLink,
  HeartHandshake,
  MapPin,
  MessageCircle,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  BURSARY_PROGRAM_GUIDE,
  KILIFI_SUB_COUNTIES,
  KILIFI_SUB_COUNTY_PROFILES,
  KilifiSubCountyId,
  LIAISON_OFFICES,
  MEDIA_KIT_TEXT,
  PAGE_HERO_MEDIA,
  PageId,
  READINESS_CHECKLISTS,
  SubCountyProfile,
  TownHallEvent,
  UPCOMING_TOWN_HALLS,
  WorkPillarFilter,
} from '../data/biographyData';
import {
  PAGE_TO_PATH,
  buildWhatsAppCoordinatorUrl,
  trackConversionEvent,
} from '../config/platformConfig';
import {
  submitTownHallRsvp,
  submitWardPriority,
} from '../services/submissions';
import { EditorialImage } from '../components/EditorialImage';
import { GrassrootsSignupBanner } from '../components/GrassrootsSignupBanner';
import { NextStepCountdown } from '../components/NextStepCountdown';
import { Reveal } from '../components/Reveal';
import { SubCountyExplorer } from '../components/SubCountyExplorer';
import { SocialIcon } from '../components/SocialIcon';
import { SOCIAL_LINKS } from '../config/socialLinks';
import { copyTextToClipboard } from '../utils/clipboard';

interface KilifiHubPageProps {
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

type TownHallFilter = 'All' | KilifiSubCountyId;

const TOWN_HALL_FILTERS: TownHallFilter[] = [
  'All',
  ...KILIFI_SUB_COUNTY_PROFILES.map((p) => p.id),
];

const MODAL_INPUT_CLASS =
  'mt-1 min-h-[48px] w-full rounded-none border-0 border-b border-[#1A1A1A]/30 bg-transparent px-0 py-2.5 text-[16px] text-[#1A1A1A] placeholder:text-[#52525B]/85 transition-colors focus:border-[#7A1C24] focus:outline-none';

export function KilifiHubPage({ onNavigate, onOpenDonate }: KilifiHubPageProps) {
  const [bursaryModalOpen, setBursaryModalOpen] = useState(false);
  const [visionModalOpen, setVisionModalOpen] = useState(false);
  const [mediaKitDownloaded, setMediaKitDownloaded] = useState(false);

  // Ward Priority Submission state
  const [visionFocus, setVisionFocus] = useState('Roads & Coastal Connectivity');
  const [visionWard, setVisionWard] = useState(KILIFI_SUB_COUNTIES[0]);
  const [visionNote, setVisionNote] = useState('');
  const [visionContact, setVisionContact] = useState('');
  const [visionError, setVisionError] = useState('');
  const [visionSubmitting, setVisionSubmitting] = useState(false);
  const [visionRefCode, setVisionRefCode] = useState<string | null>(null);

  // Town Hall schedule & RSVP state
  const [townHallFilter, setTownHallFilter] = useState<TownHallFilter>('All');
  const [activeRsvpEvent, setActiveRsvpEvent] = useState<TownHallEvent | null>(null);
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpPhone, setRsvpPhone] = useState('');
  const [rsvpWard, setRsvpWard] = useState('');
  const [rsvpSeats, setRsvpSeats] = useState('1');
  const [rsvpError, setRsvpError] = useState('');
  const [rsvpSubmitting, setRsvpSubmitting] = useState(false);
  const [rsvpPassCode, setRsvpPassCode] = useState<string | null>(null);
  const [confirmedEventIds, setConfirmedEventIds] = useState<Record<string, string>>({});

  // Empowerment Readiness Checklist state
  const [activeTrackId, setActiveTrackId] = useState<'bursary' | 'tuinuke-ngaaf'>('bursary');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [checklistCopied, setChecklistCopied] = useState(false);

  useEffect(() => {
    if (!bursaryModalOpen && !visionModalOpen && !activeRsvpEvent) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBursaryModalOpen(false);
        setVisionModalOpen(false);
        setActiveRsvpEvent(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bursaryModalOpen, visionModalOpen, activeRsvpEvent]);

  const handleAnchorClick = (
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
    onNavigate(page, options);
  };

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
    trackConversionEvent('press_kit_downloaded', { source: 'kilifi-hub' });
    window.setTimeout(() => setMediaKitDownloaded(false), 3500);
  };

  const handleVisionSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setVisionSubmitting(true);
    setVisionError('');

    const res = await submitWardPriority({
      ward: visionWard,
      pillar: visionFocus,
      proposal: visionNote,
      contact: visionContact,
    });

    setVisionSubmitting(false);
    if (!res.ok) {
      setVisionError(res.error ?? 'Please enter a valid ward priority proposal.');
      return;
    }

    setVisionRefCode(res.referenceCode);
  };

  const handleOpenVisionForSubCounty = (subCounty: SubCountyProfile) => {
    const matchedWard =
      KILIFI_SUB_COUNTIES.find((entry) => entry.startsWith(subCounty.id)) ??
      KILIFI_SUB_COUNTIES[0];
    setVisionWard(matchedWard);
    setVisionFocus(subCounty.recommendedVisionPillar);
    setVisionError('');
    setVisionRefCode(null);
    setVisionModalOpen(true);
  };

  const openRsvpModal = (event: TownHallEvent) => {
    setActiveRsvpEvent(event);
    setRsvpWard(event.ward);
    setRsvpError('');
    setRsvpPassCode(confirmedEventIds[event.id] ?? null);
  };

  const handleRsvpSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeRsvpEvent) return;
    setRsvpSubmitting(true);
    setRsvpError('');

    const res = await submitTownHallRsvp({
      eventId: activeRsvpEvent.id,
      eventTitle: activeRsvpEvent.title,
      subCounty: activeRsvpEvent.subCounty,
      fullName: rsvpName,
      phone: rsvpPhone,
      ward: rsvpWard || activeRsvpEvent.ward,
      attendees: rsvpSeats,
    });

    setRsvpSubmitting(false);
    if (!res.ok) {
      setRsvpError(res.error ?? 'Please verify your name and phone number.');
      return;
    }

    setConfirmedEventIds((prev) => ({
      ...prev,
      [activeRsvpEvent.id]: res.referenceCode,
    }));
    setRsvpPassCode(res.referenceCode);
  };

  const filteredTownHalls =
    townHallFilter === 'All'
      ? UPCOMING_TOWN_HALLS
      : UPCOMING_TOWN_HALLS.filter((event) => event.subCounty === townHallFilter);

  const activeTrack =
    READINESS_CHECKLISTS.find((t) => t.id === activeTrackId) ?? READINESS_CHECKLISTS[0];
  const readyCount = activeTrack.items.filter((item) => checkedItems[item.id]).length;
  const totalCount = activeTrack.items.length;
  const readyPercent = Math.round((readyCount / totalCount) * 100);

  const toggleChecklistItem = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetActiveChecklist = () => {
    setCheckedItems((prev) => {
      const next = { ...prev };
      activeTrack.items.forEach((item) => {
        delete next[item.id];
      });
      return next;
    });
  };

  const handleCopyChecklist = async () => {
    const lines = [
      `${activeTrack.title} (${readyCount}/${totalCount} Ready)`,
      '--------------------------------------------',
      ...activeTrack.items.map(
        (item) => `${checkedItems[item.id] ? '[x]' : '[ ]'} ${item.label}`
      ),
      '',
      activeTrack.submissionNote,
    ];
    const ok = await copyTextToClipboard(lines.join('\n'));
    if (ok) {
      setChecklistCopied(true);
      window.setTimeout(() => setChecklistCopied(false), 3000);
    }
  };

  const heroPhoto = PAGE_HERO_MEDIA['kilifi-hub'];

  return (
    <div>
      {/* Bespoke Constituent Portal & Sub-County Command Hero */}
      <section className="border-b border-[#E4E0D8] bg-[#FAF9F6] pt-5 pb-9 sm:pt-8 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-xs font-medium text-[#52525B]"
          >
            <a
              href={PAGE_TO_PATH.home}
              onClick={(e) => handleAnchorClick(e, 'home')}
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#7A1C24] hover:underline"
            >
              Home
            </a>
            <ChevronRight className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
            <span className="font-semibold text-[#5C1319]">Kilifi Hub</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Title, Context & Quick-Jump Service Bar */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                  Constituent Services &amp; 2027 Vision Portal
                </p>
              </div>

              <h1 className="mt-3 font-serif text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.08] tracking-tight text-[#1A1A1A] text-balance">
                Serving Families Across All Seven Kilifi Sub-Counties
              </h1>

              <p className="mt-4 max-w-2xl text-[16px] leading-[1.65] text-[#3F3F46] sm:text-[17px]">
                Explore sub-county delivery, RSVP for upcoming town halls, prepare bursary or chama
                documents, and connect directly with our Malindi and Kilifi Town liaison desks.
              </p>

              {/* Constituent Quick-Jump Strip */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#E4E0D8] pt-5">
                <a
                  href="#hub-subcounty-explorer"
                  className="inline-flex min-h-[44px] items-center border border-[#DDD7CD] bg-white px-4 text-xs font-semibold uppercase tracking-[0.11em] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
                >
                  7 Sub-Counties
                </a>
                <a
                  href="#upcoming-town-halls"
                  className="inline-flex min-h-[44px] items-center border border-[#DDD7CD] bg-white px-4 text-xs font-semibold uppercase tracking-[0.11em] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
                >
                  Town Hall Calendar
                </a>
                <a
                  href="#empowerment-readiness"
                  className="inline-flex min-h-[44px] items-center border border-[#DDD7CD] bg-white px-4 text-xs font-semibold uppercase tracking-[0.11em] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
                >
                  Bursary &amp; Chama Checklist
                </a>
                <a
                  href="#liaison-offices"
                  className="inline-flex min-h-[44px] items-center border border-[#DDD7CD] bg-white px-4 text-xs font-semibold uppercase tracking-[0.11em] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
                >
                  Liaison Desks
                </a>
                {onOpenDonate && (
                  <button
                    type="button"
                    onClick={onOpenDonate}
                    className="inline-flex min-h-[44px] items-center gap-2 bg-[#5C1319] px-4 text-xs font-semibold uppercase tracking-[0.11em] text-white transition-colors hover:bg-[#161618]"
                  >
                    <HeartHandshake className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                    <span>Support Movement</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right Column: Kilifi Field Photo + Sub-County Command Card */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden border border-[#E4E0D8] bg-[#5C1319] text-white shadow-lg">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={heroPhoto.src}
                    alt={heroPhoto.alt}
                    referrerPolicy="no-referrer"
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-[center_18%]"
                  />
                </div>

                <div className="p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EAB34B]">
                    7 Sub-Counties · 35 Electoral Wards
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#FAF9F6]/90">
                    Malindi · Kilifi North · Kilifi South · Magarini · Ganze · Kaloleni · Rabai
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-white/15 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setVisionError('');
                        setVisionRefCode(null);
                        setVisionModalOpen(true);
                      }}
                      className="inline-flex min-h-[44px] items-center gap-2 bg-[#D99B26] px-4 text-xs font-bold uppercase tracking-[0.12em] text-[#161618] transition-colors hover:bg-white whitespace-nowrap"
                    >
                      <span>Submit Ward Priority</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <a
                      href="#upcoming-town-halls"
                      className="inline-flex min-h-[44px] items-center text-xs font-semibold uppercase tracking-[0.12em] text-[#EAB34B] hover:text-white hover:underline whitespace-nowrap"
                    >
                      RSVP Town Halls
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick-Action Modules on Pure White Surface */}
      <section className="border-b border-[#E4E0D8] bg-white py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
            <Reveal delay={0}>
              <article className="group flex h-full flex-col justify-between border-b border-[#E4E0D8] pb-8 md:border-b-0 md:pb-0">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                    Education &amp; Capital
                  </p>
                  <h2 className="mt-2 font-serif text-[22px] font-bold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#7A1C24] sm:text-[24px]">
                    Bursary &amp; Empowerment Programs
                  </h2>
                  <p className="mt-3 text-[16px] leading-[1.65] text-[#52525B] sm:text-[17px]">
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
                      Read program guide
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-[#D99B26] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#5C1319]"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            </Reveal>

            <Reveal delay={100}>
              <article className="group flex h-full flex-col justify-between border-b border-[#E4E0D8] pb-8 md:border-b-0 md:pb-0">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                    Community Listening
                  </p>
                  <h2 className="mt-2 font-serif text-[22px] font-bold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#7A1C24] sm:text-[24px]">
                    Share Your Vision for Kilifi 2027
                  </h2>
                  <p className="mt-3 text-[16px] leading-[1.65] text-[#52525B] sm:text-[17px]">
                    Submit ward priorities on coastal feeder roads, clean water lines, school
                    infrastructure, and youth enterprise support directly to the coordination desk.
                  </p>
                </div>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setVisionError('');
                      setVisionRefCode(null);
                      setVisionModalOpen(true);
                    }}
                    className="inline-flex min-h-[48px] items-center gap-2 text-sm font-semibold text-[#5C1319] transition-colors hover:text-[#1A1A1A]"
                  >
                    <span className="inline-block after:block after:h-[2px] after:origin-left after:scale-x-0 after:bg-[#D99B26] after:transition-transform after:duration-300 after:content-[''] group-hover:after:scale-x-100">
                      Submit ward priority
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-[#D99B26] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#5C1319]"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            </Reveal>

            <Reveal delay={200}>
              <article className="group flex h-full flex-col justify-between">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                    Press &amp; Journalists
                  </p>
                  <h2 className="mt-2 font-serif text-[22px] font-bold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#7A1C24] sm:text-[24px]">
                    Download Press &amp; Media Kit
                  </h2>
                  <p className="mt-3 text-[16px] leading-[1.65] text-[#52525B] sm:text-[17px]">
                    Download verified biographical milestones, high-resolution press portraits, public
                    service reform records, and liaison desk contacts.
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-4">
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

                  <a
                    href={`${PAGE_TO_PATH.media}#media-press-kit`}
                    onClick={(e) =>
                      handleAnchorClick(e, 'media', { scrollToId: 'media-press-kit' })
                    }
                    className="inline-flex min-h-[48px] items-center text-xs font-semibold uppercase tracking-[0.11em] text-[#7A1C24] underline underline-offset-4 hover:text-[#1A1A1A]"
                  >
                    Full Photo Kit
                  </a>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Module 1: Interactive Kilifi 7 Sub-County & Ward Explorer */}
      <SubCountyExplorer
        sectionId="hub-subcounty-explorer"
        surface="alabaster"
        onActionClick={handleOpenVisionForSubCounty}
        actionLabel="Share Priority for This Sub-County"
      />

      {/* Module 2A: Upcoming Kilifi Engagements & Town Halls */}
      <section
        id="upcoming-town-halls"
        aria-label="Upcoming Kilifi Engagements and Town Halls"
        className="border-b border-[#E4E0D8] bg-white py-12 md:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-6 flex flex-col gap-4 border-b border-[#E4E0D8] pb-5 md:mb-8 md:pb-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                    Civic Listening &amp; Outreach Schedule
                  </p>
                </div>
                <h2 className="mt-3 font-serif text-[clamp(1.75rem,3.6vw,2.65rem)] font-bold leading-[1.12] tracking-tight text-[#1A1A1A] text-balance">
                  Upcoming Kilifi Engagements &amp; Town Halls
                </h2>
              </div>
              <p className="max-w-md text-[16px] leading-[1.65] text-[#52525B] sm:text-[17px]">
                Filter listening barazas, Huduma Mashinani camps, and women’s cooperative forums by
                sub-county to reserve a seat in advance.
              </p>
            </div>
          </Reveal>

          {/* Sub-County Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter upcoming town halls by sub-county"
            className="mt-6 flex items-center gap-5 overflow-x-auto no-scrollbar border-b border-[#E4E0D8] pb-2 md:flex-wrap md:pb-3"
          >
            {TOWN_HALL_FILTERS.map((filter) => {
              const isActive = townHallFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setTownHallFilter(filter)}
                  className={`relative inline-flex min-h-[48px] shrink-0 items-center whitespace-nowrap text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? 'text-[#5C1319]'
                      : 'text-[#52525B] hover:text-[#1A1A1A]'
                  }`}
                >
                  <span>{filter === 'All' ? 'All Sub-Counties' : filter}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#D99B26]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {filteredTownHalls.map((event, idx) => {
              const confirmedCode = confirmedEventIds[event.id];
              return (
                <Reveal key={event.id} delay={(idx % 3) * 100}>
                  <article className="flex h-full flex-col justify-between border-b border-[#E4E0D8] pb-8">
                    <div>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                        {event.subCounty} · {event.ward}
                      </p>

                      <h3 className="mt-2 font-serif text-[22px] font-bold leading-snug text-[#1A1A1A]">
                        {event.title}
                      </h3>

                      <div className="mt-4 space-y-2 border-y border-[#E4E0D8] py-3.5 text-sm text-[#1A1A1A]">
                        <p className="flex items-center gap-2 font-medium tabular-nums">
                          <Calendar
                            className="h-4 w-4 shrink-0 text-[#D99B26]"
                            aria-hidden="true"
                          />
                          <span>
                            {event.date} · {event.time}
                          </span>
                        </p>
                        <p className="flex items-start gap-2 text-[#52525B]">
                          <MapPin
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#7A1C24]"
                            aria-hidden="true"
                          />
                          <span>{event.venue}</span>
                        </p>
                      </div>

                      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#52525B]">
                        {event.focusArea}
                      </p>

                      <p className="mt-2 text-[16px] leading-[1.65] text-[#52525B] sm:text-[17px]">
                        {event.summary}
                      </p>
                    </div>

                    <div className="mt-6">
                      {confirmedCode ? (
                        <button
                          type="button"
                          onClick={() => openRsvpModal(event)}
                          className="inline-flex min-h-[48px] w-full items-center justify-between gap-2 border border-[#D99B26] bg-[#F3EFEA] px-5 text-xs font-bold uppercase tracking-[0.12em] text-[#5C1319] transition-colors hover:bg-[#FAF9F6]"
                        >
                          <span className="inline-flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                            <span>RSVP Confirmed · {confirmedCode}</span>
                          </span>
                          <span className="underline">View Pass</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openRsvpModal(event)}
                          className="inline-flex min-h-[48px] w-full items-center justify-between gap-2 bg-[#5C1319] px-5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-[#161618]"
                        >
                          <span>RSVP to Attend</span>
                          <ArrowRight className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Module 2B: Interactive Student Bursary & Women's Chama Readiness Guide */}
      <section
        id="empowerment-readiness"
        aria-label="Interactive Student Bursary and Women Chama Readiness Guide"
        className="border-b border-[#E4E0D8] bg-[#F3EFEA] py-12 md:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-6 flex flex-col gap-4 border-b border-[#E4E0D8] pb-5 md:mb-8 md:pb-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                    Application Readiness Guide
                  </p>
                </div>
                <h2 className="mt-2.5 font-serif text-[clamp(1.75rem,3.6vw,2.5rem)] font-bold leading-[1.12] tracking-tight text-[#1A1A1A] text-balance">
                  Student Bursary &amp; Tuinuke (*222#) Chama Checklist
                </h2>
              </div>
              <p className="max-w-md text-[16px] leading-[1.62] text-[#52525B] sm:text-[17px]">
                Check off each required document before visiting your ward desk or dialing *222# to
                ensure zero processing delays.
              </p>
            </div>
          </Reveal>

          {/* Checklist Track Switcher */}
          <div className="mt-6 flex flex-col gap-4 border-b border-[#E4E0D8] pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label="Choose readiness checklist track"
              className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:pb-0"
            >
              {READINESS_CHECKLISTS.map((track) => {
                const isActive = track.id === activeTrack.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveTrackId(track.id);
                      setChecklistCopied(false);
                    }}
                    className={`relative inline-flex min-h-[48px] shrink-0 items-center px-4 text-xs font-semibold uppercase tracking-[0.11em] transition-colors whitespace-nowrap sm:px-5 ${
                      isActive
                        ? 'bg-[#5C1319] text-white'
                        : 'border border-[#E4E0D8] bg-[#FAF9F6] text-[#1A1A1A] hover:border-[#5C1319]'
                    }`}
                  >
                    <span>{track.tabLabel}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[3px] bg-[#D99B26]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] tabular-nums">
                <ClipboardCheck className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                <span>
                  {readyCount} / {totalCount} Ready
                </span>
              </div>

              <button
                type="button"
                onClick={resetActiveChecklist}
                className="inline-flex min-h-[48px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#52525B] transition-colors hover:text-[#7A1C24]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Checklist Progress & Interactive Rows */}
          <div className="mt-8 border border-[#E4E0D8] bg-[#FAF9F6] p-6 sm:p-10">
            <div className="flex flex-col gap-4 border-b border-[#E4E0D8] pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">
                  {activeTrack.title}
                </h3>
                <p className="mt-1.5 text-[16px] leading-[1.65] text-[#52525B] sm:text-[17px]">
                  {activeTrack.subtitle}
                </p>
              </div>
              <span className="font-serif text-2xl font-bold tabular-nums text-[#5C1319]">
                {readyPercent}% Complete
              </span>
            </div>

            <div className="mt-4 h-1.5 w-full bg-[#E4E0D8]" aria-hidden="true">
              <div
                style={{ width: `${readyPercent}%` }}
                className="h-full bg-[#D99B26] transition-[width] duration-300 ease-out"
              />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-x-10 divide-y divide-[#E4E0D8] md:grid-cols-2 md:divide-y-0">
              {activeTrack.items.map((item, idx) => {
                const isChecked = Boolean(checkedItems[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="checkbox"
                    aria-checked={isChecked}
                    onClick={() => toggleChecklistItem(item.id)}
                    className="group flex min-h-[72px] w-full items-start gap-4 border-b border-[#E4E0D8] py-5 text-left transition-colors hover:bg-[#F3EFEA]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center border transition-colors ${
                        isChecked
                          ? 'border-[#5C1319] bg-[#5C1319] text-[#D99B26]'
                          : 'border-[#1A1A1A]/30 bg-white text-transparent group-hover:border-[#5C1319]'
                      }`}
                    >
                      <Check className="h-4 w-4 stroke-[2.5]" />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span
                        className={`block font-serif text-lg font-bold leading-snug transition-colors ${
                          isChecked ? 'text-[#52525B] line-through' : 'text-[#1A1A1A]'
                        }`}
                      >
                        <span className="mr-2 font-sans text-xs font-semibold tabular-nums text-[#7A1C24] no-underline">
                          0{idx + 1}.
                        </span>
                        {item.label}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-[#52525B]">
                        {item.hint}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl text-sm font-medium text-[#52525B]">
                {activeTrack.submissionNote}
              </p>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyChecklist}
                  className="inline-flex min-h-[48px] items-center gap-2 border border-[#5C1319] bg-white px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] transition-colors hover:bg-[#5C1319] hover:text-white whitespace-nowrap"
                >
                  {checklistCopied ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                      <span>Checklist Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Checklist</span>
                    </>
                  )}
                </button>

                <a
                  href="#liaison-offices"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('liaison-offices')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex min-h-[48px] items-center gap-2 bg-[#5C1319] px-5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#161618] whitespace-nowrap"
                >
                  <span>Visit Liaison Desk</span>
                  <ArrowRight className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Liaison Offices & Official Channels on Warm Alabaster */}
      <section id="liaison-offices" className="bg-[#FAF9F6] py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {LIAISON_OFFICES.map((office, idx) => (
              <Reveal key={office.name} delay={idx * 100} className="lg:col-span-4">
                <article className="group flex h-full flex-col justify-between border-b border-[#E4E0D8] pb-8 lg:border-b-0 lg:pb-0">
                  <div>
                    <EditorialImage
                      src={office.image.src}
                      alt={office.image.alt}
                      aspectClass="aspect-[3/2]"
                      radiusClass="rounded-sm"
                      objectPositionClass="object-[center_18%]"
                      zoomOnHover
                    />

                    <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                      Constituent Office · {office.region}
                    </p>
                    <h2 className="mt-2 font-serif text-[22px] font-bold leading-snug text-[#1A1A1A] sm:text-[24px]">
                      {office.name}
                    </h2>
                    <p className="mt-3 text-[16px] leading-[1.65] text-[#52525B] sm:text-[17px]">
                      {office.address} · <span className="tabular-nums">{office.hours}</span>
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-[#E4E0D8] pt-4 text-sm text-[#1A1A1A]">
                      {office.services.map((srv) => (
                        <li key={srv} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#D99B26]"
                          />
                          <span>{srv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.1em] text-[#5C1319]">
                    {office.contactNote}
                  </p>
                </article>
              </Reveal>
            ))}

            <Reveal delay={200} className="lg:col-span-4">
              <div className="flex h-full flex-col justify-between border border-[#E4E0D8] bg-white p-6 sm:p-7">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                    Verified Broadcasts &amp; Updates
                  </p>
                  <h2 className="mt-2 font-serif text-[22px] font-bold text-[#1A1A1A] sm:text-[24px]">
                    Official Digital Channels (<span className="text-[#5C1319]">@HonJumwa</span>)
                  </h2>
                  <p className="mt-3 text-[16px] leading-[1.62] text-[#52525B]">
                    Follow live town hall broadcasts, coastal rallies, ministerial briefings, and
                    grassroots empowerment announcements across our verified platforms.
                  </p>
                </div>

                <div className="mt-6 flex flex-col divide-y divide-[#E4E0D8] border-y border-[#E4E0D8]">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target={social.target}
                      rel={social.rel}
                      aria-label={social.ariaLabel}
                      className="group flex min-h-[52px] items-center justify-between gap-3 py-3 text-sm text-[#1A1A1A] transition-colors hover:text-[#5C1319] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span
                          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow-sm transition-transform duration-200 group-hover:scale-105 ${social.brandSurfaceClass}`}
                        >
                          <SocialIcon platform={social.id} className="h-[17px] w-[17px]" />
                        </span>
                        <span className="min-w-0 truncate">
                          <span className="block font-semibold text-[#1A1A1A] group-hover:text-[#5C1319]">
                            {social.platform}
                          </span>
                          <span className="block truncate text-xs text-[#52525B]">
                            {social.handle}
                          </span>
                        </span>
                      </span>
                      <ExternalLink
                        className="h-4 w-4 shrink-0 text-[#D99B26] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#5C1319]"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <GrassrootsSignupBanner sectionId="grassroots-network" surface="sand" />

      <NextStepCountdown
        eyebrow="Continue Exploring"
        targetTitle="Home Overview"
        onContinue={() => onNavigate('home')}
        resetKey="kilifi-hub"
      />

      {/* Town Hall RSVP Modal */}
      {activeRsvpEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#161618]/70 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={`RSVP for ${activeRsvpEvent.title}`}
          onClick={() => setActiveRsvpEvent(null)}
        >
          <div
            className="max-h-[90dvh] w-full max-w-xl overflow-y-auto border border-[#E4E0D8] bg-[#FAF9F6] p-5 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E4E0D8] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                  {activeRsvpEvent.subCounty} · {activeRsvpEvent.date}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-bold text-[#1A1A1A]">
                  {activeRsvpEvent.title}
                </h3>
                <p className="mt-1 text-sm text-[#52525B]">
                  {activeRsvpEvent.venue} · {activeRsvpEvent.time}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveRsvpEvent(null)}
                aria-label="Close RSVP dialog"
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-[#E4E0D8] bg-[#F3EFEA] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {rsvpPassCode ? (
              <div className="mt-6 bg-[#5C1319] p-6 text-white sm:p-7">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#EAB34B]" />
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#EAB34B]">
                      Seat Reserved · Reference {rsvpPassCode}
                    </p>
                    <h4 className="mt-1 font-serif text-2xl font-bold text-white">
                      See You in {activeRsvpEvent.subCounty}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#FAF9F6]/85">
                      Confirmed for{' '}
                      <span className="font-semibold text-white">{activeRsvpEvent.venue}</span> on{' '}
                      <span className="font-semibold text-white">{activeRsvpEvent.date}</span> (
                      {activeRsvpEvent.time}). Please arrive 15 minutes early for ward check-in.
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <a
                        href={buildWhatsAppCoordinatorUrl(
                          `Join me at Hon. Aisha Jumwa's ${activeRsvpEvent.title} on ${activeRsvpEvent.date} at ${activeRsvpEvent.venue}. Ref: ${rsvpPassCode}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center gap-2 border border-white/30 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:border-[#D99B26] hover:text-[#EAB34B]"
                      >
                        <MessageCircle className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                        <span>Share Invite</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setActiveRsvpEvent(null)}
                        className="min-h-[48px] bg-[#D99B26] px-6 text-xs font-bold uppercase tracking-[0.14em] text-[#1A1A1A] transition-colors hover:bg-white"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleRsvpSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]"
                  >
                    Full Name
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    value={rsvpName}
                    onChange={(e) => setRsvpName(e.target.value)}
                    placeholder="e.g. Halima Karisa"
                    className={MODAL_INPUT_CLASS}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rsvp-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]"
                    >
                      Mobile / WhatsApp Number
                    </label>
                    <input
                      id="rsvp-phone"
                      type="tel"
                      value={rsvpPhone}
                      onChange={(e) => setRsvpPhone(e.target.value)}
                      placeholder="07XX XXX XXX"
                      className={MODAL_INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-seats"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]"
                    >
                      Attendees
                    </label>
                    <select
                      id="rsvp-seats"
                      value={rsvpSeats}
                      onChange={(e) => setRsvpSeats(e.target.value)}
                      className={MODAL_INPUT_CLASS}
                    >
                      <option value="1">1 Resident</option>
                      <option value="2">2 Residents</option>
                      <option value="5">Chama / Youth Delegation (5)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rsvp-ward"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]"
                  >
                    Ward or Community Group
                  </label>
                  <input
                    id="rsvp-ward"
                    type="text"
                    value={rsvpWard}
                    onChange={(e) => setRsvpWard(e.target.value)}
                    placeholder="Your ward or chama name"
                    className={MODAL_INPUT_CLASS}
                  />
                </div>

                {rsvpError && (
                  <p className="text-sm font-medium text-[#7A1C24]" role="alert">
                    {rsvpError}
                  </p>
                )}

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveRsvpEvent(null)}
                    className="min-h-[48px] border border-[#E4E0D8] bg-[#F3EFEA] px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1A1A] transition-colors hover:border-[#1A1A1A]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={rsvpSubmitting}
                    className="min-h-[48px] bg-[#5C1319] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#7A1C24] disabled:opacity-60"
                  >
                    {rsvpSubmitting ? 'Reserving...' : 'Confirm RSVP'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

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
            className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto border border-[#E4E0D8] bg-[#FAF9F6] p-5 shadow-2xl sm:p-8"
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
                  <p className="mt-2 text-[16px] leading-[1.65] text-[#52525B] sm:text-[17px]">
                    <span className="font-semibold text-[#1A1A1A]">Eligibility:</span>{' '}
                    {item.eligibility}
                  </p>
                  <p className="mt-2 text-[16px] leading-[1.65] text-[#52525B] sm:text-[17px]">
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
            className="max-h-[90dvh] w-full max-w-xl overflow-y-auto border border-[#E4E0D8] bg-[#FAF9F6] p-5 shadow-2xl sm:p-8"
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

            {visionRefCode ? (
              <div className="mt-6 border-y border-[#E4E0D8] py-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D99B26]" />
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]">
                      Logged · Ref {visionRefCode}
                    </p>
                    <h4 className="mt-1 font-serif text-xl font-bold text-[#1A1A1A]">
                      Priority Recorded for {visionWard}
                    </h4>
                    <p className="mt-2 text-[16px] leading-[1.65] text-[#52525B] sm:text-[17px]">
                      Thank you for contributing under{' '}
                      <span className="font-semibold text-[#7A1C24]">{visionFocus}</span>. Your
                      input helps shape ward consultations across Kilifi County.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setVisionModalOpen(false);
                        setVisionNote('');
                        setVisionContact('');
                        setVisionRefCode(null);
                      }}
                      className="mt-5 min-h-[48px] bg-[#5C1319] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#7A1C24]"
                    >
                      Done
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleVisionSubmit} noValidate className="mt-6 space-y-5">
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
                    value={visionNote}
                    onChange={(e) => setVisionNote(e.target.value)}
                    placeholder="Describe a road, school facility, water point, or empowerment priority in your ward..."
                    className={MODAL_INPUT_CLASS}
                  />
                </div>

                <div>
                  <label
                    htmlFor="vision-contact"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]"
                  >
                    Your Phone or Email (Optional, for ward follow-up)
                  </label>
                  <input
                    id="vision-contact"
                    type="text"
                    value={visionContact}
                    onChange={(e) => setVisionContact(e.target.value)}
                    placeholder="07XX XXX XXX or email"
                    className={MODAL_INPUT_CLASS}
                  />
                </div>

                {visionError && (
                  <p className="text-sm font-medium text-[#7A1C24]" role="alert">
                    {visionError}
                  </p>
                )}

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
                    disabled={visionSubmitting}
                    className="min-h-[48px] bg-[#5C1319] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#7A1C24] disabled:opacity-60"
                  >
                    {visionSubmitting ? 'Recording...' : 'Submit Vision'}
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
