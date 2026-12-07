import {
  BIOGRAPHY_CHAPTERS,
  FEATURED_SPEECHES,
  KILIFI_SUB_COUNTY_PROFILES,
  POLICY_DELIVERY_DETAILS,
  PageId,
  UPCOMING_TOWN_HALLS,
  WorkPillarFilter,
} from '../data/biographyData';
import { PAGE_SEO_META, PAGE_TO_PATH, SITE_ORIGIN } from './platformConfig';

export interface BreadcrumbTrailItem {
  name: string;
  url: string;
}

const PERSON_ID = `${SITE_ORIGIN}/#aisha-jumwa`;
const ORG_ID = `${SITE_ORIGIN}/#office`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

const BASE_PERSON_NODE = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Hon. Aisha Jumwa Karisa Katana',
  image: `${SITE_ORIGIN}/og-portrait.jpg`,
  alternateName: ['Aisha Jumwa', 'Aisha Jumwa Karisa', 'Hon. Aisha Jumwa'],
  birthDate: '1975-03-28',
  birthPlace: {
    '@type': 'Place',
    name: 'Takaungu, Kilifi County, Kenya',
  },
  nationality: {
    '@type': 'Country',
    name: 'Kenya',
  },
  jobTitle: 'Public Servant & Former Cabinet Secretary',
  hasOccupation: [
    {
      '@type': 'Role',
      roleName: 'Cabinet Secretary for Gender, Culture, the Arts & Heritage',
      startDate: '2023',
      endDate: '2024-07',
    },
    {
      '@type': 'Role',
      roleName: 'Cabinet Secretary for Public Service, Gender & Affirmative Action',
      startDate: '2022-10',
      endDate: '2023',
    },
    {
      '@type': 'Role',
      roleName: 'Member of Parliament, Malindi Constituency',
      startDate: '2017-08',
      endDate: '2022-08',
    },
    {
      '@type': 'Role',
      roleName: 'Woman Representative, Kilifi County',
      startDate: '2013-03',
      endDate: '2017-08',
    },
    {
      '@type': 'Role',
      roleName: 'Takaungu Ward Councillor & Kilifi Town Council Chairperson',
      startDate: '1997',
      endDate: '2007',
    },
  ],
  description:
    'Kenyan public leader from Takaungu, Kilifi County who served as Takaungu Ward Councillor (1997–2007), Inaugural Kilifi County Woman Representative (2013–2017, 87,288 votes), Malindi MP & PSC Commissioner (2017–2022, 52.31%), and Cabinet Secretary for Public Service, Gender & Culture (Oct 2022–Jul 2024).',
  knowsAbout: [
    'Huduma Kenya 7 AM–7 PM citizen service reform',
    'Huduma Mashinani rural outreach clinics',
    'Malindi Constituency NG-CDF infrastructure and bursaries',
    'Women Enterprise Fund Tuinuke (*222#) mobile credit',
    'Kilifi County economic development and blue economy',
    'Two-Thirds Gender Principle & IGAD Women, Peace & Security',
  ],
  alumniOf: [
    {
      '@type': 'CollegeOrUniversity',
      name: 'Jomo Kenyatta University of Agriculture and Technology (JKUAT)',
    },
    {
      '@type': 'CollegeOrUniversity',
      name: 'International Leadership University (ILU)',
    },
    {
      '@type': 'CollegeOrUniversity',
      name: 'Africa Nazarene University',
    },
  ],
  homeLocation: {
    '@type': 'AdministrativeArea',
    name: 'Kilifi County, Kenya',
  },
  sameAs: [
    'https://x.com/HonJumwa',
    'https://www.facebook.com/HonAishaJumwaK',
    'https://www.instagram.com/aisha_jumwa/',
    'https://www.tiktok.com/@aisha_gvn.kilifi_2027',
  ],
};

const BASE_ORG_NODE = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Office of Hon. Aisha Jumwa Karisa Katana',
  url: SITE_ORIGIN,
  founder: { '@id': PERSON_ID },
  areaServed: [
    'Kilifi County',
    ...KILIFI_SUB_COUNTY_PROFILES.map((sc) => `${sc.id}, Kilifi County, Kenya`),
  ],
  location: [
    {
      '@type': 'CivicStructure',
      name: 'Malindi Constituency Liaison Office',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Civic Road Corridor, P.O. Box 420-80200',
        addressLocality: 'Malindi',
        addressRegion: 'Kilifi County',
        addressCountry: 'KE',
      },
    },
    {
      '@type': 'CivicStructure',
      name: 'Kilifi County Coordinating Office',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Mombasa-Malindi Highway, P.O. Box 118-80108',
        addressLocality: 'Kilifi Town',
        addressRegion: 'Kilifi County',
        addressCountry: 'KE',
      },
    },
  ],
};

