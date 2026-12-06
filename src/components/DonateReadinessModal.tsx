import { FormEvent, useEffect, useState } from 'react';
import { Check, CheckCircle2, Copy, HeartHandshake, MessageCircle, X } from 'lucide-react';
import { KILIFI_SUB_COUNTIES } from '../data/biographyData';
import {
  PLATFORM_INTEGRATIONS,
  buildWhatsAppCoordinatorUrl,
} from '../config/platformConfig';
import { submitSupporterPledge } from '../services/submissions';
import { copyTextToClipboard } from '../utils/clipboard';

interface DonateReadinessModalProps {
  open: boolean;
  onClose: () => void;
}

const INPUT_CLASS =
  'mt-1 min-h-[48px] w-full rounded-none border-0 border-b border-[#1A1A1A]/30 bg-transparent px-0 py-2.5 text-[16px] text-[#1A1A1A] placeholder:text-[#52525B]/85 transition-colors focus:border-[#5C1319] focus:outline-none';

export function DonateReadinessModal({ open, onClose }: DonateReadinessModalProps) {
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [ward, setWard] = useState(KILIFI_SUB_COUNTIES[0]);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<'paybill' | 'account' | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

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
    setSubmitting(true);
    setError('');

    const result = await submitSupporterPledge({
      fullName,
      contact,
      ward,
      note,
    });

    setSubmitting(false);
    if (!result.ok) {
      setError(result.error ?? 'Please check your details and try again.');
      return;
    }

    setReferenceCode(result.referenceCode);
  };

  const whatsappUrl = buildWhatsAppCoordinatorUrl(
    `Hello Kilifi 2027 Desk, I would like to support Hon. Aisha Jumwa's grassroots movement (${ward}).`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161618]/70 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Support the Kilifi 2027 Movement"
      onClick={onClose}
    >
      <div
        className="max-h-[90dvh] w-full max-w-xl overflow-y-auto border border-[#E4E0D8] bg-[#FAF9F6] p-5 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E4E0D8] pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
              Grassroots Resource Desk
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#1A1A1A]">
              Support the Kilifi 2027 Movement
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close support dialog"
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-[#E4E0D8] bg-[#F3EFEA] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {hasPaybill && (
          <div className="mt-6 bg-[#5C1319] p-5 text-white sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#EAB34B]">
              Official M-Pesa Contribution Channel
            </p>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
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
          <div className="mt-6 border-y border-[#E4E0D8] py-6">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-6 w-6 shrink-0 text-[#D99B26]"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                  Supporter Pledge Logged · Ref {referenceCode}
                </p>
                <h3 className="mt-1 font-serif text-xl font-bold text-[#1A1A1A]">
                  Asante, {fullName}. Thank you for standing with Kilifi.
                </h3>
                <p className="mt-2 text-[16px] leading-relaxed text-[#52525B]">
                  Your supporter commitment for{' '}
                  <span className="font-semibold text-[#5C1319]">{ward}</span> has been recorded for
                  our Malindi and Kilifi Town coordinating desks.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 border border-[#5C1319] bg-white px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] transition-colors hover:bg-[#5C1319] hover:text-white"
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
                    className="min-h-[48px] bg-[#5C1319] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#161618]"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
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
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]"
              >
                Full Name
              </label>
              <input
                id="supporter-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Samuel Katana"
                className={INPUT_CLASS}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="supporter-contact"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]"
                >
                  Phone or Email
                </label>
                <input
                  id="supporter-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="07XX XXX XXX or email"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="supporter-ward"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]"
                >
                  Kilifi Sub-County / Ward
                </label>
                <select
                  id="supporter-ward"
                  value={ward}
                  onChange={(e) => setWard(e.target.value)}
                  className={INPUT_CLASS}
                >
                  {KILIFI_SUB_COUNTIES.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="supporter-note"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]"
              >
                How Would You Like to Support? (Optional)
              </label>
              <textarea
                id="supporter-note"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Contribution pledge, ward transport/venue support, or chama mobilization..."
                className={INPUT_CLASS}
              />
            </div>

            {error && (
              <p className="text-sm font-medium text-[#7A1C24]" role="alert">
                {error}
              </p>
            )}

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#5C1319] underline underline-offset-4 hover:text-[#1A1A1A]"
              >
                <MessageCircle className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[48px] border border-[#E4E0D8] bg-[#F3EFEA] px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1A1A] transition-colors hover:border-[#1A1A1A]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-[48px] bg-[#5C1319] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#161618] disabled:opacity-60"
                >
                  {submitting ? 'Recording...' : 'Record Pledge'}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
