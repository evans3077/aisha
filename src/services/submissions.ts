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
  fieldErrors?: Record<string, string>;
  normalizedContact?: string;
}

const STORAGE_KEY = 'aisha_jumwa_platform_submissions_v1';

export function isValidFullName(input: string): boolean {
  const trimmed = input.trim();
  if (trimmed.length < 2) return false;
  const letters = trimmed.match(/\p{L}/gu);
  return Boolean(letters && letters.length >= 2);
}

export function isValidContact(input: string): boolean {
  const trimmed = input.trim();
  if (!trimmed) return false;
  if (trimmed.includes('@')) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
  }
  const compact = trimmed.replace(/[\s\-().]/g, '');
  if (!/^(\+?\d{9,15})$/.test(compact)) return false;
  const digitsOnly = compact.replace(/^\+/, '');
  if (/^(\d)\1+$/.test(digitsOnly)) return false;
  return true;
}

function generateReferenceCode(prefix: string): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${rand}`;
}

export function formatSubmissionReceiptText(params: {
  title: string;
  referenceCode: string;
  fullName: string;
  ward: string;
  category: string;
}): string {
  return [
    params.title,
    `Reference: ${params.referenceCode}`,
    `Name: ${params.fullName.trim()}`,
    `Sub-County / Ward: ${params.ward}`,
    `Track: ${params.category}`,
    `Logged: ${new Date().toLocaleDateString('en-KE', { dateStyle: 'medium' })}`,
  ].join('\n');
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

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutId =
    typeof window !== 'undefined' && controller
      ? window.setTimeout(() => controller.abort(), 8000)
      : undefined;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller?.signal,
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
  } finally {
    if (timeoutId !== undefined && typeof window !== 'undefined') {
      window.clearTimeout(timeoutId);
    }
  }
}

export async function submitJoinMovement(
  payload: JoinMovementPayload
): Promise<SubmissionResult> {
  const fieldErrors: Record<string, string> = {};
  if (!isValidFullName(payload.fullName)) {
    fieldErrors.fullName = 'Please enter your full name (at least 2 letters).';
  }
  if (!isValidContact(payload.contact)) {
    fieldErrors.contact =
      'Enter a valid Kenyan mobile number (e.g. 07XX XXX XXX) or email address.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      referenceCode: '',
      syncedToWebhook: false,
      error: fieldErrors.fullName ?? fieldErrors.contact,
      fieldErrors,
    };
  }

  const normalizedPayload = {
    ...payload,
    fullName: payload.fullName.trim(),
    contact: payload.contact.trim(),
  };

  const referenceCode = generateReferenceCode('AJM');
  saveLocally('join_movement', referenceCode, normalizedPayload);
  const syncedToWebhook = await dispatchToWebhook(
    'join_movement',
    referenceCode,
    normalizedPayload
  );
  trackConversionEvent('join_movement_submitted', {
    ward: normalizedPayload.ward,
    interest: normalizedPayload.interest,
    syncedToWebhook,
  });

  return {
    ok: true,
    referenceCode,
    syncedToWebhook,
    normalizedContact: normalizedPayload.contact,
  };
}

export async function submitWardPriority(
  payload: WardPriorityPayload
): Promise<SubmissionResult> {
  const fieldErrors: Record<string, string> = {};

  if (!payload.proposal.trim() || payload.proposal.trim().length < 10) {
    fieldErrors.proposal =
      'Please describe the road, school, water, or enterprise priority (at least 10 characters).';
  }
  if (payload.contact && payload.contact.trim() && !isValidContact(payload.contact)) {
    fieldErrors.contact =
      'Please provide a valid phone number or email address, or leave contact blank.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      referenceCode: '',
      syncedToWebhook: false,
      error: fieldErrors.proposal ?? fieldErrors.contact,
      fieldErrors,
    };
  }

  const normalizedPayload = {
    ...payload,
    proposal: payload.proposal.trim(),
    contact: payload.contact?.trim() ?? '',
  };

  const referenceCode = generateReferenceCode('KLF-PRI');
  saveLocally('ward_priority', referenceCode, normalizedPayload);
  const syncedToWebhook = await dispatchToWebhook(
    'ward_priority',
    referenceCode,
    normalizedPayload
  );
  trackConversionEvent('ward_priority_submitted', {
    ward: normalizedPayload.ward,
    pillar: normalizedPayload.pillar,
    syncedToWebhook,
  });

  return { ok: true, referenceCode, syncedToWebhook };
}

export async function submitTownHallRsvp(
  payload: TownHallRsvpPayload
): Promise<SubmissionResult> {
  const fieldErrors: Record<string, string> = {};

  if (!isValidFullName(payload.fullName)) {
    fieldErrors.fullName = 'Please enter your full name to reserve a town hall seat.';
  }
  if (!isValidContact(payload.phone)) {
    fieldErrors.phone =
      'Please enter a valid mobile or WhatsApp number for SMS seat confirmation.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      referenceCode: '',
      syncedToWebhook: false,
      error: fieldErrors.fullName ?? fieldErrors.phone,
      fieldErrors,
    };
  }

  const normalizedPayload = {
    ...payload,
    fullName: payload.fullName.trim(),
    phone: payload.phone.trim(),
    ward: payload.ward.trim(),
  };

  const prefix = `KLF-${normalizedPayload.subCounty.slice(0, 3).toUpperCase()}`;
  const referenceCode = generateReferenceCode(prefix);
  saveLocally('town_hall_rsvp', referenceCode, normalizedPayload);
  const syncedToWebhook = await dispatchToWebhook(
    'town_hall_rsvp',
    referenceCode,
    normalizedPayload
  );
  trackConversionEvent('town_hall_rsvp_confirmed', {
    eventId: normalizedPayload.eventId,
    subCounty: normalizedPayload.subCounty,
    attendees: normalizedPayload.attendees,
    syncedToWebhook,
  });

  return { ok: true, referenceCode, syncedToWebhook };
}

export async function submitSupporterPledge(
  payload: SupporterPledgePayload
): Promise<SubmissionResult> {
  const fieldErrors: Record<string, string> = {};

  if (!isValidFullName(payload.fullName)) {
    fieldErrors.fullName = 'Please enter your full name.';
  }
  if (!isValidContact(payload.contact)) {
    fieldErrors.contact =
      'Please enter a valid mobile number or email so the constituent desk can follow up.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      referenceCode: '',
      syncedToWebhook: false,
      error: fieldErrors.fullName ?? fieldErrors.contact,
      fieldErrors,
    };
  }

  const normalizedPayload = {
    ...payload,
    fullName: payload.fullName.trim(),
    contact: payload.contact.trim(),
    note: payload.note?.trim() ?? '',
  };

  const referenceCode = generateReferenceCode('AJ-SUP');
  saveLocally('supporter_pledge', referenceCode, normalizedPayload);
  const syncedToWebhook = await dispatchToWebhook(
    'supporter_pledge',
    referenceCode,
    normalizedPayload
  );
  trackConversionEvent('supporter_pledge_submitted', {
    ward: normalizedPayload.ward,
    syncedToWebhook,
  });

  return { ok: true, referenceCode, syncedToWebhook };
}
