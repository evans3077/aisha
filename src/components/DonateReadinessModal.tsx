import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  HeartHandshake,
  MessageCircle,
  X,
} from 'lucide-react';
import { KILIFI_SUB_COUNTIES } from '../data/biographyData';
import {
  PLATFORM_INTEGRATIONS,
  buildWhatsAppCoordinatorUrl,
} from '../config/platformConfig';
import { submitSupporterPledge } from '../services/submissions';
import { copyTextToClipboard } from '../utils/clipboard';
import { ModalPortal } from './ModalPortal';

interface DonateReadinessModalProps {
  open: boolean;
  onClose: () => void;
}

const BOXED_INPUT_CLASS =
  'mt-1.5 min-h-[48px] w-full rounded-sm border border-[#CFC8BC] bg-white px-3.5 py-2.5 text-[16px] text-[#1A1A1A] placeholder:text-[#71717A] transition-colors focus:border-[#5C1319] focus:outline-none focus:ring-2 focus:ring-[#5C1319]/15';

export function DonateReadinessModal({ open, onClose }: DonateReadinessModalProps) {
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [ward, setWard] = useState(KILIFI_SUB_COUNTIES[0]);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<'paybill' | 'account' | null>(null);

  const hasPaybill = Boolean(PLATFORM_INTEGRATIONS.mpesaPaybill);

  const handleCopy = async (field: 'paybill' | 'account', value: string) => {
    const ok = await copyTextToClipboard(value);
    if (ok) {
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2400);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError('');
    setFieldErrors({});

    const result = await submitSupporterPledge({
      fullName,
      contact,
      ward,
      note,
    });

    setSubmitting(false);
    if (!result.ok) {
      setFieldErrors(result.fieldErrors ?? {});
      setError(result.error ?? 'Please check your details and try again.');
      return;
    }

    setReferenceCode(result.referenceCode);
  };

  const whatsappUrl = buildWhatsAppCoordinatorUrl(
    `Hello Kilifi 2027 Desk, I would like to support Hon. Aisha Jumwa's grassroots movement (${ward}).`
  );

  return (
    <ModalPortal
      open={open}
      onClose={onClose}
      ariaLabel="Support the Kilifi 2027 Movement"
    >
      <div
        className="flex max-h-[88dvh] w-full max-w-xl flex-col overflow-hidden border border-[#E4E0D8] bg-[#FAF9F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Pinned Modal Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#E4E0D8] bg-[#FAF9F6] px-5 py-4 sm:px-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
              Grassroots Resource Desk
            </p>
            <h2 className="mt-1 font-serif text-xl font-bold text-[#1A1A1A] sm:text-2xl">
              Support the Kilifi 2027 Movement
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close support dialog"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#E4E0D8] bg-[#F3EFEA] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7">
          {hasPaybill && (
            <div className="mb-5 bg-[#5C1319] p-5 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#EAB34B]">
                Official M-Pesa Contribution Channel
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="border border-white/15 bg-[#460D12] p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/75">
                    Lipa na M-Pesa Paybill
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="font-mono text-xl font-bold tabular-nums text-[#EAB34B]">
                      {PLATFORM_INTEGRATIONS.mpesaPaybill}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy('paybill', PLATFORM_INTEGRATIONS.mpesaPaybill)
                      }
                      className="inline-flex min-h-[36px] items-center gap-1 border border-white/20 px-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white hover:border-[#D99B26]"
                    >
                      {copiedField === 'paybill' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="border border-white/15 bg-[#460D12] p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/75">
                    Account Reference
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="font-mono text-lg font-bold text-white">
                      {PLATFORM_INTEGRATIONS.mpesaAccount}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy('account', PLATFORM_INTEGRATIONS.mpesaAccount)
                      }
                      className="inline-flex min-h-[36px] items-center gap-1 border border-white/20 px-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white hover:border-[#D99B26]"
                    >
                      {copiedField === 'account' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#D99B26]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {referenceCode ? (
            <div className="border border-[#E4E0D8] bg-white p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-6 w-6 shrink-0 text-[#D99B26]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                    Supporter Pledge Logged · Ref {referenceCode}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-bold text-[#1A1A1A]">
                    Asante, {fullName}. Thank you for standing with Kilifi.
                  </h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-[#52525B]">
                    Your supporter commitment for{' '}
                    <span className="font-semibold text-[#5C1319]">{ward}</span> has been recorded.
                    A coordinator from our Malindi or Kilifi Town desk will follow up within{' '}
                    <span className="font-semibold text-[#1A1A1A]">24–48 hours</span>. Details are
                    used exclusively for Kilifi 2027 coordination.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <form
              id="donate-pledge-form"
              onSubmit={handleSubmit}
              noValidate
              className="space-y-4"
            >
              {!hasPaybill && (
                <div className="flex items-start gap-3 border border-[#E4E0D8] bg-[#F3EFEA] p-4">
                  <HeartHandshake
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#7A1C24]"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-[#52525B]">
                    Official M-Pesa Paybill and campaign contribution channels are coordinated directly
                    through the Kilifi County &amp; Malindi Liaison Desks. Leave your details below to
                    pledge support, host a ward baraza, or volunteer logistical backing.
                  </p>
                </div>
              )}

              <div>
                <label
                  htmlFor="supporter-name"
                  className="block text-xs font-bold uppercase tracking-[0.11em] text-[#1A1A1A]"
                >
                  Full Name
                </label>
                <input
                  id="supporter-name"
                  type="text"
                  aria-invalid={Boolean(fieldErrors.fullName)}
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (fieldErrors.fullName) {
                      setFieldErrors((prev) => ({ ...prev, fullName: '' }));
                    }
                    if (error) setError('');
                  }}
                  placeholder="e.g. Samuel Katana"
                  className={`${BOXED_INPUT_CLASS} ${
                    fieldErrors.fullName
                      ? 'border-[#7A1C24] focus:border-[#7A1C24] focus:ring-[#7A1C24]/20'
                      : ''
                  }`}
                />
                {fieldErrors.fullName && (
                  <p className="mt-1 text-xs font-medium text-[#7A1C24]">{fieldErrors.fullName}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="supporter-contact"
                    className="block text-xs font-bold uppercase tracking-[0.11em] text-[#1A1A1A]"
                  >
                    Phone or Email
                  </label>
                  <input
                    id="supporter-contact"
                    type="text"
                    aria-invalid={Boolean(fieldErrors.contact)}
                    value={contact}
                    onChange={(e) => {
                      setContact(e.target.value);
                      if (fieldErrors.contact) {
                        setFieldErrors((prev) => ({ ...prev, contact: '' }));
                      }
                      if (error) setError('');
                    }}
                    placeholder="07XX XXX XXX or email"
                    className={`${BOXED_INPUT_CLASS} ${
                      fieldErrors.contact
                        ? 'border-[#7A1C24] focus:border-[#7A1C24] focus:ring-[#7A1C24]/20'
                        : ''
                    }`}
                  />
                  {fieldErrors.contact && (
                    <p className="mt-1 text-xs font-medium text-[#7A1C24]">{fieldErrors.contact}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="supporter-ward"
                    className="block text-xs font-bold uppercase tracking-[0.11em] text-[#1A1A1A]"
                  >
                    Kilifi Sub-County / Ward
                  </label>
                  <div className="relative mt-1.5">
                    <select
                      id="supporter-ward"
                      value={ward}
                      onChange={(e) => setWard(e.target.value)}
                      className="min-h-[48px] w-full appearance-none rounded-sm border border-[#CFC8BC] bg-white py-2.5 pl-3.5 pr-10 text-[16px] text-[#1A1A1A] transition-colors focus:border-[#5C1319] focus:outline-none focus:ring-2 focus:ring-[#5C1319]/15"
                    >
                      {KILIFI_SUB_COUNTIES.map((w) => (
                        <option key={w} value={w}>
                          {w}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C1319]"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="supporter-note"
                  className="block text-xs font-bold uppercase tracking-[0.11em] text-[#1A1A1A]"
                >
                  How Would You Like to Support? (Optional)
                </label>
                <textarea
                  id="supporter-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Contribution pledge, ward transport/venue support, or chama mobilization..."
                  className="mt-1.5 w-full rounded-sm border border-[#CFC8BC] bg-white px-3.5 py-2.5 text-[16px] text-[#1A1A1A] placeholder:text-[#71717A] transition-colors focus:border-[#5C1319] focus:outline-none focus:ring-2 focus:ring-[#5C1319]/15"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-sm border border-[#7A1C24]/30 bg-[#FEF2F2] px-3.5 py-2.5 text-sm font-medium text-[#7A1C24]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <p className="text-xs leading-relaxed text-[#52525B]">
                Handled confidentially by the Kilifi &amp; Malindi Liaison Desks for coordination within 24–48 hours. Never shared with third parties.
              </p>
            </form>
          )}
        </div>

        {/* Pinned Action Footer */}
        <div className="flex shrink-0 flex-col gap-3 border-t border-[#E4E0D8] bg-[#F3EFEA] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          {referenceCode ? (
            <>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#5C1319] bg-white px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] transition-colors hover:bg-[#5C1319] hover:text-white"
              >
                <MessageCircle className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                <span>Connect via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setReferenceCode(null);
                  setFullName('');
                  setContact('');
                  setNote('');
                  onClose();
                }}
                className="min-h-[48px] bg-[#5C1319] px-6 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#161618]"
              >
                Done
              </button>
            </>
          ) : (
            <>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] underline underline-offset-4 hover:text-[#1A1A1A] sm:justify-start"
              >
                <MessageCircle className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>

              <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[48px] border border-[#D8D2C7] bg-white px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1A1A] transition-colors hover:border-[#1A1A1A]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="donate-pledge-form"
                  disabled={submitting}
                  className="min-h-[48px] bg-[#5C1319] px-6 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#161618] disabled:opacity-60 whitespace-nowrap"
                >
                  {submitting ? 'Recording...' : 'Record Pledge'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </ModalPortal>
  );
}
