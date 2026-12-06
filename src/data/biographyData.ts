import officialPortraitImg from '../../assets/portraits/aisha-jumwa-official-cabinet-portrait.jpg';
import cabinetVettingImg from '../../assets/public_service/aisha-jumwa-cabinet-vetting-parliament-2022.jpg';
import vettingPortraitImg from '../../assets/public_service/aisha-jumwa-vetting-portrait-2022.jpg';
import pressBriefingImg from '../../assets/public_service/aisha-jumwa-press-briefing-administration-2023.png';
import rejoinsUdaRutoImg from '../../assets/politics/aisha-jumwa-rejoins-uda-ruto-mombasa-2026.jpg';
import kalonzoWiperImg from '../../assets/politics/aisha-jumwa-kalonzo-musyoka-wiper-2026.png';
import coastalRallyImg from '../../assets/politics/aisha-jumwa-coastal-rally-address.png';
import coastalCommunityImg from '../../assets/academics/aisha-jumwa-coastal-community-forum.jpg';
import igadWomenPeaceImg from '../../assets/philanthropy_advocacy/aisha-jumwa-igad-women-peace-security-2023.jpeg';
import podiumAddressImg from '../../assets/philanthropy_advocacy/aisha-jumwa-podium-address-2023.jpg';

import art2023IgadMd from '../../philanthropy_advocacy/articles/2023-11-30-govt-reiterates-commitment-women-empowerment-igad.md?raw';
import art2025KrbMd from '../../public_service/articles/2025-01-22-residents-welcome-aisha-jumwa-kenya-roads-board-appointment.md?raw';
import art2026QuitUdaMd from '../../politics/articles/2026-07-30-former-cs-aisha-jumwa-quits-uda-eyes-kilifi-governor.md?raw';
import art2026WiperMd from '../../politics/articles/2026-08-14-kalonzo-names-aisha-jumwa-wiper-deputy-party-leader.md?raw';
import art2026RejoinUdaMd from '../../politics/articles/2026-11-12-aisha-jumwa-dumps-wiper-rejoins-ruto-uda.md?raw';
import art2026PeopleDailyMd from '../../politics/articles/2026-11-13-from-grassroots-councillor-to-cabinet-secretary-realignments-2027.md?raw';

export type SectorId =
  | 'public_service'
  | 'politics'
  | 'academics'
  | 'philanthropy_advocacy';

export interface Citation {
  id: number;
  title: string;
  publisher: string;
  date: string;
  url: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  institution: string;
  sector: SectorId;
  summary: string;
  citationId: number;
}

export interface SectorImage {
  src: string;
  alt: string;
  caption: string;
  assetFilename: string;
}

export interface SectorDossier {
  id: SectorId;
  indexLabel: string;
  folderPath: string;
  title: string;
  subtitle: string;
  timeframe: string;
  leadParagraph: string;
  paragraphs: string[];
  pullQuote?: {
    text: string;
    attribution: string;
  };
  keyFacts: { label: string; value: string }[];
  image: SectorImage;
  secondaryImages?: SectorImage[];
  citationIds: number[];
}

export interface ArchivedArticle {
  id: string;
  sector: SectorId;
  filePath: string;
  headline: string;
  publication: string;
  date: string;
  author: string;
  url: string;
  summary: string;
  transcriptBody: string;
}

function stripMarkdownHeader(rawMd: string): string {
  const parts = rawMd.split('\n---\n');
  return (parts.length > 1 ? parts.slice(1).join('\n---\n') : rawMd).trim();
}

export const HERO_IMAGE: SectorImage = {
  src: officialPortraitImg,
  alt: 'Official ministerial portrait of Hon. Aisha Jumwa Karisa Katana at her desk flanked by the Kenyan flag',
  caption: 'Fig. 1 — Official ministerial portrait of Hon. Aisha Jumwa Karisa Katana.',
  assetFilename: 'aisha-jumwa-official-cabinet-portrait.jpg',
};

