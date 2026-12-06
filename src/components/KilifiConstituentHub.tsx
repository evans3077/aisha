import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  GraduationCap,
  MapPin,
  MessageSquarePlus,
  X,
} from 'lucide-react';
import {
  BURSARY_PROGRAM_GUIDE,
  KILIFI_SUB_COUNTIES,
  LIAISON_OFFICES,
  MEDIA_KIT_TEXT,
} from '../data/biographyData';

export function KilifiConstituentHub() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [contact, setContact] = useState('');
  const [ward, setWard] = useState(KILIFI_SUB_COUNTIES[0]);
  const [signupError, setSignupError] = useState('');
  const [signupSuccess, setSignupSuccess] = useState(false);

  const [bursaryModalOpen, setBursaryModalOpen] = useState(false);
  const [visionModalOpen, setVisionModalOpen] = useState(false);
  const [mediaKitDownloaded, setMediaKitDownloaded] = useState(false);

  const [visionFocus, setVisionFocus] = useState('Roads & Coastal Connectivity');
  const [visionWard, setVisionWard] = useState(KILIFI_SUB_COUNTIES[0]);
  const [visionNote, setVisionNote] = useState('');
  const [visionSubmitted, setVisionSubmitted] = useState(false);

  useEffect(() => {
    if (!bursaryModalOpen && !visionModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBursaryModalOpen(false);
        setVisionModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bursaryModalOpen, visionModalOpen]);

  const handleJoinSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !contact.trim()) {
      setSignupError('Please enter your first name, last name, and email or phone number.');
      return;
    }
    setSignupError('');
    setSignupSuccess(true);
  };

  const handleDownloadMediaKit = () => {
    const blob = new Blob([MEDIA_KIT_TEXT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'hon-aisha-jumwa-official-media-kit.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setMediaKitDownloaded(true);
    setTimeout(() => setMediaKitDownloaded(false), 3500);
  };

  const handleVisionSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!visionNote.trim()) return;
    setVisionSubmitted(true);
  };

  return (
    <>
      <section id="kilifi-hub" className="border-t border-[#E4E0D8] bg-[#FAF9F6] py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#E4E0D8] pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                Constituent Services &amp; Liaison
              </p>
              <h2 className="mt-2 font-serif text-[32px] font-bold leading-[1.18] tracking-tight text-[#1A1A1A] text-balance sm:text-[40px]">
                How We Serve Kilifi County
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-[#52525B]">
              Direct pathways to education bursaries, women’s enterprise programs, and local
              coordination desks across Malindi and Kilifi Town.
            </p>
          </div>

          {/* 3 Quick-Action Tiles */}
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            <button
              type="button"
              onClick={() => setBursaryModalOpen(true)}
              className="group flex flex-col justify-between rounded-[20px] border border-[#E4E0D8] bg-white p-8 text-left shadow-xs transition-all duration-150 hover:border-[#7A1C24] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C24]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]">
                    Education &amp; Capital
                  </span>
                  <GraduationCap className="h-5 w-5 text-[#7A1C24]" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-serif text-xl font-bold text-[#1A1A1A] group-hover:text-[#7A1C24]">
                  Bursary &amp; Empowerment Programs
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                  Review guidance on school bursaries, Tuinuke Loans (*222#), and chama grants.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24] underline decoration-[#D99B26] decoration-2 underline-offset-4">
                View Program Guide
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setVisionSubmitted(false);
                setVisionModalOpen(true);
              }}
              className="group flex flex-col justify-between rounded-[20px] border border-[#E4E0D8] bg-white p-8 text-left shadow-xs transition-all duration-150 hover:border-[#7A1C24] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C24]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]">
                    Community Listening
                  </span>
                  <MessageSquarePlus className="h-5 w-5 text-[#7A1C24]" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-serif text-xl font-bold text-[#1A1A1A] group-hover:text-[#7A1C24]">
                  Share Your Vision for Kilifi 2027
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                  Submit ward priorities on roads, water access, schools, and youth enterprises.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24] underline decoration-[#D99B26] decoration-2 underline-offset-4">
                Submit Ward Priority
              </span>
            </button>

            <button
              type="button"
              onClick={handleDownloadMediaKit}
              className="group flex flex-col justify-between rounded-[20px] border border-[#E4E0D8] bg-white p-8 text-left shadow-xs transition-all duration-150 hover:border-[#7A1C24] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1C24]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]">
                    Press &amp; Journalists
                  </span>
                  <Download className="h-5 w-5 text-[#7A1C24]" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-serif text-xl font-bold text-[#1A1A1A] group-hover:text-[#7A1C24]">
                  Download Press &amp; Media Kit
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                  Instant download of verified biographical facts, public service record, and
                  liaison contacts.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24] underline decoration-[#D99B26] decoration-2 underline-offset-4">
                {mediaKitDownloaded ? 'Media Kit Downloaded' : 'Download Kit (.TXT)'}
              </span>
            </button>
          </div>

          {/* Liaison Offices & Official Channels */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {LIAISON_OFFICES.map((office) => (
              <div
                key={office.name}
                className="flex flex-col justify-between rounded-[20px] border border-[#E4E0D8] bg-white p-8 lg:col-span-4"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Constituent Office</span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-bold text-[#1A1A1A]">
                    {office.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#52525B]">{office.region}</p>
                  <p className="mt-3 text-sm text-[#1A1A1A]">{office.address}</p>
                  <p className="mt-1 text-xs tabular-nums text-[#52525B]">{office.hours}</p>

                  <ul className="mt-5 space-y-2 border-t border-[#E4E0D8] pt-5 text-xs text-[#52525B]">
                    {office.services.map((srv) => (
                      <li key={srv}>• {srv}</li>
                    ))}
                  </ul>
                </div>

                <p className="mt-5 text-[11px] font-medium text-[#7A1C24]">{office.contactNote}</p>
              </div>
            ))}

            <div className="flex flex-col justify-between rounded-[20px] border border-[#E4E0D8] bg-white p-8 lg:col-span-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1C24]">
                  Official Channels
                </p>
                <h3 className="mt-3 font-serif text-xl font-bold text-[#1A1A1A]">
                  Follow @HonJumwa
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                  Stay up to date with coastal rallies, ministerial briefings, and grassroots forums
                  across verified public channels.
                </p>
              </div>

              <div className="mt-6 flex flex-col divide-y divide-[#E4E0D8] border-t border-[#E4E0D8]">
                {[
                  { label: 'X (Twitter) · @HonJumwa', href: 'https://x.com/search?q=Aisha%20Jumwa' },
                  {
                    label: 'Facebook · Hon. Aisha Jumwa',
                    href: 'https://www.facebook.com/search/top?q=Aisha%20Jumwa',
                  },
                  {
                    label: 'YouTube · Speeches & Briefings',
                    href: 'https://www.youtube.com/results?search_query=Hon+Aisha+Jumwa',
                  },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-3.5 text-sm font-medium text-[#1A1A1A] transition-colors hover:text-[#7A1C24]"
                  >
                    <span>{social.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#52525B]" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prominent Grassroots Conversion Banner Before Footer */}
      <section
        id="stay-connected"
        aria-label="Stand With Hon. Aisha Jumwa"
        className="border-t border-[#E4E0D8] bg-[#F3EFEA] py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="rounded-[24px] border border-[#E4E0D8] bg-white p-8 shadow-sm sm:p-12 lg:p-14">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C24]">
                  Kilifi 2027 Grassroots Network
                </p>
                <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-[#1A1A1A] text-balance sm:text-4xl">
                  Stand With Hon. Aisha Jumwa
                </h2>
                <p className="mt-4 text-[16px] leading-[1.7] text-[#52525B]">
                  Join community coordinators, women’s chamas, and youth leaders across all seven
                  Kilifi sub-counties. Receive town hall alerts, bursary notices, and regional
                  development updates first.
                </p>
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
                  <form onSubmit={handleJoinSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="stay-first-name"
                          className="block text-xs font-semibold text-[#1A1A1A]"
                        >
                          First Name
                        </label>
                        <input
                          id="stay-first-name"
                          type="text"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="e.g. Kadzo"
                          className="mt-1.5 w-full rounded-[12px] border border-[#E4E0D8] bg-[#FAF9F6] px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#52525B]/60 focus:border-[#7A1C24] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="stay-last-name"
                          className="block text-xs font-semibold text-[#1A1A1A]"
                        >
                          Last Name
                        </label>
                        <input
                          id="stay-last-name"
                          type="text"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="e.g. Charo"
                          className="mt-1.5 w-full rounded-[12px] border border-[#E4E0D8] bg-[#FAF9F6] px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#52525B]/60 focus:border-[#7A1C24] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="stay-contact"
                          className="block text-xs font-semibold text-[#1A1A1A]"
                        >
                          Email or Phone Number
                        </label>
                        <input
                          id="stay-contact"
                          type="text"
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="e.g. +254 7XX XXX XXX or email"
                          className="mt-1.5 w-full rounded-[12px] border border-[#E4E0D8] bg-[#FAF9F6] px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#52525B]/60 focus:border-[#7A1C24] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="stay-ward"
                          className="block text-xs font-semibold text-[#1A1A1A]"
                        >
                          Kilifi Sub-County / Ward
                        </label>
                        <select
                          id="stay-ward"
                          value={ward}
                          onChange={(e) => setWard(e.target.value)}
                          className="mt-1.5 w-full rounded-[12px] border border-[#E4E0D8] bg-[#FAF9F6] px-4 py-3 text-sm text-[#1A1A1A] focus:border-[#7A1C24] focus:bg-white focus:outline-none"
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
        </div>
      </section>

      {/* Bursary & Empowerment Modal */}
      {bursaryModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#161618]/60 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Kilifi Bursary and Empowerment Programs Guide"
          onClick={() => setBursaryModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[20px] border border-[#E4E0D8] bg-[#FAF9F6] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E4E0D8] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                  Constituent Resource Desk
                </p>
                <h3 className="mt-1 font-serif text-2xl font-bold text-[#1A1A1A]">
                  Bursary &amp; Empowerment Programs
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setBursaryModalOpen(false)}
                aria-label="Close program guide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E4E0D8] bg-white text-[#1A1A1A] hover:border-[#7A1C24] hover:text-[#7A1C24]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              {BURSARY_PROGRAM_GUIDE.map((item) => (
                <div
                  key={item.program}
                  className="rounded-[14px] border border-[#E4E0D8] bg-white p-5"
                >
                  <h4 className="font-serif text-lg font-bold text-[#1A1A1A]">{item.program}</h4>
                  <p className="mt-2 text-sm text-[#52525B]">
                    <span className="font-semibold text-[#1A1A1A]">Eligibility:</span>{' '}
                    {item.eligibility}
                  </p>
                  <p className="mt-1.5 text-sm text-[#52525B]">
                    <span className="font-semibold text-[#7A1C24]">How to Access:</span>{' '}
                    {item.howToAccess}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Share Your Vision 2027 Modal */}
      {visionModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#161618]/60 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Share Your Vision for Kilifi 2027"
          onClick={() => setVisionModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[20px] border border-[#E4E0D8] bg-[#FAF9F6] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E4E0D8] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
                  Kilifi 2027 Listening Desk
                </p>
                <h3 className="mt-1 font-serif text-2xl font-bold text-[#1A1A1A]">
                  Share Your Vision for Kilifi
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setVisionModalOpen(false)}
                aria-label="Close vision submission form"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E4E0D8] bg-white text-[#1A1A1A] hover:border-[#7A1C24] hover:text-[#7A1C24]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {visionSubmitted ? (
              <div className="mt-6 rounded-[14px] border border-[#E4E0D8] bg-white p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#7A1C24]" />
                  <div>
                    <h4 className="font-serif text-xl font-bold text-[#1A1A1A]">
                      Priority Recorded for {visionWard}
                    </h4>
                    <p className="mt-2 text-sm text-[#52525B]">
                      Thank you for contributing under{' '}
                      <span className="font-semibold text-[#1A1A1A]">{visionFocus}</span>. Your
                      input helps shape ward consultations across Kilifi County.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setVisionModalOpen(false);
                        setVisionNote('');
                        setVisionSubmitted(false);
                      }}
                      className="mt-5 rounded-full bg-[#7A1C24] px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white"
                    >
                      Done
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleVisionSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="vision-ward"
                    className="block text-xs font-semibold text-[#1A1A1A]"
                  >
                    Your Sub-County / Ward
                  </label>
                  <select
                    id="vision-ward"
                    value={visionWard}
                    onChange={(e) => setVisionWard(e.target.value)}
                    className="mt-1.5 w-full rounded-[10px] border border-[#E4E0D8] bg-white px-4 py-2.5 text-sm text-[#1A1A1A] focus:border-[#7A1C24] focus:outline-none"
                  >
                    {KILIFI_SUB_COUNTIES.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="vision-focus"
                    className="block text-xs font-semibold text-[#1A1A1A]"
                  >
                    Key Priority Pillar
                  </label>
                  <select
                    id="vision-focus"
                    value={visionFocus}
                    onChange={(e) => setVisionFocus(e.target.value)}
                    className="mt-1.5 w-full rounded-[10px] border border-[#E4E0D8] bg-white px-4 py-2.5 text-sm text-[#1A1A1A] focus:border-[#7A1C24] focus:outline-none"
                  >
                    <option>Roads &amp; Coastal Connectivity</option>
                    <option>Schools, Science Labs &amp; Bursaries</option>
                    <option>Clean Water &amp; Rural Electrification</option>
                    <option>Women’s Chamas &amp; Youth Enterprise</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="vision-note"
                    className="block text-xs font-semibold text-[#1A1A1A]"
                  >
                    Specific Community Need or Proposal
                  </label>
                  <textarea
                    id="vision-note"
                    rows={4}
                    required
                    value={visionNote}
                    onChange={(e) => setVisionNote(e.target.value)}
                    placeholder="Describe a road, school facility, water point, or empowerment priority in your ward..."
                    className="mt-1.5 w-full rounded-[10px] border border-[#E4E0D8] bg-white px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#52525B]/60 focus:border-[#7A1C24] focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setVisionModalOpen(false)}
                    className="rounded-full border border-[#E4E0D8] bg-white px-5 py-2.5 text-xs font-semibold text-[#1A1A1A]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-[#7A1C24] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#5E141B]"
                  >
                    Submit Vision
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
