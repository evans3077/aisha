import { FormEvent, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { KILIFI_SUB_COUNTIES } from '../data/biographyData';
import { Reveal } from './Reveal';

interface GrassrootsSignupBannerProps {
  sectionId?: string;
  heading?: string;
  eyebrow?: string;
  description?: string;
}

const EDITORIAL_INPUT_CLASS =
  'mt-1 w-full border-0 border-b-2 border-[#E4E0D8] bg-transparent rounded-none px-0.5 py-3 text-sm text-[#1A1A1A] placeholder:text-[#52525B]/55 focus:border-[#7A1C24] focus:outline-none transition-colors duration-300';

export function GrassrootsSignupBanner({
  sectionId = 'grassroots-network',
  eyebrow = 'Kilifi 2027 Grassroots Network',
  heading = 'Stand With Hon. Aisha Jumwa',
  description = 'Join community coordinators, women’s chamas, and youth leaders across all seven Kilifi sub-counties. Receive town hall alerts, bursary notices, and regional development updates first.',
}: GrassrootsSignupBannerProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [contact, setContact] = useState('');
  const [ward, setWard] = useState(KILIFI_SUB_COUNTIES[0]);
  const [signupError, setSignupError] = useState('');
  const [signupSuccess, setSignupSuccess] = useState(false);

  const handleJoinSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !contact.trim()) {
      setSignupError('Please enter your first name, last name, and email or phone number.');
      return;
    }
    setSignupError('');
    setSignupSuccess(true);
  };

  return (
    <section
      id={sectionId}
      aria-label={heading}
      className="border-t border-[#E4E0D8] bg-[#F3EFEA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="rounded-[24px] border border-[#E4E0D8] bg-white p-8 shadow-sm sm:p-12 lg:p-14">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                  {eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-[#1A1A1A] text-balance sm:text-4xl">
                  {heading}
                </h2>
                <p className="mt-4 text-[16px] leading-[1.7] text-[#52525B]">{description}</p>
              </div>

              <div className="lg:col-span-7">
                {signupSuccess ? (
                  <div className="rounded-[18px] border border-[#E4E0D8] bg-[#FAF9F6] p-7">
                    <div className="flex items-start gap-3.5">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#7A1C24]" />
                      <div>
                        <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">
                          Asante, {firstName}. You are part of the movement.
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                          Your registration for{' '}
                          <span className="font-semibold text-[#1A1A1A]">{ward}</span> has been
                          recorded for upcoming Kilifi County forums and grassroots dispatches.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setSignupSuccess(false);
                            setFirstName('');
                            setLastName('');
                            setContact('');
                          }}
                          className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24] underline underline-offset-4"
                        >
                          Add Another Supporter
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleJoinSubmit} noValidate className="space-y-6">
                    <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor={`${sectionId}-first-name`}
                          className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52525B]"
                        >
                          First Name
                        </label>
                        <input
                          id={`${sectionId}-first-name`}
                          type="text"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="e.g. Kadzo"
                          className={EDITORIAL_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`${sectionId}-last-name`}
                          className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52525B]"
                        >
                          Last Name
                        </label>
                        <input
                          id={`${sectionId}-last-name`}
                          type="text"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="e.g. Charo"
                          className={EDITORIAL_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`${sectionId}-contact`}
                          className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52525B]"
                        >
                          Email or Phone Number
                        </label>
                        <input
                          id={`${sectionId}-contact`}
                          type="text"
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="e.g. +254 7XX XXX XXX or email"
                          className={EDITORIAL_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`${sectionId}-ward`}
                          className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52525B]"
                        >
                          Kilifi Sub-County / Ward
                        </label>
                        <select
                          id={`${sectionId}-ward`}
                          value={ward}
                          onChange={(e) => setWard(e.target.value)}
                          className={EDITORIAL_INPUT_CLASS}
                        >
                          {KILIFI_SUB_COUNTIES.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {signupError && (
                      <p className="text-xs font-medium text-[#7A1C24]" role="alert">
                        {signupError}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <span className="text-xs text-[#52525B]">
                        Open to residents and friends of Kilifi County.
                      </span>
                      <button
                        type="submit"
                        className="rounded-full bg-[#7A1C24] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#5E141B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C24]"
                      >
                        JOIN THE MOVEMENT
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