const BASE_WEBSITE_NODE = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'Hon. Aisha Jumwa Karisa Katana — Official Public Leadership Platform',
  url: SITE_ORIGIN,
  inLanguage: 'en-KE',
  publisher: { '@id': ORG_ID },
  about: { '@id': PERSON_ID },
  description:
    'Official public service delivery archive, biography chapters, verifiable Malindi NG-CDF and Huduma records, press kit, and Kilifi County 7-sub-county constituent hub.',
};

const CORE_AEO_FAQ_ITEMS = [
  {
    question: 'Who is Hon. Aisha Jumwa Karisa Katana?',
    answer:
      'Hon. Aisha Jumwa Karisa Katana (born 28 March 1975 in Takaungu village, Kilifi County) is a veteran Kenyan public servant and former Cabinet Secretary. She began her elective career as Takaungu Ward Councillor at age 22 (1997–2007), became Kilifi County’s inaugural Woman Representative (2013–2017 with 87,288 votes), served as Malindi Constituency MP and PSC Commissioner (2017–2022 with 52.31% of the vote), and led national ministries as Cabinet Secretary between October 2022 and July 2024.',
  },
  {
    question: 'What were Hon. Aisha Jumwa’s major Cabinet reforms?',
    answer:
      'During her Cabinet tenure (October 2022 – July 2024), she extended major Huduma Kenya centres to 7:00 AM–7:00 PM within 100 days, launched Huduma Mashinani rural outreach camps in Malindi and Gongoni, modernized GHRIS and e-payroll systems, scaled collateral-free Women Enterprise Fund Tuinuke (*222#) mobile credit, gazetted the Two-Thirds Gender Multi-Sectoral Working Group (August 2023), and led Kenya’s delegation to the IGAD Women, Peace & Security Summit (November 2023).',
  },
  {
    question: 'What happened with the January 2025 Kenya Roads Board (KRB) appointment?',
    answer:
      'While Hon. Aisha Jumwa was gazetted to the Kenya Roads Board in January 2025, the High Court nullified that appointment in May 2026. This platform records only her confirmed public-service mandates from Takaungu Councillor (1997) through Cabinet Secretary (October 2022 – July 2024) and highlights the January 2025 KNA report purely as an annotated archival dispatch.',
  },
  {
    question: 'How can Kilifi residents access bursaries, Tuinuke (*222#), or ward barazas?',
    answer:
      'Residents across all 7 Kilifi sub-counties (Malindi, Kilifi North, Kilifi South, Magarini, Ganze, Kaloleni, and Rabai) can use the Kilifi Hub to inspect readiness checklists, dial *222# for Women Enterprise Fund Tuinuke Loans, RSVP for upcoming town halls, or visit the Malindi Liaison Office (Civic Road) and Kilifi Coordinating Office (Mombasa–Malindi Highway).',
  },
];

export function buildRouteBreadcrumbItems(
  page: PageId,
  options?: {
    activeChapterId?: string;
    pillarFilter?: WorkPillarFilter;
    subSectionLabel?: string;
  }
): BreadcrumbTrailItem[] {
  const trail: BreadcrumbTrailItem[] = [
    { name: 'Home', url: `${SITE_ORIGIN}/` },
  ];

  if (page === 'home') {
    return trail;
  }

  const pageLabels: Record<Exclude<PageId, 'home'>, string> = {
    biography: 'Biography',
    work: 'Our Work & Impact',
    media: 'Highlights & Press',
    'kilifi-hub': 'Kilifi Hub',
  };

  trail.push({
    name: pageLabels[page],
    url: `${SITE_ORIGIN}${PAGE_TO_PATH[page]}`,
  });

  if (page === 'biography' && options?.activeChapterId) {
    const ch = BIOGRAPHY_CHAPTERS.find((c) => c.id === options.activeChapterId);
    if (ch) {
      trail.push({
        name: ch.tabLabel,
        url: `${SITE_ORIGIN}${PAGE_TO_PATH.biography}?chapter=${encodeURIComponent(ch.id)}`,
      });
    }
  } else if (page === 'work' && options?.pillarFilter && options.pillarFilter !== 'all') {
    const p = POLICY_DELIVERY_DETAILS.find((item) => item.id === options.pillarFilter);
    if (p) {
      trail.push({
        name: p.megaMenuTitle,
        url: `${SITE_ORIGIN}${PAGE_TO_PATH.work}?pillar=${encodeURIComponent(p.id)}`,
      });
    }
  } else if (options?.subSectionLabel) {
    trail.push({
      name: options.subSectionLabel,
      url: `${SITE_ORIGIN}${PAGE_TO_PATH[page]}`,
    });
  }

  return trail;
}

