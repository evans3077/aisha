import officialPortraitImg from '../../assets/portraits/aisha-jumwa-official-cabinet-portrait.jpg';
import cabinetVettingImg from '../../assets/public_service/aisha-jumwa-cabinet-vetting-parliament-2022.jpg';
import vettingPortraitImg from '../../assets/public_service/aisha-jumwa-vetting-portrait-2022.jpg';
import pressBriefingImg from '../../assets/public_service/aisha-jumwa-press-briefing-administration-2023.webp';
import rejoinsUdaRutoImg from '../../assets/politics/aisha-jumwa-rejoins-uda-ruto-mombasa-2026.jpg';
import kalonzoWiperImg from '../../assets/politics/aisha-jumwa-kalonzo-musyoka-wiper-2026.png';
import coastalRallyImg from '../../assets/politics/aisha-jumwa-coastal-rally-address.webp';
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
  tabLabel: string;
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
  featuredQuote: string;
  transcriptBody: string;
}

export interface LiaisonOffice {
  name: string;
  region: string;
  address: string;
  hours: string;
  image: EditorialPhoto;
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

export const HERO_MOSAIC_PHOTOS = {
  primary: HERO_PORTRAIT,
  secondaryTop: {
    src: coastalCommunityImg,
    alt: 'Hon. Aisha Jumwa engaging residents at a Kilifi coastal community forum',
    caption: 'Kilifi Community Forum',
    assetFilename: 'aisha-jumwa-coastal-community-forum.jpg',
  } satisfies EditorialPhoto,
  secondaryBottom: {
    src: rejoinsUdaRutoImg,
    alt: 'President William Ruto welcoming Hon. Aisha Jumwa back to UDA at State House, Mombasa',
    caption: 'State House, Mombasa · Nov 2026',
    assetFilename: 'aisha-jumwa-rejoins-uda-ruto-mombasa-2026.jpg',
  } satisfies EditorialPhoto,
};

export const LEADERSHIP_NUMBERS = [
  { figure: '29+ Years', label: 'Grassroots to Cabinet Public Service' },
  { figure: '87,288 Votes', label: 'Historic Kilifi Woman Rep Mandate' },
  { figure: '7 AM – 7 PM', label: 'Huduma Kenya Citizen Service Extension' },
  { figure: '5 Wards', label: 'Malindi NG-CDF Schools, Labs & Bursaries' },
];

export const WORK_PILLARS: WorkPillar[] = [
  {
    id: 'pillar-public-service',
    personaId: 'reformer',
    category: 'Public Service Modernization',
    timeframe: '2022 – 2024',
    title: 'Huduma Centre Reform & Civil Service Modernization',
    summary:
      'Extended Huduma Centre operating hours to 7:00 AM–7:00 PM within 100 days so working citizens can collect essential documents without losing daily income. Launched Huduma Mashinani mobile clinics in Malindi and Gongoni alongside GHRIS and e-payroll digitization.',
    metrics: [
      { label: 'Extended Hours', value: '7 AM – 7 PM' },
      { label: 'Outreach Clinics', value: 'Huduma Mashinani' },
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
    title: 'Malindi Five-Ward Schools, Bursaries & Coastal Roads',
    summary:
      'Channeled multi-million-shilling Malindi NG-CDF bursaries, classrooms, and science labs across Malindi Town, Shella, Ganda, Kakuyuni, and Jilore alongside REREC school electrification, while championing all-weather coastal feeder roads linking rural farms to markets.',
    metrics: [
      { label: '2013 Mandate', value: '87,288 Votes' },
      { label: '2017 Malindi MP', value: '52.31% Share' },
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
    category: 'Women & Youth Capital',
    timeframe: '2013 – 2024',
    title: 'Tuinuke Digital Credit & Constitutional Gender Parity',
    summary:
      'Expanded collateral-free Women Enterprise Fund (*222#) Tuinuke Loans and NGAAF value-addition grants for grassroots chamas across Kenya. Gazetted the Two-Thirds Gender Working Group and represented Kenya on the IGAD Women, Peace & Security plan.',
    metrics: [
      { label: 'Digital Credit', value: 'Tuinuke *222#' },
      { label: 'Regional Pact', value: 'IGAD Nov 2023' },
    ],
    image: {
      src: podiumAddressImg,
      alt: 'Hon. Aisha Jumwa delivering a national keynote on affirmative action and women empowerment',
      caption: 'Advancing women’s enterprise financing and gender parity · Nairobi, 2023.',
      assetFilename: 'aisha-jumwa-podium-address-2023.jpg',
    },
    targetChapterId: 'chapter-women-empowerment',
  },
];

export const BIOGRAPHY_CHAPTERS: BiographyChapter[] = [
  {
    id: 'chapter-takaungu-roots',
    tabLabel: 'I. Takaungu Roots & Resilience',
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
        type: 'pullquote',
        text: 'An early setback is never the final word on a coastal daughter’s destiny—perseverance, education, and service can carry any family from Takaungu to the national table.',
        attribution: 'Kilifi Youth & Education Mentorship Address · Takaungu, 2023',
      },
      {
        type: 'paragraph',
        text: 'That same commitment to lifelong learning followed her into national office. While serving Kilifi residents, Jumwa earned a Certificate in County Governance (2012) and an Executive Diploma in Governance (2015) from Jomo Kenyatta University of Agriculture and Technology (JKUAT), before graduating with a Bachelor’s degree in Leadership and Management from International Leadership University (ILU) in 2020 and pursuing legal studies (LLB) at Africa Nazarene University.',
      },
      {
        type: 'paragraph',
        text: 'Her lived experience—moving from adolescent school-fee struggles in Takaungu and Ganze to postgraduate governance lecture halls—continues to anchor her policy conviction: every bursary, technical toolkit, and school laboratory delivered in Kilifi removes a barrier she once faced firsthand.',
      },
    ],
  },
  {
    id: 'chapter-kilifi-mandate',
    tabLabel: 'II. Kilifi & Parliamentary Mandate',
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
        attribution: 'Kilifi County Community Address · Malindi & Takaungu, 2022',
      },
      {
        type: 'paragraph',
        text: 'Through Malindi NG-CDF (2017–2022), her office channeled millions of shillings annually into secondary, TVET, and university bursaries, constructed new classrooms and science laboratories across Ganda, Shella, Malindi Town, Kakuyuni, and Jilore wards, partnered with REREC on school electrification, and expanded community water lines and social halls.',
      },
      {
        type: 'paragraph',
        text: 'After garnering 65,893 votes in the 2022 Kilifi Gubernatorial race and serving in Cabinet, Jumwa remained deeply anchored in coastal unity. Following wide-ranging consultations across Malindi and Kwale in mid-2026—including cross-party talks in Kakuyuni in August 2026—she reunited with President William Ruto at State House, Mombasa on 12 November 2026 to anchor Kilifi’s roads, water, and education priorities ahead of 2027.',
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
    tabLabel: 'III. Cabinet & Huduma Reform',
    kicker: 'Chapter III · National Cabinet & Huduma Modernization',
    title: 'Reimagining Public Service Around the Working Citizen',
    blocks: [
      {
        type: 'paragraph',
        dropCap: true,
        text: 'Sworn in on 27 October 2022 as Cabinet Secretary for Public Service, Gender and Affirmative Action—and later stewarding the Ministry of Gender, Culture, the Arts and Heritage through July 2024—Hon. Aisha Jumwa set out to remove everyday friction between ordinary wananchi and state institutions.',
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
        text: 'Within her first 100 days, she introduced extended 7:00 AM to 7:00 PM operating hours at high-volume Huduma Centres—allowing traders, teachers, and daily wage earners to obtain national IDs, birth certificates, and business registrations outside traditional office hours. Simultaneously, she launched Huduma Mashinani mobile outreach clinics in Malindi, Gongoni, and remote rural sub-counties.',
      },
      {
        type: 'pullquote',
        text: 'A working citizen in Kilifi should never lose a day’s livelihood just to access essential public documents—government must meet wananchi where they live and work.',
        attribution: '100-Day Huduma Kenya & Mashinani Launch · Nairobi & Malindi, 2023',
      },
      {
        type: 'paragraph',
        text: 'Inside the civil service, her ministry accelerated human-resource digitization across the Government Human Resource Information System (GHRIS), integrated e-payroll verification to curb ghost workers, and reinforced Staff Performance Appraisal System (SPAS) benchmarks—alongside close field coordination with National Government Administration Officers (NGAO) across every county.',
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
        text: 'Completing her ministerial tenure across Public Service and Gender, Culture, the Arts and Heritage in July 2024, Jumwa carried forward her administrative record into grassroots consultations across Kilifi’s seven sub-counties—advocating for reliable coastal feeder road corridors, modern market sheds, and uninterrupted citizen access to public services.',
      },
    ],
  },
  {
    id: 'chapter-women-empowerment',
    tabLabel: 'IV. Women & Youth Capital',
    kicker: 'Chapter IV · Gender Equity, Enterprise & Regional Peace',
    title: 'Putting Capital and Constitutional Voice in Women’s Hands',
    blocks: [
      {
        type: 'paragraph',
        dropCap: true,
        text: 'Across every portfolio she has held, Hon. Aisha Jumwa has treated women’s economic autonomy as the bedrock of family stability and regional growth. As Cabinet Secretary, she championed the Women Enterprise Fund’s mobile-first Tuinuke Loan (*222#), making collateral-free credit accessible to registered women’s chamas and sole proprietors across rural markets within minutes—without requiring land title deeds.',
      },
      {
        type: 'paragraph',
        text: 'Paired with National Government Affirmative Action Fund (NGAAF) grants, commercial sewing and catering machinery, poultry incubators, and coconut and agribusiness value-addition equipment for women, youth, and persons with disabilities, her empowerment drives turned policy pledges into measurable household income across Kilifi County and Kenya.',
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
        attribution: 'IGAD Ministerial Remarks on Women, Peace & Security · Nairobi, November 2023',
      },
      {
        type: 'paragraph',
        text: 'In August 2023, she gazetted the Multi-Sectoral Working Group (MSWG) on the Two-Thirds Gender Principle to craft an actionable national legislative compliance framework, and on 30 November 2023 she led Kenya’s delegation at the IGAD Ministerial Meeting adopting the Regional Action Plan for Women, Peace, and Security alongside Kenya’s National Action Plan (KNAP).',
      },
      {
        type: 'paragraph',
        text: 'Through Kilifi Hub’s readiness workshops ahead of 2027, those same affirmative action pipelines—linking *222# chama credit, NGAAF equipment kits, and TVET youth skills—remain central to building a self-reliant coastal economy from Watamu to Mariakani and Bamba.',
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
    featuredQuote:
      'From Takaungu Ward Council at age 22 to the national Cabinet, our mission has never changed: deliver tangible schools, roads, and dignity for coastal families.',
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
    featuredQuote:
      'When coastal leaders stand united with national development partners, Kilifi’s schools, roads, water lines, and coastal economies move forward together.',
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
    featuredQuote:
      'True coastal leadership begins with listening across communities—building consensus from Kakuyuni to Kilifi Town around development that touches every home.',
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
    featuredQuote:
      'Every step I take is guided by the people of Kilifi—strengthening ward roads, rural water access, girls’ education, and household enterprise across all seven sub-counties.',
    transcriptBody: stripMarkdownHeader(art2026QuitUdaMd),
  },
  {
    id: 'art-2025-01-22-krb',
    sector: 'public_service',
    filePath: 'public_service/articles/2025-01-22-residents-welcome-aisha-jumwa-kenya-roads-board-appointment.md',
    headline: 'Archival Report: Kilifi Residents Discuss Regional Road Priorities (Jan 2025)',
    publication: 'Kenya News Agency',
    date: '2025-01-22',
    author: 'Baraka Mweni and Emmanuel Masha',
    url: 'https://www.kenyanews.go.ke/residents-welcome-aisha-jumwas-appointment-to-kenya-roads-board/',
    summary: 'Archival January 2025 Kenya News Agency dispatch highlighting Kilifi residents’ coastal feeder-road priorities around Malindi–Kakuyuni. (Note: The January 2025 KRB gazettement referenced in this archival report was later nullified by the High Court in May 2026.)',
    image: {
      src: pressBriefingImg,
      alt: 'Hon. Aisha Jumwa briefing media alongside national administration officers',
      caption: 'Public infrastructure and citizen service briefing · Nairobi (Archival Dispatch).',
      assetFilename: 'aisha-jumwa-press-briefing-administration-2023.png',
    },
    featuredQuote:
      'Passable coastal feeder corridors like Malindi–Kakuyuni unlock agricultural trade, speed school access, and create real maintenance jobs for Kilifi youth.',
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
    featuredQuote:
      'When we expand access to affirmative capital and guarantee women’s representation at every decision table, communities prosper faster and peace endures.',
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
    image: {
      src: coastalCommunityImg,
      alt: 'Hon. Aisha Jumwa engaging Malindi residents during a constituent outreach forum',
      caption: 'Malindi Town & Five-Ward Constituent Desk',
      assetFilename: 'aisha-jumwa-coastal-community-forum.jpg',
    },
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
    image: {
      src: coastalRallyImg,
      alt: 'Hon. Aisha Jumwa addressing Kilifi County residents and grassroots leaders',
      caption: 'Kilifi County Seven Sub-County Hub',
      assetFilename: 'aisha-jumwa-coastal-rally-address.png',
    },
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

NAME & CONFIRMED PUBLIC SERVICE ROLES
Hon. Aisha Jumwa Karisa Katana
Former Cabinet Secretary for Public Service, Gender & Affirmative Action (Oct 2022–2023)
Former Cabinet Secretary for Gender, Culture, the Arts & Heritage (2023–Jul 2024)
Member of Parliament, Malindi Constituency & PSC Commissioner (2017–2022)
Inaugural Woman Representative, Kilifi County (2013–2017)
Takaungu Ward Councillor & Kilifi Town Council Chairperson (1997–2007)

BIOGRAPHICAL SUMMARY
Born on 28 March 1975 in Takaungu village, Kilifi County, to Karisa Katana and Sidi Kazungu, Hon. Aisha Jumwa rose from grassroots Takaungu Ward Councillor (elected 1997 at age 22) to national parliamentary and Cabinet leadership. Overcoming early educational interruptions as a young mother of three (Karisa, Selina Sidi, and Ruth), she completed her secondary education at Ganze Secondary School, earned governance credentials from JKUAT (2012, 2015), graduated with a Bachelor of Leadership and Management from International Leadership University (2020), and pursued LLB studies at Africa Nazarene University.

KEY PUBLIC SERVICE & DEVELOPMENT HIGHLIGHTS
- 100-Day Huduma Kenya Reforms: Extended service hours (7:00 AM–7:00 PM) at major centres and launched Huduma Mashinani rural outreach clinics in Malindi and Gongoni.
- Civil Service Modernization: Strengthened GHRIS digitization, e-payroll integrity, and SPAS performance appraisals.
- Women & Youth Empowerment: Scaled collateral-free Women Enterprise Fund Tuinuke Loans (*222#), NGAAF cooperative grants, gazetted the Two-Thirds Gender Multi-Sectoral Working Group (Aug 2023), and represented Kenya at the IGAD Women, Peace & Security Ministerial Summit (Nov 2023).
- Constituency Delivery: Delivered Malindi NG-CDF student bursaries, classrooms, Ganda ward science laboratories, REREC school electrification, water access, and social halls.

LIAISON OFFICES
- Malindi Constituency Liaison Office: Civic Road Corridor, Malindi Town (P.O. Box 420–80200)
- Kilifi County Coordinating Office: Mombasa–Malindi Highway, Kilifi Town (P.O. Box 118–80108)
- Official Record Verified: December 2026
- Digital Channels: X (@HonJumwa), Facebook (@HonAishaJumwaK), Instagram (@aisha_jumwa), TikTok (@aisha_gvn.kilifi_2027)
`;

export type PageId = 'home' | 'biography' | 'work' | 'media' | 'kilifi-hub';

export type WorkPillarFilter =
  | 'all'
  | 'public-service'
  | 'kilifi-ngcdf'
  | 'women-youth';

export interface PolicyEvidenceRecord {
  citation: string;
  title: string;
  locationOrSource: string;
  summary: string;
  archiveArticleId?: string;
}

export interface PolicyDeliveryDetail {
  id: Exclude<WorkPillarFilter, 'all'>;
  megaMenuTitle: string;
  megaMenuSubtitle: string;
  eyebrow: string;
  timeframe: string;
  title: string;
  lead: string;
  targetChapterId: string;
  image: EditorialPhoto;
  secondaryImage: EditorialPhoto;
  programs: {
    name: string;
    scope: string;
    detail: string;
  }[];
  evidenceRecords: PolicyEvidenceRecord[];
  wardBreakdown?: {
    ward: string;
    highlights: string;
  }[];
}

export const POLICY_DELIVERY_DETAILS: PolicyDeliveryDetail[] = [
  {
    id: 'public-service',
    megaMenuTitle: 'Public Service Modernization',
    megaMenuSubtitle: 'Huduma 7–7 Hours, Mashinani & GHRIS',
    eyebrow: 'Pillar I · Citizen-First Administration',
    timeframe: 'October 2022 – July 2024',
    title: 'Huduma Kenya 7 AM–7 PM Reform, Mashinani Clinics & Civil Service Digitization',
    lead: 'Steering the Ministry of Public Service, Gender and Affirmative Action and later the Ministry of Gender, Culture, the Arts and Heritage through July 2024, Hon. Aisha Jumwa redesigned citizen service delivery around the working schedule of ordinary Kenyans—extending Huduma hours, dispatching rural Mashinani teams, and modernizing civil service payroll accountability.',
    targetChapterId: 'chapter-public-service',
    image: {
      src: cabinetVettingImg,
      alt: 'Hon. Aisha Jumwa appearing before the National Assembly Committee on Appointments',
      caption: 'Outlining citizen-first public service reforms before Parliament · Nairobi, Oct 2022.',
      assetFilename: 'aisha-jumwa-cabinet-vetting-parliament-2022.jpg',
    },
    secondaryImage: {
      src: pressBriefingImg,
      alt: 'Hon. Aisha Jumwa alongside uniformed National Government Administration Officers',
      caption: 'Coordinating national service delivery alongside NGAO chiefs & field officers · 2023.',
      assetFilename: 'aisha-jumwa-press-briefing-administration-2023.png',
    },
    programs: [
      {
        name: 'Huduma Kenya 7:00 AM – 7:00 PM Extended Hours',
        scope: '100-Day Flagship Reform · 2023',
        detail:
          'Expanded operating shifts at high-volume Huduma Centres so farmers, traders, and salaried workers could secure IDs, birth certificates, and NHIF/NSSF services before and after work.',
      },
      {
        name: 'Huduma Mashinani Rural Clinics',
        scope: 'Malindi, Gongoni & Rural Sub-Counties',
        detail:
          'Dispatched mobile registration, civil documentation, and women’s enterprise desks directly into coastal trading centres—cutting long-distance travel costs for wananchi.',
      },
      {
        name: 'GHRIS, E-Payroll & SPAS Modernization',
        scope: 'Civil Service Accountability · 2022–2023',
        detail:
          'Strengthened Government Human Resource Information System (GHRIS) verification, unified e-payroll integrity, and Staff Performance Appraisal System (SPAS) benchmarks across ministries.',
      },
      {
        name: 'Gender, Culture & Coastal Heritage Stewardship',
        scope: 'Cabinet Portfolio · 2023–2024',
        detail:
          'Championed national heritage preservation, anti-GBV coordination alongside NGAO officers, and community dialogue linking coastal cultural sites to sustainable livelihoods.',
      },
    ],
    evidenceRecords: [
      {
        citation: 'Parliamentary Record · Oct 2022',
        title: 'National Assembly Committee on Appointments Vetting Blueprint',
        locationOrSource: 'Parliament Buildings, Nairobi',
        summary: 'Publicly tabled 100-day pledge to extend Huduma Centre operating hours and take mobile service camps to remote wards.',
      },
      {
        citation: 'Ministerial Circular · Early 2023',
        title: 'Huduma Kenya 7:00 AM – 7:00 PM Shift Directive',
        locationOrSource: 'Huduma Kenya Secretariat · High-Volume Centres',
        summary: 'Operational shift extension verified across major urban Huduma Centres to cut queue times for working citizens.',
      },
      {
        citation: 'Field Outreach Log · 2023–2024',
        title: 'Huduma Mashinani Mobile Clinics in Malindi & Gongoni',
        locationOrSource: 'Malindi & Magarini Sub-Counties, Kilifi',
        summary: 'Multi-agency registration camps bringing national ID processing, birth certificates, and WEF desks to rural centres.',
      },
    ],
  },
  {
    id: 'kilifi-ngcdf',
    megaMenuTitle: 'Kilifi & Malindi Development',
    megaMenuSubtitle: '5 Wards, School Labs, Bursaries & REREC',
    eyebrow: 'Pillar II · Constituency & County Infrastructure',
    timeframe: '1997 – 2026',
    title: 'Malindi Five-Ward NG-CDF Transformation, Education & Coastal Connectivity',
    lead: 'From Takaungu Ward Councillor (1997) to Kilifi’s inaugural Woman Representative (87,288 votes) and Malindi MP (52.31%), Hon. Aisha Jumwa paired fearless parliamentary advocacy with verifiable classroom, science lab, water, electrification, and bursary investments across all five Malindi wards.',
    targetChapterId: 'chapter-kilifi-mandate',
    image: {
      src: coastalCommunityImg,
      alt: 'Hon. Aisha Jumwa addressing Kilifi residents at an outdoor community forum',
      caption: 'Reviewing school infrastructure and bursary access with Kilifi families · 2023.',
      assetFilename: 'aisha-jumwa-coastal-community-forum.jpg',
    },
    secondaryImage: {
      src: rejoinsUdaRutoImg,
      alt: 'President William Ruto welcoming Hon. Aisha Jumwa at State House, Mombasa',
      caption: 'Strengthening coastal unity and regional development alignment · Mombasa, Nov 2026.',
      assetFilename: 'aisha-jumwa-rejoins-uda-ruto-mombasa-2026.jpg',
    },
    programs: [
      {
        name: 'Multi-Million-Shilling Malindi Bursary Pipeline',
        scope: 'Secondary, TVET & University Scholars · 2017–2022',
        detail:
          'Disbursed transparent termly bursaries across all five Malindi wards, ensuring bright learners from vulnerable households remained in class without fee interruptions.',
      },
      {
        name: 'REREC Rural School Electrification & Labs',
        scope: 'STEM & Digital Readiness',
        detail:
          'Partnered with the Rural Electrification and Renewable Energy Corporation (REREC) to wire primary and secondary schools and equip modern science laboratories.',
      },
      {
        name: 'Hansard Question No. 353/2021 & PSC Stewardship',
        scope: '12th Parliament Leadership',
        detail:
          'Served as Commissioner of the Parliamentary Service Commission (PSC) and pressed the Ministry of Education in Hansard to protect parents from restrictive single-vendor uniform costs.',
      },
    ],
    evidenceRecords: [
      {
        citation: 'IEBC Official Results · 2013 & 2017',
        title: '87,288 Kilifi County Votes (2013) & 52.31% Malindi Majority (2017)',
        locationOrSource: 'Independent Electoral & Boundaries Commission',
        summary: 'Verified countywide mandate as Kilifi’s inaugural Woman Representative followed by direct constituency re-election in Malindi.',
      },
      {
        citation: 'National Assembly Hansard · Question 353/2021',
        title: 'Parliamentary Question Protecting Parents From Uniform Monopolies',
        locationOrSource: '12th Parliament Official Hansard Record',
        summary: 'Formally challenged exclusive single-vendor school uniform directives to lower household education costs.',
      },
      {
        citation: 'NG-CDF & REREC Site Ledger · 2017–2022',
        title: 'Ganda Science Labs, Kakuyuni Classrooms, Shella & Jilore Water Lines',
        locationOrSource: 'All 5 Malindi Electoral Wards',
        summary: 'Documented physical classrooms, school electrical transformers, social halls, and termly institution bursary disbursements.',
        archiveArticleId: 'art-2026-11-13-pd',
      },
    ],
    wardBreakdown: [
      {
        ward: 'Malindi Town Ward',
        highlights: 'Urban secondary school classrooms, scholarship desks, and youth sports & social hall upgrades.',
      },
      {
        ward: 'Shella Ward',
        highlights: 'Coastal school sanitation and classroom expansions, bursary allocations, and community liaison access.',
      },
      {
        ward: 'Ganda Ward',
        highlights: 'New modern science laboratories, classroom construction, and REREC school electrical connections.',
      },
      {
        ward: 'Kakuyuni Ward',
        highlights: 'Rural school infrastructure improvements, clean water piping lines, and adult community forum hubs.',
      },
      {
        ward: 'Jilore Ward',
        highlights: 'Expanded water supply extensions, rural secondary school bursaries, and feeder road connectivity advocacy.',
      },
    ],
  },
  {
    id: 'women-youth',
    megaMenuTitle: 'Women & Youth Empowerment',
    megaMenuSubtitle: 'Tuinuke *222#, NGAAF & Two-Thirds Gender',
    eyebrow: 'Pillar III · Economic Capital & Constitutional Parity',
    timeframe: '2013 – 2024',
    title: 'Women Enterprise Fund Tuinuke Loans, NGAAF Grants & IGAD Peace Leadership',
    lead: 'Believing that economic independence is the cornerstone of family security and equality, Hon. Aisha Jumwa digitized collateral-free capital for women’s chamas, anchored Kenya’s Two-Thirds Gender Principle roadmap, and championed regional women’s leadership across East Africa.',
    targetChapterId: 'chapter-women-empowerment',
    image: {
      src: igadWomenPeaceImg,
      alt: 'Hon. Aisha Jumwa speaking at the IGAD Ministerial Meeting on Women, Peace and Security',
      caption: 'Championing the IGAD Regional Action Plan for Women, Peace & Security · Nairobi, Nov 2023.',
      assetFilename: 'aisha-jumwa-igad-women-peace-security-2023.jpeg',
    },
    secondaryImage: {
      src: podiumAddressImg,
      alt: 'Hon. Aisha Jumwa delivering a national address from an official podium',
      caption: 'Advancing affirmative action and women’s enterprise financing · Nairobi, 2023.',
      assetFilename: 'aisha-jumwa-podium-address-2023.jpg',
    },
    programs: [
      {
        name: 'Women Enterprise Fund — Tuinuke Loan (*222#)',
        scope: 'Mobile Collateral-Free Credit',
        detail:
          'Championed the mobile USSD *222# Tuinuke Loan product so registered women’s chamas and sole proprietors across rural markets could access affordable credit without land titles.',
      },
      {
        name: 'NGAAF Cooperative Grants & Value-Addition Tools',
        scope: 'Women, Youth & PWDs',
        detail:
          'Delivered grants, sewing machines, catering kits, and agricultural value-addition equipment to grassroots self-help groups in Kilifi and across Kenya.',
      },
      {
        name: 'Two-Thirds Gender Multi-Sectoral Working Group',
        scope: 'Gazetted August 2023',
        detail:
          'Convened the national Multi-Sectoral Working Group (MSWG) to formulate constitutional, legislative, and policy pathways for the Two-Thirds Gender Principle.',
      },
      {
        name: 'IGAD Women, Peace & Security Regional Action Plan',
        scope: 'Regional Diplomacy · Nov 2023',
        detail:
          'Led Kenya’s delegation adopting the IGAD Regional Action Plan alongside Kenya’s National Action Plan (KNAP), strengthening anti-GBV protection and women’s peace leadership.',
      },
    ],
    evidenceRecords: [
      {
        citation: 'Women Enterprise Fund · USSD *222#',
        title: 'Collateral-Free Tuinuke Mobile Credit Access for Registered Chamas',
        locationOrSource: 'Ministry of Public Service, Gender & Affirmative Action',
        summary: 'Enabled registered self-help groups to access revolving working capital directly via mobile phones without title-deed collateral.',
      },
      {
        citation: 'Kenya Gazette · August 2023',
        title: 'Multi-Sectoral Working Group (MSWG) on Two-Thirds Gender Principle',
        locationOrSource: 'Gazetted National Constitutional Framework',
        summary: 'Formalized cross-institution recommendations and legislative bills to fulfill Article 27(8) gender representation.',
      },
      {
        citation: 'KNA / IGAD Summit · 30 Nov 2023',
        title: 'Adoption of IGAD Regional Action Plan & Kenya National Action Plan',
        locationOrSource: 'Nairobi Ministerial Session · Reported by KNA',
        summary: 'Anchored Kenya’s anti-GBV protection and women’s economic security metrics in the regional IGAD accord.',
        archiveArticleId: 'art-2023-11-30-igad',
      },
    ],
  },
];

export type KilifiSubCountyId =
  | 'Malindi'
  | 'Kilifi North'
  | 'Kilifi South'
  | 'Magarini'
  | 'Ganze'
  | 'Kaloleni'
  | 'Rabai';

export interface SubCountyMilestone {
  sector: string;
  title: string;
  detail: string;
}

export interface SubCountyProfile {
  id: KilifiSubCountyId;
  name: string;
  tagline: string;
  wards: string[];
  economicBase: string;
  nearestDesk: string;
  coordinatorFocus: string;
  leadershipContext: string;
  deliveredMilestones: SubCountyMilestone[];
  priorities2027: string[];
  recommendedVisionPillar: string;
}

export const KILIFI_SUB_COUNTY_PROFILES: SubCountyProfile[] = [
  {
    id: 'Malindi',
    name: 'Malindi Sub-County',
    tagline: 'Five-Ward NG-CDF Transformation, Huduma Outreach & Coastal Connectivity',
    wards: ['Malindi Town', 'Shella', 'Ganda', 'Kakuyuni', 'Jilore'],
    economicBase: 'Coastal Commerce, Blue Economy & Farming',
    nearestDesk: 'Malindi Liaison Office (Civic Road, Town)',
    coordinatorFocus: 'NG-CDF Bursary Continuity & Feeder Roads',
    leadershipContext:
      'Served directly as Member of Parliament (2017–2022) with 52.31% vote share, hosting the Malindi Constituency Liaison Office and flagship Huduma Mashinani clinics.',
    deliveredMilestones: [
      {
        sector: 'NG-CDF Schools & Labs',
        title: 'Classrooms & Modern Science Laboratories',
        detail:
          'Constructed and rehabilitated classrooms, administration blocks, and science labs across Ganda, Malindi Town, Shella, and Kakuyuni schools.',
      },
      {
        sector: 'Bursaries & REREC',
        title: 'Multi-Million-Shilling Bursary & School Wiring',
        detail:
          'Directed termly secondary, TVET, and university bursaries across all 5 wards alongside REREC rural school electrification partnerships.',
      },
      {
        sector: 'Huduma Mashinani & Roads',
        title: 'Mobile Citizen Clinics & Malindi–Kakuyuni Corridor',
        detail:
          'Hosted high-turnout Huduma Mashinani registration camps in Malindi and championed rehabilitation of the Malindi–Kakuyuni feeder road.',
      },
    ],
    priorities2027: [
      'Tarmac & all-weather rural feeder upgrades linking Kakuyuni, Jilore, and Ganda farms to Malindi markets.',
      'Dedicated vocational & marine skills centre alongside uninterrupted county-wide secondary & TVET bursaries.',
      'Last-mile clean water piping extensions and solar-lit market stalls for women traders in Shella and Malindi Town.',
    ],
    recommendedVisionPillar: 'Roads & Coastal Connectivity',
  },
  {
    id: 'Kilifi North',
    name: 'Kilifi North Sub-County',
    tagline: 'Civic Governance Roots, County Coordinating Hub & Tourism Corridor Services',
    wards: ['Tezo', 'Sokoni', 'Kibarani', 'Dabaso', 'Matsangoni', 'Watamu', 'Mnarani'],
    economicBase: 'Marine Tourism, Fisheries & County Trade',
    nearestDesk: 'Kilifi Coordinating Office (Mombasa–Malindi Hwy)',
    coordinatorFocus: 'Blue Economy Cold Storage & Market Drainage',
    leadershipContext:
      'Anchored by her decade on the Kilifi Town Council (1997–2007) as Councillor and Council Chair, today hosting the Kilifi County Coordinating Office along the highway corridor.',
    deliveredMilestones: [
      {
        sector: 'Civic & Women Mandate',
        title: '87,288-Vote Countywide Service Footprint',
        detail:
          'Served as inaugural Kilifi County Woman Representative (2013–2017), backing chamas, maternal health outreach, and market shade improvements across Sokoni and Watamu.',
      },
      {
        sector: 'Huduma & Public Service',
        title: 'Extended 7 AM–7 PM Huduma Access',
        detail:
          'Opened early morning and evening Huduma Centre shifts benefiting coastal workers, hotel staff, teachers, and small traders in Kilifi Town and Mnarani.',
      },
      {
        sector: 'Women & Youth Capital',
        title: 'Tuinuke (*222#) & NGAAF Chama Grants',
        detail:
          'Expanded collateral-free enterprise credit and catering, tailoring, and agribusiness equipment for women and youth cooperatives.',
      },
    ],
    priorities2027: [
      'Blue-economy cold storage and landing-site support for coastal fisherfolk from Watamu to Kilifi Creek.',
      'Upgraded stormwater drainage and paved market stalls across Sokoni, Tezo, and Mnarani trading centres.',
      'Expanded Huduma Mashinani satellite registration days in Matsangoni and Dabaso.',
    ],
    recommendedVisionPillar: 'Women’s Chamas & Youth Enterprise',
  },
  {
    id: 'Kilifi South',
    name: 'Kilifi South Sub-County',
    tagline: 'Takaungu Birthplace Roots, Girl-Child Retention & Peri-Urban Growth',
    wards: ['Junju', 'Mwarakaya', 'Shimo la Tewa', 'Chasimba', 'Mtepeni'],
    economicBase: 'Peri-Urban Commerce, Horticulture & Transport',
    nearestDesk: 'Kilifi Coordinating Office (20 mins north via B8)',
    coordinatorFocus: 'Girl-Child Education, Walkways & Takaungu Schools',
    leadershipContext:
      'Home to Takaungu village where Hon. Aisha Jumwa was born in 1975, attended Takaungu Primary School, and launched her public service journey as Ward Councillor in 1997.',
    deliveredMilestones: [
      {
        sector: 'Grassroots Origins',
        title: 'Takaungu Ward Civic Stewardship (1997–2007)',
        detail:
          'Delivered a decade of municipal leadership, championing local market access, community welfare, and youth mobilization from Takaungu to Mtwapa.',
      },
      {
        sector: 'Education & Girl-Child',
        title: 'Retention Advocacy & Adult Learning',
        detail:
          'Led countywide campaigns ending child marriage and supporting scholarships for vulnerable girls across Junju, Chasimba, and Mwarakaya.',
      },
      {
        sector: 'REREC & Clean Water',
        title: 'School Electrification & Community Water Outreach',
        detail:
          'Advocated for rural grid connections and household water resilience across Kilifi South trading centres and coastal settlements.',
      },
    ],
    priorities2027: [
      'Decongested commuter feeder roads and safe pedestrian walkways serving Shimo la Tewa and Mtepeni corridors.',
      'Modernized Takaungu and Junju primary/secondary classrooms with solar power and science equipment.',
      'Youth digital enterprise & TVET scholarships paired with women’s cassava and coconut value-addition hubs.',
    ],
    recommendedVisionPillar: 'Schools, Science Labs & Bursaries',
  },
  {
    id: 'Magarini',
    name: 'Magarini Sub-County',
    tagline: 'Gongoni Huduma Mashinani Clinics, Rural Water & Feeder Connectivity',
    wards: ['Marafa', 'Magarini', 'Gongoni', 'Adu', 'Garashi', 'Sabaki'],
    economicBase: 'Salt Harvesting, Agriculture & Sabaki Basin',
    nearestDesk: 'Malindi Liaison Office + Gongoni Monthly Clinic',
    coordinatorFocus: 'All-Weather Feeder Roads & Boreholes',
    leadershipContext:
      'Priority focus of her ministerial Huduma Mashinani rural outreach—bringing national civil registration, WEF tables, and rural road connectivity advocacy to northern Kilifi.',
    deliveredMilestones: [
      {
        sector: 'Huduma Mashinani Clinics',
        title: 'Gongoni & Northern Ward Mobile Camps',
        detail:
          'Deployed decentralized Huduma Mashinani teams directly to Gongoni so families secured IDs, birth certificates, and affirmative fund enrollment locally.',
      },
      {
        sector: 'Women & Youth Capital',
        title: 'Rural Chama Registration & Tuinuke Credit',
        detail:
          'Linked women’s salt-belt and farming groups across Adu and Marafa with WEF group certificates and digital *222# credit.',
      },
      {
        sector: 'Road & Flood Resilience',
        title: 'Sabaki–Marafa Feeder Access Advocacy',
        detail:
          'Championed all-weather rural feeder road rehabilitation and resilient river-crossing infrastructure connecting farming zones to northern markets.',
      },
    ],
    priorities2027: [
      'All-weather rehabilitation of the Sabaki–Marafa–Garashi agricultural and relief transport corridors.',
      'Solar-powered community boreholes and seasonal water-pan harvesting across Adu and Magarini hinterlands.',
      'Permanent Huduma Mashinani monthly clinics in Gongoni and Marafa trading centres.',
    ],
    recommendedVisionPillar: 'Clean Water & Rural Electrification',
  },
  {
    id: 'Ganze',
    name: 'Ganze Sub-County',
    tagline: 'Ganze Secondary Alma Mater Heritage, Drought Resilience & Bursaries',
    wards: ['Ganze', 'Bamba', 'Jaribuni', 'Sokoke'],
    economicBase: 'Livestock Husbandry, Sisal & Dryland Farming',
    nearestDesk: 'Kilifi Coordinating Office + Bamba Field Desk',
    coordinatorFocus: 'Earth-Dam Desilting, Livestock Roads & Scholarships',
    leadershipContext:
      'Deeply personal bond as the sub-county where Hon. Aisha Jumwa completed her secondary studies at Ganze Secondary School, fueling lifelong commitment to rural schools and water.',
    deliveredMilestones: [
      {
        sector: 'Education Legacy',
        title: 'Ganze Secondary & Girl-Child Scholarships',
        detail:
          'Used her own return-to-school story at Ganze Secondary to champion uninterrupted bursaries, boarding support, and re-entry mentorship for coastal girls.',
      },
      {
        sector: 'Affirmative Capital',
        title: 'NGAAF & Drought-Resilient Women Chamas',
        detail:
          'Supported Bamba and Ganze women’s cooperatives with livestock, tailoring, and agribusiness equipment alongside table-banking capital.',
      },
      {
        sector: 'Rural Access & Clinics',
        title: 'Mobile Outreach & Jaribuni Road Advocacy',
        detail:
          'Championed decentralized Huduma documentation drives and road connectivity linking Sokoke and Bamba to coastal highways.',
      },
    ],
    priorities2027: [
      'Expanded water pipelines and earth-dam desilting across Bamba and Ganze pastoral & farming zones.',
      'Guaranteed county bursary top-ups and feeding-program partnerships for Ganze, Jaribuni, and Sokoke schools.',
      'Grading and murraming of farm-to-market roads linking Bamba livestock markets to Malindi and Kilifi.',
    ],
    recommendedVisionPillar: 'Clean Water & Rural Electrification',
  },
  {
    id: 'Kaloleni',
    name: 'Kaloleni Sub-County',
    tagline: 'Mariakani Trade Corridor, Agro-Processing & Women’s Cooperative Credit',
    wards: ['Mariakani', 'Kayafungo', 'Kaloleni', 'Mwanamwinga'],
    economicBase: 'Mariakani Dairy, Coconut Value-Add & Logistics',
    nearestDesk: 'Kilifi Coordinating Office + Mariakani Outreach',
    coordinatorFocus: 'Agro-Processing Parks & Trader Credit (*222#)',
    leadershipContext:
      'Key trade and agricultural gateway of Kilifi County where her Woman Representative and Cabinet empowerment programs strengthened market women, coconut farmers, and youth.',
    deliveredMilestones: [
      {
        sector: 'Women’s Enterprise',
        title: 'Mariakani & Kaloleni Market Chama Financing',
        detail:
          'Scaled Women Enterprise Fund Tuinuke (*222#) loans and NGAAF value-addition grants for horticultural and dairy traders.',
      },
      {
        sector: 'Parliamentary Advocacy',
        title: 'Parental Fee & Uniform Cost Protection',
        detail:
          'Championed Hansard Question No. 353/2021 protecting coastal parents in Kaloleni and across Kenya from exclusive uniform vendor monopolies.',
      },
      {
        sector: 'Public Service Access',
        title: '7-to-7 Huduma Shift & GHRIS Digitization',
        detail:
          'Reduced queue delays for civil documentation and strengthened local public-service administration alongside NGAO chiefs.',
      },
    ],
    priorities2027: [
      'Mariakani & Kaloleni agro-industrial value-addition parks for coconut, cashew, and dairy cooperatives.',
      'Upgraded Kaloleni–Mwanamwinga–Kayafungo feeder roads and solar-lit market sheds.',
      'Technical & vocational (TVET) toolkits for youth mechanics, electricians, and digital artisans.',
    ],
    recommendedVisionPillar: 'Women’s Chamas & Youth Enterprise',
  },
  {
    id: 'Rabai',
    name: 'Rabai Sub-County',
    tagline: 'Heritage Stewardship, Peri-Urban Roads & Youth Empowerment',
    wards: ['Mwawesa', 'Ruruma', 'Kambe/Ribe', 'Rabai/Kisurutini'],
    economicBase: 'Kaya Heritage Tourism, Youth Crafts & Peri-Urban Trade',
    nearestDesk: 'Kilifi Coordinating Office + Ruruma Mobilizers',
    coordinatorFocus: 'Kaya Cultural Trails & Mazeras–Ruruma Feeder Roads',
    leadershipContext:
      'Rich cultural heartland of the Kenyan Coast where Hon. Aisha Jumwa’s tenure leading Gender, Culture, the Arts & Heritage aligned cultural preservation with youth enterprise.',
    deliveredMilestones: [
      {
        sector: 'Culture & Heritage',
        title: 'Ministry of Gender, Culture & Heritage Stewardship',
        detail:
          'Promoted coastal heritage conservation, cultural tourism, and community arts initiatives supporting local elders and creative youth.',
      },
      {
        sector: 'Road Connectivity',
        title: 'Mazeras–Rabai–Ruruma Feeder Focus',
        detail:
          'Advocated for reliable feeder road maintenance connecting peri-urban Rabai settlements cleanly to Mombasa and Mariakani trade hubs.',
      },
      {
        sector: 'Youth & Chama Grants',
        title: 'NGAAF Cooperative Toolkits & Bursaries',
        detail:
          'Extended inclusive affirmative capital and youth skills mentorship across Kambe/Ribe, Mwawesa, and Kisurutini wards.',
      },
    ],
    priorities2027: [
      'Heritage tourism trails and cultural craft centres across Kaya Rabai and Kambe/Ribe.',
      'All-weather drainage and commuter feeder road upgrades connecting Ruruma and Mazeras.',
      'Targeted youth and PWD enterprise grants alongside secondary and university bursary equity.',
    ],
    recommendedVisionPillar: 'Roads & Coastal Connectivity',
  },
];

export interface TownHallEvent {
  id: string;
  subCounty: KilifiSubCountyId;
  ward: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  focusArea: string;
  summary: string;
}

export const UPCOMING_TOWN_HALLS: TownHallEvent[] = [
  {
    id: 'th-malindi-bursary',
    subCounty: 'Malindi',
    ward: 'Malindi Town & Ganda',
    title: 'Malindi Five-Ward Education & Feeder Roads Forum',
    date: 'Sat, 19 Dec 2026',
    time: '9:30 AM – 1:00 PM',
    venue: 'Alaskan Grounds Pavilion, Malindi Town',
    focusArea: 'NG-CDF Continuity · Feeder Roads · Bursaries',
    summary:
      'Community listening baraza reviewing secondary/TVET bursary verification and Malindi–Kakuyuni feeder road priorities.',
  },
  {
    id: 'th-kilifi-north-women',
    subCounty: 'Kilifi North',
    ward: 'Sokoni & Watamu',
    title: 'Kilifi North Women’s Chamas & Blue Economy Summit',
    date: 'Tue, 22 Dec 2026',
    time: '10:00 AM – 2:00 PM',
    venue: 'Kilifi County Coordinating Social Hall, Kilifi Town',
    focusArea: 'Tuinuke *222# · NGAAF Grants · Fisherfolk',
    summary:
      'Hands-on onboarding clinic for women’s chamas, fisherfolk cooperatives, and youth hospitality entrepreneurs.',
  },
  {
    id: 'th-kilifi-south-takaungu',
    subCounty: 'Kilifi South',
    ward: 'Junju & Takaungu',
    title: 'Takaungu Girl-Child Education & Water Consultation',
    date: 'Sat, 9 Jan 2027',
    time: '9:00 AM – 12:30 PM',
    venue: 'Takaungu Primary Grounds, Kilifi South',
    focusArea: 'Education · Clean Water · Youth TVET',
    summary:
      'Grassroots dialogue with parents, school boards, and women elders on classroom expansion and household water access.',
  },
  {
    id: 'th-magarini-gongoni',
    subCounty: 'Magarini',
    ward: 'Gongoni & Marafa',
    title: 'Magarini Huduma Mashinani & Water Resilience Camp',
    date: 'Wed, 13 Jan 2027',
    time: '8:30 AM – 3:30 PM',
    venue: 'Gongoni Trading Centre Grounds, Magarini',
    focusArea: 'Huduma Mashinani · Water · Rural Roads',
    summary:
      'Full-day community registration clinic paired with consultations on Sabaki–Marafa road maintenance and boreholes.',
  },
  {
    id: 'th-ganze-bamba',
    subCounty: 'Ganze',
    ward: 'Ganze & Bamba',
    title: 'Ganze Education Bursary & Drought Resilience Baraza',
    date: 'Sat, 16 Jan 2027',
    time: '9:30 AM – 1:30 PM',
    venue: 'Ganze Secondary Public Grounds, Ganze',
    focusArea: 'Scholarships · Earth Dams · Livestock Markets',
    summary:
      'Sub-county leadership engagement focusing on school fee retention, water pan rehabilitation, and Bamba livestock roads.',
  },
  {
    id: 'th-kaloleni-mariakani',
    subCounty: 'Kaloleni',
    ward: 'Mariakani & Kaloleni',
    title: 'Kaloleni Agro-Processing & Market Traders Town Hall',
    date: 'Tue, 19 Jan 2027',
    time: '10:00 AM – 1:30 PM',
    venue: 'Kaloleni CDF Community Hall, Kaloleni',
    focusArea: 'Market Infrastructure · Coconut & Dairy Value-Add',
    summary:
      'Meeting farmers, dairy cooperatives, and market traders on value-addition hubs and zero-collateral enterprise financing.',
  },
  {
    id: 'th-rabai-ruruma',
    subCounty: 'Rabai',
    ward: 'Ruruma & Kambe/Ribe',
    title: 'Rabai Heritage, Youth Crafts & Feeder Roads Dialogue',
    date: 'Fri, 22 Jan 2027',
    time: '9:30 AM – 1:00 PM',
    venue: 'Rabai Museum & Cultural Grounds, Rabai',
    focusArea: 'Cultural Tourism · Youth Grants · Feeder Roads',
    summary:
      'Forum with cultural elders, boda-boda Saccos, and women’s craft groups on Mazeras–Ruruma roads and creative enterprise.',
  },
];

export interface ReadinessChecklistItem {
  id: string;
  label: string;
  hint: string;
}

export interface ReadinessChecklistTrack {
  id: 'bursary' | 'tuinuke-ngaaf';
  tabLabel: string;
  title: string;
  subtitle: string;
  submissionNote: string;
  items: ReadinessChecklistItem[];
}

export const READINESS_CHECKLISTS: ReadinessChecklistTrack[] = [
  {
    id: 'bursary',
    tabLabel: 'Student Bursary',
    title: 'Kilifi & Malindi Education Bursary Readiness',
    subtitle:
      'Verify these six essentials before visiting your Ward Administrator or the Malindi Constituency Liaison Office.',
    submissionNote:
      'Submit completed packets at the Malindi Liaison Office (Civic Road) or Kilifi Coordinating Office, Mon–Fri 8:00 AM – 5:00 PM.',
    items: [
      {
        id: 'bur-admission',
        label: 'Official School / TVET / University Admission Letter or Fee Structure',
        hint: 'Stamped current-term fee balance statement from the institution.',
      },
      {
        id: 'bur-id',
        label: 'Student Birth Certificate & Parent/Guardian National ID Copy',
        hint: 'Ensure names match across the fee statement and national identification.',
      },
      {
        id: 'bur-ward',
        label: 'Kilifi County Ward Residency Verification (Chief / Assistant Chief)',
        hint: 'Confirms residency within Malindi, Kilifi North/South, Magarini, Ganze, Kaloleni, or Rabai.',
      },
      {
        id: 'bur-report',
        label: 'Latest Academic Report Card or University Transcript',
        hint: 'Required for continuing secondary, TVET, and university applicants.',
      },
      {
        id: 'bur-need',
        label: 'Supporting Vulnerability Documentation (where applicable)',
        hint: 'Single-parent declaration, death certificate(s), or PWD registration card if relevant.',
      },
      {
        id: 'bur-phone',
        label: 'Active Parent/Student Mobile Number for Disbursement SMS Alerts',
        hint: 'Used by the education desk to confirm cheque or electronic institution remittance.',
      },
    ],
  },
  {
    id: 'tuinuke-ngaaf',
    tabLabel: 'Tuinuke (*222#) & NGAAF',
    title: 'Women’s Chama & Youth Enterprise Readiness',
    subtitle:
      'Prepare these items to qualify swiftly for Women Enterprise Fund Tuinuke (*222#) digital credit or NGAAF affirmative grants.',
    submissionNote:
      'Dial *222# on any Kenyan mobile network for Tuinuke Loans, or bring your chama file to our Huduma Mashinani desk.',
    items: [
      {
        id: 'chama-cert',
        label: 'Valid Social Services Group / Self-Help Chama Registration Certificate',
        hint: 'Registered with the State Department for Social Protection (minimum 10 active members for group tracks).',
      },
      {
        id: 'chama-minutes',
        label: 'Signed Chama Minutes Resolving to Apply for Credit or Equipment',
        hint: 'Must list Chair, Secretary, Treasurer, and unanimous group approval.',
      },
      {
        id: 'chama-ids',
        label: 'Copies of National IDs & KRA PINs for Group Officials / Applicant',
        hint: 'Required for mobile wallet verification and *222# Tuinuke enrollment.',
      },
      {
        id: 'chama-bank',
        label: 'Active Chama Bank Account or Registered Mobile Till / Paybill History',
        hint: 'Demonstrates 3+ months of regular table-banking savings or merry-go-round records.',
      },
      {
        id: 'chama-plan',
        label: '1-Page Enterprise / Value-Addition Activity Brief',
        hint: 'Specify tailoring, catering, poultry, coconut processing, or retail trade purpose.',
      },
      {
        id: 'chama-phone',
        label: 'SIM Card Registered to Applicant / Official ID for *222# USSD Access',
        hint: 'Enables collateral-free mobile disbursement without requiring land title deeds.',
      },
    ],
  },
];

export interface PressKitSection {
  id: 'short-bio' | 'long-bio' | 'milestones';
  label: string;
  wordCountNote: string;
  content: string;
}

export const PRESS_KIT_SECTIONS: PressKitSection[] = [
  {
    id: 'short-bio',
    label: 'Short Bio (60 Words)',
    wordCountNote: 'Ideal for broadcast intros & event programs',
    content:
      'Hon. Aisha Jumwa Karisa Katana is a Kenyan public leader and former Cabinet Secretary from Takaungu, Kilifi County. Beginning her civic service as Takaungu Ward Councillor at age 22 (1997), she served as Kilifi’s inaugural Woman Representative (2013–2017), Malindi MP & PSC Commissioner (2017–2022), and Cabinet Secretary for Public Service, Gender, and Culture (2022–2024)—championing 7 AM–7 PM Huduma Centres and *222# Tuinuke credit.',
  },
  {
    id: 'long-bio',
    label: 'Official Long Bio',
    wordCountNote: 'Verified editorial profile & press backgrounder',
    content:
      'Born on 28 March 1975 in Takaungu village, Kilifi County, Hon. Aisha Jumwa Karisa Katana rose from grassroots civic leadership to the national Cabinet over nearly three decades of public service. Overcoming early educational interruptions as a young mother of three, she returned to complete secondary school at Ganze Secondary and went on to earn governance credentials from JKUAT (2012, 2015), a Bachelor’s degree in Leadership and Management from International Leadership University (2020), and LLB coursework at Africa Nazarene University.\n\nFirst elected Takaungu Ward Councillor in 1997 and later Chairperson of the Kilifi Town Council, she made history in 2013 as Kilifi County’s inaugural Woman Representative with 87,288 votes before winning the Malindi parliamentary seat in 2017 (52.31%) and serving as a Commissioner of the Parliamentary Service Commission. Appointed Cabinet Secretary for Public Service, Gender and Affirmative Action in October 2022—and later steering Gender, Culture, the Arts and Heritage through July 2024—she introduced 7 AM–7 PM Huduma Centre hours, launched Huduma Mashinani clinics, scaled collateral-free *222# Tuinuke Loans, gazetted the Two-Thirds Gender Working Group, and led Kenya’s delegation to the IGAD Women, Peace & Security Summit.',
  },
  {
    id: 'milestones',
    label: 'Key Career Milestones',
    wordCountNote: '1975 – 2026 confirmed public service record',
    content:
      '• 1975: Born 28 March 1975 in Takaungu village, Kilifi County.\n• 1997–2007: Takaungu Ward Councillor (age 22) & Chairperson, Kilifi Town Council.\n• 2013–2017: Inaugural Kilifi County Woman Representative (87,288 votes; 11th Parliament).\n• 2017–2022: Member of Parliament, Malindi Constituency (52.31%) & Parliamentary Service Commission (PSC) Commissioner.\n• Oct 2022 – Jul 2024: Cabinet Secretary (Public Service, Gender & Affirmative Action; Gender, Culture, Arts & Heritage) — launched 7 AM–7 PM Huduma Centres, Huduma Mashinani, GHRIS digitization, Tuinuke *222#, Two-Thirds Gender MSWG, and IGAD Women, Peace & Security RAP.\n• Nov 2026: Reunited with President William Ruto at State House, Mombasa to anchor Kilifi’s 2027 unity and development agenda.',
  },
];

export const PERSONAL_LETTER = {
  eyebrow: 'A Word From Hon. Aisha Jumwa',
  headline: 'I Know What It Means to Fight for a Seat at the Table.',
  pullQuote:
    'I did not enter leadership from comfort—I rose from the same dusty roads, school-fee struggles, and market stalls that our families in Kilifi navigate every day.',
  portrait: {
    src: coastalCommunityImg,
    alt: 'Hon. Aisha Jumwa listening and speaking warmly with community members in Kilifi County',
    caption: 'Speaking face-to-face with families and elders across Kilifi County.',
    assetFilename: 'aisha-jumwa-coastal-community-forum.jpg',
  } satisfies EditorialPhoto,
  paragraphs: [
    'When I think about leadership, I do not start in boardrooms in Nairobi—I start in Takaungu village, where I was born to Karisa Katana and Sidi Kazungu. Like so many daughters across Kilifi County, I learned early that dignity is earned through hard work, resilience, and standing firmly by your community when times are tough.',
    'My path was never handed to me. When financial hardship and early motherhood interrupted my secondary schooling at Murray Girls’ in Form Two, some assumed my ambitions had ended. Instead, raising my children—Karisa, Selina Sidi, and Ruth—became my greatest strength. I returned to school at Ganze Secondary as a private candidate, sat for my exams, and kept learning alongside public service—earning governance credentials at JKUAT, graduating from International Leadership University, and studying law at Africa Nazarene University.',
    'Because I have walked that road myself, I refuse to accept a Kilifi where a bright girl drops out over school fees, where a mama mboga cannot grow her stall without title deeds, or where a worker loses a day’s wage waiting in a government queue. Everything we fight for—from Malindi bursaries and Tuinuke (*222#) mobile capital to 7 AM–7 PM Huduma Centres and better coastal roads—comes from one simple conviction: every family in Kilifi deserves a fair shot at prosperity.',
  ],
  signature: 'Hon. Aisha Jumwa Karisa Katana',
  signatureTitle: 'Daughter of Takaungu · Public Servant · Kilifi Leadership',
};

export const MISSION_VISION_STATEMENT = {
  missionLabel: 'Our Mission',
  missionText:
    'To champion accessible, citizen-first governance that unlocks economic dignity, quality education, and infrastructure across Kilifi County.',
  visionLabel: '2027 Kilifi Vision',
  visionText:
    'A self-reliant, prosperous Kilifi where every ward thrives through blue economy enterprise, modern roads, and empowered women and youth.',
};

export interface IdeologyPillar {
  id: 'economic-dignity' | 'education-equalizer' | 'women-youth-leadership' | 'government-wanjiku';
  indexLabel: string;
  title: string;
  shortDesc: string;
  detailHeadline: string;
  detailParagraph: string;
  provenPrecedent: string;
  kilifiFocus: string[];
  targetFilter: WorkPillarFilter;
}

export const IDEOLOGY_PILLARS: IdeologyPillar[] = [
  {
    id: 'economic-dignity',
    indexLabel: '01',
    title: 'Grassroots Economic Dignity',
    shortDesc:
      'Putting capital directly into the hands of mama mbogas, fishermen, and youth chamas rather than trickle-down promises.',
    detailHeadline: 'Direct Household Capital & Coastal Enterprise',
    detailParagraph:
      'Prosperity in Kilifi begins at the market stall, the landing site, and the rural cooperative. When small traders, fisherfolk, and youth groups receive affordable credit without collateral barriers, families feed themselves, pay school fees, and build lasting local wealth.',
    provenPrecedent:
      'Scaled collateral-free Women Enterprise Fund Tuinuke Loans (*222#) and NGAAF value-addition grants for grassroots chamas.',
    kilifiFocus: [
      'Cold-storage and cooperative value-addition hubs from Watamu to Kilifi Creek and Mariakani.',
      'Dedicated solar-lit market shades and low-interest enterprise capital for women and boda-boda Saccos.',
    ],
    targetFilter: 'women-youth',
  },
  {
    id: 'education-equalizer',
    indexLabel: '02',
    title: 'Education as the Great Equalizer',
    shortDesc:
      'Ensuring no child in Kilifi drops out for lack of fees, backed by bursaries, science labs, and technical training.',
    detailHeadline: 'Protecting Every Learner From Takaungu to Ganze',
    detailParagraph:
      'My own journey back to Ganze Secondary School taught me that education transforms an entire lineage. No coastal child should lose a classroom desk over uniform monopolies, missing labs, or unpaid tuition.',
    provenPrecedent:
      'Delivered five-ward Malindi NG-CDF bursaries, Ganda science labs, REREC school electrification, and Hansard Question No. 353/2021 protecting parents from uniform vendor monopolies.',
    kilifiFocus: [
      'Guaranteed, transparent secondary, TVET, and university bursary pipelines across all 35 Kilifi wards.',
      'Modernized STEM laboratories, solar power, and marine/digital technical toolkits for coastal youth.',
    ],
    targetFilter: 'kilifi-ngcdf',
  },
  {
    id: 'women-youth-leadership',
    indexLabel: '03',
    title: 'Women & Youth in Leadership',
    shortDesc:
      'Moving women and young people from spectators to decision-makers in county and national governance.',
    detailHeadline: 'From Campaign Mobilizers to Policy Architects',
    detailParagraph:
      'First elected at 22 in Takaungu Ward and later serving as Kilifi’s inaugural Woman Representative and Parliamentary Service Commissioner, I know firsthand that when women and youth sit at budget tables, communities receive real priorities—water, health, and schools.',
    provenPrecedent:
      'Gazetted the Multi-Sectoral Working Group on the Two-Thirds Gender Principle (Aug 2023) and anchored Kenya in the IGAD Women, Peace & Security Action Plan.',
    kilifiFocus: [
      'Mentorship pipelines and reserved seats for Kilifi youth, women, and persons with disabilities in ward development committees.',
      'Structured civic participation ensuring grassroots voices shape county budgets before allocations are finalized.',
    ],
    targetFilter: 'women-youth',
  },
  {
    id: 'government-wanjiku',
    indexLabel: '04',
    title: 'Government That Works for Wanjiku',
    shortDesc:
      'Bringing essential services closer to the village (Mashinani) with transparency and speed.',
    detailHeadline: 'Zero-Friction Service & Passable Feeder Roads',
    detailParagraph:
      'Public institutions must respect the time and dignity of working Kenyans. Whether collecting an ID, registering a group, or transporting farm produce to market, citizens in Gongoni, Bamba, or Rabai deserve reliable, timely delivery right where they live.',
    provenPrecedent:
      'Extended Huduma Centres to 7:00 AM–7:00 PM within 100 days, launched Huduma Mashinani clinics in Malindi and Gongoni, and championed rural coastal feeder roads across Kilifi County.',
    kilifiFocus: [
      'Regular Huduma Mashinani mobile registration camps across remote wards in Magarini, Ganze, and Kaloleni.',
      'All-weather feeder road rehabilitation and last-mile clean water lines linking farms and classrooms.',
    ],
    targetFilter: 'public-service',
  },
];

export interface HumanizingMilestone {
  index: string;
  title: string;
  subtitle: string;
  detail: string;
  chapterId: string;
  readLabel: string;
  image: EditorialPhoto;
}

export const HUMANIZING_MILESTONES: HumanizingMilestone[] = [
  {
    index: '01',
    title: 'Daughter of Takaungu',
    subtitle: 'Born 1975 · Kilifi South',
    detail:
      'Born on 28 March 1975 in Takaungu village to Karisa Katana and Sidi Kazungu, shaped early by coastal solidarity, elders, and Takaungu Primary School.',
    chapterId: 'chapter-takaungu-roots',
    readLabel: 'Read Chapter I · Takaungu Origins',
    image: {
      src: coastalCommunityImg,
      alt: 'Hon. Aisha Jumwa speaking warmly with Kilifi County residents and elders',
      caption: 'Rooted in Takaungu community conversations across Kilifi County.',
      assetFilename: 'aisha-jumwa-coastal-community-forum.jpg',
    },
  },
  {
    index: '02',
    title: 'Mother & Lifelong Learner',
    subtitle: 'Ganze Secondary · JKUAT · ILU & Law',
    detail:
      'Raised her three children while returning to Ganze Secondary as a private candidate, earning JKUAT governance diplomas, an ILU leadership degree, and studying law.',
    chapterId: 'chapter-takaungu-roots',
    readLabel: 'Read Resilience Journey',
    image: {
      src: vettingPortraitImg,
      alt: 'Hon. Aisha Jumwa responding thoughtfully during parliamentary vetting in Nairobi',
      caption: 'Decades of continuous governance and legal study applied to public service.',
      assetFilename: 'aisha-jumwa-vetting-portrait-2022.jpg',
    },
  },
  {
    index: '03',
    title: 'Grassroots Mobilizer Since Age 22',
    subtitle: 'Councillor (1997) to Cabinet Secretary',
    detail:
      'First elected Takaungu Ward Councillor in 1997 before serving as Kilifi Town Council Chair, Inaugural Woman Rep (87,288 votes), Malindi MP, and Cabinet Secretary.',
    chapterId: 'chapter-kilifi-mandate',
    readLabel: 'Read Chapter II · Kilifi Mandate',
    image: {
      src: coastalRallyImg,
      alt: 'Hon. Aisha Jumwa addressing grassroots supporters across coastal Kilifi wards',
      caption: 'Nearly three decades standing with coastal voters at ward barazas.',
      assetFilename: 'aisha-jumwa-coastal-rally-address.png',
    },
  },
];

export interface PressKitAsset {
  id: string;
  title: string;
  usageNote: string;
  photo: EditorialPhoto;
}

export const PRESS_KIT_ASSETS: PressKitAsset[] = [
  {
    id: 'asset-official-portrait',
    title: 'Official Leadership Portrait',
    usageNote: 'Print & broadcast editorial portrait',
    photo: HERO_PORTRAIT,
  },
  {
    id: 'asset-community-forum',
    title: 'Kilifi Community Baraza',
    usageNote: 'Grassroots & education engagement',
    photo: HERO_MOSAIC_PHOTOS.secondaryTop,
  },
  {
    id: 'asset-podium-address',
    title: 'National Keynote Address',
    usageNote: 'Affirmative action & policy podium',
    photo: {
      src: podiumAddressImg,
      alt: 'Hon. Aisha Jumwa delivering a national address from an official podium',
      caption: 'Keynote remarks on affirmative action and women’s enterprise · Nairobi.',
      assetFilename: 'aisha-jumwa-podium-address-2023.jpg',
    },
  },
  {
    id: 'asset-parliament-vetting',
    title: 'National Assembly Vetting',
    usageNote: 'Public service & Huduma accountability',
    photo: {
      src: cabinetVettingImg,
      alt: 'Hon. Aisha Jumwa appearing before the National Assembly Committee on Appointments',
      caption: 'Parliamentary confirmation hearing · Nairobi.',
      assetFilename: 'aisha-jumwa-cabinet-vetting-parliament-2022.jpg',
    },
  },
];

export const PAGE_HERO_MEDIA: Record<
  'biography' | 'work' | 'media' | 'kilifi-hub',
  EditorialPhoto
> = {
  biography: {
    src: vettingPortraitImg,
    alt: 'Editorial portrait of Hon. Aisha Jumwa Karisa Katana testifying before Parliament',
    caption: 'From Takaungu Ward (1997) to National Cabinet leadership (2022–2024).',
    assetFilename: 'aisha-jumwa-vetting-portrait-2022.jpg',
  },
  work: {
    src: podiumAddressImg,
    alt: 'Hon. Aisha Jumwa addressing citizens from an official podium draped in Kenyan national colours',
    caption: 'Cabinet delivery: 7 AM–7 PM Huduma Centres, Malindi NG-CDF & Tuinuke capital.',
    assetFilename: 'aisha-jumwa-podium-address-2023.jpg',
  },
  media: {
    src: pressBriefingImg,
    alt: 'Cabinet Secretary Aisha Jumwa addressing national press microphones alongside National Government Administration Officers',
    caption: 'Joint national public-service press briefing · Nairobi, 2023.',
    assetFilename: 'aisha-jumwa-press-briefing-administration-2023.png',
  },
  'kilifi-hub': {
    src: coastalRallyImg,
    alt: 'Hon. Aisha Jumwa engaging citizens at a public coastal gathering in Kilifi County',
    caption: 'Direct engagement across all 7 Kilifi sub-counties and 35 electoral wards.',
    assetFilename: 'aisha-jumwa-coastal-rally-address.png',
  },
};





