import rulesMd from '../../rules.md?raw';
import profileSummaryMd from '../../profile_summary.md?raw';
import publicServiceMd from '../../public_service/public_service.md?raw';
import politicsMd from '../../politics/politics.md?raw';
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
    description: 'Repository rules, folder blueprint, and research precision guidelines.',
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
    path: '/public_service/articles/2025-01-22-residents-welcome-aisha-jumwa-kenya-roads-board-appointment.md',
    label: '2025-01-22-residents-welcome-krb.md',
    folder: 'public_service/articles/',
    description: 'Kenya News Agency article on Kilifi reception to KRB Chair appointment (22 Jan 2025).',
    content: art2025KrbMd,
  },
  {
    path: '/politics/politics.md',
    label: 'politics.md',
    folder: 'politics/',
    description: 'Party shifts (KANU, ODM, UDA, Wiper), IEBC tallies, PSC/committees & 2026 realignments.',
    content: politicsMd,
  },
  {
    path: '/politics/articles/2026-07-30-former-cs-aisha-jumwa-quits-uda-eyes-kilifi-governor.md',
    label: '2026-07-30-quits-uda.md',
    folder: 'politics/articles/',
    description: 'Citizen Digital report on Jumwa quitting UDA at Kakuyuni (30 Jul 2026).',
    content: art2026QuitUdaMd,
  },
  {
    path: '/politics/articles/2026-08-14-kalonzo-names-aisha-jumwa-wiper-deputy-party-leader.md',
    label: '2026-08-14-wiper-deputy-leader.md',
    folder: 'politics/articles/',
    description: 'Citizen Digital report on Kalonzo proposing Jumwa as Wiper Deputy Party Leader (14 Aug 2026).',
    content: art2026WiperMd,
  },
  {
    path: '/politics/articles/2026-11-12-aisha-jumwa-dumps-wiper-rejoins-ruto-uda.md',
    label: '2026-11-12-rejoins-ruto-uda.md',
    folder: 'politics/articles/',
    description: 'Citizen Digital report on Jumwa rejoining UDA at State House Mombasa (12 Nov 2026).',
    content: art2026RejoinUdaMd,
  },
  {
    path: '/politics/articles/2026-11-13-from-grassroots-councillor-to-cabinet-secretary-realignments-2027.md',
    label: '2026-11-13-people-daily-profile.md',
    folder: 'politics/articles/',
    description: 'People Daily political trajectory and 2027 realignments profile (13 Nov 2026).',
    content: art2026PeopleDailyMd,
  },
  {
    path: '/philanthropy_advocacy/philanthropy.md',
    label: 'philanthropy.md',
    folder: 'philanthropy_advocacy/',
    description: 'Malindi NG-CDF initiatives, WEF Tuinuke Loans, NGAAF grants, IGAD & girl-child advocacy.',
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
