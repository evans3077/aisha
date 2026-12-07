import { PageId, WorkPillarFilter } from '../data/biographyData';

export const SITE_ORIGIN = 'https://aisha-alpha-ashy.vercel.app';

export const PAGE_TO_PATH: Record<PageId, string> = {
  home: '/',
  biography: '/biography',
  work: '/impact',
  media: '/speeches-press',
  'kilifi-hub': '/kilifi-hub',
};

export function getPageFromPath(pathname: string): PageId {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';

  if (normalized === '/biography' || normalized.startsWith('/biography/')) {
    return 'biography';
  }
  if (
    normalized === '/impact' ||
    normalized.startsWith('/impact/') ||
    normalized === '/our-work' ||
    normalized.startsWith('/our-work/')
  ) {
    return 'work';
  }
  if (
    normalized === '/speeches-press' ||
    normalized.startsWith('/speeches-press/') ||
    normalized === '/press' ||
    normalized === '/media'
  ) {
    return 'media';
  }
  if (normalized === '/kilifi-hub' || normalized.startsWith('/kilifi-hub/')) {
    return 'kilifi-hub';
  }

  return 'home';
}

const VALID_CHAPTER_IDS = new Set([
  'chapter-takaungu-roots',
  'chapter-kilifi-mandate',
  'chapter-public-service',
  'chapter-women-empowerment',
]);

const VALID_PILLAR_FILTERS = new Set<WorkPillarFilter>([
  'all',
  'public-service',
  'kilifi-ngcdf',
  'women-youth',
]);

export function parseRouteSelectionFromUrl(
  pathname: string,
  search: string,
  hash: string
): {
  page: PageId;
  chapterId?: string;
  pillarFilter?: WorkPillarFilter;
} {
  const page = getPageFromPath(pathname);
  const params = new URLSearchParams(search);
  const cleanHash = hash.replace(/^#/, '');

  let chapterId: string | undefined;
  const queryChapter = params.get('chapter');
  if (queryChapter && VALID_CHAPTER_IDS.has(queryChapter)) {
    chapterId = queryChapter;
  } else if (cleanHash && VALID_CHAPTER_IDS.has(cleanHash)) {
    chapterId = cleanHash;
  } else if (page === 'biography') {
    const slug = pathname.replace(/\/+$/, '').split('/').filter(Boolean)[1];
    if (slug && VALID_CHAPTER_IDS.has(slug)) {
      chapterId = slug;
    }
  }

  let pillarFilter: WorkPillarFilter | undefined;
  const queryPillar = params.get('pillar') as WorkPillarFilter | null;
  if (queryPillar && VALID_PILLAR_FILTERS.has(queryPillar)) {
    pillarFilter = queryPillar;
  } else if (cleanHash && VALID_PILLAR_FILTERS.has(cleanHash as WorkPillarFilter)) {
    pillarFilter = cleanHash as WorkPillarFilter;
  }

  return { page, chapterId, pillarFilter };
}

export const PAGE_SEO_META: Record<
  PageId,
  { title: string; description: string }
> = {
  home: {
    title: 'Hon. Aisha Jumwa Karisa Katana — Public Service, Leadership & Kilifi 2027',
    description:
      'Daughter of Takaungu and former Cabinet Secretary. Explore Hon. Aisha Jumwa’s delivery record, Kilifi 2027 priorities, Malindi NG-CDF impact, and constituent services.',
  },
  biography: {
    title: 'Biography — Hon. Aisha Jumwa Karisa Katana | Takaungu to National Cabinet',
    description:
      'Four complete chapters tracing Hon. Aisha Jumwa’s journey from Takaungu village and Ganze Secondary to Takaungu Councillor, Kilifi Woman Rep, Malindi MP, and Cabinet Secretary.',
  },
  work: {
    title: 'Our Work & Impact — Hon. Aisha Jumwa | Huduma Reform, NG-CDF & Women’s Capital',
    description:
      'Verified track record and documentary evidence across Huduma Kenya 7 AM–7 PM reform, Malindi five-ward NG-CDF infrastructure, and Tuinuke (*222#) women’s capital.',
  },
  media: {
    title: 'Highlights, Speeches & Official Press Kit — Hon. Aisha Jumwa',
    description:
      'Download the official press kit package, print-ready dossier, high-resolution portraits, keynote remarks, and verified national press dispatches.',
  },
  'kilifi-hub': {
    title: 'Kilifi Hub — Sub-County Delivery, Bursary Guide & Town Halls | Hon. Aisha Jumwa',
    description:
      'Constituent service portal for all 7 Kilifi sub-counties: delivery dossiers, 2027 priorities, bursary & Tuinuke (*222#) checklists, town hall RSVPs, and liaison offices.',
  },
};

function readEnv(key: string): string {
  const val = (import.meta.env as Record<string, string | undefined>)[key];
  return typeof val === 'string' ? val.trim() : '';
}

export const PLATFORM_INTEGRATIONS = {
  formWebhookUrl: readEnv('VITE_FORM_WEBHOOK_URL'),
  whatsAppNumber: readEnv('VITE_WHATSAPP_NUMBER').replace(/[^\d]/g, ''),
  pressEmail: readEnv('VITE_PRESS_EMAIL'),
  mpesaPaybill: readEnv('VITE_MPESA_PAYBILL'),
  mpesaAccount: readEnv('VITE_MPESA_ACCOUNT') || 'AISHA2027',
};

export function buildWhatsAppCoordinatorUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  if (PLATFORM_INTEGRATIONS.whatsAppNumber) {
    return `https://wa.me/${PLATFORM_INTEGRATIONS.whatsAppNumber}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export function trackConversionEvent(
  eventName: string,
  payload?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined') return;

  const detail = {
    event: eventName,
    timestamp: new Date().toISOString(),
    ...payload,
  };

  try {
    const win = window as unknown as {
      gtag?: (cmd: string, name: string, params?: Record<string, unknown>) => void;
      dataLayer?: Array<Record<string, unknown>>;
    };
    if (typeof win.gtag === 'function') {
      win.gtag('event', eventName, payload);
    }
    if (Array.isArray(win.dataLayer)) {
      win.dataLayer.push(detail);
    }
    window.dispatchEvent(new CustomEvent('aisha:conversion', { detail }));
  } catch {
    // Analytics must never interrupt constituent interactions
  }
}
