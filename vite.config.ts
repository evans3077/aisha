import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const ROUTE_HTML_META = [
  {
    routePath: 'biography',
    canonical: 'https://aisha-alpha-ashy.vercel.app/biography',
    title: 'Biography — Hon. Aisha Jumwa Karisa Katana | Takaungu to National Cabinet',
    description:
      'Four complete chapters tracing Hon. Aisha Jumwa’s journey from Takaungu village and Ganze Secondary to Takaungu Councillor, Kilifi Woman Rep, Malindi MP, and Cabinet Secretary.',
  },
  {
    routePath: 'impact',
    canonical: 'https://aisha-alpha-ashy.vercel.app/impact',
    title: 'Our Work & Impact — Hon. Aisha Jumwa | Huduma Reform, NG-CDF & Women’s Capital',
    description:
      'Verified track record and documentary evidence across Huduma Kenya 7 AM–7 PM reform, Malindi five-ward NG-CDF infrastructure, and Tuinuke (*222#) women’s capital.',
  },
  {
    routePath: 'speeches-press',
    canonical: 'https://aisha-alpha-ashy.vercel.app/speeches-press',
    title: 'Highlights, Speeches & Official Press Kit — Hon. Aisha Jumwa',
    description:
      'Download the official press kit package, print-ready dossier, high-resolution portraits, keynote remarks, and verified national press dispatches.',
  },
  {
    routePath: 'kilifi-hub',
    canonical: 'https://aisha-alpha-ashy.vercel.app/kilifi-hub',
    title: 'Kilifi Hub — Sub-County Delivery, Bursary Guide & Town Halls | Hon. Aisha Jumwa',
    description:
      'Constituent service portal for all 7 Kilifi sub-counties: delivery dossiers, 2027 priorities, bursary & Tuinuke (*222#) checklists, town hall RSVPs, and liaison offices.',
  },
];

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function prerenderRouteMetaPlugin(): Plugin {
  return {
    name: 'prerender-route-meta-html',
    closeBundle() {
      const distDir = resolve(process.cwd(), 'dist');
      const indexPath = resolve(distDir, 'index.html');
      if (!existsSync(indexPath)) return;

      const baseHtml = readFileSync(indexPath, 'utf-8');

      for (const route of ROUTE_HTML_META) {
        const safeTitle = escapeHtmlAttr(route.title);
        const safeDesc = escapeHtmlAttr(route.description);
        const safeUrl = escapeHtmlAttr(route.canonical);

        const routeHtml = baseHtml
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
          );

        const outDir = resolve(distDir, route.routePath);
        mkdirSync(outDir, { recursive: true });
        writeFileSync(resolve(outDir, 'index.html'), routeHtml, 'utf-8');
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), prerenderRouteMetaPlugin()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
});
