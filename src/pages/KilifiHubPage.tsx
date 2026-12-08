import { FormEvent, MouseEvent, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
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
  PRESS_KIT_ASSETS,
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
import { ModalPortal } from '../components/ModalPortal';
import { NextStepCountdown } from '../components/NextStepCountdown';
import { HeroBreadcrumbTrail, StickySubNavBreadcrumbs } from '../components/PageBreadcrumbs';
import { Reveal } from '../components/Reveal';
import { SubCountyExplorer } from '../components/SubCountyExplorer';
import { SocialIcon } from '../components/SocialIcon';
import { SOCIAL_LINKS } from '../config/socialLinks';
import { copyTextToClipboard } from '../utils/clipboard';
import { downloadPressDossierPdf, downloadPressKitZip } from '../utils/pressKitGenerator';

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
  'mt-1.5 min-h-[48px] w-full rounded-sm border border-[#CFC8BC] bg-white px-3.5 py-2.5 text-[16px] text-[#1A1A1A] placeholder:text-[#71717A] transition-colors focus:border-[#5C1319] focus:outline-none focus:ring-2 focus:ring-[#5C1319]/15';

const MODAL_SELECT_CLASS =
  'min-h-[48px] w-full appearance-none rounded-sm border border-[#CFC8BC] bg-white py-2.5 pl-3.5 pr-10 text-[16px] text-[#1A1A1A] transition-colors focus:border-[#5C1319] focus:outline-none focus:ring-2 focus:ring-[#5C1319]/15';

export function KilifiHubPage({
  onNavigate,
  onOpenDonate,
}: KilifiHubPageProps) {
  const [selectedSubCountyId, setSelectedSubCountyId] = useState<KilifiSubCountyId>('Malindi');
  const [bursaryModalOpen, setBursaryModalOpen] = useState(false);
  const [visionModalOpen, setVisionModalOpen] = useState(false);
  const [mediaKitStatus, setMediaKitStatus] = useState<'idle' | 'building' | 'done'>('idle');

  // Ward Priority Submission state
  const [visionFocus, setVisionFocus] = useState('Roads & Coastal Connectivity');
  const [visionWard, setVisionWard] = useState(KILIFI_SUB_COUNTIES[0]);
  const [visionNote, setVisionNote] = useState('');
  const [visionContact, setVisionContact] = useState('');
  const [visionError, setVisionError] = useState('');
  const [visionFieldErrors, setVisionFieldErrors] = useState<Record<string, string>>({});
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
  const [rsvpFieldErrors, setRsvpFieldErrors] = useState<Record<string, string>>({});
  const [rsvpSubmitting, setRsvpSubmitting] = useState(false);
  const [rsvpPassCode, setRsvpPassCode] = useState<string | null>(null);
  const [confirmedEventIds, setConfirmedEventIds] = useState<Record<string, string>>({});

  // Empowerment Readiness Checklist state
  const [activeTrackId, setActiveTrackId] = useState<'bursary' | 'tuinuke-ngaaf'>('bursary');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [checklistCopied, setChecklistCopied] = useState(false);

  const handleJumpToSubCounty = (id: KilifiSubCountyId) => {
    setSelectedSubCountyId(id);
    document
      .getElementById('hub-subcounty-explorer')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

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

  const handleDownloadMediaKit = async () => {
    if (mediaKitStatus === 'building') return;
    setMediaKitStatus('building');
    try {
      await downloadPressKitZip(PRESS_KIT_ASSETS);
      setMediaKitStatus('done');
      trackConversionEvent('press_kit_downloaded', { source: 'kilifi-hub', format: 'zip' });
      window.setTimeout(() => setMediaKitStatus('idle'), 3500);
    } catch {
      downloadPressDossierPdf();
      setMediaKitStatus('idle');
    }
  };

  const handleVisionSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (visionSubmitting) return;
    setVisionSubmitting(true);
    setVisionError('');
    setVisionFieldErrors({});

    const res = await submitWardPriority({
      ward: visionWard,
      pillar: visionFocus,
      proposal: visionNote,
      contact: visionContact,
    });

    setVisionSubmitting(false);
    if (!res.ok) {
      setVisionFieldErrors(res.fieldErrors ?? {});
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
    setVisionFieldErrors({});
    setVisionRefCode(null);
    setVisionModalOpen(true);
  };

  const openRsvpModal = (event: TownHallEvent) => {
    setActiveRsvpEvent(event);
    setRsvpWard(event.ward);
    setRsvpError('');
    setRsvpFieldErrors({});
    setRsvpPassCode(confirmedEventIds[event.id] ?? null);
  };

  const handleRsvpSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeRsvpEvent || rsvpSubmitting) return;
    setRsvpSubmitting(true);
    setRsvpError('');
    setRsvpFieldErrors({});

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
      setRsvpFieldErrors(res.fieldErrors ?? {});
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

  return (
    <div>
      {/* Bespoke Photo-Free 7-Sub-County Constituent Switchboard Hero */}
      <section className="border-b border-[#E4E0D8] bg-[#FAF9F6] pt-5 pb-9 sm:pt-8 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E0D8] pb-3">
            <HeroBreadcrumbTrail
              pageId="kilifi-hub"
              pageLabel="Kilifi Hub"
              subCategoryLabel={`${selectedSubCountyId} · Services`}
              onNavigate={onNavigate}
              onResetSubCategory={() =>
                document
                  .getElementById('hub-subcounty-explorer')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              tone="light"
            />

            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24] tabular-nums">
              7 Sub-Counties · 35 Electoral Wards
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Title, Context & Direct Priority Submission CTAs */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                  Constituent Services &amp; 2027 Vision Portal
                </p>
              </div>

              <h1 className="mt-3 font-serif text-[clamp(2rem,4.4vw,3.2rem)] font-bold leading-[1.08] tracking-tight text-[#1A1A1A] text-balance">
                Serving Families Across All Seven Kilifi Sub-Counties
              </h1>

              <p className="mt-4 max-w-xl text-[16px] leading-[1.65] text-[#3F3F46] sm:text-[17px]">
                Select your sub-county to inspect ward delivery records, reserve seats for upcoming
                town halls, prepare bursary or chama checklists, and send ward priorities directly to
                our liaison desks.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={() => {
                    setVisionError('');
                    setVisionRefCode(null);
                    setVisionModalOpen(true);
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#5C1319] px-6 text-xs font-bold uppercase tracking-[0.13em] text-white transition-colors hover:bg-[#161618] whitespace-nowrap"
                >
                  <span>Submit Ward Priority</span>
                  <ArrowRight className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                </button>

                {onOpenDonate && (
                  <button
                    type="button"
                    onClick={onOpenDonate}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#5C1319]/40 bg-white px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] transition-colors hover:border-[#5C1319] hover:bg-[#F3EFEA] whitespace-nowrap"
                  >
                    <HeartHandshake className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                    <span>Support Movement</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right Column: Interactive Photo-Free 7 Sub-Counties Constituent Switchboard */}
            <div className="lg:col-span-6">
              <div className="border border-[#E4E0D8] border-t-[3px] border-t-[#5C1319] bg-white p-5 shadow-sm sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E0D8] pb-3.5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                      Kilifi Sub-County Directory
                    </p>
                    <p className="mt-0.5 text-sm text-[#52525B]">
                      Jump directly to any sub-county dossier &amp; 2027 agenda
                    </p>
                  </div>
                  <a
                    href="#liaison-offices"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById('liaison-offices')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] underline underline-offset-4 hover:text-[#1A1A1A]"
                  >
                    Liaison Desks
                  </a>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {KILIFI_SUB_COUNTY_PROFILES.map((sc) => {
                    const isSelected = sc.id === selectedSubCountyId;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => handleJumpToSubCounty(sc.id)}
                        className={`flex min-h-[62px] flex-col justify-between border px-3 py-2.5 text-left transition-colors ${
                          isSelected
                            ? 'border-[#5C1319] bg-[#5C1319] text-white'
                            : 'border-[#E4E0D8] bg-[#FAF9F6] text-[#1A1A1A] hover:border-[#5C1319] hover:bg-white'
                        }`}
                      >
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-[0.11em] tabular-nums ${
                            isSelected ? 'text-[#EAB34B]' : 'text-[#7A1C24]'
                          }`}
                        >
                          {sc.wards.length} Wards
                        </span>
                        <span className="mt-1 font-serif text-sm font-bold leading-tight">
                          {sc.id}
                        </span>
                      </button>
                    );
                  })}

                  <a
                    href="#upcoming-town-halls"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById('upcoming-town-halls')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="flex min-h-[62px] flex-col justify-between border border-[#D99B26]/65 bg-[#F3EFEA] px-3 py-2.5 text-left transition-colors hover:border-[#5C1319] hover:bg-white"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[#7A1C24]">
                      Schedule
                    </span>
                    <span className="mt-1 inline-flex items-center justify-between font-serif text-sm font-bold leading-tight text-[#5C1319]">
                      <span>Town Halls</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                    </span>
                  </a>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2 border-t border-[#E4E0D8] pt-4 sm:grid-cols-3">
                  <a
                    href="#empowerment-readiness"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById('empowerment-readiness')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex min-h-[44px] items-center justify-between border border-[#E4E0D8] bg-[#FAF9F6] px-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
                  >
                    <span>Bursary Checklist</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setBursaryModalOpen(true)}
                    className="inline-flex min-h-[44px] items-center justify-between border border-[#E4E0D8] bg-[#FAF9F6] px-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
                  >
                    <span>Tuinuke *222# Guide</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                  </button>

                  <a
                    href="#grassroots-network"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById('grassroots-network')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex min-h-[44px] items-center justify-between border border-[#E4E0D8] bg-[#FAF9F6] px-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
                  >
                    <span>Join Movement</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StickySubNavBreadcrumbs
        pageId="kilifi-hub"
        pageLabel="Kilifi Hub"
        onNavigateHome={() => onNavigate('home')}
        items={[
          { id: 'hub-quick-services', label: 'Quick Services', sectionId: 'hub-quick-services' },
          {
            id: 'hub-subcounty-explorer',
            label: `${selectedSubCountyId} (7 Sub-Counties)`,
            sectionId: 'hub-subcounty-explorer',
          },
          { id: 'upcoming-town-halls', label: 'Town Halls', sectionId: 'upcoming-town-halls' },
          {
            id: 'empowerment-readiness',
            label: 'Bursary & *222# Checklist',
            sectionId: 'empowerment-readiness',
          },
          { id: 'liaison-offices', label: 'Liaison Desks', sectionId: 'liaison-offices' },
          { id: 'grassroots-network', label: 'Join Movement', sectionId: 'grassroots-network' },
        ]}
      />

      {/* Quick-Action Modules on Pure White Surface */}
      <section
        id="hub-quick-services"
        className="scroll-mt-28 border-b border-[#E4E0D8] bg-white py-10 md:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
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
                    disabled={mediaKitStatus === 'building'}
                    className="inline-flex min-h-[48px] items-center gap-2 text-sm font-semibold text-[#5C1319] transition-colors hover:text-[#1A1A1A] disabled:opacity-60"
                  >
                    <span className="inline-block after:block after:h-[2px] after:origin-left after:scale-x-0 after:bg-[#D99B26] after:transition-transform after:duration-300 after:content-[''] group-hover:after:scale-x-100">
                      {mediaKitStatus === 'building'
                        ? 'Preparing press kit...'
                        : mediaKitStatus === 'done'
                        ? 'Press kit (.ZIP) downloaded'
                        : 'Download press kit (.ZIP)'}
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
                    PDF Dossier &amp; Photos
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
        activeSubCountyId={selectedSubCountyId}
        onSelectSubCounty={setSelectedSubCountyId}
        onActionClick={handleOpenVisionForSubCounty}
        actionLabel="Share Priority for This Sub-County"
      />

      {/* Module 2A: Upcoming Kilifi Engagements & Town Halls */}
      <section
        id="upcoming-town-halls"
        aria-label="Upcoming Kilifi Engagements and Town Halls"
        className="scroll-mt-28 border-b border-[#E4E0D8] bg-white py-10 md:py-14"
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
              <div className="max-w-md space-y-3">
                <p className="text-[16px] leading-[1.65] text-[#52525B] sm:text-[17px]">
                  Filter scheduled listening barazas, Huduma Mashinani camps, and women’s
                  cooperative forums by sub-county to reserve a seat in advance.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setVisionFocus('Request Ward Baraza / Community Listening Visit');
                    setVisionError('');
                    setVisionRefCode(null);
                    setVisionModalOpen(true);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] underline decoration-[#D99B26] decoration-2 underline-offset-4 hover:text-[#1A1A1A]"
                >
                  <span>Request a Baraza in Your Ward</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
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
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.13em]">
                        <span className="text-[#7A1C24]">
                          {event.subCounty} · {event.ward}
                        </span>
                        <span className="text-[#52525B]">Upcoming · Open RSVP</span>
                      </div>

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
        className="scroll-mt-28 border-b border-[#E4E0D8] bg-[#F3EFEA] py-10 md:py-14"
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

              <div className="grid shrink-0 grid-cols-1 gap-3 sm:flex sm:items-center">
                <button
                  type="button"
                  onClick={handleCopyChecklist}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 border border-[#5C1319] bg-white px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] transition-colors hover:bg-[#5C1319] hover:text-white sm:w-auto whitespace-nowrap"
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
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#5C1319] px-5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#161618] sm:w-auto whitespace-nowrap"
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
      <section id="liaison-offices" className="scroll-mt-28 bg-[#FAF9F6] py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {LIAISON_OFFICES.map((office, idx) => (
              <Reveal key={office.name} delay={idx * 100}>
                <article className="group flex h-full flex-col justify-between border-b border-[#E4E0D8] pb-8 md:border-b-0 md:pb-0">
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

            <Reveal delay={200} className="md:col-span-2 lg:col-span-1">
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
      <ModalPortal
        open={Boolean(activeRsvpEvent)}
        onClose={() => setActiveRsvpEvent(null)}
        ariaLabel={
          activeRsvpEvent ? `RSVP for ${activeRsvpEvent.title}` : 'Town Hall RSVP'
        }
      >
        {activeRsvpEvent && (
          <div
            className="flex max-h-[88dvh] w-full max-w-xl flex-col overflow-hidden border border-[#E4E0D8] bg-[#FAF9F6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Pinned Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#E4E0D8] bg-[#FAF9F6] px-5 py-4 sm:px-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                  {activeRsvpEvent.subCounty} · {activeRsvpEvent.date}
                </p>
                <h3 className="mt-1 font-serif text-xl font-bold text-[#1A1A1A] sm:text-2xl">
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
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#E4E0D8] bg-[#F3EFEA] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7">
              {rsvpPassCode ? (
                <div className="bg-[#5C1319] p-6 text-white">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#EAB34B]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#EAB34B]">
                        Seat Reserved · Reference {rsvpPassCode}
                      </p>
                      <h4 className="mt-1 font-serif text-2xl font-bold text-white">
                        See You in {activeRsvpEvent.subCounty}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#FAF9F6]/85">
                        Confirmed for{' '}
                        <span className="font-semibold text-white">
                          {activeRsvpEvent.venue}
                        </span>{' '}
                        on{' '}
                        <span className="font-semibold text-white">
                          {activeRsvpEvent.date}
                        </span>{' '}
                        ({activeRsvpEvent.time}). Your sub-county coordinator will send an SMS
                        venue reminder within 24–48 hours; please arrive 15 minutes early for ward
                        check-in.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  id="rsvp-modal-form"
                  onSubmit={handleRsvpSubmit}
                  noValidate
                  className="space-y-4"
                >
                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="block text-xs font-bold uppercase tracking-[0.11em] text-[#1A1A1A]"
                    >
                      Full Name
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      aria-invalid={Boolean(rsvpFieldErrors.fullName)}
                      value={rsvpName}
                      onChange={(e) => {
                        setRsvpName(e.target.value);
                        if (rsvpFieldErrors.fullName) {
                          setRsvpFieldErrors((prev) => ({ ...prev, fullName: '' }));
                        }
                        if (rsvpError) setRsvpError('');
                      }}
                      placeholder="e.g. Halima Karisa"
                      className={`${MODAL_INPUT_CLASS} ${
                        rsvpFieldErrors.fullName
                          ? 'border-[#7A1C24] focus:border-[#7A1C24] focus:ring-[#7A1C24]/20'
                          : ''
                      }`}
                    />
                    {rsvpFieldErrors.fullName && (
                      <p className="mt-1 text-xs font-medium text-[#7A1C24]">
                        {rsvpFieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="rsvp-phone"
                        className="block text-xs font-bold uppercase tracking-[0.11em] text-[#1A1A1A]"
                      >
                        Mobile / WhatsApp Number
                      </label>
                      <input
                        id="rsvp-phone"
                        type="tel"
                        aria-invalid={Boolean(rsvpFieldErrors.phone)}
                        value={rsvpPhone}
                        onChange={(e) => {
                          setRsvpPhone(e.target.value);
                          if (rsvpFieldErrors.phone) {
                            setRsvpFieldErrors((prev) => ({ ...prev, phone: '' }));
                          }
                          if (rsvpError) setRsvpError('');
                        }}
                        placeholder="07XX XXX XXX"
                        className={`${MODAL_INPUT_CLASS} ${
                          rsvpFieldErrors.phone
                            ? 'border-[#7A1C24] focus:border-[#7A1C24] focus:ring-[#7A1C24]/20'
                            : ''
                        }`}
                      />
                      {rsvpFieldErrors.phone && (
                        <p className="mt-1 text-xs font-medium text-[#7A1C24]">
                          {rsvpFieldErrors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="rsvp-seats"
                        className="block text-xs font-bold uppercase tracking-[0.11em] text-[#1A1A1A]"
                      >
                        Attendees
                      </label>
                      <div className="relative mt-1.5">
                        <select
                          id="rsvp-seats"
                          value={rsvpSeats}
                          onChange={(e) => setRsvpSeats(e.target.value)}
                          className={MODAL_SELECT_CLASS}
                        >
                          <option value="1">1 Resident</option>
                          <option value="2">2 Residents</option>
                          <option value="5">Chama / Youth Delegation (5)</option>
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C1319]"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-ward"
                      className="block text-xs font-bold uppercase tracking-[0.11em] text-[#1A1A1A]"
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
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-sm border border-[#7A1C24]/30 bg-[#FEF2F2] px-3.5 py-2.5 text-sm font-medium text-[#7A1C24]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{rsvpError}</span>
                    </div>
                  )}

                  <p className="text-xs leading-relaxed text-[#52525B]">
                    Contact details are used strictly for Kilifi 2027 baraza attendance and SMS confirmations (24–48 hr follow-up) and are never shared with third parties.
                  </p>
                </form>
              )}
            </div>

            {/* Pinned Footer */}
            <div className="flex shrink-0 flex-col gap-2.5 border-t border-[#E4E0D8] bg-[#F3EFEA] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-end sm:px-7">
              {rsvpPassCode ? (
                <>
                  <a
                    href={buildWhatsAppCoordinatorUrl(
                      `Join me at Hon. Aisha Jumwa's ${activeRsvpEvent.title} on ${activeRsvpEvent.date} at ${activeRsvpEvent.venue}. Ref: ${rsvpPassCode}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#5C1319] bg-white px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] transition-colors hover:bg-[#5C1319] hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                    <span>Share Invite</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveRsvpEvent(null)}
                    className="min-h-[48px] bg-[#5C1319] px-6 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#161618]"
                  >
                    Done
                  </button>
                </>
              ) : (
                <div className="grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto sm:items-center">
                  <button
                    type="button"
                    onClick={() => setActiveRsvpEvent(null)}
                    className="min-h-[48px] border border-[#D8D2C7] bg-white px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1A1A] transition-colors hover:border-[#1A1A1A]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    form="rsvp-modal-form"
                    disabled={rsvpSubmitting}
                    className="min-h-[48px] bg-[#5C1319] px-6 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#161618] disabled:opacity-60"
                  >
                    {rsvpSubmitting ? 'Reserving...' : 'Confirm RSVP'}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </ModalPortal>

      {/* Bursary & Empowerment Modal */}
      <ModalPortal
        open={bursaryModalOpen}
        onClose={() => setBursaryModalOpen(false)}
        ariaLabel="Kilifi Bursary and Empowerment Programs Guide"
      >
        <div
          className="flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden border border-[#E4E0D8] bg-[#FAF9F6] shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Pinned Header */}
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#E4E0D8] bg-[#FAF9F6] px-5 py-4 sm:px-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                Constituent Resource Desk
              </p>
              <h3 className="mt-1 font-serif text-xl font-bold text-[#1A1A1A] sm:text-2xl">
                Bursary &amp; Empowerment Programs
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setBursaryModalOpen(false)}
              aria-label="Close program guide"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#E4E0D8] bg-[#F3EFEA] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 divide-y divide-[#E4E0D8] overflow-y-auto px-5 py-2 sm:px-7">
            {BURSARY_PROGRAM_GUIDE.map((item) => (
              <div key={item.program} className="py-5">
                <h4 className="font-serif text-lg font-bold text-[#1A1A1A]">
                  {item.program}
                </h4>
                <p className="mt-2 text-[15px] leading-[1.65] text-[#52525B] sm:text-[16px]">
                  <span className="font-semibold text-[#1A1A1A]">Eligibility:</span>{' '}
                  {item.eligibility}
                </p>
                <p className="mt-2 text-[15px] leading-[1.65] text-[#52525B] sm:text-[16px]">
                  <span className="font-semibold text-[#7A1C24]">How to Access:</span>{' '}
                  {item.howToAccess}
                </p>
              </div>
            ))}
          </div>

          {/* Pinned Footer */}
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[#E4E0D8] bg-[#F3EFEA] px-5 py-3.5 sm:px-7">
            <button
              type="button"
              onClick={() => {
                setBursaryModalOpen(false);
                document
                  .getElementById('empowerment-readiness')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex min-h-[48px] items-center gap-2 bg-[#5C1319] px-5 text-xs font-bold uppercase tracking-[0.13em] text-white transition-colors hover:bg-[#161618]"
            >
              <span>Open Readiness Checklist</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setBursaryModalOpen(false)}
              className="min-h-[48px] border border-[#D8D2C7] bg-white px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1A1A] transition-colors hover:border-[#1A1A1A]"
            >
              Close
            </button>
          </div>
        </div>
      </ModalPortal>

      {/* Share Your Vision 2027 Modal */}
      <ModalPortal
        open={visionModalOpen}
        onClose={() => setVisionModalOpen(false)}
        ariaLabel="Share Your Vision for Kilifi 2027"
      >
        <div
          className="flex max-h-[88dvh] w-full max-w-xl flex-col overflow-hidden border border-[#E4E0D8] bg-[#FAF9F6] shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Pinned Header */}
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#E4E0D8] bg-[#FAF9F6] px-5 py-4 sm:px-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                Kilifi 2027 Listening Desk
              </p>
              <h3 className="mt-1 font-serif text-xl font-bold text-[#1A1A1A] sm:text-2xl">
                Share Your Vision for Kilifi
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setVisionModalOpen(false)}
              aria-label="Close vision submission form"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#E4E0D8] bg-[#F3EFEA] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7">
            {visionRefCode ? (
              <div className="border border-[#E4E0D8] bg-white p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#D99B26]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]">
                      Logged · Ref {visionRefCode}
                    </p>
                    <h4 className="mt-1 font-serif text-xl font-bold text-[#1A1A1A]">
                      Priority Recorded for {visionWard}
                    </h4>
                    <p className="mt-2 text-[16px] leading-[1.65] text-[#52525B]">
                      Thank you for contributing under{' '}
                      <span className="font-semibold text-[#7A1C24]">{visionFocus}</span>. Your
                      proposal is routed to the Kilifi 2027 Policy Desk for review within{' '}
                      <span className="font-semibold text-[#1A1A1A]">5 working days</span>, and
                      used strictly for ward development planning.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <form
                id="vision-modal-form"
                onSubmit={handleVisionSubmit}
                noValidate
                className="space-y-4"
              >
                <div>
                  <label
                    htmlFor="vision-ward"
                    className="block text-xs font-bold uppercase tracking-[0.11em] text-[#1A1A1A]"
                  >
                    Your Sub-County / Ward
                  </label>
                  <div className="relative mt-1.5">
                    <select
                      id="vision-ward"
                      value={visionWard}
                      onChange={(e) => setVisionWard(e.target.value)}
                      className={MODAL_SELECT_CLASS}
                    >
                      {KILIFI_SUB_COUNTIES.map((w) => (
                        <option key={w} value={w}>
                          {w}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C1319]"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="vision-focus"
                    className="block text-xs font-bold uppercase tracking-[0.11em] text-[#1A1A1A]"
                  >
                    Key Priority Pillar
                  </label>
                  <div className="relative mt-1.5">
                    <select
                      id="vision-focus"
                      value={visionFocus}
                      onChange={(e) => setVisionFocus(e.target.value)}
                      className={MODAL_SELECT_CLASS}
                    >
                      <option>Roads &amp; Coastal Connectivity</option>
                      <option>Schools, Science Labs &amp; Bursaries</option>
                      <option>Clean Water &amp; Rural Electrification</option>
                      <option>Women’s Chamas &amp; Youth Enterprise</option>
                      <option>Request Ward Baraza / Community Listening Visit</option>
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C1319]"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="vision-note"
                    className="block text-xs font-bold uppercase tracking-[0.11em] text-[#1A1A1A]"
                  >
                    Specific Community Need or Proposal
                  </label>
                  <textarea
                    id="vision-note"
                    rows={3}
                    aria-invalid={Boolean(visionFieldErrors.proposal)}
                    value={visionNote}
                    onChange={(e) => {
                      setVisionNote(e.target.value);
                      if (visionFieldErrors.proposal) {
                        setVisionFieldErrors((prev) => ({ ...prev, proposal: '' }));
                      }
                      if (visionError) setVisionError('');
                    }}
                    placeholder="Describe a road, school facility, water point, or empowerment priority in your ward..."
                    className={`mt-1.5 w-full rounded-sm border bg-white px-3.5 py-2.5 text-[16px] text-[#1A1A1A] placeholder:text-[#71717A] transition-colors focus:outline-none focus:ring-2 ${
                      visionFieldErrors.proposal
                        ? 'border-[#7A1C24] focus:border-[#7A1C24] focus:ring-[#7A1C24]/20'
                        : 'border-[#CFC8BC] focus:border-[#5C1319] focus:ring-[#5C1319]/15'
                    }`}
                  />
                  {visionFieldErrors.proposal && (
                    <p className="mt-1 text-xs font-medium text-[#7A1C24]">
                      {visionFieldErrors.proposal}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="vision-contact"
                    className="block text-xs font-bold uppercase tracking-[0.11em] text-[#1A1A1A]"
                  >
                    Your Phone or Email (Optional, for ward follow-up)
                  </label>
                  <input
                    id="vision-contact"
                    type="text"
                    aria-invalid={Boolean(visionFieldErrors.contact)}
                    value={visionContact}
                    onChange={(e) => {
                      setVisionContact(e.target.value);
                      if (visionFieldErrors.contact) {
                        setVisionFieldErrors((prev) => ({ ...prev, contact: '' }));
                      }
                      if (visionError) setVisionError('');
                    }}
                    placeholder="07XX XXX XXX or email"
                    className={`${MODAL_INPUT_CLASS} ${
                      visionFieldErrors.contact
                        ? 'border-[#7A1C24] focus:border-[#7A1C24] focus:ring-[#7A1C24]/20'
                        : ''
                    }`}
                  />
                  {visionFieldErrors.contact && (
                    <p className="mt-1 text-xs font-medium text-[#7A1C24]">
                      {visionFieldErrors.contact}
                    </p>
                  )}
                </div>

                {visionError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-sm border border-[#7A1C24]/30 bg-[#FEF2F2] px-3.5 py-2.5 text-sm font-medium text-[#7A1C24]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{visionError}</span>
                  </div>
                )}

                <p className="text-xs leading-relaxed text-[#52525B]">
                  Proposals are logged for Kilifi 2027 ward planning and reviewed within 5 working days. Your contact details remain confidential.
                </p>
              </form>
            )}
          </div>

          {/* Pinned Action Footer */}
          <div className="flex shrink-0 items-center justify-end gap-3 border-t border-[#E4E0D8] bg-[#F3EFEA] px-5 py-3.5 sm:px-7">
            {visionRefCode ? (
              <button
                type="button"
                onClick={() => {
                  setVisionModalOpen(false);
                  setVisionNote('');
                  setVisionContact('');
                  setVisionRefCode(null);
                }}
                className="min-h-[48px] bg-[#5C1319] px-6 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#161618]"
              >
                Done
              </button>
            ) : (
              <div className="grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto sm:items-center">
                <button
                  type="button"
                  onClick={() => setVisionModalOpen(false)}
                  className="min-h-[48px] border border-[#D8D2C7] bg-white px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1A1A] transition-colors hover:border-[#1A1A1A]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="vision-modal-form"
                  disabled={visionSubmitting}
                  className="min-h-[48px] bg-[#5C1319] px-6 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#161618] disabled:opacity-60 whitespace-nowrap"
                >
                  {visionSubmitting ? 'Recording...' : 'Submit Vision'}
                </button>
              </div>
            )}
          </div>
        </div>
      </ModalPortal>
    </div>
  );
}
