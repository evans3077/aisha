import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { KILIFI_SUB_COUNTIES } from '../data/biographyData';
import { PLATFORM_INTEGRATIONS, buildWhatsAppCoordinatorUrl } from '../config/platformConfig';
import {
  MOVEMENT_INTEREST_OPTIONS,
  MovementInterest,
  formatSubmissionReceiptText,
  submitJoinMovement,
} from '../services/submissions';
import { copyTextToClipboard } from '../utils/clipboard';
import { Reveal } from './Reveal';

interface GrassrootsSignupBannerProps {
  sectionId?: string;
  heading?: string;
  eyebrow?: string;
  description?: string;
  surface?: 'alabaster' | 'sand';
}

const INPUT_BASE_CLASS =
  'mt-1.5 min-h-[48px] w-full rounded-sm border bg-[#FAF9F6] px-3.5 py-2.5 text-[16px] text-[#1A1A1A] placeholder:text-[#71717A] transition-colors duration-150 focus:bg-white focus:outline-none focus:ring-2';

const SIGNUP_BENEFITS = [
  'Receive SMS or email alerts ahead of ward town halls and Huduma Mashinani clinics.',
  'Connect directly with women’s chama, Tuinuke (*222#), and youth bursary desks.',
  'Stand with ward coordinators mobilizing across all 7 Kilifi sub-counties for 2027.',
];

