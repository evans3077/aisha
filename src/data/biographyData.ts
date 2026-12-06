import kilifiCoastImg from '../assets/images/kilifi_coast_horizon_1796546209634.jpg';
import parliamentNairobiImg from '../assets/images/parliament_nairobi_hall_1796546209178.jpg';
import malindiCourtyardImg from '../assets/images/malindi_civic_courtyard_1796546210948.jpg';
import governanceDeskImg from '../assets/images/governance_archive_desk_1796546210835.jpg';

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
  image: {
    src: string;
    alt: string;
    caption: string;
    assetFilename: string;
  };
  citationIds: number[];
}

export interface ArchivedArticle {
  id: string;
  sector: SectorId;
  headline: string;
  publication: string;
  date: string;
  author: string;
  url: string;
  summary: string;
  transcriptExcerpt: string;
}

export const HERO_IMAGE = {
  src: kilifiCoastImg,
  alt: 'Golden hour view across Kilifi Creek and coastal shoreline in Kilifi County, Kenya',
  caption: 'Fig. 1 — Kilifi Creek and coastal crossing in Kilifi County, home county of Hon. Aisha Jumwa Katana.',
  assetFilename: 'kilifi-creek-coastal-horizon.jpg',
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
    title: 'Multi-Sectoral Working Group (MSWG) on the Two-Thirds Gender Principle & GBV Programs',
    publisher: 'State Department for Gender / The Star',
    date: 'Aug 2023 – 2024',
    url: 'https://www.gender.go.ke',
  },
  {
    id: 3,
    title: 'Ministry of Gender, Culture, the Arts and Heritage — Affirmative Action Mandate',
    publisher: 'Government of Kenya (migecah.go.ke)',
    date: '2023–2024',
    url: 'https://www.migecah.go.ke',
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
    title: 'Cabinet Swearing-In, October 2023 Reshuffle & July 11, 2024 Dissolution',
    publisher: 'People Daily / The Standard',
    date: '2022–2024',
    url: 'https://www.peopledaily.digital',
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
    title: 'KRB Chairmanship, May 20, 2026 High Court Nullification & July 2026 UDA Exit',
    publisher: 'Citizen Digital / NTV Kenya',
    date: '2025–2026',
    url: 'https://www.citizen.digital',
  },
  {
    id: 8,
    title: 'IEBC Election Tallies (2013, 2017, 2022) & PPDT 2019 Ruling',
    publisher: 'Kenya Tally / The Star',
    date: '2013–2022',
    url: 'https://www.kenyatally.com',
  },
  {
    id: 9,
    title: 'Ganda Ward Case & Ksh 19M Malindi NG-CDF Case Withdrawals (Oct–Dec 2022)',
    publisher: 'The Standard / People Daily',
    date: '2019–2022',
    url: 'https://www.standardmedia.co.ke',
  },
  {
    id: 10,
    title: 'National Assembly Hansard & Committee Membership (Question No. 353/2021)',
    publisher: 'Parliament of Kenya / Mzalendo',
    date: '2013–2022',
    url: 'https://hansardna.parliament.go.ke/',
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
      { label: 'Legal Milestones', value: 'Oct & Dec 2022 DPP withdrawals · 20 May 2026 KRB High Court nullification' },
    ],
    image: {
      src: parliamentNairobiImg,
      alt: 'Architectural colonnade of classic Kenyan civic limestone facade in Nairobi',
      caption: 'Fig. 2 — Civic institutional architecture representing national public administration and legislative oversight in Nairobi.',
      assetFilename: 'nairobi-civic-colonnade-public-service.jpg',
    },
    citationIds: [2, 3, 4, 5, 7, 9],
  },
  {
    id: 'politics',
    indexLabel: '02 / Political Career',
    folderPath: 'politics/politics.md',
    title: 'Electoral Record, Parliamentary Committees & Party Realignments',
    subtitle: 'KANU (1997–2007) · ODM (2013–2018) · PPDT Ruling (2019) · UDA (2022–2026)',
    timeframe: '1997 – 2026',
    leadParagraph:
      'Entering elective office in 1997 as KANU Councillor for Takaungu Ward and later chairing the Kilifi Town Council until 2007, Aisha Jumwa rose on an ODM ticket to win the inaugural Kilifi County Woman Representative seat in 2013 (87,288 votes; 40.90%) and the Malindi Constituency MP seat in 2017 (28,788 votes; 52.31%).',
    paragraphs: [
      'In the 11th Parliament (2013–2017), Jumwa sat on the Departmental Committee on Environment and Natural Resources and the Departmental Committee on Labour and Social Welfare. In the 12th Parliament (2017–2022), she served as a Commissioner of the Parliamentary Service Commission (PSC) under Article 127 and tabled Hansard interventions including Question No. 353/2021 on school uniform vendor mandates and remedial fees.',
      'After backing Deputy President William Ruto following the 2018 Handshake, ODM moved to expel her in 2018–2019. In May/June 2019, the Political Parties Disputes Tribunal (PPDT) nullified ODM’s expulsion on procedural grounds, enabling her to complete her term before contesting the 2022 Kilifi Governorship on a UDA ticket—finishing second with 65,893 votes (23.23%) behind Gideon Mung’aro’s 143,773 votes (50.69%) and ahead of George Kithi’s 64,326 votes (22.68%).',
      'Following the July 2024 Cabinet dissolution and the May 2026 High Court nullification of her Kenya Roads Board post, Jumwa formally resigned from UDA in July 2026, repositioning independently for future Kilifi County gubernatorial contests.',
    ],
    keyFacts: [
      { label: 'IEBC Tallies', value: '2013 Woman Rep: 87,288 (40.90%) · 2017 Malindi MP: 28,788 (52.31%) · 2022 Gov: 65,893 (23.23%)' },
      { label: '11th Parliament', value: 'Environment & Natural Resources; Labour & Social Welfare Committees' },
      { label: '12th Parliament', value: 'Parliamentary Service Commission (PSC) Commissioner; Hansard Question 353/2021' },
      { label: 'Party Shifts', value: 'KANU (1997–2007) → ODM (2013–2019) → PPDT Relief (2019) → UDA (2022–Jul 2026)' },
    ],
    image: {
      src: kilifiCoastImg,
      alt: 'Coastal landscape at Kilifi Creek representing the Kilifi and Malindi political base',
      caption: 'Fig. 3 — Kilifi Creek, connecting the coastal wards and constituencies central to Jumwa’s political career.',
      assetFilename: 'kilifi-creek-constituency-overview.jpg',
    },
    citationIds: [1, 7, 8, 10],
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
      src: governanceDeskImg,
      alt: 'Constitutional law books, cream archival folders, and brass pen on limestone desk',
      caption: 'Fig. 4 — Governance volumes and archival study materials symbolizing continuing legal and leadership education.',
      assetFilename: 'governance-academic-archive-desk.jpg',
    },
    citationIds: [1, 6],
  },
  {
    id: 'philanthropy_advocacy',
    indexLabel: '04 / Philanthropy & Advocacy',
    folderPath: 'philanthropy_advocacy/philanthropy.md',
    title: 'Malindi NG-CDF, Women Enterprise Fund & Advocacy',
    subtitle: 'Constituency Bursaries, Tuinuke Loans (*222#), NGAAF & Girl-Child Retention',
    timeframe: '2013 – 2024',
    leadParagraph:
      'Across Malindi Constituency’s five wards (Malindi Town, Shella, Ganda, Kakuyuni, and Jilore) and later from the national Gender docket, Jumwa directed statutory development funds toward school bursaries, classroom/lab construction, and collateral-free enterprise credit for women.',
    paragraphs: [
      'Through Malindi NG-CDF (2017–2022), annual multi-million-shilling bursary allocations assisted secondary, TVET, and university learners alongside classroom/laboratory builds (including facilities in Ganda ward), school electrical wiring with REREC, boreholes/water piping, and civic social halls.',
      'As Cabinet Secretary (2022–2024), she expanded access to Women Enterprise Fund (WEF) credit—such as the digital Tuinuke Loan accessed via *222#—paired with financial literacy for table-banking chamas and NGAAF equipment/grant distributions for women, youth, and persons with disabilities.',
      'Drawing on her own return to Ganze Secondary School, she remains a vocal campaigner against child marriage and for girl-child retention, complemented by grassroots welfare outreach in Takaungu and Malindi.',
    ],
    keyFacts: [
      { label: 'Malindi Wards Covered', value: 'Malindi Town, Shella, Ganda, Kakuyuni & Jilore (NG-CDF 2017–2022)' },
      { label: 'WEF Flagship', value: 'Collateral-free Tuinuke Loan (*222#) & Huduma Mashinani chama registration' },
      { label: 'NGAAF & GBV Support', value: 'Grassroots value-addition equipment grants & rescue center coordination' },
      { label: 'Advocacy Core', value: 'Girl-child secondary retention & Two-Thirds Gender Principle implementation' },
    ],
    image: {
      src: malindiCourtyardImg,
      alt: 'Sunlit coastal community courtyard with coral-stone arches and bougainvillea in Malindi',
      caption: 'Fig. 5 — Coastal community courtyard architecture representative of local assembly and grassroots civic spaces in Malindi.',
      assetFilename: 'malindi-civic-courtyard-community.jpg',
    },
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
    title: 'Civic Councillor & Council Chair',
    institution: 'Takaungu Ward, Kilifi Town Council (KANU)',
    sector: 'politics',
    summary: 'Elected in 1997 on a KANU ticket and served two terms through 2007, rising to Chair of Kilifi Town Council.',
    citationId: 1,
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
    citationId: 8,
  },
  {
    year: '2017',
    title: 'Malindi MP & PSC Commissioner',
    institution: '12th Parliament (ODM · 28,788 votes / 52.31%)',
    sector: 'politics',
    summary: 'Defeated Philip Kitsau Charo (14,121); served on Parliamentary Service Commission and tabled Hansard Question No. 353/2021.',
    citationId: 10,
  },
  {
    year: '2019',
    title: 'PPDT Expulsion Ruling & Ganda By-Election Incident',
    institution: 'Political Parties Disputes Tribunal / Ganda Ward',
    sector: 'politics',
    summary: 'PPDT voided ODM’s expulsion in May/June 2019; in Oct 2019, shooting of Ngumbao Jola led to murder charges later withdrawn in Dec 2022.',
    citationId: 8,
  },
  {
    year: '2020',
    title: 'B.A. Leadership & Management & NG-CDF Probe',
    institution: 'International Leadership University (ILU) / Malindi NG-CDF',
    sector: 'academics',
    summary: 'Graduated from ILU while also facing Ksh 19M NG-CDF graft charges later withdrawn under Sec. 87(a) CPC in Oct 2022.',
    citationId: 6,
  },
  {
    year: '2022',
    title: 'Kilifi Gubernatorial Race & Cabinet Swearing-In',
    institution: 'UDA (65,893 votes) / Ministry of Public Service & Gender',
    sector: 'public_service',
    summary: 'Runner-up to Gideon Mung’aro (143,773); vetted 18 Oct 2022, sworn in 27 Oct 2022; DPP withdrew NG-CDF (Oct) and murder (Dec) charges.',
    citationId: 5,
  },
  {
    year: '2023',
    title: 'MSWG Two-Thirds Taskforce & Oct 4 Reshuffle',
    institution: 'Ministry of Gender, Culture, the Arts & Heritage',
    sector: 'philanthropy_advocacy',
    summary: 'Gazetted Two-Thirds Gender MSWG (Aug 2023), rolled out Huduma 7 AM–7 PM & Tuinuke Loans (*222#), and shifted portfolio on 4 Oct 2023.',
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
    title: 'KRB Nullification & UDA Resignation',
    institution: 'Kenya Roads Board / Kilifi Politics',
    sector: 'public_service',
    summary: 'Appointed KRB Chair (Jan 2025); High Court Justice Bahati Mwamuye nullified appointment on 20 May 2026; resigned from UDA in July 2026.',
    citationId: 7,
  },
];

