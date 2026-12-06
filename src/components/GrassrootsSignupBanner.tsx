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

const DARK_EDITORIAL_INPUT_CLASS =
  'mt-1 min-h-[48px] w-full border-0 border-b border-white/25 bg-transparent rounded-none px-0 py-2.5 text-[16px] text-white placeholder:text-white/40 focus:border-[#D99B26] focus:outline-none transition-colors duration-200';

export function GrassrootsSignupBanner({
  sectionId = 'grassroots-network',
  eyebrow = 'Kilifi 2027 Grassroots Network',
  heading = 'Sign up to receive the latest updates from Hon. Aisha Jumwa',
  description = 'Join community coordinators, women’s chamas, and youth leaders across all seven Kilifi sub-counties for town hall notices and regional updates.',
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
      className="bg-[#161618] py-16 text-[#FAF9F6] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-10 bg-[#D99B26]" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D99B26]">
                  {eyebrow}
                </p>
              </div>
              <h2 className="mt-4 font-serif text-[clamp(1.75rem,3.6vw,2.5rem)] font-bold leading-[1.15] text-white text-balance">
                {heading}
              </h2>
              <p className="mt-4 max-w-md text-[17px] leading-[1.65] text-[#FAF9F6]/75">
                {description}
              </p>
            </div>

            <div className="lg:col-span-7">
              {signupSuccess ? (
                <div className="border-y border-white/20 py-8">
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#D99B26]" />
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-white">
                        Asante, {firstName}. You are part of the movement.
                      </h3>
                      <p className="mt-2 text-[17px] leading-[1.65] text-[#FAF9F6]/80">
                        Your registration for{' '}
                        <span className="font-semibold text-[#D99B26]">{ward}</span> has been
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
                        className="mt-5 inline-flex min-h-[48px] items-center text-xs font-semibold uppercase tracking-[0.14em] text-[#D99B26] underline underline-offset-4"
                      >
                        Add Another Supporter
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleJoinSubmit} noValidate className="space-y-7">
                  <div className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={`${sectionId}-first-name`}
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/70"
                      >
                        First Name
                      </label>
                      <input
                        id={`${sectionId}-first-name`}
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Kadzo"
                        className={DARK_EDITORIAL_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`${sectionId}-last-name`}
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/70"
                      >
                        Last Name
                      </label>
                      <input
                        id={`${sectionId}-last-name`}
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Charo"
                        className={DARK_EDITORIAL_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`${sectionId}-contact`}
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/70"
                      >
                        Email / Phone
                      </label>
                      <input
                        id={`${sectionId}-contact`}
                        type="text"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="+254 7XX XXX XXX or email"
                        className={DARK_EDITORIAL_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`${sectionId}-ward`}
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/70"
                      >
                        Kilifi Ward
                      </label>
                      <select
                        id={`${sectionId}-ward`}
                        value={ward}
                        onChange={(e) => setWard(e.target.value)}
                        className={DARK_EDITORIAL_INPUT_CLASS}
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
                  </div>

                  {signupError && (
                    <p className="text-sm font-medium text-[#D99B26]" role="alert">
                      {signupError}
                    </p>
                  )}

                  <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs text-[#FAF9F6]/60">
                      Open to residents and friends of Kilifi County.
                    </span>
                    <button
                      type="submit"
                      className="min-h-[48px] w-full bg-[#5C1319] px-8 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-200 hover:bg-[#D99B26] hover:text-[#161618] sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26]"
                    >
                      Join 2027 Movement
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
