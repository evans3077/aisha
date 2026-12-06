import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { KILIFI_SUB_COUNTIES } from '../data/biographyData';
import { buildWhatsAppCoordinatorUrl } from '../config/platformConfig';
import {
  MOVEMENT_INTEREST_OPTIONS,
  MovementInterest,
  submitJoinMovement,
} from '../services/submissions';
import { Reveal } from './Reveal';

interface GrassrootsSignupBannerProps {
  sectionId?: string;
  heading?: string;
  eyebrow?: string;
  description?: string;
}

const DARK_INPUT_CLASS =
  'mt-1 min-h-[48px] w-full border-0 border-b border-white/30 bg-transparent rounded-none px-0 py-2.5 text-[16px] text-white placeholder:text-white/55 focus:border-[#D99B26] focus:outline-none transition-colors duration-200';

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
}: GrassrootsSignupBannerProps) {
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [ward, setWard] = useState(KILIFI_SUB_COUNTIES[0]);
  const [interest, setInterest] = useState<MovementInterest>('Volunteer');
  const [signupError, setSignupError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);

  const handleJoinSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSignupError('');

    const res = await submitJoinMovement({
      fullName,
      contact,
      ward,
      interest,
    });

    setSubmitting(false);
    if (!res.ok) {
      setSignupError(res.error ?? 'Please review your details and try again.');
      return;
    }

    setReferenceCode(res.referenceCode);
  };

  const coordinatorWhatsAppUrl = buildWhatsAppCoordinatorUrl(
    referenceCode
      ? `Habari! I just joined Hon. Aisha Jumwa's Kilifi 2027 Movement (${ward} · ${interest}, Ref: ${referenceCode}).`
      : `Habari Kilifi 2027 Desk, I want to connect with the ${ward} grassroots coordination team.`
  );

  return (
    <section
      id={sectionId}
      aria-label={heading}
      className="border-t border-white/10 bg-[#161618] py-14 text-[#FAF9F6] md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left Column: Value Proposition & WhatsApp Mobilization Path */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EAB34B]">
                  {eyebrow}
                </p>
              </div>

              <h2 className="mt-3 font-serif text-[clamp(1.75rem,3.6vw,2.5rem)] font-bold leading-[1.12] text-white text-balance">
                {heading}
              </h2>

              <p className="mt-4 text-[16px] leading-[1.65] text-[#FAF9F6]/85 sm:text-[17px]">
                {description}
              </p>

              <ul className="mt-6 space-y-3 border-t border-white/15 pt-5">
                {SIGNUP_BENEFITS.map((benefit, idx) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#FAF9F6]/85"
                  >
                    <span className="font-serif text-sm font-bold tabular-nums text-[#EAB34B]">
                      0{idx + 1}.
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <a
                  href={coordinatorWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2.5 border border-white/25 bg-white/5 px-5 text-xs font-semibold uppercase tracking-[0.13em] text-[#FAF9F6] transition-colors hover:border-[#D99B26] hover:text-[#EAB34B]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
                  <span>Coordinate via WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Column: High-Contrast Conversion Card */}
            <div className="lg:col-span-7">
              <div className="border border-white/15 bg-[#1F1F23] p-5 sm:p-8">
                {referenceCode ? (
                  <div className="py-3">
                    <div className="flex items-start gap-4">
                      <CheckCircle2
                        className="mt-0.5 h-7 w-7 shrink-0 text-[#D99B26]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#EAB34B]">
                          Confirmed · Member Ref {referenceCode}
                        </p>
                        <h3 className="mt-1.5 font-serif text-2xl font-bold text-white sm:text-3xl">
                          Asante, {fullName}. Karibu Mashinani.
                        </h3>
                        <p className="mt-2.5 text-[16px] leading-[1.65] text-[#FAF9F6]/85 sm:text-[17px]">
                          Your registration under{' '}
                          <span className="font-semibold text-[#EAB34B]">{interest}</span> for{' '}
                          <span className="font-semibold text-white">{ward}</span> is saved. You
                          will receive regional updates and upcoming baraza invitations.
                        </p>

                        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                          <a
                            href={coordinatorWhatsAppUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#D99B26] px-6 text-xs font-bold uppercase tracking-[0.14em] text-[#161618] transition-colors hover:bg-white"
                          >
                            <MessageCircle className="h-4 w-4" aria-hidden="true" />
                            <span>Share / Connect on WhatsApp</span>
                          </a>

                          <button
                            type="button"
                            onClick={() => {
                              setReferenceCode(null);
                              setFullName('');
                              setContact('');
                            }}
                            className="inline-flex min-h-[48px] items-center justify-center border border-white/25 px-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:border-[#D99B26] hover:text-[#EAB34B]"
                          >
                            Add Another Supporter
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleJoinSubmit} noValidate className="space-y-6">
                    <div className="border-b border-white/10 pb-3">
                      <p className="font-serif text-xl font-bold text-white">
                        Join in Under 30 Seconds
                      </p>
                      <p className="mt-1 text-xs text-[#FAF9F6]/70">
                        Open to Kilifi County residents, chamas, youth, and diaspora supporters.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor={`${sectionId}-full-name`}
                          className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/90"
                        >
                          Full Name
                        </label>
                        <input
                          id={`${sectionId}-full-name`}
                          type="text"
                          autoComplete="name"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Kadzo Charo"
                          className={DARK_INPUT_CLASS}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`${sectionId}-contact`}
                          className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/90"
                        >
                          Phone Number or Email
                        </label>
                        <input
                          id={`${sectionId}-contact`}
                          type="text"
                          autoComplete="tel"
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="07XX XXX XXX or email"
                          className={DARK_INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor={`${sectionId}-ward`}
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/90"
                      >
                        Kilifi Sub-County &amp; Ward
                      </label>
                      <select
                        id={`${sectionId}-ward`}
                        value={ward}
                        onChange={(e) => setWard(e.target.value)}
                        className={DARK_INPUT_CLASS}
                      >
                        {KILIFI_SUB_COUNTIES.map((option) => (
                          <option
                            key={option}
                            value={option}
                            className="bg-[#161618] text-white"
                          >
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Area of Interest Selector */}
                    <fieldset>
                      <legend className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/90">
                        Area of Interest
                      </legend>
                      <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                        {MOVEMENT_INTEREST_OPTIONS.map((opt) => {
                          const selected = interest === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => setInterest(opt.id)}
                              className={`min-h-[48px] border px-2.5 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26] ${
                                selected
                                  ? 'border-[#D99B26] bg-[#5C1319] text-white'
                                  : 'border-white/20 bg-[#161618] text-[#FAF9F6]/85 hover:border-white/50'
                              }`}
                            >
                              <span
                                className={`block text-xs font-semibold leading-tight ${
                                  selected ? 'text-[#EAB34B]' : 'text-white'
                                }`}
                              >
                                {opt.label}
                              </span>
                              <span className="mt-0.5 block text-[11px] leading-tight text-[#FAF9F6]/65">
                                {opt.hint}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    {signupError && (
                      <p className="text-sm font-medium text-[#EAB34B]" role="alert">
                        {signupError}
                      </p>
                    )}

                    <div className="flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <span className="text-xs text-[#FAF9F6]/70">
                        Your details are used strictly for Kilifi 2027 community coordination.
                      </span>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#D99B26] px-7 text-xs font-bold uppercase tracking-[0.15em] text-[#161618] transition-colors duration-200 hover:bg-white sm:w-auto disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26]"
                      >
                        <span>{submitting ? 'Joining...' : 'Join 2027 Movement'}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