export const ARCHIVED_ARTICLES: ArchivedArticle[] = [
  {
    id: 'art-huduma-2023',
    sector: 'public_service',
    headline: 'Huduma Kenya 7 AM–7 PM Extended Hours, Huduma Mashinani & GHRIS Payroll Reforms',
    publication: 'Kenya News Agency / Women Enterprise Fund',
    date: '2022–2023',
    author: 'Public Service Communications Desk',
    url: 'https://www.wef.go.ke',
    summary: '100-day service delivery plan extending Huduma Centre hours and synchronizing GHRIS civil service records.',
    transcriptExcerpt:
      'CS Aisha Jumwa introduced two-shift 7:00 AM to 7:00 PM operations at high-traffic Huduma Centres, deployed mobile Huduma Mashinani camps to Malindi and Gongoni, and leveraged GHRIS and e-payroll portals to curb ghost workers.',
  },
  {
    id: 'art-gender-rule-2023',
    sector: 'philanthropy_advocacy',
    headline: 'Gazettement of the Two-Thirds Gender Principle MSWG & WEF Tuinuke Credit',
    publication: 'State Department for Gender / National Treasury',
    date: 'Aug 2023 – 2024',
    author: 'Policy & Gender Desk',
    url: 'https://www.gender.go.ke',
    summary: 'August 2023 Multi-Sectoral Working Group roadmap, 16 Days of Activism, and *222# Tuinuke Loan rollout.',
    transcriptExcerpt:
      'Gazetted in August 2023 under Articles 27(8) and 81(b), the MSWG submitted its final gender-parity roadmap in early 2024 alongside nationwide 16 Days of Activism anti-GBV campaigns and collateral-free WEF Tuinuke credit.',
  },
  {
    id: 'art-legal-2022',
    sector: 'public_service',
    headline: 'DPP Withdrawals of NG-CDF Graft (Oct 2022) and Ganda Murder Case (Dec 2022)',
    publication: 'The Standard / Citizen Digital',
    date: 'Oct – Dec 2022',
    author: 'Courts & Justice Desk',
    url: 'https://www.standardmedia.co.ke',
    summary: 'Procedural disposition of the Ksh 19M Malindi NG-CDF case and the 2019 Ganda Ward shooting case.',
    transcriptExcerpt:
      'In October 2022, DPP Noordin Haji withdrew Ksh 19M NG-CDF charges against Jumwa under Section 87(a) CPC; in December 2022, High Court Judge Ann Onginjo withdrew the Ganda murder charge, converting Jumwa into a State witness against co-accused Geoffrey Okuto.',
  },
  {
    id: 'art-realignment-2026',
    sector: 'politics',
    headline: 'High Court Nullifies KRB Appointment (May 2026) Ahead of July 2026 UDA Exit',
    publication: 'Citizen Digital / NTV Kenya',
    date: 'May – July 2026',
    author: 'National Politics Desk',
    url: 'https://www.citizen.digital',
    summary: 'Justice Bahati Mwamuye’s 20 May 2026 KRB ruling and Jumwa’s subsequent July 2026 departure from UDA.',
    transcriptExcerpt:
      'On 20 May 2026, Justice Bahati Mwamuye nullified Jumwa’s January 2025 KRB Chairmanship for violating the Kenya Roads Board Act and public participation rules. In July 2026, Jumwa resigned from UDA to reposition for Kilifi County politics.',
  },
];
