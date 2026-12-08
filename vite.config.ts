import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { join, resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const SITE_ORIGIN = 'https://aisha-alpha-ashy.vercel.app';
const PERSON_ID = `${SITE_ORIGIN}/#aisha-jumwa`;
const ORG_ID = `${SITE_ORIGIN}/#office`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

interface PrerenderRouteConfig {
  routePath: string;
  chunkPrefix: string;
  label: string;
  canonical: string;
  title: string;
  description: string;
  priority: string;
  changefreq: string;
  watchDirs: string[];
  jsonLdGraph: () => Record<string, unknown>;
  noscriptSections: string;
}

const SHARED_PERSON_NODE = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Hon. Aisha Jumwa Karisa Katana',
  image: `${SITE_ORIGIN}/og-portrait.jpg`,
  alternateName: ['Aisha Jumwa', 'Aisha Jumwa Karisa', 'Hon. Aisha Jumwa'],
  birthDate: '1975-03-28',
  birthPlace: { '@type': 'Place', name: 'Takaungu, Kilifi County, Kenya' },
  nationality: { '@type': 'Country', name: 'Kenya' },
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
  sameAs: [
    'https://x.com/HonJumwa',
    'https://www.facebook.com/HonAishaJumwaK',
    'https://www.instagram.com/aisha_jumwa/',
    'https://www.tiktok.com/@aisha_gvn.kilifi_2027',
  ],
};

const SHARED_ORG_NODE = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Office of Hon. Aisha Jumwa Karisa Katana',
  url: SITE_ORIGIN,
  founder: { '@id': PERSON_ID },
  areaServed: [
    'Kilifi County',
    'Malindi, Kilifi County, Kenya',
    'Kilifi North, Kilifi County, Kenya',
    'Kilifi South, Kilifi County, Kenya',
    'Magarini, Kilifi County, Kenya',
    'Ganze, Kilifi County, Kenya',
    'Kaloleni, Kilifi County, Kenya',
    'Rabai, Kilifi County, Kenya',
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

const SHARED_WEBSITE_NODE = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'Hon. Aisha Jumwa Karisa Katana — Official Public Leadership Platform',
  url: SITE_ORIGIN,
  inLanguage: 'en-KE',
  publisher: { '@id': ORG_ID },
  about: { '@id': PERSON_ID },
};

