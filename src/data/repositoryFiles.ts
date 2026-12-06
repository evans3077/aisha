import rulesMd from '../../rules.md?raw';
import profileSummaryMd from '../../profile_summary.md?raw';
import publicServiceMd from '../../public_service/public_service.md?raw';
import politicsMd from '../../politics/politics.md?raw';
import philanthropyMd from '../../philanthropy_advocacy/philanthropy.md?raw';
import { ARCHIVED_ARTICLES, SECTOR_DOSSIERS } from './biographyData';

export interface RepositoryNode {
  path: string;
  label: string;
  folder: string;
  description: string;
  content: string;
}

const ACADEMICS_MD = `# Academic & Educational Record: Hon. Aisha Jumwa

## Educational Trajectory
- **Primary Education (1991):** Completed the Kenya Certificate of Primary Education (KCPE) at **Takaungu Primary School**, Kilifi County ([Pulse Kenya](https://www.pulse.co.ke)).
- **Secondary Interruption & Completion:** Joined **Murray Girls’ Secondary School**, leaving in Form Two due to tuition constraints and early pregnancy ([Who Owns Kenya](https://www.whownskenya.com)). Returned to school as a private candidate after dissolving her first marriage under Mijikenda custom and completed secondary schooling at **Ganze Secondary School** ([Wikipedia](https://en.wikipedia.org/wiki/Aisha_Jumwa)).
- **Certificate in County Governance (2012):** Jomo Kenyatta University of Agriculture and Technology (JKUAT) ([Pulse Kenya](https://www.pulse.co.ke)).
- **Executive Diploma in Governance (2015):** Jomo Kenyatta University of Agriculture and Technology (JKUAT) ([Wikipedia](https://en.wikipedia.org/wiki/Aisha_Jumwa)).
- **Bachelor’s Degree in Leadership and Management (c. 2020):** International Leadership University (ILU) ([Wikipedia](https://en.wikipedia.org/wiki/Aisha_Jumwa)).
- **Legal Studies:** Pursued Bachelor of Laws (LLB) coursework at Africa Nazarene University ([Pulse Kenya](https://www.pulse.co.ke)).
`;

const WOMEN_EMPOWERMENT_MD = `# Women Empowerment & Affirmative Action Advocacy

## Constitutional Two-Thirds Gender Principle
In August 2023, CS Aisha Jumwa gazetted the Multi-Sectoral Working Group (MSWG) on the Not More Than Two-Thirds Gender Principle (Articles 27(8) and 81(b)), which submitted its policy roadmap in early 2024 ([State Department for Gender](https://www.gender.go.ke)).

## Affirmative Action Financing
- **Women Enterprise Fund (WEF):** Oversaw expanded access to collateral-free *Tuinuke Loan* cycles via digital USSD (\`*222#\`) ([Women Enterprise Fund](https://www.wef.go.ke)).
- **National Government Affirmative Action Fund (NGAAF):** Supported grassroots value-addition equipment and grants targeting women, youth, and persons with disabilities ([NGAAF](https://www.ngaaf.go.ke)).
`;

function buildCaptionsMarkdown(): string {
  const lines = SECTOR_DOSSIERS.map(
    (s) =>
      `### \`${s.image.assetFilename}\`\n- **Sector Folder:** \`assets/${s.id}/\`\n- **Context:** ${s.image.caption}\n- **Source Credit:** Editorial Documentary Archive (2026)\n`,
  ).join('\n');

  return `# Asset Captions & Attribution Log

### \`kilifi-creek-coastal-horizon.jpg\`
- **Sector Folder:** \`assets/portraits/\`
- **Context:** Fig. 1 — Kilifi Creek and coastal crossing in Kilifi County, home county of Hon. Aisha Jumwa Katana.
- **Source Credit:** Editorial Documentary Archive (2026)

${lines}`;
}

function buildArticleTranscriptMarkdown(): string {
  return ARCHIVED_ARTICLES.map(
    (a) => `# ${a.headline}
- **Publication:** ${a.publication}
- **Date:** ${a.date}
- **Author:** ${a.author}
- **Sector:** \`${a.sector}\`
- **Source URL:** ${a.url}

${a.transcriptExcerpt}
`,
  ).join('\n---\n\n');
}

export const REPOSITORY_NODES: RepositoryNode[] = [
  {
    path: '/rules.md',
    label: 'rules.md',
    folder: 'Root Specification',
    description: 'Original repository rules, folder blueprint, and research precision guidelines.',
    content: rulesMd,
  },
  {
    path: '/profile_summary.md',
    label: 'profile_summary.md',
    folder: 'Root Biography',
    description: 'Core bio, family background, Mijikenda dowry return, academics, and quick-facts timeline.',
    content: profileSummaryMd,
  },
  {
    path: '/public_service/public_service.md',
    label: 'public_service.md',
    folder: 'public_service/',
    description: 'Cabinet tenure, Huduma/GHRIS/MSWG reforms, and 2019–2026 legal & governance timeline.',
    content: publicServiceMd,
  },
  {
    path: '/politics/politics.md',
    label: 'politics.md',
    folder: 'politics/',
    description: 'Party shifts (KANU, ODM, UDA), IEBC vote tallies, PSC/committees, PPDT ruling & 2026 realignment.',
    content: politicsMd,
  },
  {
    path: '/academics/academics.md',
    label: 'academics.md',
    folder: 'academics/',
    description: 'Educational background, secondary completion, JKUAT diplomas, ILU degree, and LLB coursework.',
    content: ACADEMICS_MD,
  },
  {
    path: '/philanthropy_advocacy/philanthropy.md',
    label: 'philanthropy.md',
    folder: 'philanthropy_advocacy/',
    description: 'Malindi NG-CDF initiatives, WEF Tuinuke Loans, NGAAF grants, and girl-child advocacy.',
    content: philanthropyMd,
  },
  {
    path: '/philanthropy_advocacy/women_empowerment.md',
    label: 'women_empowerment.md',
    folder: 'philanthropy_advocacy/',
    description: 'Advocacy for the constitutional two-thirds gender principle, WEF, and NGAAF inclusion.',
    content: WOMEN_EMPOWERMENT_MD,
  },
  {
    path: '/public_service/articles/transcripts.md',
    label: 'articles/transcripts.md',
    folder: 'articles/ (Archived Sources)',
    description: 'Clean Markdown source transcripts formatted with headline, date, author, and source URL.',
    content: buildArticleTranscriptMarkdown(),
  },
  {
    path: '/assets/captions.md',
    label: 'captions.md',
    folder: 'assets/',
    description: 'Descriptive lowercase hyphenated asset filenames with context, date, and attribution.',
    content: buildCaptionsMarkdown(),
  },
];
