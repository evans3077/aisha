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

export interface EditorialPhoto {
  src: string;
  alt: string;
  caption: string;
  assetFilename: string;
}

export interface PersonaPill {
  id: 'reformer' | 'legislator' | 'champion';
  label: string;
  targetPillarId: string;
  targetChapterId: string;
  tagline: string;
}

export interface WorkPillar {
  id: string;
  personaId: PersonaPill['id'];
  category: string;
  timeframe: string;
  title: string;
  summary: string;
  metrics: { label: string; value: string }[];
  image: EditorialPhoto;
  targetChapterId: string;
}

export interface NarrativeBlock {
  type: 'paragraph' | 'photo' | 'pullquote';
  text?: string;
  dropCap?: boolean;
  photo?: EditorialPhoto;
  attribution?: string;
}

export interface BiographyChapter {
  id: string;
  kicker: string;
  title: string;
  blocks: NarrativeBlock[];
}

export interface FeaturedSpeech {
  id: string;
  topic: string;
  title: string;
  venue: string;
  date: string;
  duration: string;
  summary: string;
  image: EditorialPhoto;
  keyTakeaways: string[];
  remarksExcerpt: string[];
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
  image: EditorialPhoto;
  transcriptBody: string;
}

export interface LiaisonOffice {
  name: string;
  region: string;
  address: string;
  hours: string;
  services: string[];
  contactNote: string;
}

function stripMarkdownHeader(rawMd: string): string {
  const parts = rawMd.split('\n---\n');
  return (parts.length > 1 ? parts.slice(1).join('\n---\n') : rawMd).trim();
}

export const HERO_PORTRAIT: EditorialPhoto = {
  src: officialPortraitImg,
  alt: 'Official ministerial portrait of Hon. Aisha Jumwa Karisa Katana at her desk flanked by the Kenyan flag',
  caption: 'Hon. Aisha Jumwa Karisa Katana at her ministerial office in Nairobi, 2023.',
  assetFilename: 'aisha-jumwa-official-cabinet-portrait.jpg',
};

export const HERO_MISSION_STATEMENT =
  '“From the coastal villages of Takaungu to Kenya’s national Cabinet, public service has always meant opening doors of dignity, education, and opportunity for every family in Kilifi and across the Republic.”';

export const PERSONA_PILLS: PersonaPill[] = [
  {
    id: 'reformer',
    label: 'PUBLIC SERVICE REFORMER',
    targetPillarId: 'pillar-public-service',
    targetChapterId: 'chapter-public-service',
    tagline: '100-Day Huduma Kenya 7 AM–7 PM schedule, Huduma Mashinani rural clinics & GHRIS digitization',
  },
  {
    id: 'legislator',
    label: 'LEGISLATOR & COASTAL LEADER',
    targetPillarId: 'pillar-kilifi-development',
    targetChapterId: 'chapter-kilifi-mandate',
    tagline: 'Inaugural Kilifi Woman Rep, Malindi MP, PSC Commissioner & regional road stewardship',
  },
  {
    id: 'champion',
    label: 'WOMEN & YOUTH CHAMPION',
    targetPillarId: 'pillar-women-youth',
    targetChapterId: 'chapter-women-empowerment',
    tagline: 'Women Enterprise Fund Tuinuke Loans, NGAAF grants & IGAD Women, Peace and Security',
  },
];

