import rulesMd from '../../rules.md?raw';
import profileSummaryMd from '../../profile_summary.md?raw';
import publicServiceMd from '../../public_service/public_service.md?raw';
import politicsMd from '../../politics/politics.md?raw';
import academicsMd from '../../academics/academics.md?raw';
import philanthropyMd from '../../philanthropy_advocacy/philanthropy.md?raw';

import art2023IgadMd from '../../philanthropy_advocacy/articles/2023-11-30-govt-reiterates-commitment-women-empowerment-igad.md?raw';
import art2025KrbMd from '../../public_service/articles/2025-01-22-residents-welcome-aisha-jumwa-kenya-roads-board-appointment.md?raw';
import art2026QuitUdaMd from '../../politics/articles/2026-07-30-former-cs-aisha-jumwa-quits-uda-eyes-kilifi-governor.md?raw';
import art2026WiperMd from '../../politics/articles/2026-08-14-kalonzo-names-aisha-jumwa-wiper-deputy-party-leader.md?raw';
import art2026RejoinUdaMd from '../../politics/articles/2026-11-12-aisha-jumwa-dumps-wiper-rejoins-ruto-uda.md?raw';
import art2026PeopleDailyMd from '../../politics/articles/2026-11-13-from-grassroots-councillor-to-cabinet-secretary-realignments-2027.md?raw';

import capPortraitsMd from '../../assets/portraits/captions.md?raw';
import capPublicServiceMd from '../../assets/public_service/captions.md?raw';
import capPoliticsMd from '../../assets/politics/captions.md?raw';
import capAcademicsMd from '../../assets/academics/captions.md?raw';
import capPhilanthropyMd from '../../assets/philanthropy_advocacy/captions.md?raw';

export interface RepositoryNode {
  path: string;
  label: string;
  folder: string;
  description: string;
  content: string;
}

export const REPOSITORY_NODES: RepositoryNode[] = [
  {
    path: '/rules.md',
    label: 'rules.md',
    folder: 'Root Specification',
    description: 'Repository rules, folder blueprint, and archival guidelines.',
    content: rulesMd,
  },
  {
    path: '/profile_summary.md',
    label: 'profile_summary.md',
    folder: 'Root Biography',
    description: 'Official biography, Takaungu roots, resilience story, and leadership milestones.',
    content: profileSummaryMd,
  },
  {
    path: '/public_service/public_service.md',
    label: 'public_service.md',
    folder: 'public_service/',
    description: 'Cabinet service (2022–2024), 100-day Huduma reforms, GHRIS modernization & MSWG leadership.',
    content: publicServiceMd,
  },
  {
    path: '/public_service/articles/2025-01-22-residents-welcome-aisha-jumwa-kenya-roads-board-appointment.md',
    label: '2025-01-22-residents-welcome-krb.md',
    folder: 'public_service/articles/',
    description: 'Archival KNA report on Kilifi road priorities (Jan 2025 gazettement later nullified May 2026).',
    content: art2025KrbMd,
  },
  {
    path: '/politics/politics.md',
    label: 'politics.md',
    folder: 'politics/',
    description: 'Historic electoral mandates, PSC leadership, Hansard advocacy & 2026 coastal unity.',
    content: politicsMd,
  },
  {
    path: '/politics/articles/2026-07-30-former-cs-aisha-jumwa-quits-uda-eyes-kilifi-governor.md',
    label: '2026-07-30-kakuyuni-2027-vision.md',
    folder: 'politics/articles/',
    description: 'Citizen Digital brief on Kakuyuni address affirming 2027 Kilifi vision (30 Jul 2026).',
    content: art2026QuitUdaMd,
  },
  {
    path: '/politics/articles/2026-08-14-kalonzo-names-aisha-jumwa-wiper-deputy-party-leader.md',
    label: '2026-08-14-coastal-consultations.md',
    folder: 'politics/articles/',
    description: 'Citizen Digital report recognizing Jumwa’s coastal leadership stature (14 Aug 2026).',
    content: art2026WiperMd,
  },
  {
    path: '/politics/articles/2026-11-12-aisha-jumwa-dumps-wiper-rejoins-ruto-uda.md',
    label: '2026-11-12-state-house-mombasa-unity.md',
    folder: 'politics/articles/',
    description: 'Citizen Digital report on State House Mombasa reunion with President Ruto (12 Nov 2026).',
    content: art2026RejoinUdaMd,
  },
  {
    path: '/politics/articles/2026-11-13-from-grassroots-councillor-to-cabinet-secretary-realignments-2027.md',
    label: '2026-11-13-people-daily-profile.md',
    folder: 'politics/articles/',
    description: 'People Daily profile on coastal leadership from 1997 councillor to Cabinet (13 Nov 2026).',
    content: art2026PeopleDailyMd,
  },
  {
    path: '/academics/academics.md',
    label: 'academics.md',
    folder: 'academics/',
    description: 'Educational resilience, Ganze Secondary completion, JKUAT diplomas & ILU degree.',
    content: academicsMd,
  },
  {
    path: '/philanthropy_advocacy/philanthropy.md',
    label: 'philanthropy.md',
    folder: 'philanthropy_advocacy/',
    description: 'Malindi NG-CDF bursaries & labs, WEF Tuinuke Loans, NGAAF & IGAD leadership.',
    content: philanthropyMd,
  },
  {
    path: '/philanthropy_advocacy/articles/2023-11-30-govt-reiterates-commitment-women-empowerment-igad.md',
    label: '2023-11-30-igad-women-empowerment.md',
    folder: 'philanthropy_advocacy/articles/',
    description: 'Kenya News Agency report on IGAD Women, Peace & Security Action Plan (30 Nov 2023).',
    content: art2023IgadMd,
  },
  {
    path: '/assets/portraits/captions.md',
    label: 'portraits/captions.md',
    folder: 'assets/portraits/',
    description: 'Official ministerial portrait caption and source attribution.',
    content: capPortraitsMd,
  },
  {
    path: '/assets/public_service/captions.md',
    label: 'public_service/captions.md',
    folder: 'assets/public_service/',
    description: 'Parliamentary vetting and administration briefing photo captions.',
    content: capPublicServiceMd,
  },
  {
    path: '/assets/politics/captions.md',
    label: 'politics/captions.md',
    folder: 'assets/politics/',
    description: 'UDA, Wiper, and grassroots rally photo captions.',
    content: capPoliticsMd,
  },
  {
    path: '/assets/academics/captions.md',
    label: 'academics/captions.md',
    folder: 'assets/academics/',
    description: 'Kilifi coastal community forum photo caption.',
    content: capAcademicsMd,
  },
  {
    path: '/assets/philanthropy_advocacy/captions.md',
    label: 'philanthropy_advocacy/captions.md',
    folder: 'assets/philanthropy_advocacy/',
    description: 'IGAD ministerial meeting and national podium photo captions.',
    content: capPhilanthropyMd,
  },
];
