export type SocialPlatformId = 'x' | 'facebook' | 'instagram' | 'tiktok';

export interface SocialLinkItem {
  id: SocialPlatformId;
  platform: string;
  label: string;
  handle: string;
  url: string;
  ariaLabel: string;
  target: '_blank';
  rel: 'noopener noreferrer';
  brandSurfaceClass: string;
}

export const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  {
    id: 'x',
    platform: 'X (Twitter)',
    label: 'X (Twitter)',
    handle: '@HonJumwa',
    url: 'https://x.com/HonJumwa',
    ariaLabel: 'Follow Hon. Aisha Jumwa on X (Twitter) (@HonJumwa)',
    target: '_blank',
    rel: 'noopener noreferrer',
    brandSurfaceClass: 'bg-[#000000] text-white border border-white/25',
  },
  {
    id: 'facebook',
    platform: 'Facebook',
    label: 'Facebook',
    handle: '@HonAishaJumwaK',
    url: 'https://www.facebook.com/HonAishaJumwaK',
    ariaLabel: 'Follow Hon. Aisha Jumwa on Facebook (@HonAishaJumwaK)',
    target: '_blank',
    rel: 'noopener noreferrer',
    brandSurfaceClass: 'bg-[#1877F2] text-white border border-[#1877F2]',
  },
  {
    id: 'instagram',
    platform: 'Instagram',
    label: 'Instagram',
    handle: '@aisha_jumwa',
    url: 'https://www.instagram.com/aisha_jumwa/',
    ariaLabel: 'Follow Hon. Aisha Jumwa on Instagram (@aisha_jumwa)',
    target: '_blank',
    rel: 'noopener noreferrer',
    brandSurfaceClass:
      'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white border border-transparent',
  },
  {
    id: 'tiktok',
    platform: 'TikTok',
    label: 'TikTok',
    handle: '@aisha_gvn.kilifi_2027',
    url: 'https://www.tiktok.com/@aisha_gvn.kilifi_2027',
    ariaLabel: 'Follow Hon. Aisha Jumwa on TikTok (@aisha_gvn.kilifi_2027)',
    target: '_blank',
    rel: 'noopener noreferrer',
    brandSurfaceClass: 'bg-[#010101] text-white border border-white/25',
  },
] as const;
