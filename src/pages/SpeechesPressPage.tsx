import { MouseEvent, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MessageCircle,
  Search,
  Share2,
  X,
} from 'lucide-react';
import {
  ARCHIVED_ARTICLES,
  ArchivedArticle,
  FEATURED_SPEECHES,
  FeaturedSpeech,
  PRESS_KIT_ASSETS,
  PRESS_KIT_SECTIONS,
  PageId,
  PressKitSection,
  SectorId,
  WorkPillarFilter,
} from '../data/biographyData';
import {
  PAGE_TO_PATH,
  PLATFORM_INTEGRATIONS,
  buildWhatsAppCoordinatorUrl,
  trackConversionEvent,
} from '../config/platformConfig';
import { EditorialImage } from '../components/EditorialImage';
import { GrassrootsSignupBanner } from '../components/GrassrootsSignupBanner';
import { ModalPortal } from '../components/ModalPortal';
import { NextStepCountdown } from '../components/NextStepCountdown';
import {
  DrawerProgressHairline,
  useContainerScrollProgress,
} from '../components/ReadingProgress';
import { HeroBreadcrumbTrail, StickySubNavBreadcrumbs } from '../components/PageBreadcrumbs';
import { Reveal } from '../components/Reveal';
import { ShareQuoteModal, ShareableQuote } from '../components/ShareQuoteModal';
import { copyTextToClipboard } from '../utils/clipboard';
import { downloadPressDossierPdf, downloadPressKitZip } from '../utils/pressKitGenerator';

interface SpeechesPressPageProps {
  headerHidden?: boolean;
  onNavigate: (
    page: PageId,
    options?: {
      pillarFilter?: WorkPillarFilter;
      chapterId?: string;
      scrollToId?: string;
    }
  ) => void;
}

type PressFilter = 'all' | 'politics' | 'public_service' | 'philanthropy_advocacy';

const PRESS_FILTERS: { id: PressFilter; label: string }[] = [
  { id: 'all', label: 'All Coverage' },
  { id: 'politics', label: 'Coastal Leadership' },
  { id: 'public_service', label: 'Public Service' },
  { id: 'philanthropy_advocacy', label: 'Empowerment' },
];

function sectorDisplayLabel(sector: SectorId): string {
  switch (sector) {
    case 'public_service':
      return 'Public Service';
    case 'politics':
      return 'Coastal Leadership';
    case 'philanthropy_advocacy':
      return 'Women & Youth';
    case 'academics':
      return 'Education';
  }
}