export const WORK_PILLARS: WorkPillar[] = [
  {
    id: 'pillar-public-service',
    personaId: 'reformer',
    category: 'Public Service Modernization',
    timeframe: '2022 – 2025',
    title: 'Citizen-First Civil Service & Huduma Kenya Reforms',
    summary:
      'Extended Huduma Centre service hours from 7:00 AM to 7:00 PM within 100 days, deployed Huduma Mashinani mobile clinics in Malindi and Gongoni, and modernized government payrolls through GHRIS and SPAS.',
    metrics: [
      { label: 'Extended Hours', value: '7 AM – 7 PM' },
      { label: 'Rural Clinics', value: 'Huduma Mashinani' },
      { label: 'Core Systems', value: 'GHRIS · SPAS' },
    ],
    image: {
      src: cabinetVettingImg,
      alt: 'Hon. Aisha Jumwa appearing before the National Assembly Committee on Appointments in Nairobi',
      caption: 'National Assembly Committee on Appointments vetting session · Nairobi, 2022.',
      assetFilename: 'aisha-jumwa-cabinet-vetting-parliament-2022.jpg',
    },
    targetChapterId: 'chapter-public-service',
  },
  {
    id: 'pillar-kilifi-development',
    personaId: 'legislator',
    category: 'Kilifi & Malindi Development',
    timeframe: '1997 – 2026',
    title: 'Grassroots Schools, Bursaries, Water & Road Connectivity',
    summary:
      'Delivered multi-million-shilling Malindi NG-CDF school bursaries, classrooms, and science labs across five wards, expanded REREC school electrification, and championed coastal trunk roads as Kenya Roads Board Chair.',
    metrics: [
      { label: '2013 Mandate', value: '87,288 Votes' },
      { label: '2017 Malindi MP', value: '52.31% Share' },
      { label: 'NG-CDF Scope', value: '5 Wards Covered' },
    ],
    image: {
      src: coastalCommunityImg,
      alt: 'Hon. Aisha Jumwa addressing residents at a Kilifi coastal community development forum',
      caption: 'Engaging residents on schools, water, and rural development · Kilifi County, 2023.',
      assetFilename: 'aisha-jumwa-coastal-community-forum.jpg',
    },
    targetChapterId: 'chapter-kilifi-mandate',
  },
  {
    id: 'pillar-women-youth',
    personaId: 'champion',
    category: 'Women & Youth Empowerment',
    timeframe: '2013 – 2024',
    title: 'Tuinuke Enterprise Capital, Gender Equity & IGAD Diplomacy',
    summary:
      'Scaled collateral-free Women Enterprise Fund (*222#) Tuinuke Loans and NGAAF grants for chamas, gazetted the Two-Thirds Gender Multi-Sectoral Working Group, and led Kenya at the IGAD Women, Peace & Security summit.',
    metrics: [
      { label: 'Digital Credit', value: 'Tuinuke *222#' },
      { label: 'Gender Parity', value: 'MSWG 2023' },
      { label: 'Regional Pact', value: 'IGAD Nov 2023' },
    ],
    image: {
      src: igadWomenPeaceImg,
      alt: 'Hon. Aisha Jumwa speaking to national media at the IGAD Ministerial Meeting on Women, Peace, and Security',
      caption: 'IGAD Ministerial Meeting on Women, Peace, and Security · Nairobi, 2023.',
      assetFilename: 'aisha-jumwa-igad-women-peace-security-2023.jpeg',
    },
    targetChapterId: 'chapter-women-empowerment',
  },
];

