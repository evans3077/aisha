import { PLATFORM_INTEGRATIONS, trackConversionEvent } from '../config/platformConfig';

export type MovementInterest =
  | 'Volunteer'
  | 'Women & Chama'
  | 'Youth Empowerment'
  | 'Community Mobilizer'
  | 'General Updates';

export const MOVEMENT_INTEREST_OPTIONS: {
  id: MovementInterest;
  label: string;
  hint: string;
}[] = [
  { id: 'Volunteer', label: 'Volunteer', hint: 'Ward outreach & barazas' },
  { id: 'Women & Chama', label: 'Women & Chama', hint: 'Tuinuke *222# & cooperatives' },
  { id: 'Youth Empowerment', label: 'Youth', hint: 'TVET, sports & enterprise' },
  { id: 'Community Mobilizer', label: 'Mobilizer', hint: 'Sub-county coordination' },
  { id: 'General Updates', label: 'General Updates', hint: 'Dispatches & town halls' },
];

export interface JoinMovementPayload {
  fullName: string;
  contact: string;
  ward: string;
  interest: MovementInterest;
}

export interface WardPriorityPayload {
  ward: string;
  pillar: string;
  proposal: string;
  contact?: string;
}

export interface TownHallRsvpPayload {
  eventId: string;
  eventTitle: string;
  subCounty: string;
  fullName: string;
  phone: string;
  ward: string;
  attendees: string;
}

export interface SupporterPledgePayload {
  fullName: string;
  contact: string;
  ward: string;
  note?: string;
}

export interface SubmissionResult {
  ok: boolean;
  referenceCode: string;
  syncedToWebhook: boolean;
  error?: string;
}

const STORAGE_KEY = 'aisha_jumwa_platform_submissions_v1';

export function isValidContact(input: string): boolean {
  const trimmed = input.trim();
  if (!trimmed) return false;
  if (trimmed.includes('@')) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  }
  const digits = trimmed.replace(/[\s\-().]/g, '');
  return /^(\+?\d{9,15})$/.test(digits);
}

function generateReferenceCode(prefix: string): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${rand}`;
}

function saveLocally(type: string, referenceCode: string, data: unknown): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const existing: Array<Record<string, unknown>> = raw ? JSON.parse(raw) : [];
    const next = [
      {
        type,
        referenceCode,
        submittedAt: new Date().toISOString(),
        data,
      },
      ...existing,
    ].slice(0, 50);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or private browsing errors cleanly
  }
}

async function dispatchToWebhook(
  type: string,
  referenceCode: string,
  data: unknown
): Promise<boolean> {
  const url = PLATFORM_INTEGRATIONS.formWebhookUrl;
  if (!url) return false;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: 'aisha-jumwa-official-platform',
        type,
        referenceCode,
        submittedAt: new Date().toISOString(),
        payload: data,
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

export async function submitJoinMovement(
  payload: JoinMovementPayload
): Promise<SubmissionResult> {
  if (!payload.fullName.trim()) {
    return {
      ok: false,
      referenceCode: '',
      syncedToWebhook: false,
      error: 'Please enter your full name so your ward coordinator knows who is joining.',
    };
  }
  if (!isValidContact(payload.contact)) {
    return {
      ok: false,
      referenceCode: '',
      syncedToWebhook: false,
      error: 'Please enter a valid Kenyan phone number (e.g. 07XX XXX XXX) or email address.',
    };
  }

  const referenceCode = generateReferenceCode('AJM');
  saveLocally('join_movement', referenceCode, payload);
  const syncedToWebhook = await dispatchToWebhook('join_movement', referenceCode, payload);
  trackConversionEvent('join_movement_submitted', {
    ward: payload.ward,
    interest: payload.interest,
    syncedToWebhook,
  });

  return { ok: true, referenceCode, syncedToWebhook };
}

export async function submitWardPriority(
  payload: WardPriorityPayload
): Promise<SubmissionResult> {
  if (!payload.proposal.trim() || payload.proposal.trim().length < 10) {
    return {
      ok: false,
      referenceCode: '',
      syncedToWebhook: false,
      error: 'Please add a short description of the road, school, water, or enterprise priority in your ward.',
    };
  }
  if (payload.contact && payload.contact.trim() && !isValidContact(payload.contact)) {
    return {
      ok: false,
      referenceCode: '',
      syncedToWebhook: false,
      error: 'Please provide a valid phone number or email address, or leave contact blank.',
    };
  }

  const referenceCode = generateReferenceCode('KLF-PRI');
  saveLocally('ward_priority', referenceCode, payload);
  const syncedToWebhook = await dispatchToWebhook('ward_priority', referenceCode, payload);
  trackConversionEvent('ward_priority_submitted', {
    ward: payload.ward,
    pillar: payload.pillar,
    syncedToWebhook,
  });

  return { ok: true, referenceCode, syncedToWebhook };
}

export async function submitTownHallRsvp(
  payload: TownHallRsvpPayload
): Promise<SubmissionResult> {
  if (!payload.fullName.trim()) {
    return {
      ok: false,
      referenceCode: '',
      syncedToWebhook: false,
      error: 'Please enter your full name to reserve a town hall seat.',
    };
  }
  if (!isValidContact(payload.phone)) {
    return {
      ok: false,
      referenceCode: '',
      syncedToWebhook: false,
      error: 'Please enter a valid mobile or WhatsApp number for SMS seat confirmation.',
    };
  }

  const prefix = `KLF-${payload.subCounty.slice(0, 3).toUpperCase()}`;
  const referenceCode = generateReferenceCode(prefix);
  saveLocally('town_hall_rsvp', referenceCode, payload);
  const syncedToWebhook = await dispatchToWebhook('town_hall_rsvp', referenceCode, payload);
  trackConversionEvent('town_hall_rsvp_confirmed', {
    eventId: payload.eventId,
    subCounty: payload.subCounty,
    attendees: payload.attendees,
    syncedToWebhook,
  });

  return { ok: true, referenceCode, syncedToWebhook };
}

export async function submitSupporterPledge(
  payload: SupporterPledgePayload
): Promise<SubmissionResult> {
  if (!payload.fullName.trim()) {
    return {
      ok: false,
      referenceCode: '',
      syncedToWebhook: false,
      error: 'Please enter your full name.',
    };
  }
  if (!isValidContact(payload.contact)) {
    return {
      ok: false,
      referenceCode: '',
      syncedToWebhook: false,
      error: 'Please enter a valid mobile number or email so the finance/constituent desk can follow up.',
    };
  }

  const referenceCode = generateReferenceCode('AJ-SUP');
  saveLocally('supporter_pledge', referenceCode, payload);
  const syncedToWebhook = await dispatchToWebhook('supporter_pledge', referenceCode, payload);
  trackConversionEvent('supporter_pledge_submitted', {
    ward: payload.ward,
    syncedToWebhook,
  });

  return { ok: true, referenceCode, syncedToWebhook };
}