const ROUTE_CONFIGS: PrerenderRouteConfig[] = [
  {
    routePath: 'biography',
    chunkPrefix: 'BiographyPage-',
    label: 'Biography',
    canonical: `${SITE_ORIGIN}/biography`,
    title: 'Biography — Hon. Aisha Jumwa Karisa Katana | Takaungu to National Cabinet',
    description:
      'Four complete chapters tracing Hon. Aisha Jumwa’s journey from Takaungu village and Ganze Secondary to Takaungu Councillor, Kilifi Woman Rep, Malindi MP, and Cabinet Secretary.',
    priority: '0.9',
    changefreq: 'weekly',
    watchDirs: ['src/pages/BiographyPage.tsx', 'src/data/biographyData.ts', 'academics'],
    jsonLdGraph: () => ({
      '@context': 'https://schema.org',
      '@graph': [
        SHARED_WEBSITE_NODE,
        SHARED_ORG_NODE,
        SHARED_PERSON_NODE,
        {
          '@type': 'BreadcrumbList',
          '@id': `${SITE_ORIGIN}/biography#breadcrumbs`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Biography', item: `${SITE_ORIGIN}/biography` },
          ],
        },
        {
          '@type': 'ProfilePage',
          '@id': `${SITE_ORIGIN}/biography#webpage`,
          url: `${SITE_ORIGIN}/biography`,
          name: 'Biography — Hon. Aisha Jumwa Karisa Katana',
          inLanguage: 'en-KE',
          isPartOf: { '@id': WEBSITE_ID },
          mainEntity: { '@id': PERSON_ID },
          breadcrumb: { '@id': `${SITE_ORIGIN}/biography#breadcrumbs` },
          hasPart: [
            {
              '@type': 'Article',
              position: 1,
              headline: 'Rooted in Takaungu, Forged by Maternal Devotion and Resilience',
              url: `${SITE_ORIGIN}/biography?chapter=chapter-takaungu-roots`,
              about: { '@id': PERSON_ID },
            },
            {
              '@type': 'Article',
              position: 2,
              headline: 'Fighting for the People of Kilifi is Nothing New for Aisha Jumwa',
              url: `${SITE_ORIGIN}/biography?chapter=chapter-kilifi-mandate`,
              about: { '@id': PERSON_ID },
            },
            {
              '@type': 'Article',
              position: 3,
              headline: 'Reimagining Public Service Around the Working Citizen',
              url: `${SITE_ORIGIN}/biography?chapter=chapter-public-service`,
              about: { '@id': PERSON_ID },
            },
            {
              '@type': 'Article',
              position: 4,
              headline: 'Putting Capital and Constitutional Voice in Women’s Hands',
              url: `${SITE_ORIGIN}/biography?chapter=chapter-women-empowerment`,
              about: { '@id': PERSON_ID },
            },
          ],
        },
      ],
    }),
    noscriptSections: `
      <h2>Chapters</h2>
      <ul>
        <li>Chapter I (1975–2012): Takaungu Roots &amp; Resilience — Takaungu Primary, Ganze Secondary, JKUAT, ILU, and Africa Nazarene University.</li>
        <li>Chapter II (2013–2022): Kilifi &amp; Parliamentary Mandate — Takaungu Ward Councillor (1997), Inaugural Kilifi Woman Representative (87,288 votes), Malindi MP (52.31%), and PSC Commissioner.</li>
        <li>Chapter III (Oct 2022–Jul 2024): Cabinet &amp; Huduma Reform — 7 AM–7 PM Huduma Centres, Huduma Mashinani clinics, GHRIS &amp; SPAS digitization.</li>
        <li>Chapter IV (2023–2027): Women &amp; Youth Capital — Tuinuke (*222#) mobile credit, NGAAF grants, Two-Thirds Gender Working Group, and IGAD Women, Peace &amp; Security Action Plan.</li>
      </ul>
    `,
  },
  {
    routePath: 'impact',
    chunkPrefix: 'WorkImpactPage-',
    label: 'Our Work & Impact',
    canonical: `${SITE_ORIGIN}/impact`,
    title: 'Our Work & Impact — Hon. Aisha Jumwa | Huduma Reform, NG-CDF & Women’s Capital',
    description:
      'Verified track record and documentary evidence across Huduma Kenya 7 AM–7 PM reform, Malindi five-ward NG-CDF infrastructure, and Tuinuke (*222#) women’s capital.',
    priority: '0.9',
    changefreq: 'weekly',
    watchDirs: ['src/pages/WorkImpactPage.tsx', 'src/data/biographyData.ts', 'public_service'],
    jsonLdGraph: () => ({
      '@context': 'https://schema.org',
      '@graph': [
        SHARED_WEBSITE_NODE,
        SHARED_ORG_NODE,
        SHARED_PERSON_NODE,
        {
          '@type': 'BreadcrumbList',
          '@id': `${SITE_ORIGIN}/impact#breadcrumbs`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Our Work & Impact', item: `${SITE_ORIGIN}/impact` },
          ],
        },
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_ORIGIN}/impact#webpage`,
          url: `${SITE_ORIGIN}/impact`,
          name: 'Our Work & Impact — Hon. Aisha Jumwa',
          inLanguage: 'en-KE',
          isPartOf: { '@id': WEBSITE_ID },
          about: { '@id': PERSON_ID },
          breadcrumb: { '@id': `${SITE_ORIGIN}/impact#breadcrumbs` },
          mainEntity: {
            '@type': 'ItemList',
            name: 'Verified Policy & Constituency Delivery Pillars',
            numberOfItems: 3,
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Huduma Kenya 7 AM–7 PM Reform, Mashinani Clinics & Civil Service Digitization',
                url: `${SITE_ORIGIN}/impact#public-service`,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Malindi Five-Ward NG-CDF Transformation, Education & Coastal Connectivity',
                url: `${SITE_ORIGIN}/impact#kilifi-ngcdf`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: 'Women Enterprise Fund Tuinuke Loans (*222#), NGAAF Grants & IGAD Peace Leadership',
                url: `${SITE_ORIGIN}/impact#women-youth`,
              },
            ],
          },
        },
      ],
    }),
    noscriptSections: `
      <h2>Three Verified Policy &amp; Constituency Delivery Pillars</h2>
      <ul>
        <li><strong>Public Service Modernization (2022–2024):</strong> Extended Huduma Kenya service hours (7:00 AM–7:00 PM), Huduma Mashinani clinics in Malindi &amp; Gongoni, and GHRIS/e-payroll digitization.</li>
        <li><strong>Malindi Five-Ward NG-CDF (1997–2026):</strong> Secondary/TVET/university bursaries, Ganda science labs, REREC school electrification, and clean water lines across Malindi Town, Shella, Ganda, Kakuyuni, and Jilore wards.</li>
        <li><strong>Women &amp; Youth Capital (2013–2024):</strong> Collateral-free Women Enterprise Fund Tuinuke Loans (*222#), NGAAF value-addition grants, Two-Thirds Gender Working Group, and IGAD Women, Peace &amp; Security Regional Action Plan.</li>
      </ul>
    `,
  },
  {
    routePath: 'speeches-press',
    chunkPrefix: 'SpeechesPressPage-',
    label: 'Highlights & Press',
    canonical: `${SITE_ORIGIN}/speeches-press`,
    title: 'Highlights, Speeches & Official Press Kit — Hon. Aisha Jumwa',
    description:
      'Download the official press kit package, print-ready dossier, high-resolution portraits, keynote remarks, and verified national press dispatches.',
    priority: '0.85',
    changefreq: 'weekly',
    watchDirs: [
      'src/pages/SpeechesPressPage.tsx',
      'src/data/biographyData.ts',
      'politics',
      'philanthropy_advocacy',
    ],
    jsonLdGraph: () => ({
      '@context': 'https://schema.org',
      '@graph': [
        SHARED_WEBSITE_NODE,
        SHARED_ORG_NODE,
        SHARED_PERSON_NODE,
        {
          '@type': 'BreadcrumbList',
          '@id': `${SITE_ORIGIN}/speeches-press#breadcrumbs`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Highlights & Press', item: `${SITE_ORIGIN}/speeches-press` },
          ],
        },
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_ORIGIN}/speeches-press#webpage`,
          url: `${SITE_ORIGIN}/speeches-press`,
          name: 'Highlights, Speeches & Official Press Kit — Hon. Aisha Jumwa',
          inLanguage: 'en-KE',
          isPartOf: { '@id': WEBSITE_ID },
          about: { '@id': PERSON_ID },
          breadcrumb: { '@id': `${SITE_ORIGIN}/speeches-press#breadcrumbs` },
          mainEntity: {
            '@type': 'ItemList',
            name: 'Featured Speeches & Official Press Dispatches',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                item: {
                  '@type': 'CreativeWork',
                  name: 'Parliamentary Vetting Address: Putting Citizens First',
                  about: { '@id': PERSON_ID },
                },
              },
              {
                '@type': 'ListItem',
                position: 2,
                item: {
                  '@type': 'CreativeWork',
                  name: 'IGAD Ministerial Remarks on Women, Peace & Security',
                  about: { '@id': PERSON_ID },
                },
              },
              {
                '@type': 'ListItem',
                position: 3,
                item: {
                  '@type': 'CreativeWork',
                  name: 'Kilifi & Coast Town Hall: Education, Roads & Shared Prosperity',
                  about: { '@id': PERSON_ID },
                },
              },
            ],
          },
        },
      ],
    }),
    noscriptSections: `
      <h2>Press Kit, Keynote Remarks &amp; Newsroom Dispatches</h2>
      <ul>
        <li>Official Media &amp; Press Kit: Downloadable ZIP &amp; PDF Dossier plus 4 cleared print/broadcast high-resolution portraits.</li>
        <li>Featured Speeches: 2022 Parliamentary Vetting Blueprint, Nov 2023 IGAD Women, Peace &amp; Security Keynote, and 2025–2026 Kilifi Town Hall Consultations.</li>
        <li>Verified National Dispatches from People Daily, Citizen Digital, and Kenya News Agency.</li>
      </ul>
    `,
  },
  {
    routePath: 'kilifi-hub',
    chunkPrefix: 'KilifiHubPage-',
    label: 'Kilifi Hub',
    canonical: `${SITE_ORIGIN}/kilifi-hub`,
    title: 'Kilifi Hub — Sub-County Delivery, Bursary Guide & Town Halls | Hon. Aisha Jumwa',
    description:
      'Constituent service portal for all 7 Kilifi sub-counties: delivery dossiers, 2027 priorities, bursary & Tuinuke (*222#) checklists, town hall RSVPs, and liaison offices.',
    priority: '0.95',
    changefreq: 'daily',
    watchDirs: ['src/pages/KilifiHubPage.tsx', 'src/components/SubCountyExplorer.tsx', 'src/data/biographyData.ts'],
    jsonLdGraph: () => ({
      '@context': 'https://schema.org',
      '@graph': [
        SHARED_WEBSITE_NODE,
        SHARED_ORG_NODE,
        SHARED_PERSON_NODE,
        {
          '@type': 'BreadcrumbList',
          '@id': `${SITE_ORIGIN}/kilifi-hub#breadcrumbs`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Kilifi Hub', item: `${SITE_ORIGIN}/kilifi-hub` },
          ],
        },
        {
          '@type': 'GovernmentService',
          '@id': `${SITE_ORIGIN}/kilifi-hub#service`,
          name: 'Kilifi Hub — Sub-County Constituent Services & 2027 Consultation Portal',
          serviceType: 'Constituent Liaison, Bursary Readiness & Community Town Halls',
          provider: { '@id': ORG_ID },
          areaServed: [
            { '@type': 'AdministrativeArea', name: 'Malindi Sub-County, Kilifi County, Kenya' },
            { '@type': 'AdministrativeArea', name: 'Kilifi North Sub-County, Kilifi County, Kenya' },
            { '@type': 'AdministrativeArea', name: 'Kilifi South Sub-County, Kilifi County, Kenya' },
            { '@type': 'AdministrativeArea', name: 'Magarini Sub-County, Kilifi County, Kenya' },
            { '@type': 'AdministrativeArea', name: 'Ganze Sub-County, Kilifi County, Kenya' },
            { '@type': 'AdministrativeArea', name: 'Kaloleni Sub-County, Kilifi County, Kenya' },
            { '@type': 'AdministrativeArea', name: 'Rabai Sub-County, Kilifi County, Kenya' },
          ],
        },
        {
          '@type': 'FAQPage',
          '@id': `${SITE_ORIGIN}/kilifi-hub#faq`,
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How can Kilifi residents access bursaries, Tuinuke (*222#), or ward barazas?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Residents across all 7 Kilifi sub-counties (Malindi, Kilifi North, Kilifi South, Magarini, Ganze, Kaloleni, and Rabai) can use Kilifi Hub to inspect readiness checklists, dial *222# for Women Enterprise Fund Tuinuke Loans, RSVP for upcoming town halls, or visit the Malindi Liaison Office (Civic Road) and Kilifi Coordinating Office (Mombasa-Malindi Highway).',
              },
            },
          ],
        },
      ],
    }),
    noscriptSections: `
      <h2>Serving All 7 Kilifi Sub-Counties &amp; 35 Electoral Wards</h2>
      <ul>
        <li>7 Sub-County Dossiers: Malindi, Kilifi North, Kilifi South, Magarini, Ganze, Kaloleni, and Rabai.</li>
        <li>Interactive Checklists: Secondary/TVET/University Student Bursaries and Women Enterprise Fund Tuinuke (*222#) Loans.</li>
        <li>Liaison Offices: Malindi Constituency Liaison Office (Civic Road, P.O. Box 420-80200) &amp; Kilifi Coordinating Office (Mombasa–Malindi Hwy, P.O. Box 118-80108).</li>
      </ul>
    `,
  },
];

