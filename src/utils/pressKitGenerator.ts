import {
  MEDIA_KIT_TEXT,
  PRESS_KIT_SECTIONS,
  PolicyDeliveryDetail,
  PressKitAsset,
} from '../data/biographyData';

// ---------- Minimal CRC32 & Standard PKZIP (Store) Archive Builder ----------

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

interface ZipEntryInput {
  name: string;
  data: Uint8Array;
}

function createZipBlob(entries: ZipEntryInput[]): Blob {
  const encoder = new TextEncoder();
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];

  const now = new Date();
  const dosTime =
    ((now.getHours() & 0x1f) << 11) |
    ((now.getMinutes() & 0x3f) << 5) |
    ((now.getSeconds() >> 1) & 0x1f);
  const dosDate =
    (((Math.max(1980, now.getFullYear()) - 1980) & 0x7f) << 9) |
    (((now.getMonth() + 1) & 0x0f) << 5) |
    (now.getDate() & 0x1f);

  let offset = 0;

  for (const entry of entries) {
    const nameBytes = encoder.encode(entry.name);
    const dataBytes = entry.data;
    const checksum = crc32(dataBytes);
    const size = dataBytes.length;

    // Local file header (30 bytes + filename)
    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true); // Version needed
    lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
    lv.setUint16(8, 0, true); // Compression: Store
    lv.setUint16(10, dosTime, true);
    lv.setUint16(12, dosDate, true);
    lv.setUint32(14, checksum, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    localParts.push(localHeader, dataBytes);

    // Central directory header (46 bytes + filename)
    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true); // Version made by
    cv.setUint16(6, 20, true); // Version needed
    cv.setUint16(8, 0x0800, true); // UTF-8 flag
    cv.setUint16(10, 0, true); // Store
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, checksum, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    centralParts.push(centralHeader);
    offset += localHeader.length + dataBytes.length;
  }

  let centralSize = 0;
  for (const part of centralParts) centralSize += part.length;

  const endRecord = new Uint8Array(22);
  const ev = new DataView(endRecord.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  const blobParts: BlobPart[] = [
    ...localParts.map((u) => u.buffer as ArrayBuffer),
    ...centralParts.map((u) => u.buffer as ArrayBuffer),
    endRecord.buffer as ArrayBuffer,
  ];
  return new Blob(blobParts, { type: 'application/zip' });
}

// ---------- Minimal Standards-Compliant Multi-Page PDF 1.4 Generator ----------

interface PdfSectionBlock {
  heading: string;
  paragraphs: string[];
}