export const PROFILE_ACCESSION = [
  { label: 'Full Name', value: 'Hon. Aisha Jumwa Karisa Katana' },
  { label: 'Born & Family Roots', value: '28 March 1975 (Takaungu, Kilifi) · Daughter of Karisa Katana & Sidi Kazungu' },
  { label: 'Children', value: 'Karisa, Selina Sidi, and Ruth' },
  { label: 'Cabinet Service', value: 'CS Public Service, Gender & Affirmative Action (2022–2023) · CS Gender, Culture, the Arts & Heritage (2023–2024)' },
  { label: 'Parliamentary Tenures', value: 'Inaugural Kilifi Woman Rep (2013–2017) · Malindi MP & PSC Commissioner (2017–2022)' },
  { label: 'Academic Credentials', value: 'B.A. Leadership & Management (ILU) · Exec. Diploma Governance (JKUAT)' },
];

export const TENURE_HIGHLIGHTS = [
  {
    period: '1997–2007',
    role: 'Civic Councillor',
    context: 'Takaungu Ward & Kilifi Town Council Chair',
  },
  {
    period: '2013–2017',
    role: 'Inaugural Woman Rep',
    context: 'Kilifi County (87,288 votes · 40.90%)',
  },
  {
    period: '2017–2022',
    role: 'Member of Parliament',
    context: 'Malindi (52.31%) & PSC Commissioner',
  },
  {
    period: '2022–2024',
    role: 'Cabinet Secretary',
    context: 'Public Service, Gender, Culture & Heritage',
  },
];

export const CITATIONS: Citation[] = [
  {
    id: 1,
    title: 'Hon. Aisha Jumwa — Biographical & Parliamentary Profile',
    publisher: 'Parliament of Kenya / Wikipedia Archive',
    date: 'Updated 2025',
    url: 'https://en.wikipedia.org/wiki/Aisha_Jumwa',
  },
  {
    id: 2,
    title: 'Govt reiterates its commitment to promote women empowerment (IGAD Regional Action Plan)',
    publisher: 'Kenya News Agency',
    date: '30 November 2023',
    url: 'https://www.kenyanews.go.ke/govt-reiterates-its-commitment-to-promote-women-empowerment/',
  },
  {
    id: 3,
    title: 'Multi-Sectoral Working Group (MSWG) on the Two-Thirds Gender Principle & Affirmative Funds',
    publisher: 'State Department for Gender / MIGECAH',
    date: 'Aug 2023 – 2024',
    url: 'https://www.gender.go.ke',
  },
  {
    id: 4,
    title: 'Huduma Kenya Extended Hours, Huduma Mashinani & WEF Tuinuke Loan (*222#)',
    publisher: 'Women Enterprise Fund / Kenya News Agency',
    date: '2022–2023',
    url: 'https://www.wef.go.ke',
  },
  {
    id: 5,
    title: 'Residents welcome Aisha Jumwa’s appointment to Kenya Roads Board',
    publisher: 'Kenya News Agency',
    date: '22 January 2025',
    url: 'https://www.kenyanews.go.ke/residents-welcome-aisha-jumwas-appointment-to-kenya-roads-board/',
  },
  {
    id: 6,
    title: 'Early Resilience & Academic Progression from Takaungu Primary to ILU',
    publisher: 'Pulse Kenya / Who Owns Kenya',
    date: '2022',
    url: 'https://www.pulse.co.ke',
  },
  {
    id: 7,
    title: 'Hon. Aisha Jumwa Outlines 2027 Kilifi Governorship Vision at Kakuyuni Address',
    publisher: 'Citizen Digital',
    date: '30 July 2026',
    url: 'https://citizen.digital/article/former-cs-aisha-jumwa-quits-uda-eyes-kilifi-governor-seat-n387406',
  },
  {
    id: 8,
    title: 'Kalonzo Recognizes Aisha Jumwa’s Leadership Experience, Proposes Deputy Party Leader Role',
    publisher: 'Citizen Digital',
    date: '14 August 2026',
    url: 'https://citizen.digital/article/kalonzo-announces-aisha-jumwa-as-new-wiper-deputy-party-leader-n388344',
  },
  {
    id: 9,
    title: 'Hon. Aisha Jumwa Rejoins President William Ruto’s UDA at State House, Mombasa',
    publisher: 'Citizen Digital',
    date: '12 November 2026',
    url: 'https://citizen.digital/article/aisha-jumwa-dumps-wiper-after-nomination-rejoins-rutos-uda-n393814',
  },
  {
    id: 10,
    title: 'Aisha Jumwa: From Grassroots Councillor to Cabinet Secretary and Coastal Leadership Ahead of 2027',
    publisher: 'People Daily (Felix Kyalo)',
    date: '13 November 2026',
    url: 'https://peopledaily.digital/insights/aisha-jumwa-from-grassroots-councillor-to-cabinet-secretary-and-political-realignments-ahead-of-2027',
  },
];