function getLatestMtimeIso(paths: string[]): string {
  let latestMs = 0;

  const visit = (target: string) => {
    if (!existsSync(target)) return;
    const stats = statSync(target);
    if (stats.isDirectory()) {
      for (const entry of readdirSync(target)) {
        visit(join(target, entry));
      }
    } else if (stats.mtimeMs > latestMs) {
      latestMs = stats.mtimeMs;
    }
  };

  for (const rel of paths) {
    visit(resolve(process.cwd(), rel));
  }

  return (latestMs > 0 ? new Date(latestMs) : new Date()).toISOString().split('T')[0];
}

function generateSitemapXml(): string {
  const homeLastmod = getLatestMtimeIso(['index.html', 'src/pages/HomePage.tsx', 'src/data/biographyData.ts']);

  const urls = [
    {
      loc: `${SITE_ORIGIN}/`,
      lastmod: homeLastmod,
      changefreq: 'daily',
      priority: '1.0',
    },
    ...ROUTE_CONFIGS.map((route) => ({
      loc: route.canonical,
      lastmod: getLatestMtimeIso(['index.html', ...route.watchDirs]),
      changefreq: route.changefreq,
      priority: route.priority,
    })),
  ];

  const entries = urls
    .map(
      (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
    <image:image>
      <image:loc>${SITE_ORIGIN}/og-portrait.jpg</image:loc>
      <image:title>Hon. Aisha Jumwa Karisa Katana — Official Public Leadership Platform</image:title>
    </image:image>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries}
</urlset>
`;
}

function writePublicSitemap() {
  const publicDir = resolve(process.cwd(), 'public');
  mkdirSync(publicDir, { recursive: true });
  writeFileSync(resolve(publicDir, 'sitemap.xml'), generateSitemapXml(), 'utf-8');
}

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildNoscriptShell(heading: string, lead: string, bodyHtml: string): string {
  return `<div id="root"><noscript>
      <header style="padding:1.25rem;border-bottom:1px solid #E4E0D8;background:#FAF9F6;font-family:sans-serif;">
        <p><strong>Hon. Aisha Jumwa Karisa Katana — Official Public Leadership Platform</strong></p>
        <nav aria-label="Site navigation">
          <a href="/">Home</a> ·
          <a href="/biography">Biography</a> ·
          <a href="/impact">Our Work &amp; Impact</a> ·
          <a href="/speeches-press">Highlights &amp; Press</a> ·
          <a href="/kilifi-hub">Kilifi Hub</a>
        </nav>
      </header>
      <main style="max-width:72ch;margin:2rem auto;padding:0 1.25rem;font-family:sans-serif;line-height:1.6;">
        <h1>${escapeHtmlAttr(heading)}</h1>
        <p>${escapeHtmlAttr(lead)}</p>
        ${bodyHtml}
      </main>
    </noscript></div>`;
}

function seoAndPrerenderPlugin(): Plugin {
  return {
    name: 'auto-sitemap-and-prerender-seo',
    configureServer() {
      writePublicSitemap();
    },
    buildStart() {
      writePublicSitemap();
    },
    closeBundle() {
      const distDir = resolve(process.cwd(), 'dist');
      if (!existsSync(distDir)) return;

      // Always keep dist/sitemap.xml synced with latest source mtimes
      const xml = generateSitemapXml();
      writeFileSync(resolve(distDir, 'sitemap.xml'), xml, 'utf-8');

      const indexPath = resolve(distDir, 'index.html');
      if (!existsSync(indexPath)) return;

      const originalBaseHtml = readFileSync(indexPath, 'utf-8');

      // Inject semantic <noscript> shell on Homepage for raw HTML / non-JS Search Console inspection
      const homeNoscript = buildNoscriptShell(
        'Hon. Aisha Jumwa Karisa Katana — Public Service, Leadership & Kilifi 2027',
        'Daughter of Takaungu. Explore Hon. Aisha Jumwa’s verified delivery record (1997–2024 Cabinet Secretary, Malindi MP, Inaugural Kilifi Woman Rep), Kilifi 2027 priorities across all 7 sub-counties, and official press kit.',
        `<h2>Platform Highlights</h2>
         <ul>
           <li><strong>7 AM – 7 PM Huduma Kenya Reform:</strong> Extended operating hours and launched Huduma Mashinani rural clinics.</li>
           <li><strong>87,288 Votes &amp; 52.31% Malindi Majority:</strong> Proven electoral leadership across Kilifi County and Malindi's five wards.</li>
           <li><strong>Tuinuke (*222#) &amp; NGAAF:</strong> Collateral-free capital for women's chamas and youth cooperatives across Kilifi's 7 sub-counties.</li>
         </ul>`
      );

      writeFileSync(
        indexPath,
        originalBaseHtml.replace('<div id="root"></div>', homeNoscript),
        'utf-8'
      );

      const assetsDir = resolve(distDir, 'assets');
      const assetFiles = existsSync(assetsDir) ? readdirSync(assetsDir) : [];

      // Generate dedicated static HTML entrypoints with per-route SEO meta, @graph JSON-LD, modulepreload, and <noscript>
      for (const route of ROUTE_CONFIGS) {
        const safeTitle = escapeHtmlAttr(route.title);
        const safeDesc = escapeHtmlAttr(route.description);
        const safeUrl = escapeHtmlAttr(route.canonical);
        const routeJsonLd = JSON.stringify(route.jsonLdGraph(), null, 2);
        const routeChunk = assetFiles.find(
          (f) => f.startsWith(route.chunkPrefix) && f.endsWith('.js')
        );
        const preloadTag = routeChunk
          ? `    <link rel="modulepreload" crossorigin href="/assets/${routeChunk}" />\n`
          : '';

        const routeHtml = originalBaseHtml
          .replace('</head>', `${preloadTag}  </head>`)
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
          .replace(
            /<link rel="canonical" href="[^"]*" \/>/,
            `<link rel="canonical" href="${safeUrl}" />`
          )
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
            `<meta name="description" content="${safeDesc}" />`
          )
          .replace(
            /<meta property="og:url" content="[^"]*" \/>/,
            `<meta property="og:url" content="${safeUrl}" />`
          )
          .replace(
            /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
            `<meta property="og:title" content="${safeTitle}" />`
          )
          .replace(
            /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
            `<meta property="og:description" content="${safeDesc}" />`
          )
          .replace(
            /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
            `<meta name="twitter:title" content="${safeTitle}" />`
          )
          .replace(
            /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
            `<meta name="twitter:description" content="${safeDesc}" />`
          )
          .replace(
            /<script id="structured-data-ldjson" type="application\/ld\+json">[\s\S]*?<\/script>/,
            `<script id="structured-data-ldjson" type="application/ld+json">\n${routeJsonLd}\n    </script>`
          )
          .replace(
            '<div id="root"></div>',
            buildNoscriptShell(route.title, route.description, route.noscriptSections)
          );

        const outDir = resolve(distDir, route.routePath);
        mkdirSync(outDir, { recursive: true });
        writeFileSync(resolve(outDir, 'index.html'), routeHtml, 'utf-8');
      }
    },
  };
}

export default defineConfig(({ command, mode }) => {
  if (command === 'build' || mode === 'production') {
    process.env.NODE_ENV = 'production';
  }
  return {
    mode: command === 'build' ? 'production' : mode,
    plugins: [react(), tailwindcss(), seoAndPrerenderPlugin()],
    define:
      command === 'build'
        ? { 'process.env.NODE_ENV': JSON.stringify('production') }
        : undefined,
    build: {
      target: 'es2020',
      minify: 'esbuild',
      cssMinify: true,
      rollupOptions: {
        output: {
          manualChunks: {
            'react-vendor': ['react', 'react-dom', 'react-dom/client'],
            'lucide-icons': ['lucide-react'],
          },
        },
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true,
    },
  };
});