export const BIOGRAPHY_CHAPTERS: BiographyChapter[] = [
  {
    id: 'chapter-takaungu-roots',
    kicker: 'Chapter I · Takaungu Origins & Resilience',
    title: 'Rooted in Takaungu, Forged by Maternal Devotion and Resilience',
    blocks: [
      {
        type: 'paragraph',
        dropCap: true,
        text: 'Born on 28 March 1975 in Takaungu village, Kilifi County, to Karisa Katana and Sidi Kazungu, Aisha Jumwa grew up in a large coastal household where solidarity, hard work, and community responsibility were learned early. After completing her Kenya Certificate of Primary Education (KCPE) at Takaungu Primary School in 1991, she joined Murray Girls’ Secondary School with aspirations shaped by the coastal communities around her.',
      },
      {
        type: 'paragraph',
        text: 'Financial pressures and early motherhood interrupted her secondary studies in Form Two. Dedicated to raising her three children—Karisa, Selina Sidi, and Ruth—she balanced family stewardship with an unshakeable resolve to finish what she had started. Returning to school as an adult private candidate, she sat for and earned her secondary qualification at Ganze Secondary School, turning personal perseverance into an example for thousands of young coastal women.',
      },
      {
        type: 'photo',
        photo: {
          src: coastalCommunityImg,
          alt: 'Hon. Aisha Jumwa speaking warmly with community leaders and families in Kilifi County',
          caption: 'Speaking on girl-child retention and adult education opportunity in Kilifi County, 2023.',
          assetFilename: 'aisha-jumwa-coastal-community-forum.jpg',
        },
      },
      {
        type: 'paragraph',
        text: 'That same commitment to lifelong learning followed her into national office. While serving Kilifi residents, Jumwa earned a Certificate in County Governance (2012) and an Executive Diploma in Governance (2015) from Jomo Kenyatta University of Agriculture and Technology (JKUAT), before graduating with a Bachelor’s degree in Leadership and Management from International Leadership University (ILU) and pursuing legal studies (LLB) at Africa Nazarene University.',
      },
    ],
  },
  {
    id: 'chapter-kilifi-mandate',
    kicker: 'Chapter II · Grassroots & Parliamentary Leadership',
    title: 'Fighting for the People of Kilifi is Nothing New for Aisha Jumwa',
    blocks: [
      {
        type: 'paragraph',
        dropCap: true,
        text: 'Jumwa entered elective leadership at just 22 years old in 1997 when voters in Takaungu Ward elected her Councillor on a KANU ticket. Re-elected in 2002, she rose to Chair the Kilifi Town Council—mastering local budgeting, market infrastructure, and civic service delivery long before devolution reshaped county governance.',
      },
      {
        type: 'paragraph',
        text: 'In 2013, voters across Kilifi County elected her as the county’s inaugural Woman Representative in the 11th Parliament with 87,288 votes (40.90%). Four years later, in 2017, she won a decisive 52.31% absolute majority (28,788 votes) to serve as Member of Parliament for Malindi Constituency—becoming one of the Kenyan Coast’s most influential voices in the National Assembly.',
      },
      {
        type: 'photo',
        photo: {
          src: coastalRallyImg,
          alt: 'Hon. Aisha Jumwa energizing grassroots supporters during a coastal public address',
          caption: 'Connecting with constituents across coastal wards on shared regional priorities, 2022.',
          assetFilename: 'aisha-jumwa-coastal-rally-address.png',
        },
      },
      {
        type: 'paragraph',
        text: 'Across two parliamentary terms, she served on the Departmental Committees on Environment & Natural Resources and Labour & Social Welfare, and earned elevation as a Commissioner of the Parliamentary Service Commission (PSC) under Article 127 alongside the Members’ Services and Facilities Committee. In Hansard Question No. 353/2021, she championed household affordability by pressing the Ministry of Education to protect parents from exclusive school-uniform vendor mandates.',
      },
      {
        type: 'pullquote',
        text: 'True coastal leadership begins when a mother in Takaungu, a fisher in Malindi, and a student in Ganze all feel seen in the national budget.',
        attribution: 'Kilifi County Community Address · Malindi & Takaungu',
      },
      {
        type: 'paragraph',
        text: 'Through Malindi NG-CDF (2017–2022), her office channeled millions of shillings annually into secondary, TVET, and university bursaries, constructed new classrooms and science laboratories across Ganda, Shella, Malindi Town, Kakuyuni, and Jilore wards, partnered with REREC on school electrification, and expanded community water lines and social halls.',
      },
      {
        type: 'paragraph',
        text: 'After garnering 65,893 votes in the 2022 Kilifi Gubernatorial race and joining Cabinet, Jumwa remained deeply anchored in coastal unity. Following broad-based consultations across Malindi and Kwale in 2026—where leaders across parties, including Kalonzo Musyoka in August, recognized her mobilization reach—she reunited with President William Ruto at State House, Mombasa on 12 November 2026 to anchor coastal development priorities ahead of 2027.',
      },
      {
        type: 'photo',
        photo: {
          src: rejoinsUdaRutoImg,
          alt: 'President William Ruto placing a yellow UDA cap on Hon. Aisha Jumwa at State House, Mombasa on 12 November 2026',
          caption: 'President William Ruto welcoming Hon. Aisha Jumwa back to UDA at State House, Mombasa, 2026.',
          assetFilename: 'aisha-jumwa-rejoins-uda-ruto-mombasa-2026.jpg',
        },
      },
    ],
  },
  {
    id: 'chapter-public-service',
    kicker: 'Chapter III · National Cabinet & Huduma Modernization',
    title: 'Reimagining Public Service Around the Working Citizen',
    blocks: [
      {
        type: 'paragraph',
        dropCap: true,
        text: 'Sworn in on 27 October 2022 as Cabinet Secretary for Public Service, Gender and Affirmative Action—and later stewarding the Ministry of Gender, Culture, the Arts and Heritage through July 2024—Hon. Aisha Jumwa set out to remove friction between ordinary wananchi and state institutions.',
      },
      {
        type: 'photo',
        photo: {
          src: cabinetVettingImg,
          alt: 'Hon. Aisha Jumwa testifying before the National Assembly Committee on Appointments in October 2022',
          caption: 'Outlining her 100-day citizen service agenda during parliamentary vetting · Nairobi, 2022.',
          assetFilename: 'aisha-jumwa-cabinet-vetting-parliament-2022.jpg',
        },
      },
      {
        type: 'paragraph',
        text: 'Within her first 100 days, she introduced extended 7:00 AM to 7:00 PM operating hours at high-volume Huduma Centres—allowing traders, teachers, and daily wage earners to obtain national IDs, birth certificates, and business registrations outside traditional office hours. Simultaneously, she launched Huduma Mashinani mobile outreach clinics in Malindi, Gongoni, and remote sub-counties.',
      },
      {
        type: 'paragraph',
        text: 'Inside the civil service, her ministry accelerated human-resource digitization across the Government Human Resource Information System (GHRIS), integrated e-payroll verification, and reinforced Staff Performance Appraisal System (SPAS) benchmarks—alongside close coordination with National Government Administration Officers across every county.',
      },
      {
        type: 'photo',
        photo: {
          src: pressBriefingImg,
          alt: 'Cabinet Secretary Aisha Jumwa addressing national broadcast microphones alongside uniformed National Government Administration Officers',
          caption: 'Joint national public-service briefing alongside National Government Administration Officers · Nairobi, 2023.',
          assetFilename: 'aisha-jumwa-press-briefing-administration-2023.png',
        },
      },
      {
        type: 'paragraph',
        text: 'In January 2025, her record of administrative execution earned a new mandate as Chairperson of the Kenya Roads Board (KRB), where Kilifi County leaders and residents welcomed her focus on accelerating critical coastal and rural feeder road maintenance.',
      },
    ],
  },
  {
    id: 'chapter-women-empowerment',
    kicker: 'Chapter IV · Gender Equity, Enterprise & Regional Peace',
    title: 'Putting Capital and Constitutional Voice in Women’s Hands',
    blocks: [
      {
        type: 'paragraph',
        dropCap: true,
        text: 'Across every portfolio she has held, Hon. Aisha Jumwa has treated women’s economic autonomy as the bedrock of family stability and national growth. As Cabinet Secretary, she championed the Women Enterprise Fund’s mobile-first Tuinuke Loan (*222#), making collateral-free credit accessible to women’s chamas across rural markets in minutes.',
      },
      {
        type: 'paragraph',
        text: 'Paired with National Government Affirmative Action Fund (NGAAF) grants, sewing and catering machinery, and value-addition equipment for women, youth, and persons with disabilities, her empowerment drives turned policy pledges into tangible household livelihoods.',
      },
      {
        type: 'photo',
        photo: {
          src: podiumAddressImg,
          alt: 'Hon. Aisha Jumwa delivering a keynote address from an official podium draped in Kenyan national colours',
          caption: 'Delivering a national keynote on affirmative action and inclusive economic empowerment · Nairobi, 2023.',
          assetFilename: 'aisha-jumwa-podium-address-2023.jpg',
        },
      },
      {
        type: 'pullquote',
        text: 'When we expand access to affirmative capital and guarantee women’s representation at every decision table, communities prosper faster and peace endures.',
        attribution: 'IGAD Ministerial Remarks on Women, Peace & Security · November 2023',
      },
      {
        type: 'paragraph',
        text: 'In August 2023, she gazetted the Multi-Sectoral Working Group (MSWG) on the Two-Thirds Gender Principle to craft an actionable national compliance framework, and on 30 November 2023 she represented Kenya at the IGAD Ministerial Meeting adopting the Regional Action Plan for Women, Peace, and Security alongside Kenya’s National Action Plan (KNAP).',
      },
    ],
  },
];

