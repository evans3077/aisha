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
  caption: 'Fig. 1 — Official ministerial portrait of Hon. Aisha Jumwa Karisa Katana (assets/portraits/aisha-jumwa-official-cabinet-portrait.jpg).',
  assetFilename: 'aisha-jumwa-official-cabinet-portrait.jpg',
};

export const PROFILE_ACCESSION = [
  { label: 'Full Name', value: 'Aisha Jumwa Karisa Katana' },
  { label: 'Born & Parents', value: '28 March 1975 (Takaungu, Kilifi) · Karisa Katana & Sidi Kazungu' },
  { label: 'Children', value: 'Karisa, Selina Sidi, and Ruth' },
  { label: 'Cabinet Offices', value: 'CS Public Service & Gender (2022–2023) · CS Gender & Culture (2023–2024)' },
  { label: 'Parliamentary Tenures', value: 'Kilifi Woman Rep (2013–2017) · Malindi MP & PSC Commissioner (2017–2022)' },
  { label: 'Academic Credentials', value: 'B.A. Leadership & Management (ILU) · Exec. Diploma Governance (JKUAT)' },
];

export const TENURE_HIGHLIGHTS = [
  {
    period: '1997–2007',
    role: 'Civic Councillor',
    context: 'Takaungu Ward (KANU) & Kilifi Town Council Chair',
  },
  {
    period: '2013–2017',
    role: 'County Woman Representative',
    context: 'Kilifi County (87,288 votes · 40.90%)',
  },
  {
    period: '2017–2022',
    role: 'Member of Parliament',
    context: 'Malindi (28,788 votes · 52.31%) & PSC Commissioner',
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
    title: 'Aisha Jumwa — Biographical & Parliamentary Profile',
    publisher: 'Wikipedia / Parliament of Kenya',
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
    title: 'Early Life, Mijikenda Customary Dowry Return & Academic Journey (Takaungu to ILU)',
    publisher: 'Pulse Kenya / Who Owns Kenya',
    date: '2022',
    url: 'https://www.pulse.co.ke',
  },
  {
    id: 7,
    title: 'Former CS Aisha Jumwa quits UDA, eyes Kilifi governor seat',
    publisher: 'Citizen Digital (Rob Liban)',
    date: '30 July 2026',
    url: 'https://citizen.digital/article/former-cs-aisha-jumwa-quits-uda-eyes-kilifi-governor-seat-n387406',
  },
  {
    id: 8,
    title: 'Kalonzo names Aisha Jumwa new Wiper deputy party leader',
    publisher: 'Citizen Digital (Joseph Muia)',
    date: '14 August 2026',
    url: 'https://citizen.digital/article/kalonzo-announces-aisha-jumwa-as-new-wiper-deputy-party-leader-n388344',
  },
  {
    id: 9,
    title: 'Aisha Jumwa dumps Wiper after nomination, rejoins Ruto’s UDA',
    publisher: 'Citizen Digital (Brian Kimani)',
    date: '12 November 2026',
    url: 'https://citizen.digital/article/aisha-jumwa-dumps-wiper-after-nomination-rejoins-rutos-uda-n393814',
  },
  {
    id: 10,
    title: 'Aisha Jumwa: From grassroots councillor to Cabinet Secretary and political realignments ahead of 2027',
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
    title: 'Cabinet Tenure, Ministerial Reforms & Legal Record',
    subtitle: 'Public Service, Gender & Affirmative Action (2022–2024) and High Court Rulings',
    timeframe: 'October 2022 – May 2026',
    leadParagraph:
      'Vetted by the National Assembly Committee on Appointments on 18 October 2022 and sworn in on 27 October 2022, Hon. Aisha Jumwa served as Cabinet Secretary for Public Service, Gender and Affirmative Action before a 4 October 2023 reshuffle realigned her docket to Gender, Culture, the Arts and Heritage until the 11 July 2024 Cabinet dissolution.',
    paragraphs: [
      'Under her initial 100-day Public Service plan, Jumwa extended Huduma Kenya operating hours at high-traffic centres (7:00 AM – 7:00 PM shifts), deployed Huduma Mashinani mobile clinics to rural wards such as Malindi and Gongoni, and worked through the Government Human Resource Information System (GHRIS) and e-payroll portals to eliminate ghost workers and strengthen SPAS performance appraisal.',
      'In August 2023, she gazetted the Multi-Sectoral Working Group (MSWG) on the Not More Than Two-Thirds Gender Principle (Articles 27(8) and 81(b)), which delivered its policy roadmap in early 2024. She also anchored annual 16 Days of Activism Against GBV campaigns and oversaw the Women Enterprise Fund (WEF) and NGAAF.',
      'Her governance timeline spans major legal milestones: in October 2022, DPP Noordin Haji withdrew Ksh 19 million Malindi NG-CDF graft charges against her under Section 87(a) CPC; in December 2022, High Court Judge Ann Onginjo withdrew 2019 Ganda Ward murder charges against her, converting her into a State witness against her co-accused bodyguard. Appointed Kenya Roads Board Chairperson in January 2025, her appointment was nullified on 20 May 2026 by Justice Bahati Mwamuye for violating the KRB Act and public participation rules.',
    ],
    pullQuote: {
      text: 'Extending Huduma Centre hours from 7 AM to 7 PM and deploying Huduma Mashinani brings civil documentation directly into the daily reach of working citizens and coastal wards.',
      attribution: 'Public Service Delivery Record, 2022–2023 Ministerial Brief',
    },
    keyFacts: [
      { label: 'Cabinet Timeline', value: 'Vetted 18 Oct 2022 · Sworn in 27 Oct 2022 · Reshuffled 4 Oct 2023 · Dissolved 11 Jul 2024' },
      { label: 'Public Service Reforms', value: 'Huduma 7 AM–7 PM hours, Huduma Mashinani, GHRIS & e-payroll audits' },
      { label: 'Gender Reforms', value: 'MSWG Two-Thirds Gender Taskforce (Aug 2023), 16 Days GBV, WEF & NGAAF' },
      { label: 'Legal Milestones', value: 'Oct & Dec 2022 DPP withdrawals · Jan 2025 KRB Chair · 20 May 2026 nullification' },
    ],
    image: {
      src: cabinetVettingImg,
      alt: 'Hon. Aisha Jumwa appearing before the National Assembly Committee on Appointments during Cabinet vetting on 18 October 2022',
      caption: 'Fig. 2 — Parliamentary vetting before the National Assembly Committee on Appointments, 18 October 2022.',
      assetFilename: 'aisha-jumwa-cabinet-vetting-parliament-2022.jpg',
    },
    secondaryImages: [
      {
        src: vettingPortraitImg,
        alt: 'Hon. Aisha Jumwa in bright magenta blazer responding during the 2022 parliamentary vetting hearing',
        caption: 'Fig. 2b — Vetting testimony in Parliament (18 October 2022).',
        assetFilename: 'aisha-jumwa-vetting-portrait-2022.jpg',
      },
      {
        src: pressBriefingImg,
        alt: 'Hon. Aisha Jumwa addressing press microphones flanked by uniformed National Government Administration Officers',
        caption: 'Fig. 2c — Press briefing with administration officials (2023).',
        assetFilename: 'aisha-jumwa-press-briefing-administration-2023.png',
      },
    ],
    citationIds: [3, 4, 5, 10],
  },
  {
    id: 'politics',
    indexLabel: '02 / Political Career',
    folderPath: 'politics/politics.md',
    title: 'Electoral Record, Parliamentary Committees & 2026 Realignments',
    subtitle: 'KANU (1997–2007) · ODM (2013–2019) · UDA (2022–Jul 2026) · Wiper Offer (Aug 2026) · UDA Return (Nov 2026)',
    timeframe: '1997 – November 2026',
    leadParagraph:
      'Entering elective office at age 22 in 1997 as KANU Councillor for Takaungu Ward (retaining the seat in 2002 and contesting Bahari Constituency in 2007), Aisha Jumwa rose on an ODM ticket to win the inaugural Kilifi County Woman Representative seat in 2013 (87,288 votes; 40.90%) and the Malindi MP seat in 2017 (28,788 votes; 52.31%).',
    paragraphs: [
      'In the 11th Parliament (2013–2017), Jumwa sat on the Departmental Committee on Environment and Natural Resources and the Departmental Committee on Labour and Social Welfare. In the 12th Parliament (2017–2022), she served as a Commissioner of the Parliamentary Service Commission (PSC) under Article 127 and sat on the Members’ Services and Facilities Committee, while tabling Hansard interventions including Question No. 353/2021 on school uniform mandates.',
      'After backing Deputy President William Ruto following the 2018 Handshake, ODM moved to expel her in 2018–2019, a move voided by the Political Parties Disputes Tribunal (PPDT) in May/June 2019. Contesting the 2022 Kilifi Governorship on a UDA ticket, she finished second with 65,893 votes (23.23%) behind Gideon Mung’aro’s 143,773 votes (50.69%) and ahead of George Kithi’s 64,326 votes (22.68%).',
      'Following the May 2026 High Court nullification of her KRB post and disputes over UDA’s 2027 Kilifi gubernatorial nomination plans, Jumwa resigned from UDA on 30 July 2026 at her Kakuyuni residence. On 14 August 2026, Wiper Patriotic Front leader Kalonzo Musyoka proposed her as Deputy Party Leader; however, after a three-month separation, President Ruto welcomed her back into UDA at State House, Mombasa, on 12 November 2026.',
    ],
    keyFacts: [
      { label: 'IEBC Tallies', value: '2013 Woman Rep: 87,288 (40.90%) · 2017 Malindi MP: 28,788 (52.31%) · 2022 Gov: 65,893 (23.23%)' },
      { label: 'Committees & PSC', value: 'Environment; Labour (11th Parl.) · PSC Commissioner & Members’ Services (12th Parl.)' },
      { label: '2026 Realignments', value: 'Quit UDA (30 Jul) → Proposed Wiper Deputy Leader (14 Aug) → Rejoined UDA (12 Nov)' },
      { label: '2027 Objective', value: 'Kilifi County Gubernatorial Race' },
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
        alt: 'Wiper Patriotic Front leader Kalonzo Musyoka shaking hands with Hon. Aisha Jumwa in Kakuyuni, Malindi on 14 August 2026',
        caption: 'Fig. 3b — Kalonzo Musyoka visiting Kakuyuni (14 August 2026).',
        assetFilename: 'aisha-jumwa-kalonzo-musyoka-wiper-2026.png',
      },
      {
        src: coastalRallyImg,
        alt: 'Hon. Aisha Jumwa speaking into a microphone at a coastal political rally',
        caption: 'Fig. 3c — Coastal grassroots mobilization rally.',
        assetFilename: 'aisha-jumwa-coastal-rally-address.png',
      },
    ],
    citationIds: [1, 7, 8, 9, 10],
  },
  {
    id: 'academics',
    indexLabel: '03 / Academics',
    folderPath: 'profile_summary.md',
    title: 'Family Roots, Mijikenda Custom & Academic Resilience',
    subtitle: 'Takaungu Upbringing, Customary Dowry Return & Continuing Higher Education',
    timeframe: '1975 – Present',
    leadParagraph:
      'Born on 28 March 1975 in Takaungu village to Karisa Katana and Sidi Kazungu within a polygamous household of roughly 27–28 children, Aisha Jumwa overcame Form Two school dropout and early motherhood to complete secondary and university degrees.',
    paragraphs: [
      'After sitting KCPE at Takaungu Primary School in 1991 and joining Murray Girls’ Secondary School, lack of fees and early pregnancy interrupted her Form Two studies and led to a teenage marriage. Mother to three children—Karisa, Selina Sidi, and Ruth—she later faced an ultimatum from her first husband between marriage and political leadership.',
      'In a landmark assertion of independence under Mijikenda customary law, she dissolved the marriage by personally herding and returning her bridewealth cattle and goats to her former in-laws, then resumed secondary school as a private candidate at Ganze Secondary School.',
      'She went on to earn a Certificate in County Governance (2012) and Executive Diploma in Governance (2015) from JKUAT, a Bachelor’s degree in Leadership and Management from International Leadership University (c. 2020), and pursued LLB coursework at Africa Nazarene University.',
    ],
    keyFacts: [
      { label: 'Parents & Family', value: 'Karisa Katana & Sidi Kazungu; three children (Karisa, Selina Sidi, Ruth)' },
      { label: 'Customary Milestone', value: 'Returned dowry livestock under Mijikenda custom to pursue education & politics' },
      { label: 'Primary & Secondary', value: 'Takaungu Primary (KCPE 1991) · Murray Girls’ · Ganze Secondary School' },
      { label: 'Higher Education', value: 'JKUAT Cert. (2012) & Exec. Dip. (2015) · ILU B.A. (c. 2020) · ANU LLB studies' },
    ],
    image: {
      src: coastalCommunityImg,
      alt: 'Hon. Aisha Jumwa speaking outdoors at a Kilifi coastal community gathering',
      caption: 'Fig. 4 — Addressing a coastal community forum in Kilifi County, reflecting grassroots roots and continuing education.',
      assetFilename: 'aisha-jumwa-coastal-community-forum.jpg',
    },
    citationIds: [1, 6],
  },
  {
    id: 'philanthropy_advocacy',
    indexLabel: '04 / Philanthropy & Advocacy',
    folderPath: 'philanthropy_advocacy/philanthropy.md',
    title: 'Malindi NG-CDF, Women Enterprise Fund & IGAD Advocacy',
    subtitle: 'Constituency Bursaries, Tuinuke Loans (*222#), NGAAF & Women, Peace & Security',
    timeframe: '2013 – 2024',
    leadParagraph:
      'Across Malindi Constituency’s five wards (Malindi Town, Shella, Ganda, Kakuyuni, and Jilore) and later from the national Gender docket, Jumwa directed statutory development funds toward school bursaries, classroom/lab construction, and collateral-free enterprise credit for women.',
    paragraphs: [
      'Through Malindi NG-CDF (2017–2022), annual multi-million-shilling bursary allocations assisted secondary, TVET, and university learners alongside classroom/laboratory builds (including facilities in Ganda ward), school electrical wiring with REREC, boreholes/water piping, and civic social halls.',
      'As Cabinet Secretary (2022–2024), she expanded access to Women Enterprise Fund (WEF) credit—such as the digital Tuinuke Loan accessed via *222#—paired with financial literacy for table-banking chamas and NGAAF equipment/grant distributions for women, youth, and persons with disabilities.',
      'On 30 November 2023, Jumwa represented Kenya at the IGAD Ministerial Meeting adopting the Regional Action Plan for Women, Peace, and Security alongside Kenya’s National Action Plan (KNAP), reaffirming women’s roles in conflict prevention and decision-making.',
    ],
    keyFacts: [
      { label: 'Malindi Wards Covered', value: 'Malindi Town, Shella, Ganda, Kakuyuni & Jilore (NG-CDF 2017–2022)' },
      { label: 'WEF Flagship', value: 'Collateral-free Tuinuke Loan (*222#) & Huduma Mashinani chama registration' },
      { label: 'Regional Frameworks', value: 'IGAD Women, Peace & Security Action Plan & Kenya National Action Plan (Nov 2023)' },
      { label: 'Advocacy Core', value: 'Girl-child secondary retention & Two-Thirds Gender Principle implementation' },
    ],
    image: {
      src: igadWomenPeaceImg,
      alt: 'Cabinet Secretary Aisha Jumwa speaking to press at the IGAD Ministerial Meeting on Women, Peace, and Security on 30 November 2023',
      caption: 'Fig. 5 — Speaking at the IGAD Regional Action Plan on Women, Peace, and Security Ministerial Meeting, 30 November 2023.',
      assetFilename: 'aisha-jumwa-igad-women-peace-security-2023.jpeg',
    },
    secondaryImages: [
      {
        src: podiumAddressImg,
        alt: 'Hon. Aisha Jumwa delivering remarks from a national podium during an affirmative action event',
        caption: 'Fig. 5b — National gender and affirmative action podium address (2023–2024).',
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
    summary: 'Born on 28 March 1975 in Takaungu, Kilifi South, into a large polygamous household of ~27–28 children.',
    citationId: 1,
  },
  {
    year: '1991',
    title: 'KCPE & Early School Interruption',
    institution: 'Takaungu Primary / Murray Girls’ / Ganze Secondary',
    sector: 'academics',
    summary: 'Completed KCPE in 1991; left Murray Girls’ in Form Two due to fees/pregnancy; later returned dowry under Mijikenda custom and finished at Ganze Secondary.',
    citationId: 6,
  },
  {
    year: '1997–2007',
    title: 'Civic Councillor & Bahari Bid',
    institution: 'Takaungu Ward / Bahari Constituency (KANU)',
    sector: 'politics',
    summary: 'Elected Councillor at age 22 in 1997, retained in 2002, rose to Kilifi Town Council Chair, and contested Bahari MP seat on KANU in 2007.',
    citationId: 10,
  },
  {
    year: '2012–2015',
    title: 'University Governance Credentials',
    institution: 'Jomo Kenyatta University of Agriculture and Technology (JKUAT)',
    sector: 'academics',
    summary: 'Earned Certificate in County Governance (2012) and Executive Diploma in Governance (2015).',
    citationId: 6,
  },
  {
    year: '2013',
    title: 'Inaugural Kilifi Woman Representative',
    institution: '11th Parliament (ODM · 87,288 votes / 40.90%)',
    sector: 'politics',
    summary: 'Defeated Sophie Kadzo Kombe (49,069) and served on Environment & Natural Resources and Labour & Social Welfare committees.',
    citationId: 1,
  },
  {
    year: '2017',
    title: 'Malindi MP, PSC & Committees',
    institution: '12th Parliament (ODM · 28,788 votes / 52.31%)',
    sector: 'politics',
    summary: 'Defeated Philip Kitsau Charo (14,121); served as PSC Commissioner, on Members’ Services & Facilities Committee, and tabled Question No. 353/2021.',
    citationId: 10,
  },
  {
    year: '2019',
    title: 'PPDT Ruling & Ganda By-Election Case',
    institution: 'Political Parties Disputes Tribunal / Ganda Ward',
    sector: 'politics',
    summary: 'PPDT voided ODM’s expulsion in May/June 2019; Oct 2019 shooting of Ngumbao Jola led to charges later withdrawn in Dec 2022.',
    citationId: 1,
  },
  {
    year: '2022',
    title: 'Kilifi Gubernatorial Race & Cabinet Swearing-In',
    institution: 'UDA (65,893 votes) / Ministry of Public Service & Gender',
    sector: 'public_service',
    summary: 'Runner-up to Gideon Mung’aro (143,773); vetted 18 Oct 2022, sworn in 27 Oct 2022; DPP withdrew NG-CDF (Oct) and murder (Dec) charges.',
    citationId: 10,
  },
  {
    year: '2023',
    title: 'MSWG Taskforce, Oct 4 Reshuffle & IGAD Plan',
    institution: 'Ministry of Gender, Culture, the Arts & Heritage',
    sector: 'philanthropy_advocacy',
    summary: 'Gazetted Two-Thirds Gender MSWG (Aug 2023), shifted portfolio (4 Oct 2023), and adopted IGAD Women, Peace & Security Action Plan (30 Nov 2023).',
    citationId: 2,
  },
  {
    year: '2024',
    title: 'Cabinet Dissolution',
    institution: 'Executive Cabinet of Kenya',
    sector: 'public_service',
    summary: 'Served until 11 July 2024 when President Ruto dissolved the Cabinet amid nationwide youth-led protests.',
    citationId: 5,
  },
  {
    year: '2025–2026',
    title: 'KRB Chairmanship & May 2026 Nullification',
    institution: 'Kenya Roads Board / High Court of Kenya',
    sector: 'public_service',
    summary: 'Appointed KRB Chair in Jan 2025; High Court Judge Bahati Mwamuye nullified appointment on 20 May 2026 for violating the KRB Act.',
    citationId: 5,
  },
  {
    year: 'Jul–Nov 2026',
    title: 'UDA Exit, Wiper Nomination & Return to UDA',
    institution: 'Kakuyuni / Kwale / State House, Mombasa',
    sector: 'politics',
    summary: 'Quit UDA on 30 July 2026; proposed as Wiper Deputy Party Leader by Kalonzo Musyoka on 14 Aug 2026; rejoined Ruto’s UDA on 12 Nov 2026.',
    citationId: 9,
  },
];

export const ARCHIVED_ARTICLES: ArchivedArticle[] = [
  {
    id: 'art-2026-11-13-pd',
    sector: 'politics',
    filePath: 'politics/articles/2026-11-13-from-grassroots-councillor-to-cabinet-secretary-realignments-2027.md',
    headline: 'Aisha Jumwa: From grassroots councillor to Cabinet Secretary and political realignments ahead of 2027',
    publication: 'People Daily',
    date: '2026-11-13',
    author: 'Felix Kyalo',
    url: 'https://peopledaily.digital/insights/aisha-jumwa-from-grassroots-councillor-to-cabinet-secretary-and-political-realignments-ahead-of-2027',
    summary: 'Comprehensive profile tracing her career from 1997 KANU councillor at age 22 through ODM, Cabinet, KRB, Wiper, and her Nov 2026 return to UDA.',
    transcriptBody: stripMarkdownHeader(art2026PeopleDailyMd),
  },
  {
    id: 'art-2026-11-12-uda',
    sector: 'politics',
    filePath: 'politics/articles/2026-11-12-aisha-jumwa-dumps-wiper-rejoins-ruto-uda.md',
    headline: "Aisha Jumwa dumps Wiper after nomination, rejoins Ruto's UDA",
    publication: 'Citizen Digital',
    date: '2026-11-12',
    author: 'Brian Kimani',
    url: 'https://citizen.digital/article/aisha-jumwa-dumps-wiper-after-nomination-rejoins-rutos-uda-n393814',
    summary: 'President William Ruto welcomes Jumwa back to UDA at State House, Mombasa, three months after her July exit and August Wiper nomination.',
    transcriptBody: stripMarkdownHeader(art2026RejoinUdaMd),
  },
  {
    id: 'art-2026-08-14-wiper',
    sector: 'politics',
    filePath: 'politics/articles/2026-08-14-kalonzo-names-aisha-jumwa-wiper-deputy-party-leader.md',
    headline: 'Kalonzo names Aisha Jumwa new Wiper deputy party leader',
    publication: 'Citizen Digital',
    date: '2026-08-14',
    author: 'Joseph Muia',
    url: 'https://citizen.digital/article/kalonzo-announces-aisha-jumwa-as-new-wiper-deputy-party-leader-n388344',
    summary: 'Wiper Patriotic Front leader Kalonzo Musyoka proposes Jumwa as Deputy Party Leader alongside coastal leadership restructuring.',
    transcriptBody: stripMarkdownHeader(art2026WiperMd),
  },
  {
    id: 'art-2026-07-30-quits-uda',
    sector: 'politics',
    filePath: 'politics/articles/2026-07-30-former-cs-aisha-jumwa-quits-uda-eyes-kilifi-governor.md',
    headline: 'Former CS Aisha Jumwa quits UDA, eyes Kilifi governor seat',
    publication: 'Citizen Digital',
    date: '2026-07-30',
    author: 'Rob Liban',
    url: 'https://citizen.digital/article/former-cs-aisha-jumwa-quits-uda-eyes-kilifi-governor-seat-n387406',
    summary: 'Speaking at her Kakuyuni residence in Malindi, Jumwa resigns from UDA over party ticket and coalition disputes ahead of 2027.',
    transcriptBody: stripMarkdownHeader(art2026QuitUdaMd),
  },
  {
    id: 'art-2025-01-22-krb',
    sector: 'public_service',
    filePath: 'public_service/articles/2025-01-22-residents-welcome-aisha-jumwa-kenya-roads-board-appointment.md',
    headline: 'Residents welcome Aisha Jumwa’s appointment to Kenya Roads Board',
    publication: 'Kenya News Agency',
    date: '2025-01-22',
    author: 'Baraka Mweni and Emmanuel Masha',
    url: 'https://www.kenyanews.go.ke/residents-welcome-aisha-jumwas-appointment-to-kenya-roads-board/',
    summary: 'Kilifi residents react to Jumwa’s January 2025 appointment as non-executive Chairperson of the Kenya Roads Board.',
    transcriptBody: stripMarkdownHeader(art2025KrbMd),
  },
  {
    id: 'art-2023-11-30-igad',
    sector: 'philanthropy_advocacy',
    filePath: 'philanthropy_advocacy/articles/2023-11-30-govt-reiterates-commitment-women-empowerment-igad.md',
    headline: 'Govt reiterates its commitment to promote women empowerment',
    publication: 'Kenya News Agency',
    date: '2023-11-30',
    author: 'Fatma Said',
    url: 'https://www.kenyanews.go.ke/govt-reiterates-its-commitment-to-promote-women-empowerment/',
    summary: 'CS Jumwa addresses the IGAD Ministerial Meeting on Women, Peace, and Security and Kenya’s National Action Plan (KNAP).',
    transcriptBody: stripMarkdownHeader(art2023IgadMd),
  },
];