export function GrassrootsSignupBanner({
  sectionId = 'grassroots-network',
  eyebrow = 'Kilifi 2027 Grassroots Movement',
  heading = 'Stand With Hon. Aisha Jumwa to Build a Stronger Kilifi',
  description = 'From Takaungu to Malindi, Magarini, Ganze, Kaloleni, and Rabai—add your name to join local coordinators, mama mboga chamas, and youth volunteers.',
  surface = 'alabaster',
}: GrassrootsSignupBannerProps) {
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [ward, setWard] = useState(KILIFI_SUB_COUNTIES[0]);
  const [interest, setInterest] = useState<MovementInterest>('Volunteer');
  const [signupError, setSignupError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);
  const [receiptCopied, setReceiptCopied] = useState(false);

  const handleJoinSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setSignupError('');
    setFieldErrors({});
    setReceiptCopied(false);

    const res = await submitJoinMovement({
      fullName,
      contact,
      ward,
      interest,
    });

    setSubmitting(false);
    if (!res.ok) {
      setFieldErrors(res.fieldErrors ?? {});
      setSignupError(res.error ?? 'Please review your details and try again.');
      return;
    }

    setReferenceCode(res.referenceCode);
  };

  const handleCopyReceipt = async () => {
    if (!referenceCode) return;
    const receipt = formatSubmissionReceiptText({
      title: 'Kilifi 2027 Grassroots Registration',
      referenceCode,
      fullName,
      ward,
      category: interest,
    });
    const ok = await copyTextToClipboard(receipt);
    if (ok) {
      setReceiptCopied(true);
      window.setTimeout(() => setReceiptCopied(false), 3000);
    }
  };

  const coordinatorWhatsAppUrl = buildWhatsAppCoordinatorUrl(
    referenceCode
      ? `Habari! I just joined Hon. Aisha Jumwa's Kilifi 2027 Movement (${ward} · ${interest}, Ref: ${referenceCode}).`
      : `Habari Kilifi 2027 Desk, I want to connect with the ${ward} grassroots coordination team.`
  );

  const emailSubject = encodeURIComponent(
    `Kilifi 2027 Grassroots Registration · ${ward} (Ref ${referenceCode ?? 'Draft'})`
  );
  const emailBody = encodeURIComponent(
    `Name: ${fullName.trim()}\nContact: ${contact.trim()}\nSub-County/Ward: ${ward}\nParticipation Track: ${interest}\nReference: ${referenceCode ?? 'Pending'}`
  );

  const sectionBgClass = surface === 'sand' ? 'bg-[#F3EFEA]' : 'bg-[#FAF9F6]';
  const nameInvalid = Boolean(fieldErrors.fullName);
  const contactInvalid = Boolean(fieldErrors.contact);

  return (
    <section
      id={sectionId}
      aria-label={heading}
      className={`scroll-mt-28 border-t border-[#E4E0D8] ${sectionBgClass} py-10 text-[#1A1A1A] md:py-16`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left Column: Value Proposition & Direct WhatsApp Coordination */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                  {eyebrow}
                </p>
              </div>

              <h2 className="mt-3 font-serif text-[clamp(1.75rem,3.6vw,2.5rem)] font-bold leading-[1.12] tracking-tight text-[#1A1A1A] text-balance">
                {heading}
              </h2>

              <p className="mt-4 text-[16px] leading-[1.65] text-[#3F3F46] sm:text-[17px]">
                {description}
              </p>

              <ul className="mt-6 divide-y divide-[#E4E0D8] border-y border-[#E4E0D8]">
                {SIGNUP_BENEFITS.map((benefit, idx) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3.5 py-3.5 text-[15px] leading-relaxed text-[#1A1A1A]"
                  >
                    <span className="font-serif text-sm font-bold tabular-nums text-[#7A1C24]">
                      0{idx + 1}.
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={coordinatorWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2.5 border border-[#5C1319]/35 bg-white px-5 text-xs font-semibold uppercase tracking-[0.13em] text-[#5C1319] transition-colors hover:border-[#5C1319] hover:bg-[#5C1319] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                  <span>Coordinate via WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Column: Bright, High-Contrast Editorial Form Card */}
            <div className="lg:col-span-7">
              <div className="border border-[#E4E0D8] border-t-[3px] border-t-[#5C1319] bg-white p-5 shadow-[0_14px_38px_-20px_rgba(26,26,26,0.16)] sm:p-8">
                {referenceCode ? (
                  <div className="py-2" aria-live="polite">
                    <div className="flex items-start gap-4">
                      <CheckCircle2
                        className="mt-0.5 h-7 w-7 shrink-0 text-[#5C1319]"
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                          Confirmed · Member Ref {referenceCode}
                        </p>
                        <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#1A1A1A] sm:text-3xl">
                          Asante, {fullName.trim()}. Karibu Mashinani.
                        </h3>
                        <p className="mt-2.5 text-[16px] leading-[1.65] text-[#3F3F46] sm:text-[17px]">
                          Your registration under{' '}
                          <span className="font-semibold text-[#5C1319]">{interest}</span> for{' '}
                          <span className="font-semibold text-[#1A1A1A]">{ward}</span> is recorded.
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[#3F3F46]">
                          <strong>What happens next:</strong> Your sub-county coordinator follows
                          up via SMS or WhatsApp within{' '}
                          <span className="font-semibold text-[#1A1A1A]">24–48 hours</span> with
                          local baraza schedules. Data is used strictly for Kilifi 2027 coordination
                          and is never shared with third parties.
                        </p>

                        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                          <a
                            href={coordinatorWhatsAppUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#5C1319] px-5 text-xs font-bold uppercase tracking-[0.13em] text-white transition-colors hover:bg-[#161618]"
                          >
                            <MessageCircle className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                            <span>Connect on WhatsApp</span>
                          </a>

                          <button
                            type="button"
                            onClick={handleCopyReceipt}
                            className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#5C1319]/40 bg-[#FAF9F6] px-5 text-xs font-semibold uppercase tracking-[0.13em] text-[#5C1319] transition-colors hover:border-[#5C1319] hover:bg-white"
                          >
                            {receiptCopied ? (
                              <>
                                <Check className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                                <span>Receipt Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-4 w-4" aria-hidden="true" />
                                <span>Copy Receipt</span>
                              </>
                            )}
                          </button>

                          {PLATFORM_INTEGRATIONS.pressEmail && (
                            <a
                              href={`mailto:${PLATFORM_INTEGRATIONS.pressEmail}?subject=${emailSubject}&body=${emailBody}`}
                              className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#E4E0D8] bg-white px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319]"
                            >
                              <Mail className="h-4 w-4 text-[#7A1C24]" aria-hidden="true" />
                              <span>Email Desk</span>
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() => {
                              setReferenceCode(null);
                              setFullName('');
                              setContact('');
                              setFieldErrors({});
                              setSignupError('');
                              setReceiptCopied(false);
                            }}
                            className="inline-flex min-h-[48px] items-center justify-center px-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#52525B] underline underline-offset-4 hover:text-[#1A1A1A]"
                          >
                            Add Another Supporter
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleJoinSubmit} noValidate className="space-y-5">
                    <div className="flex flex-col gap-1 border-b border-[#E4E0D8] pb-4 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <h3 className="font-serif text-xl font-bold text-[#1A1A1A] sm:text-2xl">
                          Join in Under 30 Seconds
                        </h3>
                        <p className="mt-1 text-sm text-[#52525B]">
                          Open to Kilifi County residents, chamas, youth, and diaspora supporters.
                        </p>
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24] whitespace-nowrap">
                        All 7 Sub-Counties
                      </span>
                    </div>

                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7A1C24]">
                      1. Your Contact Details &amp; Ward
                    </p>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                      <div>
                        <label
                          htmlFor={`${sectionId}-full-name`}
                          className="block text-xs font-bold uppercase tracking-[0.11em] text-[#1A1A1A]"
                        >
                          Full Name
                        </label>
                        <input
                          id={`${sectionId}-full-name`}
                          type="text"
                          autoComplete="name"
                          required
                          aria-invalid={nameInvalid}
                          aria-describedby={
                            nameInvalid ? `${sectionId}-full-name-error` : undefined
                          }
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            if (fieldErrors.fullName) {
                              setFieldErrors((prev) => ({ ...prev, fullName: '' }));
                            }
                            if (signupError) setSignupError('');
                          }}
                          placeholder="e.g. Kadzo Charo"
                          className={`${INPUT_BASE_CLASS} ${
                            nameInvalid
                              ? 'border-[#7A1C24] focus:border-[#7A1C24] focus:ring-[#7A1C24]/20'
                              : 'border-[#CFC8BC] focus:border-[#5C1319] focus:ring-[#5C1319]/15'
                          }`}
                        />
                        {fieldErrors.fullName && (
                          <p
                            id={`${sectionId}-full-name-error`}
                            className="mt-1.5 text-xs font-medium text-[#7A1C24]"
                          >
                            {fieldErrors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor={`${sectionId}-contact`}
                          className="block text-xs font-bold uppercase tracking-[0.11em] text-[#1A1A1A]"
                        >
                          Phone Number or Email
                        </label>
                        <input
                          id={`${sectionId}-contact`}
                          type="text"
                          autoComplete="tel"
                          required
                          aria-invalid={contactInvalid}
                          aria-describedby={
                            contactInvalid ? `${sectionId}-contact-error` : undefined
                          }
                          value={contact}
                          onChange={(e) => {
                            setContact(e.target.value);
                            if (fieldErrors.contact) {
                              setFieldErrors((prev) => ({ ...prev, contact: '' }));
                            }
                            if (signupError) setSignupError('');
                          }}
                          placeholder="07XX XXX XXX or email"
                          className={`${INPUT_BASE_CLASS} ${
                            contactInvalid
                              ? 'border-[#7A1C24] focus:border-[#7A1C24] focus:ring-[#7A1C24]/20'
                              : 'border-[#CFC8BC] focus:border-[#5C1319] focus:ring-[#5C1319]/15'
                          }`}
                        />
                        {fieldErrors.contact && (
                          <p
                            id={`${sectionId}-contact-error`}
                            className="mt-1.5 text-xs font-medium text-[#7A1C24]"
                          >
                            {fieldErrors.contact}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor={`${sectionId}-ward`}
                        className="block text-xs font-bold uppercase tracking-[0.11em] text-[#1A1A1A]"
                      >
                        Kilifi Sub-County &amp; Ward
                      </label>
                      <div className="relative mt-1.5">
                        <select
                          id={`${sectionId}-ward`}
                          value={ward}
                          onChange={(e) => setWard(e.target.value)}
                          className="min-h-[48px] w-full appearance-none rounded-sm border border-[#CFC8BC] bg-[#FAF9F6] py-2.5 pl-3.5 pr-10 text-[16px] text-[#1A1A1A] transition-colors duration-150 focus:border-[#5C1319] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5C1319]/15"
                        >
                          {KILIFI_SUB_COUNTIES.map((option) => (
                            <option key={option} value={option} className="bg-white text-[#1A1A1A]">
                              {option}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C1319]"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    {/* Area of Interest Selector */}
                    <fieldset className="border-t border-[#E4E0D8] pt-5">
                      <legend className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#7A1C24]">
                        2. Choose How You Want to Participate
                      </legend>
                      <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                        {MOVEMENT_INTEREST_OPTIONS.map((opt, idx) => {
                          const selected = interest === opt.id;
                          const isOddLastMobile =
                            idx === MOVEMENT_INTEREST_OPTIONS.length - 1 &&
                            MOVEMENT_INTEREST_OPTIONS.length % 2 === 1;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => setInterest(opt.id)}
                              className={`relative flex min-h-[58px] flex-col justify-center rounded-sm border px-3.5 py-2.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319] ${
                                isOddLastMobile ? 'col-span-2 sm:col-span-1' : ''
                              } ${
                                selected
                                  ? 'border-[#5C1319] bg-[#5C1319] text-white shadow-sm'
                                  : 'border-[#D8D2C7] bg-[#FAF9F6] text-[#1A1A1A] hover:border-[#5C1319]/60 hover:bg-white'
                              }`}
                            >
                              <span className="flex items-center justify-between gap-2">
                                <span
                                  className={`text-xs font-bold leading-tight ${
                                    selected ? 'text-[#EAB34B]' : 'text-[#1A1A1A]'
                                  }`}
                                >
                                  {opt.label}
                                </span>
                                {selected && (
                                  <Check
                                    className="h-3.5 w-3.5 shrink-0 text-[#EAB34B]"
                                    aria-hidden="true"
                                  />
                                )}
                              </span>
                              <span
                                className={`mt-1 block text-xs leading-tight ${
                                  selected ? 'text-[#FAF9F6]/90' : 'text-[#52525B]'
                                }`}
                              >
                                {opt.hint}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    {signupError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-sm border border-[#7A1C24]/30 bg-[#FEF2F2] px-4 py-3 text-sm font-medium text-[#7A1C24]"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{signupError}</span>
                      </div>
                    )}

                    <div className="flex flex-col gap-3 border-t border-[#E4E0D8] pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <span className="max-w-sm text-xs leading-relaxed text-[#52525B]">
                        Data is used strictly for Kilifi 2027 coordination &amp; baraza alerts (SMS/WhatsApp reply within 24–48 hrs) and is never shared.
                      </span>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#5C1319] px-7 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-[#161618] sm:w-auto whitespace-nowrap shrink-0 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319]"
                      >
                        <span>{submitting ? 'Submitting...' : 'Join 2027 Movement'}</span>
                        <ArrowRight className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