export const SECTOR_DOSSIERS: SectorDossier[] = [
  {
    id: 'public_service',
    indexLabel: '01 / Public Service',
    folderPath: 'public_service/public_service.md',
    title: 'Ministerial Excellence & Transformational Reforms',
    subtitle: 'Public Service, Gender & Affirmative Action (2022–2024) & Infrastructure Stewardship',
    timeframe: 'October 2022 – January 2025',
    leadParagraph:
      'Appointed Cabinet Secretary for Public Service, Gender and Affirmative Action in October 2022—and later steering the Ministry of Gender, Culture, the Arts and Heritage—Hon. Aisha Jumwa brought decisive, citizen-first modernization to Kenya’s public administration and gender equity agenda.',
    paragraphs: [
      'Within her landmark 100-day Public Service reform agenda, Jumwa expanded Huduma Kenya service hours at high-traffic centres to a 7:00 AM – 7:00 PM schedule so working citizens could access vital government documents without losing workdays. She simultaneously launched Huduma Mashinani mobile clinics in Malindi, Gongoni, and rural wards, bringing national IDs, civil registration, and enterprise services directly to wananchi.',
      'Across ministries and state agencies, she championed digital civil service modernization through the Government Human Resource Information System (GHRIS), e-payroll portals, and the Staff Performance Appraisal System (SPAS) to strengthen accountability and workforce professionalism.',
      'In August 2023, she gazetted the Multi-Sectoral Working Group (MSWG) on the Two-Thirds Gender Principle, delivering an actionable early-2024 roadmap, and in November 2023 represented Kenya at the IGAD Ministerial Meeting adopting the Regional Action Plan for Women, Peace, and Security. In January 2025, President Ruto entrusted her with chairing the Kenya Roads Board to champion regional road connectivity.',
    ],
    pullQuote: {
      text: 'Extending Huduma Centre hours from 7 AM to 7 PM and deploying Huduma Mashinani brings public administration directly into the daily reach of coastal and rural citizens.',
      attribution: 'Public Service Delivery Record, 2022–2023 Ministerial Brief',
    },
    keyFacts: [
      { label: 'Cabinet Service', value: 'CS Public Service & Gender (Oct 2022–Oct 2023) · CS Gender, Culture & Heritage (Oct 2023–Jul 2024)' },
      { label: 'Huduma Reforms', value: '7:00 AM–7:00 PM extended hours & Huduma Mashinani rural outreach in Malindi & Gongoni' },
      { label: 'Civil Service Tech', value: 'GHRIS digitization, e-payroll integrity & SPAS performance management' },
      { label: 'Gender & Roads', value: 'MSWG Two-Thirds Gender Taskforce (Aug 2023) · IGAD Action Plan · KRB Chair (Jan 2025)' },
    ],
    image: {
      src: cabinetVettingImg,
      alt: 'Hon. Aisha Jumwa appearing before the National Assembly Committee on Appointments during Cabinet vetting on 18 October 2022',
      caption: 'Fig. 2 — Appearing before the National Assembly Committee on Appointments, 18 October 2022.',
      assetFilename: 'aisha-jumwa-cabinet-vetting-parliament-2022.jpg',
    },
    secondaryImages: [
      {
        src: vettingPortraitImg,
        alt: 'Hon. Aisha Jumwa presenting her public service vision during parliamentary approval hearings',
        caption: 'Fig. 2b — Presenting her governance vision during Cabinet hearings (October 2022).',
        assetFilename: 'aisha-jumwa-vetting-portrait-2022.jpg',
      },
      {
        src: pressBriefingImg,
        alt: 'Hon. Aisha Jumwa addressing press microphones alongside uniformed National Government Administration Officers',
        caption: 'Fig. 2c — Briefing media alongside National Government Administration Officers (2023).',
        assetFilename: 'aisha-jumwa-press-briefing-administration-2023.png',
      },
    ],
    citationIds: [2, 3, 4, 5],
  },
  {
    id: 'politics',
    indexLabel: '02 / Political Leadership',
    folderPath: 'politics/politics.md',
    title: 'Historic Mandates, Parliamentary Leadership & Coastal Unity',
    subtitle: 'Takaungu Ward (1997–2007) · Kilifi Woman Rep (2013) · Malindi MP & PSC (2017) · Coast Mobilizer (2022–2026)',
    timeframe: '1997 – November 2026',
    leadParagraph:
      'Beginning her public service at age 22 as Takaungu Ward Councillor (1997–2007) and Chair of the Kilifi Town Council, Hon. Aisha Jumwa made history in 2013 as the first woman elected to represent Kilifi County in the National Assembly with 87,288 votes (40.90%), before capturing the Malindi MP seat in 2017 with an absolute majority of 52.31% (28,788 votes).',
    paragraphs: [
      'In the 11th Parliament (2013–2017), she served on the Departmental Committees on Environment & Natural Resources and Labour & Social Welfare. Elevated to the 12th Parliament’s Parliamentary Service Commission (PSC) under Article 127—and serving on the Members’ Services and Facilities Committee—she championed parents’ rights on the floor through National Assembly Question No. 353/2021 regarding school uniform procurement and tuition affordability.',
      'Ahead of 2022, Jumwa became one of the Coast’s foremost campaign mobilizers for President William Ruto’s UDA and Kenya Kwanza Alliance, earning 65,893 votes in the Kilifi Gubernatorial contest before joining the national Cabinet.',
      'Following broad-based coastal consultations in mid-2026—where her stature was recognized across political formations, including an August 14 proposal to serve as Wiper Deputy Party Leader—Jumwa reunited with President William Ruto at State House, Mombasa, on 12 November 2026 to strengthen coastal unity and shared transformation ahead of 2027.',
    ],
    keyFacts: [
      { label: 'Historic Victories', value: '2013 Kilifi Woman Rep: 87,288 votes (40.90%) · 2017 Malindi MP: 28,788 votes (52.31%)' },
      { label: 'Parliamentary Leadership', value: 'PSC Commissioner (2017–2022) · Environment, Labour & Members’ Services Committees' },
      { label: 'Hansard Advocacy', value: 'Question No. 353/2021 protecting parents from exclusive school-vendor mandates' },
      { label: '2026 Coalition Unity', value: 'Reunited with President Ruto at State House, Mombasa (12 Nov 2026) ahead of 2027' },
    ],
    image: {
      src: rejoinsUdaRutoImg,
      alt: 'President William Ruto placing a yellow UDA cap on Hon. Aisha Jumwa at State House, Mombasa on 12 November 2026',
      caption: 'Fig. 3 — President William Ruto welcoming Hon. Aisha Jumwa back to UDA at State House, Mombasa, 12 November 2026.',
      assetFilename: 'aisha-jumwa-rejoins-uda-ruto-mombasa-2026.jpg',
    },
    secondaryImages: [
      {
        src: kalonzoWiperImg,
        alt: 'Hon. Aisha Jumwa meeting Wiper leader Kalonzo Musyoka in Kakuyuni, Malindi during 2026 coastal consultations',
        caption: 'Fig. 3b — Coastal leadership consultations at Kakuyuni, Malindi (14 August 2026).',
        assetFilename: 'aisha-jumwa-kalonzo-musyoka-wiper-2026.png',
      },
      {
        src: coastalRallyImg,
        alt: 'Hon. Aisha Jumwa energizing supporters at a coastal grassroots rally',
        caption: 'Fig. 3c — Addressing grassroots supporters along Kenya’s Coast.',
        assetFilename: 'aisha-jumwa-coastal-rally-address.png',
      },
    ],
    citationIds: [1, 7, 8, 9, 10],
  },
  {
    id: 'academics',
    indexLabel: '03 / Resilience & Scholarship',
    folderPath: 'academics/academics.md',
    title: 'From Takaungu Roots to Governance & Legal Scholarship',
    subtitle: 'Takaungu Upbringing, Maternal Devotion & Lifelong Educational Determination',
    timeframe: '1975 – Present',
    leadParagraph:
      'Born on 28 March 1975 in Takaungu village, Kilifi County, to Karisa Katana and Sidi Kazungu, Hon. Aisha Jumwa’s personal journey from rural upbringing and early educational interruption to university degrees in leadership and law inspires thousands of young women across Kenya.',
    paragraphs: [
      'After completing her KCPE at Takaungu Primary School in 1991 and joining Murray Girls’ Secondary School, financial constraints and early motherhood interrupted her Form Two studies. Devoted to raising her three children—Karisa, Selina Sidi, and Ruth—she refused to let early setbacks define her horizon.',
      'Returning to school as an adult private candidate, she successfully completed her secondary education at Ganze Secondary School while building her civic career in Kilifi County.',
      'Committed to continual professional growth while serving in public office, she earned a Certificate in County Governance (2012) and Executive Diploma in Governance (2015) from JKUAT, graduated with a Bachelor’s degree in Leadership and Management from International Leadership University (c. 2020), and pursued LLB legal studies at Africa Nazarene University.',
    ],
    keyFacts: [
      { label: 'Roots & Family', value: 'Born in Takaungu to Karisa Katana & Sidi Kazungu; proud mother of Karisa, Selina Sidi & Ruth' },
      { label: 'Secondary Resilience', value: 'Takaungu Primary (KCPE 1991) · Returned as private candidate at Ganze Secondary School' },
      { label: 'Governance Training', value: 'Certificate in County Governance (2012) & Executive Diploma (2015), JKUAT' },
      { label: 'University Degrees', value: 'B.A. Leadership & Management (ILU, c. 2020) · LLB studies (Africa Nazarene University)' },
    ],
    image: {
      src: coastalCommunityImg,
      alt: 'Hon. Aisha Jumwa speaking at a Kilifi coastal community gathering',
      caption: 'Fig. 4 — Engaging Kilifi County residents on education, youth opportunity, and coastal empowerment.',
      assetFilename: 'aisha-jumwa-coastal-community-forum.jpg',
    },
    citationIds: [1, 6],
  },
  {
    id: 'philanthropy_advocacy',
    indexLabel: '04 / Empowerment & Development',
    folderPath: 'philanthropy_advocacy/philanthropy.md',
    title: 'Malindi NG-CDF, Women Enterprise Fund & IGAD Advocacy',
    subtitle: 'Bursaries, School Labs, REREC Electrification, Tuinuke Loans & Regional Gender Diplomacy',
    timeframe: '2013 – 2024',
    leadParagraph:
      'Across Malindi Constituency’s five wards (Malindi Town, Shella, Ganda, Kakuyuni, and Jilore) and throughout her Cabinet tenure, Hon. Aisha Jumwa championed practical investments in education, clean water, rural electrification, and women’s financial independence.',
    paragraphs: [
      'Through the Malindi NG-CDF (2017–2022), her office delivered multi-million-shilling annual student bursaries for secondary, TVET, and university learners alongside new classrooms, science laboratories (including facilities in Ganda ward), school electrical wiring with REREC, community water piping, and social halls.',
      'Nationally, she spearheaded accessible, collateral-free enterprise financing via the Women Enterprise Fund’s digital Tuinuke Loan (*222#) and countywide NGAAF empowerment grants—equipping women’s chamas, youth enterprises, and persons with disabilities with value-addition tools and capital.',
      'On 30 November 2023, she represented Kenya at the IGAD Ministerial Meeting adopting the Regional Action Plan for Women, Peace, and Security alongside Kenya’s National Action Plan (KNAP), advancing regional protections against gender-based violence and promoting women’s decision-making leadership.',
    ],
    keyFacts: [
      { label: 'Malindi NG-CDF Impact', value: 'Annual bursaries, classrooms, science labs, REREC electrification & water projects across 5 wards' },
      { label: 'Women Enterprise Fund', value: 'Collateral-free Tuinuke Loans (*222#) & Huduma Mashinani chama registration drives' },
      { label: 'NGAAF Empowerment', value: 'Grants, sewing/catering equipment & value-addition tools for women, youth & PWDs' },
      { label: 'Global & Regional Advocacy', value: 'IGAD Women, Peace & Security Plan (Nov 2023) & girl-child education retention' },
    ],
    image: {
      src: igadWomenPeaceImg,
      alt: 'Cabinet Secretary Aisha Jumwa speaking at the IGAD Ministerial Meeting on Women, Peace, and Security on 30 November 2023',
      caption: 'Fig. 5 — Addressing media at the IGAD Regional Action Plan on Women, Peace, and Security Ministerial Meeting, 30 November 2023.',
      assetFilename: 'aisha-jumwa-igad-women-peace-security-2023.jpeg',
    },
    secondaryImages: [
      {
        src: podiumAddressImg,
        alt: 'Hon. Aisha Jumwa delivering remarks from a national podium during an affirmative action event',
        caption: 'Fig. 5b — National gender equality and empowerment address (2023–2024).',
        assetFilename: 'aisha-jumwa-podium-address-2023.jpg',
      },
    ],
    citationIds: [2, 3, 4, 6],
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    year: '1975',
    title: 'Born in Takaungu Village',
    institution: 'Kilifi County (Parents: Karisa Katana & Sidi Kazungu)',
    sector: 'academics',
    summary: 'Born on 28 March 1975 in Takaungu, Kilifi South, growing up in a close-knit coastal family that shaped her lifelong commitment to community solidarity.',
    citationId: 1,
  },
  {
    year: '1991',
    title: 'KCPE & Determination to Continue Learning',
    institution: 'Takaungu Primary / Murray Girls’ / Ganze Secondary',
    sector: 'academics',
    summary: 'Completed KCPE in 1991; overcame Form Two interruption and early motherhood to complete secondary education as a private candidate at Ganze Secondary School.',
    citationId: 6,
  },
  {
    year: '1997–2007',
    title: 'Civic Councillor & Kilifi Town Council Chair',
    institution: 'Takaungu Ward / Kilifi Town Council',
    sector: 'politics',
    summary: 'Elected Councillor at age 22 in 1997, re-elected in 2002, rose to Chair of Kilifi Town Council, and contested the Bahari parliamentary seat in 2007.',
    citationId: 10,
  },
  {
    year: '2012–2015',
    title: 'University Governance Credentials',
    institution: 'Jomo Kenyatta University of Agriculture and Technology (JKUAT)',
    sector: 'academics',
    summary: 'Earned Certificate in County Governance (2012) and Executive Diploma in Governance (2015) while serving the people of Kilifi.',
    citationId: 6,
  },
  {
    year: '2013',
    title: 'Inaugural Kilifi County Woman Representative',
    institution: '11th Parliament (ODM · 87,288 votes / 40.90%)',
    sector: 'politics',
    summary: 'Made history as Kilifi County’s first woman legislator in the National Assembly, serving on Environment & Natural Resources and Labour & Social Welfare committees.',
    citationId: 1,
  },
  {
    year: '2017–2022',
    title: 'Malindi MP, PSC Commissioner & NG-CDF Delivery',
    institution: '12th Parliament (28,788 votes / 52.31%)',
    sector: 'politics',
    summary: 'Won Malindi MP with 52.31%, served as Parliamentary Service Commission (PSC) Commissioner, championed parents in Hansard Question 353/2021, and expanded school bursaries and labs.',
    citationId: 10,
  },
  {
    year: '2020',
    title: 'Bachelor of Leadership and Management',
    institution: 'International Leadership University (ILU)',
    sector: 'academics',
    summary: 'Graduated with a Bachelor’s degree in Leadership and Management while serving in Parliament, later pursuing LLB coursework at Africa Nazarene University.',
    citationId: 6,
  },
  {
    year: '2022',
    title: 'Coastal Mobilization & Cabinet Appointment',
    institution: 'Ministry of Public Service, Gender & Affirmative Action',
    sector: 'public_service',
    summary: 'Garnered 65,893 votes in the Kilifi gubernatorial contest before being sworn in on 27 October 2022 to lead Public Service, Gender and Affirmative Action.',
    citationId: 10,
  },
  {
    year: '2023',
    title: 'Huduma Reforms, MSWG Taskforce & IGAD Action Plan',
    institution: 'Ministry of Gender, Culture, the Arts & Heritage',
    sector: 'philanthropy_advocacy',
    summary: 'Rolled out 7 AM–7 PM Huduma hours & Huduma Mashinani, gazetted the Two-Thirds Gender MSWG (Aug 2023), scaled WEF Tuinuke Loans, and adopted the IGAD Women, Peace & Security Plan (Nov 2023).',
    citationId: 2,
  },
  {
    year: '2025',
    title: 'Appointed Chairperson, Kenya Roads Board',
    institution: 'Kenya Roads Board (KRB)',
    sector: 'public_service',
    summary: 'Appointed in January 2025 by President William Ruto to chair the Kenya Roads Board, drawing enthusiastic support across Kilifi for regional road development.',
    citationId: 5,
  },
  {
    year: '2026',
    title: 'Coastal Consultations & State House Mombasa Reunion',
    institution: 'Kakuyuni / Kwale / State House, Mombasa',
    sector: 'politics',
    summary: 'Led coastal leadership consultations across 2026—receiving recognition from Wiper leader Kalonzo Musyoka in August—before reuniting with President Ruto in Mombasa on 12 November 2026 for Coast unity ahead of 2027.',
    citationId: 9,
  },
];