export const FEATURED_SPEECHES: FeaturedSpeech[] = [
  {
    id: 'speech-vetting-2022',
    topic: 'Governance & Reform',
    title: 'Parliamentary Vetting Address: Putting Citizens First',
    venue: 'National Assembly Committee on Appointments',
    date: '18 October 2022',
    duration: '14 min address',
    summary:
      'Outlining her blueprint for extended 7 AM–7 PM Huduma Centres, civil service accountability, and affirmative action delivery.',
    image: {
      src: vettingPortraitImg,
      alt: 'Hon. Aisha Jumwa responding to parliamentary committee questions in a magenta blazer',
      caption: 'Committee on Appointments confirmation hearing · Parliament Buildings, Nairobi, 2022.',
      assetFilename: 'aisha-jumwa-vetting-portrait-2022.jpg',
    },
    keyTakeaways: [
      'Committed to extending Huduma Centre hours to serve working Kenyans early morning and evening.',
      'Pledged swift deployment of Huduma Mashinani mobile registration teams to rural constituencies.',
      'Emphasized dignity, merit, and transparent performance management across the public service.',
    ],
    remarksExcerpt: [
      'A citizen working on a farm in Kilifi or running a kiosk in Mombasa should never lose an entire day’s income simply to collect a national document.',
      'Our mandate is to take government to the people—extending Huduma hours, digitizing records cleanly through GHRIS, and ensuring affirmative funds reach chamas without bureaucratic barriers.',
    ],
  },
  {
    id: 'speech-igad-2023',
    topic: 'Regional Diplomacy',
    title: 'IGAD Ministerial Remarks on Women, Peace & Security',
    venue: 'IGAD Ministerial Summit · Nairobi',
    date: '30 November 2023',
    duration: '11 min keynote',
    summary:
      'Championing women’s participation in peacebuilding, anti-GBV coordination, and economic resilience across the Horn of Africa.',
    image: {
      src: igadWomenPeaceImg,
      alt: 'Cabinet Secretary Aisha Jumwa speaking with national broadcasters after the IGAD Ministerial session',
      caption: 'Briefing broadcasters at the IGAD Women, Peace & Security Summit · Nairobi, 2023.',
      assetFilename: 'aisha-jumwa-igad-women-peace-security-2023.jpeg',
    },
    keyTakeaways: [
      'Anchored Kenya’s National Action Plan (KNAP) into the regional IGAD Women, Peace, and Security framework.',
      'Linked economic independence via Women Enterprise Fund loans to protection against gender-based vulnerability.',
      'Affirmed two-thirds gender representation as essential for durable governance across member states.',
    ],
    remarksExcerpt: [
      'Peace is strongest when women sit at the decision-making table—not as observers after conflict, but as architects of stability and economic recovery.',
      'Through the IGAD Regional Action Plan and Kenya’s Multi-Sectoral Working Group on the Two-Thirds Gender Principle, we are turning constitutional ideals into measurable protection and opportunity.',
    ],
  },
  {
    id: 'speech-kilifi-2026',
    topic: 'Coastal Unity',
    title: 'Kilifi & Coast Town Hall: Education, Roads & Shared Prosperity',
    venue: 'Malindi & Kilifi County Forums',
    date: '2025 – 2026',
    duration: '18 min town hall',
    summary:
      'Convening coastal leaders, women’s cooperatives, and youth groups around bursaries, road upgrades, and regional unity.',
    image: {
      src: kalonzoWiperImg,
      alt: 'Hon. Aisha Jumwa engaging national and coastal leaders during 2026 consultative forums in Kakuyuni',
      caption: 'Cross-party coastal leadership consultations · Kakuyuni, Malindi, 2026.',
      assetFilename: 'aisha-jumwa-kalonzo-musyoka-wiper-2026.png',
    },
    keyTakeaways: [
      'Prioritized rural feeder roads linking agricultural markets in Malindi, Magarini, and Ganze.',
      'Championed uninterrupted secondary, TVET, and university bursary pipelines for coastal youth.',
      'Built consensus across coastal communities culminating in the November 2026 Mombasa unity accord.',
    ],
    remarksExcerpt: [
      'Every consultation we hold in Takaungu, Kakuyuni, or Kilifi Town comes back to the same essentials: passable roads for our farmers, water in every ward, and classrooms where no girl drops out for lack of fees.',
      'Leadership is a bridge. When we put Kilifi’s development first, our voice in Nairobi becomes unmistakable.',
    ],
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
    image: {
      src: coastalRallyImg,
      alt: 'Hon. Aisha Jumwa addressing coastal crowds',
      caption: 'Grassroots mobilization along Kenya’s Coast, 2026.',
      assetFilename: 'aisha-jumwa-coastal-rally-address.png',
    },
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
    image: {
      src: rejoinsUdaRutoImg,
      alt: 'President William Ruto welcoming Hon. Aisha Jumwa at State House Mombasa',
      caption: 'State House, Mombasa, November 2026.',
      assetFilename: 'aisha-jumwa-rejoins-uda-ruto-mombasa-2026.jpg',
    },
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
    image: {
      src: kalonzoWiperImg,
      alt: 'Hon. Aisha Jumwa shaking hands with Kalonzo Musyoka during Kakuyuni consultations',
      caption: 'Kakuyuni, Malindi, August 2026.',
      assetFilename: 'aisha-jumwa-kalonzo-musyoka-wiper-2026.png',
    },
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
    image: {
      src: coastalCommunityImg,
      alt: 'Hon. Aisha Jumwa addressing Kilifi County residents',
      caption: 'Kakuyuni community forum, July 2026.',
      assetFilename: 'aisha-jumwa-coastal-community-forum.jpg',
    },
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
    image: {
      src: pressBriefingImg,
      alt: 'Hon. Aisha Jumwa briefing media alongside national administration officers',
      caption: 'Kenya Roads Board & public infrastructure mandate, January 2025.',
      assetFilename: 'aisha-jumwa-press-briefing-administration-2023.png',
    },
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
    image: {
      src: podiumAddressImg,
      alt: 'Hon. Aisha Jumwa at the national podium advocating women empowerment',
      caption: 'IGAD Ministerial Summit, November 2023.',
      assetFilename: 'aisha-jumwa-podium-address-2023.jpg',
    },
    transcriptBody: stripMarkdownHeader(art2023IgadMd),
  },
];