function sanitizePdfText(raw: string): string {
  return raw
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2022/g, '*')
    .replace(/\u00A0/g, ' ')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapePdfString(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function wrapLines(text: string, maxChars: number): string[] {
  const words = sanitizePdfText(text).split(' ').filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = words[0];

  for (let i = 1; i < words.length; i++) {
    const candidate = `${current} ${words[i]}`;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines;
}

function createEditorialPdfBytes(
  kicker: string,
  title: string,
  subtitle: string,
  sections: PdfSectionBlock[]
): Uint8Array {
  const PAGE_WIDTH = 595; // A4 portrait pt
  const PAGE_HEIGHT = 842;
  const MARGIN_X = 52;
  const TOP_Y = 790;
  const BOTTOM_Y = 66;

  const pageStreams: string[] = [];
  let currentOps: string[] = [];
  let y = TOP_Y;

  const startNewPage = (isFirst: boolean) => {
    if (currentOps.length > 0) {
      pageStreams.push(currentOps.join('\n'));
    }
    currentOps = [];
    y = TOP_Y;

    // Burgundy & Gold top masthead bar
    currentOps.push('0.3608 0.0745 0.0980 rg');
    currentOps.push(`0 ${PAGE_HEIGHT - 12} ${PAGE_WIDTH} 12 re f`);
    currentOps.push('0.8510 0.6078 0.1490 rg');
    currentOps.push(`0 ${PAGE_HEIGHT - 15} ${PAGE_WIDTH} 3 re f`);

    if (isFirst) {
      currentOps.push('BT');
      currentOps.push('/F2 9 Tf');
      currentOps.push('0.4784 0.1098 0.1412 rg');
      currentOps.push(`1 0 0 1 ${MARGIN_X} ${y} Tm`);
      currentOps.push(`(${escapePdfString(sanitizePdfText(kicker).toUpperCase())}) Tj`);
      currentOps.push('ET');
      y -= 24;

      const titleLines = wrapLines(title, 50);
      for (const line of titleLines) {
        currentOps.push('BT');
        currentOps.push('/F4 20 Tf');
        currentOps.push('0.1020 0.1020 0.1020 rg');
        currentOps.push(`1 0 0 1 ${MARGIN_X} ${y} Tm`);
        currentOps.push(`(${escapePdfString(line)}) Tj`);
        currentOps.push('ET');
        y -= 24;
      }

      if (subtitle) {
        const subLines = wrapLines(subtitle, 82);
        for (const sLine of subLines) {
          currentOps.push('BT');
          currentOps.push('/F1 10.5 Tf');
          currentOps.push('0.3216 0.3216 0.3569 rg');
          currentOps.push(`1 0 0 1 ${MARGIN_X} ${y} Tm`);
          currentOps.push(`(${escapePdfString(sLine)}) Tj`);
          currentOps.push('ET');
          y -= 15;
        }
      }

      y -= 6;
      currentOps.push('0.8510 0.6078 0.1490 RG 1.5 w');
      currentOps.push(`${MARGIN_X} ${y} m ${PAGE_WIDTH - MARGIN_X} ${y} l S`);
      y -= 22;
    } else {
      y -= 10;
    }
  };

  const ensureSpace = (neededPt: number) => {
    if (y - neededPt < BOTTOM_Y) {
      startNewPage(false);
    }
  };

  startNewPage(true);

  for (const section of sections) {
    ensureSpace(44);
    currentOps.push('BT');
    currentOps.push('/F4 13 Tf');
    currentOps.push('0.3608 0.0745 0.0980 rg');
    currentOps.push(`1 0 0 1 ${MARGIN_X} ${y} Tm`);
    currentOps.push(`(${escapePdfString(sanitizePdfText(section.heading))}) Tj`);
    currentOps.push('ET');
    y -= 6;
    currentOps.push('0.8941 0.8784 0.8471 RG 0.75 w');
    currentOps.push(`${MARGIN_X} ${y} m ${PAGE_WIDTH - MARGIN_X} ${y} l S`);
    y -= 16;

    for (const para of section.paragraphs) {
      const wrapped = wrapLines(para, 84);
      for (const line of wrapped) {
        ensureSpace(16);
        currentOps.push('BT');
        currentOps.push('/F1 10.2 Tf');
        currentOps.push('0.1020 0.1020 0.1020 rg');
        currentOps.push(`1 0 0 1 ${MARGIN_X} ${y} Tm`);
        currentOps.push(`(${escapePdfString(line)}) Tj`);
        currentOps.push('ET');
        y -= 14.5;
      }
      y -= 6;
    }
    y -= 8;
  }

  if (currentOps.length > 0) {
    pageStreams.push(currentOps.join('\n'));
  }

  // Add subtle editorial footer to each page
  const totalPages = pageStreams.length;
  const finalizedStreams = pageStreams.map((stream, index) => {
    const footerOps = [
      stream,
      '0.8941 0.8784 0.8471 RG 0.75 w',
      `${MARGIN_X} 44 m ${PAGE_WIDTH - MARGIN_X} 44 l S`,
      'BT',
      '/F1 8.5 Tf',
      '0.4000 0.4000 0.4300 rg',
      `1 0 0 1 ${MARGIN_X} 30 Tm`,
      `(${escapePdfString(
        `Office of Hon. Aisha Jumwa Karisa Katana  |  Official Public Leadership Record  |  Page ${
          index + 1
        } of ${totalPages}`
      )}) Tj`,
      'ET',
    ];
    return footerOps.join('\n');
  });

  // Assemble PDF objects:
  // 1: Catalog, 2: Pages, 3..6: Standard Fonts (/F1 Helvetica, /F2 Helvetica-Bold, /F3 Times, /F4 Times-Bold)
  // Then for each page: Page object + Content stream object
  const objects: string[] = [];
  const pageObjNumbers: number[] = [];

  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push('PLACEHOLDER_PAGES');
  objects.push('3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n');
  objects.push('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n');
  objects.push('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman >>\nendobj\n');
  objects.push('6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold >>\nendobj\n');

  let nextObjNum = 7;
  for (const streamContent of finalizedStreams) {
    const pageNum = nextObjNum++;
    const contentNum = nextObjNum++;
    pageObjNumbers.push(pageNum);

    objects.push(
      `${pageNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R /F4 6 0 R >> >> /Contents ${contentNum} 0 R >>\nendobj\n`
    );
    objects.push(
      `${contentNum} 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`
    );
  }

  objects[1] = `2 0 obj\n<< /Type /Pages /Kids [${pageObjNumbers
    .map((n) => `${n} 0 R`)
    .join(' ')}] /Count ${pageObjNumbers.length} >>\nendobj\n`;

  const encoder = new TextEncoder();
  const chunks: string[] = ['%PDF-1.4\n'];
  const offsets: number[] = [0];
  let byteOffset = chunks[0].length;

  for (const objStr of objects) {
    offsets.push(byteOffset);
    chunks.push(objStr);
    byteOffset += objStr.length;
  }

  const xrefOffset = byteOffset;
  chunks.push(`xref\n0 ${objects.length + 1}\n`);
  chunks.push('0000000000 65535 f \n');
  for (let i = 1; i < offsets.length; i++) {
    chunks.push(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }
  chunks.push(
    `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`
  );

  return encoder.encode(chunks.join(''));
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ---------- Public Dossier & Press Kit Exports ----------

function buildOfficialDossierPdfBytes(): Uint8Array {
  const sections: PdfSectionBlock[] = [
    {
      heading: 'Confirmed Public Service Roles (1997 - Present)',
      paragraphs: [
        '* Cabinet Secretary for Gender, Culture, the Arts & Heritage (2023 - July 2024)',
        '* Cabinet Secretary for Public Service, Gender & Affirmative Action (October 2022 - 2023)',
        '* Member of Parliament, Malindi Constituency & Parliamentary Service Commissioner (2017 - 2022)',
        '* Inaugural Woman Representative, Kilifi County - 87,288 Votes (2013 - 2017)',
        '* Takaungu Ward Councillor & Kilifi Town Council Chairperson (1997 - 2007)',
      ],
    },
    ...PRESS_KIT_SECTIONS.map((sec) => ({
      heading: sec.label,
      paragraphs: sec.content.split('\n').filter(Boolean),
    })),
    {
      heading: 'Liaison Offices & Official Channels',
      paragraphs: [
        '* Malindi Constituency Liaison Office: Civic Road Corridor, P.O. Box 420-80200, Malindi (Mon-Fri, 8:00 AM - 5:00 PM)',
        '* Kilifi County Coordinating Office: Mombasa-Malindi Highway, P.O. Box 118-80108, Kilifi Town (Mon-Fri 8 AM - 5 PM, Sat 9 AM - 1 PM)',
        '* Official Digital Channels: X (@HonJumwa) | Facebook (@HonAishaJumwaK) | Instagram (@aisha_jumwa) | TikTok (@aisha_gvn.kilifi_2027)',
        '* Press Record Status: Verified December 2026',
      ],
    },
  ];

  return createEditorialPdfBytes(
    'Official Media & Editorial Dossier',
    'Hon. Aisha Jumwa Karisa Katana',
    'Daughter of Takaungu | Verified Biography, Public Service Record & Liaison Desks',
    sections
  );
}

function buildHtmlMediaDossier(): string {
  const sectionHtml = PRESS_KIT_SECTIONS.map(
    (sec) => `
      <section style="margin-bottom: 28px; border-bottom: 1px solid #e4e0d8; padding-bottom: 20px;">
        <h2 style="font-family: Georgia, serif; color: #5c1319; margin: 0 0 8px 0; font-size: 20px;">${sec.label}</h2>
        <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; color: #7a1c24; margin: 0 0 12px 0;">${sec.wordCountNote}</p>
        <div style="white-space: pre-line; font-size: 15px; line-height: 1.7; color: #1a1a1a;">${sec.content}</div>
      </section>
    `
  ).join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Official Press &amp; Media Kit — Hon. Aisha Jumwa Karisa Katana</title>
</head>
<body style="font-family: system-ui, -apple-system, sans-serif; background: #faf9f6; color: #1a1a1a; margin: 0; padding: 40px 24px;">
  <main style="max-width: 820px; margin: 0 auto; background: #ffffff; border: 1px solid #e4e0d8; border-top: 6px solid #5c1319; padding: 36px;">
    <p style="font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #7a1c24; margin: 0;">Official Press &amp; Editorial Kit</p>
    <h1 style="font-family: Georgia, serif; font-size: 32px; color: #1a1a1a; margin: 8px 0 8px 0;">Hon. Aisha Jumwa Karisa Katana</h1>
    <p style="font-size: 15px; color: #52525b; margin: 0 0 28px 0; border-bottom: 2px solid #d99b26; padding-bottom: 16px;">Confirmed Leadership Record (1997–Present) · Cleared print portraits are bundled in the portraits/ folder of this press kit.</p>
    ${sectionHtml}
    <footer style="font-size: 13px; color: #52525b; margin-top: 24px;">
      <strong>Malindi Desk:</strong> Civic Road Corridor, P.O. Box 420–80200, Malindi ·
      <strong>Kilifi Coordinating Office:</strong> Mombasa–Malindi Highway, P.O. Box 118–80108, Kilifi Town
    </footer>
  </main>
</body>
</html>`;
}

export function downloadPressDossierPdf(): void {
  const pdfBytes = buildOfficialDossierPdfBytes();
  const blob = new Blob([pdfBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
  triggerBlobDownload(blob, 'hon-aisha-jumwa-official-press-dossier.pdf');
}

export async function downloadPressKitZip(assets: PressKitAsset[]): Promise<void> {
  const encoder = new TextEncoder();
  const entries: ZipEntryInput[] = [
    {
      name: '01-Official-Press-Dossier.pdf',
      data: buildOfficialDossierPdfBytes(),
    },
    {
      name: '02-Editorial-Media-Kit.html',
      data: encoder.encode(buildHtmlMediaDossier()),
    },
    {
      name: '03-Biographies-And-Key-Facts.txt',
      data: encoder.encode(MEDIA_KIT_TEXT),
    },
  ];

  // Fetch cleared high-resolution portraits in parallel and pack under portraits/
  const assetResults = await Promise.allSettled(
    assets.map(async (asset) => {
      const response = await fetch(asset.photo.src);
      if (!response.ok) {
        throw new Error(`Failed to load ${asset.photo.assetFilename}`);
      }
      const buffer = await response.arrayBuffer();
      return {
        name: `portraits/${asset.photo.assetFilename}`,
        data: new Uint8Array(buffer),
      };
    })
  );

  for (const res of assetResults) {
    if (res.status === 'fulfilled') {
      entries.push(res.value);
    }
  }

  const zipBlob = createZipBlob(entries);
  triggerBlobDownload(zipBlob, 'hon-aisha-jumwa-official-press-kit.zip');
}

export function downloadDeliveryRecordPdf(pillars: PolicyDeliveryDetail[]): void {
  const sections: PdfSectionBlock[] = pillars.map((pillar) => ({
    heading: `${pillar.eyebrow} (${pillar.timeframe})`,
    paragraphs: [
      pillar.title,
      pillar.lead,
      ...pillar.programs.map((prog) => `* ${prog.name} (${prog.scope}): ${prog.detail}`),
      'Supporting Documentary Records:',
      ...pillar.evidenceRecords.map(
        (rec) => `  - [${rec.citation}] ${rec.title} (${rec.locationOrSource}): ${rec.summary}`
      ),
    ],
  }));

  const pdfBytes = createEditorialPdfBytes(
    'Verified Policy & Constituency Delivery Record',
    'Hon. Aisha Jumwa — Work & Impact Ledger',
    'Huduma Kenya 7 AM-7 PM Reform, Malindi Five-Ward NG-CDF & Affirmative Enterprise Capital',
    sections
  );

  const blob = new Blob([pdfBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
  triggerBlobDownload(blob, 'hon-aisha-jumwa-delivery-record.pdf');
}