export const ARCHIVED_ARTICLES: ArchivedArticle[] = [
  {
    id: 'art-2026-11-13-pd',
    sector: 'politics',
    filePath: 'politics/articles/2026-11-13-from-grassroots-councillor-to-cabinet-secretary-realignments-2027.md',
    headline: 'Aisha Jumwa: From Grassroots Councillor to Cabinet Secretary and Coastal Leadership Ahead of 2027',
    publication: 'People Daily',
    date: '2026-11-13',
    author: 'Felix Kyalo',
    url: 'https://peopledaily.digital/insights/aisha-jumwa-from-grassroots-councillor-to-cabinet-secretary-and-political-realignments-ahead-of-2027',
    summary: 'Profile tracing her inspiring rise from 1997 Takaungu Ward councillor at age 22 to Parliament, Cabinet leadership, and 2027 coastal unity.',
    transcriptBody: stripMarkdownHeader(art2026PeopleDailyMd),
  },
  {
    id: 'art-2026-11-12-uda',
    sector: 'politics',
    filePath: 'politics/articles/2026-11-12-aisha-jumwa-dumps-wiper-rejoins-ruto-uda.md',
    headline: 'Hon. Aisha Jumwa Rejoins President William Ruto’s UDA at State House, Mombasa',
    publication: 'Citizen Digital',
    date: '2026-11-12',
    author: 'Brian Kimani',
    url: 'https://citizen.digital/article/aisha-jumwa-dumps-wiper-after-nomination-rejoins-rutos-uda-n393814',
    summary: 'President William Ruto welcomes Hon. Aisha Jumwa at State House, Mombasa, affirming unity and coastal development ahead of 2027.',
    transcriptBody: stripMarkdownHeader(art2026RejoinUdaMd),
  },
  {
    id: 'art-2026-08-14-wiper',
    sector: 'politics',
    filePath: 'politics/articles/2026-08-14-kalonzo-names-aisha-jumwa-wiper-deputy-party-leader.md',
    headline: 'Kalonzo Recognizes Aisha Jumwa’s Leadership Experience, Proposes Wiper Deputy Party Leader Role',
    publication: 'Citizen Digital',
    date: '2026-08-14',
    author: 'Joseph Muia',
    url: 'https://citizen.digital/article/kalonzo-announces-aisha-jumwa-as-new-wiper-deputy-party-leader-n388344',
    summary: 'Wiper leader Kalonzo Musyoka praises Jumwa’s decades of coastal and national service during August 2026 consultations.',
    transcriptBody: stripMarkdownHeader(art2026WiperMd),
  },
  {
    id: 'art-2026-07-30-quits-uda',
    sector: 'politics',
    filePath: 'politics/articles/2026-07-30-former-cs-aisha-jumwa-quits-uda-eyes-kilifi-governor.md',
    headline: 'Hon. Aisha Jumwa Affirms 2027 Kilifi Governorship Vision at Kakuyuni Address',
    publication: 'Citizen Digital',
    date: '2026-07-30',
    author: 'Rob Liban',
    url: 'https://citizen.digital/article/former-cs-aisha-jumwa-quits-uda-eyes-kilifi-governor-seat-n387406',
    summary: 'Speaking at her Kakuyuni residence in Malindi, Jumwa affirms her commitment to Kilifi residents and her 2027 gubernatorial vision.',
    transcriptBody: stripMarkdownHeader(art2026QuitUdaMd),
  },
  {
    id: 'art-2025-01-22-krb',
    sector: 'public_service',
    filePath: 'public_service/articles/2025-01-22-residents-welcome-aisha-jumwa-kenya-roads-board-appointment.md',
    headline: 'Residents Welcome Aisha Jumwa’s Appointment to Kenya Roads Board',
    publication: 'Kenya News Agency',
    date: '2025-01-22',
    author: 'Baraka Mweni and Emmanuel Masha',
    url: 'https://www.kenyanews.go.ke/residents-welcome-aisha-jumwas-appointment-to-kenya-roads-board/',
    summary: 'Kilifi residents celebrate Jumwa’s January 2025 appointment as Kenya Roads Board Chairperson and highlight regional road priorities.',
    transcriptBody: stripMarkdownHeader(art2025KrbMd),
  },
  {
    id: 'art-2023-11-30-igad',
    sector: 'philanthropy_advocacy',
    filePath: 'philanthropy_advocacy/articles/2023-11-30-govt-reiterates-commitment-women-empowerment-igad.md',
    headline: 'Govt Reiterates Its Commitment to Promote Women Empowerment',
    publication: 'Kenya News Agency',
    date: '2023-11-30',
    author: 'Fatma Said',
    url: 'https://www.kenyanews.go.ke/govt-reiterates-its-commitment-to-promote-women-empowerment/',
    summary: 'CS Jumwa champions Kenya’s National Action Plan and the IGAD Regional Action Plan for Women, Peace, and Security.',
    transcriptBody: stripMarkdownHeader(art2023IgadMd),
  },
];