export const KILIFI_SUB_COUNTIES = [
  'Malindi — Malindi Town',
  'Malindi — Shella',
  'Malindi — Ganda',
  'Malindi — Kakuyuni',
  'Malindi — Jilore',
  'Kilifi North — Takaungu / Mnaranani',
  'Kilifi South — Junju / Mtwapa',
  'Magarini — Gongoni / Marafa',
  'Ganze — Ganze / Bamba',
  'Kaloleni — Mariakani / Kayafungo',
  'Rabai — Mazeras / Ruruma',
];

export const LIAISON_OFFICES: LiaisonOffice[] = [
  {
    name: 'Malindi Constituency Liaison Office',
    region: 'Malindi Town · Civic Road Corridor',
    address: 'P.O. Box 420–80200, Malindi, Kilifi County',
    hours: 'Mon – Fri · 8:00 AM – 5:00 PM',
    services: [
      'Student Bursary & Education Desk',
      'Women Chama & Tuinuke Loan Clinic',
      'Constituent Petitions & Community Visits',
    ],
    contactNote: 'Serving Malindi Town, Shella, Ganda, Kakuyuni & Jilore wards',
  },
  {
    name: 'Kilifi County Coordinating Office',
    region: 'Kilifi Town · Mombasa–Malindi Highway',
    address: 'P.O. Box 118–80108, Kilifi Town, Kilifi County',
    hours: 'Mon – Fri · 8:00 AM – 5:00 PM · Sat 9:00 AM – 1:00 PM',
    services: [
      'Huduma Mashinani Outreach Coordination',
      'Youth TVET & Affirmative Action Support',
      'Regional Leadership & Press Accreditation',
    ],
    contactNote: 'Serving all seven Kilifi County sub-counties',
  },
];