export function buildRouteJsonLdGraph(
  page: PageId,
  options?: {
    activeChapterId?: string;
    pillarFilter?: WorkPillarFilter;
    subSectionLabel?: string;
  }
): Record<string, unknown> {
  const canonicalUrl = `${SITE_ORIGIN}${PAGE_TO_PATH[page]}`;
  const meta = PAGE_SEO_META[page];
  const breadcrumbItems = buildRouteBreadcrumbItems(page, options);

  const breadcrumbListNode = {
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumbs`,
    itemListElement: breadcrumbItems.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };

  const graph: Array<Record<string, unknown>> = [
    BASE_WEBSITE_NODE,
    BASE_ORG_NODE,
    BASE_PERSON_NODE,
    breadcrumbListNode,
  ];

  if (page === 'home') {
    graph.push({
      '@type': 'ProfilePage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'en-KE',
      isPartOf: { '@id': WEBSITE_ID },
      mainEntity: { '@id': PERSON_ID },
      breadcrumb: { '@id': `${canonicalUrl}#breadcrumbs` },
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: CORE_AEO_FAQ_ITEMS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  } else if (page === 'biography') {
    graph.push({
      '@type': 'ProfilePage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'en-KE',
      isPartOf: { '@id': WEBSITE_ID },
      mainEntity: { '@id': PERSON_ID },
      breadcrumb: { '@id': `${canonicalUrl}#breadcrumbs` },
      hasPart: BIOGRAPHY_CHAPTERS.map((ch, idx) => ({
        '@type': 'Article',
        position: idx + 1,
        headline: ch.title,
        name: ch.tabLabel,
        url: `${SITE_ORIGIN}${PAGE_TO_PATH.biography}?chapter=${ch.id}`,
        about: { '@id': PERSON_ID },
      })),
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: CORE_AEO_FAQ_ITEMS.slice(0, 3).map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  } else if (page === 'work') {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'en-KE',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': PERSON_ID },
      breadcrumb: { '@id': `${canonicalUrl}#breadcrumbs` },
      mainEntity: {
        '@type': 'ItemList',
        name: 'Verified Policy & Constituency Delivery Pillars',
        numberOfItems: POLICY_DELIVERY_DETAILS.length,
        itemListElement: POLICY_DELIVERY_DETAILS.map((pillar, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: pillar.title,
          description: pillar.lead,
          url: `${canonicalUrl}#${pillar.id}`,
        })),
      },
    });
  } else if (page === 'media') {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'en-KE',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': PERSON_ID },
      breadcrumb: { '@id': `${canonicalUrl}#breadcrumbs` },
      mainEntity: {
        '@type': 'ItemList',
        name: 'Featured Speeches & Official Press Dispatches',
        itemListElement: FEATURED_SPEECHES.map((speech, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'CreativeWork',
            name: speech.title,
            description: speech.summary,
            about: { '@id': PERSON_ID },
          },
        })),
      },
    });
  } else if (page === 'kilifi-hub') {
    graph.push({
      '@type': 'GovernmentService',
      '@id': `${canonicalUrl}#service`,
      name: 'Kilifi Hub — Sub-County Constituent Services & 2027 Consultation Portal',
      serviceType: 'Constituent Liaison, Bursary Readiness & Community Town Halls',
      provider: { '@id': ORG_ID },
      areaServed: KILIFI_SUB_COUNTY_PROFILES.map((sc) => ({
        '@type': 'AdministrativeArea',
        name: `${sc.name}, Kilifi County, Kenya`,
      })),
    });
    graph.push({
      '@type': 'ItemList',
      '@id': `${canonicalUrl}#townhalls`,
      name: 'Upcoming Kilifi Engagements & Town Halls',
      itemListElement: UPCOMING_TOWN_HALLS.map((event, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Event',
          name: event.title,
          description: event.summary,
          eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
          eventStatus: 'https://schema.org/EventScheduled',
          location: {
            '@type': 'Place',
            name: event.venue,
            address: {
              '@type': 'PostalAddress',
              addressLocality: event.subCounty,
              addressRegion: 'Kilifi County',
              addressCountry: 'KE',
            },
          },
          organizer: { '@id': ORG_ID },
        },
      })),
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: [CORE_AEO_FAQ_ITEMS[3]].map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