export function SpeechesPressPage({
  headerHidden = false,
  onNavigate,
}: SpeechesPressPageProps) {
  const [pressFilter, setPressFilter] = useState<PressFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<ArchivedArticle | null>(null);
  const [activeSpeech, setActiveSpeech] = useState<FeaturedSpeech | null>(null);
  const [shareQuote, setShareQuote] = useState<ShareableQuote | null>(null);
  const articleDrawerScrollRef = useRef<HTMLDivElement | null>(null);
  const speechDrawerScrollRef = useRef<HTMLDivElement | null>(null);
  const articleReadPercent = useContainerScrollProgress(
    articleDrawerScrollRef,
    activeArticle?.id ?? 'none'
  );
  const speechReadPercent = useContainerScrollProgress(
    speechDrawerScrollRef,
    activeSpeech?.id ?? 'none'
  );

  // Media & Press Kit interactive state
  const [activeKitId, setActiveKitId] = useState<PressKitSection['id']>('short-bio');
  const [copiedKitId, setCopiedKitId] = useState<PressKitSection['id'] | null>(null);
  const [zipStatus, setZipStatus] = useState<'idle' | 'building' | 'done'>('idle');
  const [pdfDownloaded, setPdfDownloaded] = useState(false);

  const activeKitSection =
    PRESS_KIT_SECTIONS.find((sec) => sec.id === activeKitId) ?? PRESS_KIT_SECTIONS[0];

  const handleCopyKitSection = async () => {
    const ok = await copyTextToClipboard(activeKitSection.content);
    if (ok) {
      setCopiedKitId(activeKitSection.id);
      trackConversionEvent('press_kit_bio_copied', { section: activeKitSection.id });
      window.setTimeout(() => setCopiedKitId(null), 2800);
    }
  };

  const handleDownloadFullKit = async () => {
    if (zipStatus === 'building') return;
    setZipStatus('building');
    try {
      await downloadPressKitZip(PRESS_KIT_ASSETS);
      setZipStatus('done');
      trackConversionEvent('press_kit_downloaded', { format: 'zip' });
      window.setTimeout(() => setZipStatus('idle'), 3200);
    } catch {
      downloadPressDossierPdf();
      setZipStatus('idle');
    }
  };

  const handleDownloadDossierPdf = () => {
    downloadPressDossierPdf();
    setPdfDownloaded(true);
    trackConversionEvent('press_kit_downloaded', { format: 'pdf' });
    window.setTimeout(() => setPdfDownloaded(false), 3200);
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

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredArticles = ARCHIVED_ARTICLES.filter((article) => {
    const matchesSector = pressFilter === 'all' || article.sector === pressFilter;
    if (!matchesSector) return false;
    if (!normalizedQuery) return true;
    return (
      article.headline.toLowerCase().includes(normalizedQuery) ||
      article.publication.toLowerCase().includes(normalizedQuery) ||
      article.summary.toLowerCase().includes(normalizedQuery) ||
      article.transcriptBody.toLowerCase().includes(normalizedQuery)
    );
  });

  const articleQueue = filteredArticles.length > 1 ? filteredArticles : ARCHIVED_ARTICLES;
  const activeArticleIndex = activeArticle
    ? articleQueue.findIndex((item) => item.id === activeArticle.id)
    : -1;
  const nextArticle =
    activeArticle && articleQueue.length > 1
      ? articleQueue[(activeArticleIndex >= 0 ? activeArticleIndex + 1 : 0) % articleQueue.length]
      : null;

  const mediaWhatsAppUrl = buildWhatsAppCoordinatorUrl(
    'Media Inquiry — Requesting press accreditation or interview schedule with Hon. Aisha Jumwa.'
  );

  const headlineBriefings = FEATURED_SPEECHES.slice(0, 2);

  return (
    <div>
      {/* Bespoke Photo-Free Broadsheet Newsroom Masthead Hero */}
      <section className="border-b border-[#E4E0D8] bg-[#F3EFEA] pt-5 pb-9 sm:pt-8 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Masthead Double-Rule Edition Strip */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-y border-[#1A1A1A]/15 py-1.5">
            <HeroBreadcrumbTrail
              pageId="media"
              pageLabel="Highlights & Press"
              subCategoryLabel={activeKitSection.label}
              onNavigate={onNavigate}
              onResetSubCategory={() =>
                document.getElementById('media-press-kit')?.scrollIntoView({ behavior: 'smooth' })
              }
              tone="light"
            />

            <p className="hidden text-xs font-semibold uppercase tracking-[0.14em] text-[#52525B] sm:block tabular-nums">
              {FEATURED_SPEECHES.length} Keynotes · {ARCHIVED_ARTICLES.length} Verified Dispatches ·{' '}
              {PRESS_KIT_ASSETS.length} Cleared Press Portraits
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Masthead Serif Typography & Direct Press Actions */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                  Highlights &amp; Official Newsroom
                </p>
              </div>

              <h1 className="mt-3 font-serif text-[clamp(2rem,4.5vw,3.35rem)] font-bold leading-[1.06] tracking-tight text-[#1A1A1A] text-balance">
                Keynote Addresses, Press Kit &amp; Verified Dispatches
              </h1>

              <p className="mt-4 max-w-2xl text-[16px] leading-[1.65] text-[#3F3F46] sm:text-[17px]">
                Access official biographies, cleared print-ready portraits, parliamentary vetting
                remarks, and national coverage from People Daily, Citizen Digital, and Kenya News
                Agency.
              </p>

              {/* Direct Journalist & Reader Actions */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={handleDownloadFullKit}
                  disabled={zipStatus === 'building'}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#5C1319] px-5 text-xs font-bold uppercase tracking-[0.13em] text-white transition-colors hover:bg-[#161618] disabled:opacity-60 sm:w-auto whitespace-nowrap"
                >
                  <Download className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                  <span>
                    {zipStatus === 'building'
                      ? 'Preparing Press Kit (.ZIP)...'
                      : zipStatus === 'done'
                      ? 'Press Kit (.ZIP) Downloaded'
                      : 'Download Press Kit (.ZIP)'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadDossierPdf}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 border border-[#5C1319]/40 bg-white px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] transition-colors hover:border-[#5C1319] hover:bg-[#FAF9F6] sm:w-auto whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                  <span>{pdfDownloaded ? 'Dossier Downloaded' : 'Press Dossier (.PDF)'}</span>
                </button>

                <a
                  href={mediaWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 px-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] hover:underline sm:justify-start whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                  <span>Media Desk WhatsApp</span>
                </a>
              </div>
              <p className="mt-2.5 text-xs text-[#52525B]">
                ZIP bundle includes printable PDF dossier, formatted HTML kit, biographies, and all 4 cleared high-resolution portraits.
              </p>
            </div>

            {/* Right Column: Typographic Broadsheet Briefing Ledger (Photo-Free) */}
            <div className="lg:col-span-5">
              <div className="border border-[#E4E0D8] border-t-[3px] border-t-[#5C1319] bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center justify-between gap-2 border-b border-[#E4E0D8] pb-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                    On-Record Remarks Desk
                  </p>
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#52525B]">
                    Open Reader
                  </span>
                </div>

                <div className="divide-y divide-[#E4E0D8]">
                  {headlineBriefings.map((speech) => (
                    <button
                      key={speech.id}
                      type="button"
                      onClick={() => setActiveSpeech(speech)}
                      className="group flex w-full items-start justify-between gap-4 py-4 text-left transition-colors hover:bg-[#FAF9F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#7A1C24]">
                          {speech.topic} ·{' '}
                          <span className="tabular-nums text-[#52525B]">{speech.date}</span>
                        </p>
                        <p className="mt-1 font-serif text-base font-bold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#5C1319] sm:text-lg">
                          {speech.title}
                        </p>
                        <p className="mt-1 text-xs text-[#52525B]">
                          {speech.venue} · {speech.duration}
                        </p>
                      </div>
                      <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#E4E0D8] bg-[#FAF9F6] text-[#5C1319] transition-colors group-hover:border-[#5C1319] group-hover:bg-[#5C1319] group-hover:text-white">
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-2 flex items-center justify-between gap-3 border-t border-[#E4E0D8] pt-3.5 text-xs">
                  <a
                    href="#cleared-press-photos"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById('cleared-press-photos')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="font-semibold uppercase tracking-[0.12em] text-[#5C1319] underline decoration-[#D99B26] decoration-2 underline-offset-4 hover:text-[#1A1A1A]"
                  >
                    Cleared Press Photos
                  </a>
                  <span className="text-[#52525B]">Accredited Print &amp; Broadcast</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StickySubNavBreadcrumbs
        pageId="media"
        pageLabel="Highlights & Press"
        navbarHidden={headerHidden}
        onNavigateHome={() => onNavigate('home')}
        items={[
          { id: 'media-press-kit', label: 'Press Kit', sectionId: 'media-press-kit' },
          { id: 'cleared-press-photos', label: 'Press Photos', sectionId: 'cleared-press-photos' },
          { id: 'featured-speeches', label: 'Speeches', sectionId: 'featured-speeches' },
          { id: 'press-dispatches', label: 'Dispatches', sectionId: 'press-dispatches' },
          { id: 'media-grassroots', label: 'Join Movement', sectionId: 'media-grassroots' },
        ]}
      />

      {/* Complete Media & Press Kit Section on Warm Alabaster */}
      <section
        id="media-press-kit"
        aria-label="Official Media and Press Kit"
        className="scroll-mt-28 border-b border-[#E4E0D8] bg-[#FAF9F6] py-12 md:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col gap-4 border-b border-[#E4E0D8] pb-5 md:mb-8 md:pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                Journalist &amp; Coordinator Resource Desk
              </p>
              <h2 className="mt-1.5 font-serif text-[clamp(1.4rem,2.8vw,2rem)] font-bold text-[#1A1A1A]">
                Official Media &amp; Press Kit
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Choose press kit text section"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:pb-0"
            >
              {PRESS_KIT_SECTIONS.map((sec) => {
                const isActive = sec.id === activeKitSection.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveKitId(sec.id)}
                    className={`relative inline-flex min-h-[48px] items-center px-4 text-xs font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#5C1319] text-white'
                        : 'border border-[#E4E0D8] bg-white text-[#1A1A1A] hover:border-[#5C1319]'
                    }`}
                  >
                    <span>{sec.label}</span>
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
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Bio & Achievements Panel */}
            <div className="border border-[#E4E0D8] bg-white p-6 sm:p-8 lg:col-span-8">
              <div className="flex flex-col gap-4 border-b border-[#E4E0D8] pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                    {activeKitSection.label}
                  </p>
                  <p className="mt-0.5 text-sm text-[#52525B]">{activeKitSection.wordCountNote}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyKitSection}
                    className="inline-flex min-h-[48px] items-center gap-2 bg-[#5C1319] px-5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#161618] whitespace-nowrap"
                  >
                    {copiedKitId === activeKitSection.id ? (
                      <>
                        <Check className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                        <span>Copied Bio Text</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                        <span>Copy {activeKitSection.label.split(' ')[0]}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadFullKit}
                    disabled={zipStatus === 'building'}
                    className="inline-flex min-h-[48px] items-center gap-2 border border-[#E4E0D8] bg-[#F3EFEA] px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319] disabled:opacity-60 whitespace-nowrap"
                  >
                    <Download className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                    <span>
                      {zipStatus === 'building'
                        ? 'Preparing ZIP...'
                        : zipStatus === 'done'
                        ? 'Downloaded (.ZIP)'
                        : 'Full Kit (.ZIP)'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadDossierPdf}
                    className="inline-flex min-h-[48px] items-center gap-2 border border-[#E4E0D8] bg-white px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] transition-colors hover:border-[#5C1319] whitespace-nowrap"
                  >
                    <Download className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                    <span>{pdfDownloaded ? 'Downloaded' : 'PDF Dossier'}</span>
                  </button>
                </div>
              </div>

              <div className="mt-5 whitespace-pre-line text-[16px] leading-[1.7] text-[#1A1A1A]">
                {activeKitSection.content}
              </div>
            </div>

            {/* Media Liaison Contact Desk */}
            <aside className="flex flex-col justify-between bg-[#5C1319] p-6 text-white sm:p-7 lg:col-span-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EAB34B]">
                  Media Inquiries &amp; Accreditation
                </p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-white">
                  Press &amp; Communications Desk
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#FAF9F6]/85">
                  Journalists, broadcast producers, and forum organizers can request interview
                  slots, embargoed remarks, and event accreditation via our Kilifi &amp; Malindi
                  liaison desks.
                </p>

                <dl className="mt-5 space-y-3 border-t border-white/15 pt-4 text-sm">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#EAB34B]">
                      Kilifi Coordinating Office
                    </dt>
                    <dd className="mt-0.5 text-[#FAF9F6]/90">
                      Mombasa–Malindi Highway · P.O. Box 118–80108, Kilifi Town
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#EAB34B]">
                      Malindi Constituency Desk
                    </dt>
                    <dd className="mt-0.5 text-[#FAF9F6]/90">
                      Civic Road Corridor · P.O. Box 420–80200, Malindi
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-white/15 pt-5">
                {PLATFORM_INTEGRATIONS.pressEmail && (
                  <a
                    href={`mailto:${PLATFORM_INTEGRATIONS.pressEmail}?subject=${encodeURIComponent(
                      'Media & Press Inquiry — Office of Hon. Aisha Jumwa'
                    )}`}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#D99B26] px-4 text-xs font-bold uppercase tracking-[0.13em] text-[#161618] transition-colors hover:bg-white"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email Press Desk</span>
                  </a>
                )}

                <a
                  href={mediaWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#D99B26] px-4 text-xs font-bold uppercase tracking-[0.13em] text-[#161618] transition-colors hover:bg-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Media Desk</span>
                </a>

                <a
                  href={`${PAGE_TO_PATH['kilifi-hub']}#liaison-offices`}
                  onClick={(e) =>
                    handleAnchorClick(e, 'kilifi-hub', { scrollToId: 'liaison-offices' })
                  }
                  className="flex min-h-[48px] w-full items-center justify-between border border-white/30 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-[#D99B26] hover:text-[#EAB34B]"
                >
                  <span>Office Locations &amp; Hours</span>
                  <ArrowRight className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                </a>
              </div>
            </aside>
          </div>

          {/* High-Resolution Official Press Photographs (Direct Semantic Downloads) */}
          <div id="cleared-press-photos" className="scroll-mt-28 mt-10 border-t border-[#E4E0D8] pt-8">
            <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#7A1C24]">
                  Cleared Editorial Assets
                </p>
                <h3 className="mt-1 font-serif text-xl font-bold text-[#1A1A1A] sm:text-2xl">
                  High-Resolution Press Photographs
                </h3>
              </div>
              <span className="text-xs font-medium text-[#52525B]">
                Cleared for print, broadcast &amp; digital editorial attribution
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PRESS_KIT_ASSETS.map((asset) => (
                <article
                  key={asset.id}
                  className="flex flex-col justify-between border border-[#E4E0D8] bg-white p-4"
                >
                  <div>
                    <EditorialImage
                      src={asset.photo.src}
                      alt={asset.photo.alt}
                      aspectClass="aspect-[3/2]"
                      radiusClass="rounded-sm"
                      objectPositionClass="object-[center_18%]"
                    />
                    <h4 className="mt-3 font-serif text-base font-bold text-[#1A1A1A]">
                      {asset.title}
                    </h4>
                    <p className="mt-0.5 text-xs text-[#52525B]">{asset.usageNote}</p>
                  </div>

                  <a
                    href={asset.photo.src}
                    download={asset.photo.assetFilename}
                    onClick={() =>
                      trackConversionEvent('press_photo_downloaded', {
                        asset: asset.id,
                      })
                    }
                    className="mt-4 inline-flex min-h-[44px] w-full items-center justify-between border border-[#E4E0D8] bg-[#FAF9F6] px-3.5 text-xs font-semibold uppercase tracking-[0.11em] text-[#5C1319] transition-colors hover:border-[#5C1319] hover:bg-[#5C1319] hover:text-white"
                  >
                    <span>Download Photo</span>
                    <Download className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Speeches: Crisp White Surface with 3-Column Editorial Grid */}
      <section
        id="featured-speeches"
        aria-label="Featured Speeches and Broadcasts"
        className="scroll-mt-28 border-b border-[#E4E0D8] bg-white py-12 md:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col gap-3 border-b border-[#E4E0D8] pb-5 md:mb-8 md:pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                Public Addresses
              </p>
              <h2 className="mt-1.5 font-serif text-[clamp(1.5rem,3vw,2.25rem)] font-bold text-[#1A1A1A]">
                Featured Speeches &amp; Keynotes
              </h2>
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#52525B]">
              Read full remarks or prepare a shareable quote card
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {FEATURED_SPEECHES.map((speech, idx) => (
              <Reveal key={speech.id} delay={idx * 100}>
                <article className="group flex h-full flex-col justify-between border-b border-[#E4E0D8] pb-8 md:border-b-0 md:pb-0">
                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveSpeech(speech)}
                      className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
                    >
                      <EditorialImage
                        src={speech.image.src}
                        alt={speech.image.alt}
                        aspectClass="aspect-[3/2]"
                        radiusClass="rounded-sm"
                        objectPositionClass="object-[center_18%]"
                        zoomOnHover
                      />
                    </button>

                    <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                      {speech.topic} ·{' '}
                      <span className="tabular-nums text-[#52525B]">{speech.date}</span>
                    </p>

                    <h3 className="mt-2 font-serif text-[22px] font-bold leading-snug text-[#1A1A1A] sm:text-[24px]">
                      <button
                        type="button"
                        onClick={() => setActiveSpeech(speech)}
                        className="text-left transition-colors group-hover:text-[#7A1C24] hover:text-[#7A1C24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
                      >
                        {speech.title}
                      </button>
                    </h3>

                    <p className="mt-3 text-[16px] leading-[1.65] text-[#52525B] sm:text-[17px]">
                      {speech.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveSpeech(speech)}
                      className="inline-flex min-h-[48px] items-center gap-2 text-sm font-semibold text-[#5C1319] transition-colors hover:text-[#1A1A1A]"
                    >
                      <span className="inline-block after:block after:h-[2px] after:origin-left after:scale-x-0 after:bg-[#D99B26] after:transition-transform after:duration-300 after:content-[''] group-hover:after:scale-x-100">
                        Read remarks
                      </span>
                      <ArrowRight
                        className="h-4 w-4 text-[#D99B26] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#5C1319]"
                        aria-hidden="true"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setShareQuote({
                          text: speech.remarksExcerpt[0],
                          attribution: 'Hon. Aisha Jumwa Karisa Katana',
                          context: `${speech.venue} · ${speech.date}`,
                        })
                      }
                      className="inline-flex min-h-[48px] items-center gap-1.5 px-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] transition-colors hover:bg-[#F3EFEA] whitespace-nowrap"
                    >
                      <Share2 className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                      <span>Share Quote</span>
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Searchable Highlights & Press Newsroom on Warm Alabaster */}
      <section
        id="press-dispatches"
        aria-label="Press Highlights Archive"
        className="scroll-mt-28 bg-[#FAF9F6] py-12 md:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col gap-5 border-b border-[#E4E0D8] pb-5 md:mb-8 md:pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                Verified Media Record
              </p>
              <h2 className="mt-1.5 font-serif text-[clamp(1.5rem,3vw,2.25rem)] font-bold text-[#1A1A1A]">
                Press Dispatches Archive
              </h2>
              <p className="mt-2 text-[16px] leading-[1.65] text-[#52525B] sm:text-[17px]">
                Search by keyword, filter by topic, or open a shareable quote card.
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:items-end">
              <div className="relative w-full lg:w-72">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A1C24]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search press coverage..."
                  aria-label="Search press articles"
                  className="min-h-[48px] w-full rounded-sm border border-[#CFC8BC] bg-white pl-10 pr-3 text-[16px] text-[#1A1A1A] placeholder:text-[#71717A] transition-colors focus:border-[#5C1319] focus:outline-none focus:ring-2 focus:ring-[#5C1319]/15 sm:text-sm"
                />
              </div>

              <div
                role="tablist"
                aria-label="Filter press highlights"
                className="flex items-center gap-5 overflow-x-auto no-scrollbar border-b border-[#E4E0D8] sm:flex-wrap sm:border-b-0"
              >
                {PRESS_FILTERS.map((filter) => {
                  const isActive = pressFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setPressFilter(filter.id)}
                      className={`relative inline-flex min-h-[48px] shrink-0 items-center whitespace-nowrap text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                        isActive
                          ? 'text-[#5C1319]'
                          : 'text-[#52525B] hover:text-[#1A1A1A]'
                      }`}
                    >
                      <span>{filter.label}</span>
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
            </div>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="mt-10 border-y border-[#E4E0D8] bg-[#F3EFEA]/60 py-12 text-center">
              <p className="font-serif text-2xl font-bold text-[#1A1A1A]">
                No matching dispatches found
              </p>
              <p className="mt-2 text-[17px] text-[#52525B]">
                Try clearing your search term or selecting “All Coverage”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setPressFilter('all');
                }}
                className="mt-6 min-h-[48px] bg-[#5C1319] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#7A1C24]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
              {filteredArticles.map((article, idx) => (
                <Reveal key={article.id} delay={(idx % 3) * 100}>
                  <article className="group flex h-full flex-col justify-between border-b border-[#E4E0D8] pb-8">
                    <div>
                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
                      >
                        <EditorialImage
                          src={article.image.src}
                          alt={article.image.alt}
                          aspectClass="aspect-[3/2]"
                          radiusClass="rounded-sm"
                          objectPositionClass="object-[center_18%]"
                          zoomOnHover
                        />
                      </button>

                      <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                        {article.publication} · {sectorDisplayLabel(article.sector)} ·{' '}
                        <span className="tabular-nums text-[#52525B]">{article.date}</span>
                      </p>

                      <h3 className="mt-2 font-serif text-[22px] font-bold leading-snug text-[#1A1A1A] sm:text-[24px]">
                        <button
                          type="button"
                          onClick={() => setActiveArticle(article)}
                          className="text-left transition-colors group-hover:text-[#7A1C24] hover:text-[#7A1C24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
                        >
                          {article.headline}
                        </button>
                      </h3>

                      <p className="mt-3 text-[16px] leading-[1.65] text-[#52525B] sm:text-[17px]">
                        {article.summary}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="inline-flex min-h-[48px] items-center gap-2 text-sm font-semibold text-[#5C1319] transition-colors hover:text-[#1A1A1A]"
                      >
                        <span className="inline-block after:block after:h-[2px] after:origin-left after:scale-x-0 after:bg-[#D99B26] after:transition-transform after:duration-300 after:content-[''] group-hover:after:scale-x-100">
                          Read dispatch
                        </span>
                        <ArrowRight
                          className="h-4 w-4 text-[#D99B26] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#5C1319]"
                          aria-hidden="true"
                        />
                      </button>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setShareQuote({
                              text: article.featuredQuote,
                              attribution: 'Hon. Aisha Jumwa Karisa Katana',
                              context: `${article.publication} · ${article.date}`,
                              sourceUrl: article.url,
                            })
                          }
                          aria-label={`Share quote from ${article.publication}`}
                          className="inline-flex min-h-[48px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#5C1319] transition-colors hover:text-[#7A1C24] whitespace-nowrap"
                        >
                          <Share2 className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                          <span>Quote</span>
                        </button>

                        <a
                          href={article.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open original ${article.publication} source`}
                          className="inline-flex min-h-[48px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#52525B] transition-colors hover:text-[#7A1C24] whitespace-nowrap"
                        >
                          <span>Source</span>
                          <ExternalLink className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <GrassrootsSignupBanner sectionId="media-grassroots" surface="sand" />

      <NextStepCountdown
        eyebrow="Up Next · Constituent Portal"
        targetTitle="Kilifi Hub"
        onContinue={() => onNavigate('kilifi-hub')}
        resetKey="media"
      />

      {/* Slide-over Article Reader Drawer */}
      <ModalPortal
        open={Boolean(activeArticle)}
        onClose={() => setActiveArticle(null)}
        align="right"
        zIndexClass="z-[70]"
        ariaLabel={activeArticle ? activeArticle.headline : 'Dispatch Article Reader'}
      >
        {activeArticle && (
          <div
            className="flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-[#E4E0D8] bg-[#FAF9F6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative shrink-0 bg-[#F3EFEA]">
              <div className="flex items-start justify-between gap-4 border-b border-[#E4E0D8] px-5 py-4 sm:px-8">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]">
                    {activeArticle.publication} ·{' '}
                    <span className="tabular-nums text-[#52525B]">{activeArticle.date}</span> ·{' '}
                    <span className="tabular-nums text-[#5C1319]">
                      {articleReadPercent}% Read
                    </span>
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-bold leading-snug text-[#1A1A1A] sm:text-2xl">
                    {activeArticle.headline}
                  </h3>
                  <p className="mt-1 text-xs text-[#52525B]">By {activeArticle.author}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Close article reader"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#E4E0D8] bg-[#FAF9F6] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <DrawerProgressHairline progress={articleReadPercent} />
            </div>

            <div
              ref={articleDrawerScrollRef}
              className="flex-1 overflow-y-auto px-5 py-6 sm:px-8"
            >
              <EditorialImage
                src={activeArticle.image.src}
                alt={activeArticle.image.alt}
                caption={activeArticle.image.caption}
                aspectClass="aspect-[3/2]"
                radiusClass="rounded-sm"
                objectPositionClass="object-[center_18%]"
              />

              <div className="mt-8 space-y-5">
                {activeArticle.transcriptBody
                  .split('\n\n')
                  .map((p) => p.trim())
                  .filter(Boolean)
                  .map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={`text-[17px] leading-[1.65] text-[#1A1A1A] sm:text-[18px] ${
                        idx === 0 ? 'editorial-dropcap' : ''
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
              </div>

              {nextArticle && (
                <div className="mt-10 border-t border-[#E4E0D8] pt-8">
                  <NextStepCountdown
                    variant="compact"
                    eyebrow="Next Press Dispatch"
                    targetTitle={nextArticle.headline}
                    scrollContainerRef={articleDrawerScrollRef}
                    resetKey={activeArticle.id}
                    onContinue={() => {
                      setActiveArticle(nextArticle);
                      if (articleDrawerScrollRef.current) {
                        articleDrawerScrollRef.current.scrollTop = 0;
                      }
                    }}
                  />
                </div>
              )}
            </div>

            <div className="grid shrink-0 grid-cols-1 gap-2.5 border-t border-[#E4E0D8] bg-[#F3EFEA] px-5 py-3.5 sm:flex sm:items-center sm:justify-between sm:px-8">
              <button
                type="button"
                onClick={() =>
                  setShareQuote({
                    text: activeArticle.featuredQuote,
                    attribution: 'Hon. Aisha Jumwa Karisa Katana',
                    context: `${activeArticle.publication} · ${activeArticle.date}`,
                    sourceUrl: activeArticle.url,
                  })
                }
                className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#5C1319] bg-white px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] transition-colors hover:bg-[#5C1319] hover:text-white"
              >
                <Share2 className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                <span>Share Quote Card</span>
              </button>

              <a
                href={activeArticle.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#5C1319] px-5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#7A1C24]"
              >
                <span>Open Original Dispatch</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </ModalPortal>

      {/* Slide-over Speech Remarks Drawer */}
      <ModalPortal
        open={Boolean(activeSpeech)}
        onClose={() => setActiveSpeech(null)}
        align="right"
        zIndexClass="z-[70]"
        ariaLabel={activeSpeech ? activeSpeech.title : 'Keynote Remarks Reader'}
      >
        {activeSpeech && (
          <div
            className="flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-[#E4E0D8] bg-[#FAF9F6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative shrink-0 bg-[#F3EFEA]">
              <div className="flex items-start justify-between gap-4 border-b border-[#E4E0D8] px-5 py-4 sm:px-8">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]">
                    {activeSpeech.topic} ·{' '}
                    <span className="tabular-nums text-[#52525B]">{activeSpeech.date}</span> ·{' '}
                    <span className="tabular-nums text-[#5C1319]">
                      {speechReadPercent}% Read
                    </span>
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-bold leading-snug text-[#1A1A1A] sm:text-2xl">
                    {activeSpeech.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#52525B]">
                    {activeSpeech.venue} · {activeSpeech.duration}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveSpeech(null)}
                  aria-label="Close speech highlights"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#E4E0D8] bg-[#FAF9F6] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <DrawerProgressHairline progress={speechReadPercent} />
            </div>

            <div
              ref={speechDrawerScrollRef}
              className="flex-1 space-y-8 overflow-y-auto px-5 py-6 sm:px-8"
            >
              <EditorialImage
                src={activeSpeech.image.src}
                alt={activeSpeech.image.alt}
                caption={activeSpeech.image.caption}
                aspectClass="aspect-[3/2]"
                radiusClass="rounded-sm"
                objectPositionClass="object-[center_18%]"
              />

              <div className="border-y border-[#E4E0D8] py-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                  Key Address Takeaways
                </h4>
                <ul className="mt-4 space-y-3">
                  {activeSpeech.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="text-[17px] leading-[1.65] text-[#1A1A1A]">
                      <span className="mr-1.5 font-serif font-bold text-[#7A1C24]">
                        {idx + 1}.
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#52525B]">
                  Selected Remarks
                </h4>
                {activeSpeech.remarksExcerpt.map((quote, idx) => (
                  <div key={idx} className="border-b border-[#E4E0D8] pb-5">
                    <blockquote className="font-serif text-xl italic leading-relaxed text-[#1A1A1A]">
                      “{quote}”
                    </blockquote>
                    <button
                      type="button"
                      onClick={() =>
                        setShareQuote({
                          text: quote,
                          attribution: 'Hon. Aisha Jumwa Karisa Katana',
                          context: `${activeSpeech.venue} · ${activeSpeech.date}`,
                        })
                      }
                      className="mt-2 inline-flex min-h-[48px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] transition-colors hover:text-[#7A1C24]"
                    >
                      <Share2 className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                      <span>Share This Quote</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid shrink-0 grid-cols-1 gap-2.5 border-t border-[#E4E0D8] bg-[#F3EFEA] px-5 py-3.5 sm:flex sm:items-center sm:justify-between sm:px-8">
              <button
                type="button"
                onClick={() =>
                  setShareQuote({
                    text: activeSpeech.remarksExcerpt[0],
                    attribution: 'Hon. Aisha Jumwa Karisa Katana',
                    context: `${activeSpeech.venue} · ${activeSpeech.date}`,
                  })
                }
                className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#5C1319] bg-white px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] transition-colors hover:bg-[#5C1319] hover:text-white"
              >
                <Share2 className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                <span>Share Lead Quote</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveSpeech(null)}
                className="inline-flex min-h-[48px] items-center justify-center bg-[#5C1319] px-6 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#161618]"
              >
                Close Remarks
              </button>
            </div>
          </div>
        )}
      </ModalPortal>

      {/* Branded Shareable Quote Modal */}
      <ShareQuoteModal quote={shareQuote} onClose={() => setShareQuote(null)} />
    </div>
  );
}