export const BURSARY_PROGRAM_GUIDE = [
  {
    program: 'Kilifi & Malindi Education Bursary Support',
    eligibility: 'Day/boarding secondary students, TVET trainees, and university scholars across coastal wards.',
    howToAccess: 'Collect application forms at your ward administrator desk or Malindi Liaison Office with admission letter & parent ID.',
  },
  {
    program: 'Women Enterprise Fund — Tuinuke Loan (*222#)',
    eligibility: 'Registered women’s self-help groups (chamas) and individual women entrepreneurs.',
    howToAccess: 'Dial *222# on any mobile network or visit the nearest Huduma Centre / Huduma Mashinani outreach desk.',
  },
  {
    program: 'NGAAF Affirmative Grants & Equipment',
    eligibility: 'Registered women, youth, and persons-with-disabilities cooperatives pursuing value addition and agribusiness.',
    howToAccess: 'Submit group registration certificate and project proposal through county affirmative action coordinators.',
  },
];

export const MEDIA_KIT_TEXT = `OFFICIAL PRESS & BIOGRAPHICAL MEDIA KIT
THE OFFICE OF HON. AISHA JUMWA KARISA KATANA
==============================================================

NAME & TITLE
Hon. Aisha Jumwa Karisa Katana
Former Cabinet Secretary for Public Service, Gender & Affirmative Action (2022–2023)
Former Cabinet Secretary for Gender, Culture, the Arts & Heritage (2023–2024)
Chairperson, Kenya Roads Board (Appointed January 2025)
Member of Parliament, Malindi Constituency & PSC Commissioner (2017–2022)
Inaugural Woman Representative, Kilifi County (2013–2017)

BIOGRAPHICAL SUMMARY
Born on 28 March 1975 in Takaungu village, Kilifi County, to Karisa Katana and Sidi Kazungu, Hon. Aisha Jumwa rose from grassroots Takaungu Ward Councillor (elected 1997 at age 22) to national parliamentary and Cabinet leadership. Overcoming early educational interruptions as a young mother of three (Karisa, Selina Sidi, and Ruth), she completed her secondary education at Ganze Secondary School, earned governance credentials from JKUAT (2012, 2015), graduated with a Bachelor of Leadership and Management from International Leadership University (2020), and pursued LLB studies at Africa Nazarene University.

KEY PUBLIC SERVICE & DEVELOPMENT HIGHLIGHTS
- 100-Day Huduma Kenya Reforms: Extended service hours (7:00 AM–7:00 PM) at major centres and launched Huduma Mashinani rural outreach clinics in Malindi and Gongoni.
- Civil Service Modernization: Strengthened GHRIS digitization, e-payroll integrity, and SPAS performance appraisals.
- Women & Youth Empowerment: Scaled collateral-free Women Enterprise Fund Tuinuke Loans (*222#), NGAAF cooperative grants, gazetted the Two-Thirds Gender Multi-Sectoral Working Group (Aug 2023), and represented Kenya at the IGAD Women, Peace & Security Ministerial Summit (Nov 2023).
- Constituency Delivery: Delivered Malindi NG-CDF student bursaries, classrooms, Ganda ward science laboratories, REREC school electrification, water access, and social halls.

LIAISON OFFICES
- Malindi Constituency Liaison Office: Civic Road Corridor, Malindi Town
- Kilifi County Coordinating Office: Mombasa–Malindi Highway, Kilifi Town
- Digital Handle: @HonJumwa (X, Facebook, YouTube)
`;
