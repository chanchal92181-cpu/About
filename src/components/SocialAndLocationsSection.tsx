import { useState, type FormEvent } from 'react';
import {
  Building,
  CheckCircle2,
  Globe2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import {
  COMMUNITY_CHANNELS,
  OFFICE_LOCATIONS,
  SOCIAL_PLATFORMS,
} from '../data/aboutData';

function SocialBrandIcon({ id }: { id: string }) {
  switch (id) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 10.5V16.5M8 7.5V7.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M12 16.5V10.5M12 12.5C12 11.1 13.1 10.2 14.4 10.2C15.7 10.2 16.5 11.1 16.5 12.7V16.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.8" />
          <path d="M15 8.5H13.6C12.5 8.5 12 9.1 12 10.2V18.5M9.8 12.5H14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path d="M10.2 18.2L11.8 11.6M10.3 13.5C9.4 12.9 9 11.8 9.2 10.5C9.5 8.8 10.9 7.8 12.6 7.9C14.3 8 15.4 9.2 15.2 11C15 12.8 13.7 13.9 12.2 13.7C11.6 13.6 11.1 13.3 10.9 12.9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
  }
}

export function SocialAndLocationsSection() {
  const [notice, setNotice] = useState<string | null>(null);
  const [showNewsletter, setShowNewsletter] = useState(false);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [activeOfficeId, setActiveOfficeId] = useState<string>('delhi');

  const handleChannelClick = (name: string, configured: boolean) => {
    if (configured) return;
    setNotice(`${name} link is a configurable placeholder ready for your official URL.`);
  };

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      {/* SECTION 13 — STAY CONNECTED (COMPACT & MINIMAL) */}
      <section id="social" className="py-12 lg:py-14 bg-white border-b border-slate-200/70">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1 max-w-xl">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1264A3]">
                13 · Follow HospitalStore
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#092D55]">
                Stay Connected. Stay Informed.
              </h2>
              <p className="text-sm text-[#182B3A]/75">
                Follow HospitalStore. Stay Informed. Stay Connected.
              </p>
            </div>

            {/* Minimal Logo Strip for Social + Community */}
            <div className="flex flex-wrap items-center gap-3">
              {SOCIAL_PLATFORMS.map((platform) => (
                <a
                  key={platform.id}
                  href={platform.configured ? platform.url : '#social'}
                  onClick={(e) => {
                    if (!platform.configured) {
                      e.preventDefault();
                      handleChannelClick(platform.name, platform.configured);
                    }
                  }}
                  title={platform.name}
                  aria-label={platform.name}
                  className="w-11 h-11 rounded-xl bg-[#F5F8FB] border border-slate-200/90 hover:bg-[#092D55] hover:text-white hover:border-[#092D55] text-[#092D55] flex items-center justify-center transition-colors"
                >
                  <SocialBrandIcon id={platform.id} />
                </a>
              ))}

              <span className="h-6 w-px bg-slate-200 mx-1 hidden sm:inline-block" aria-hidden="true" />

              {COMMUNITY_CHANNELS.map((ch) => (
                <a
                  key={ch.id}
                  href={ch.configured ? ch.url : '#social'}
                  onClick={(e) => {
                    if (!ch.configured) {
                      e.preventDefault();
                      handleChannelClick(ch.name, ch.configured);
                    }
                  }}
                  title={ch.name}
                  aria-label={ch.name}
                  className="h-11 px-3.5 rounded-xl bg-[#EAF5FC] border border-[#1264A3]/20 hover:bg-[#092D55] hover:text-white text-[#092D55] inline-flex items-center gap-2 text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 text-[#20A99A]" aria-hidden="true" />
                  <span>{ch.name}</span>
                </a>
              ))}

              <button
                type="button"
                onClick={() => setShowNewsletter((prev) => !prev)}
                className="h-11 px-3.5 rounded-xl bg-[#F5F8FB] border border-slate-200/90 hover:border-[#1264A3] text-[#092D55] inline-flex items-center gap-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                aria-expanded={showNewsletter}
              >
                <Mail className="w-4 h-4 text-[#1264A3]" aria-hidden="true" />
                <span>Email Newsletter</span>
              </button>
            </div>
          </div>

          {showNewsletter && (
            <div className="rounded-xl bg-[#F5F8FB] border border-slate-200/90 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs sm:text-sm text-[#092D55] font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#20A99A]" />
                  <span>Subscribed to HospitalStore updates.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} noValidate className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full max-w-xl">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email for healthcare updates"
                    className="flex-1 min-w-0 px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg text-[#182B3A] focus:outline-2 focus:outline-[#1264A3]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#092D55] hover:bg-[#1264A3] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Subscribe
                  </button>
                  {emailError && <span className="text-xs text-red-700 font-medium">{emailError}</span>}
                </form>
              )}
            </div>
          )}

          {notice && (
            <div
              role="status"
              className="rounded-xl bg-[#F5F8FB] border border-[#1264A3]/20 px-4 py-2.5 flex items-center justify-between gap-4 text-xs text-[#092D55]"
            >
              <span>{notice}</span>
              <button
                type="button"
                onClick={() => setNotice(null)}
                className="font-semibold text-[#1264A3] hover:underline whitespace-nowrap cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 14 — WHERE WE WORK */}
      <section id="locations" className="py-20 lg:py-28 bg-[#F5F8FB] border-b border-slate-200/70">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1264A3]">
                14 · Where We Work
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[#092D55] leading-[1.15]">
                Rooted in India. Connected to Healthcare Providers Across the World.
              </h2>
            </div>
            <p className="lg:col-span-5 text-base text-[#182B3A]/75 leading-relaxed">
              Our offices connect hospitals, biomedical teams, manufacturers, and international partners across India, Dubai, and 82+ export destinations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-7 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between text-xs font-medium text-[#1264A3]">
                <span className="flex items-center gap-1.5 font-semibold">
                  <Globe2 className="w-4 h-4" aria-hidden="true" />
                  Regional Hubs & Global Export Network
                </span>
                <span className="font-mono text-[#182B3A]/60 tabular-nums">82+ Countries</span>
              </div>

              <svg
                viewBox="0 0 540 400"
                className="w-full h-auto block select-none"
                role="img"
                aria-label="Illustrated geographical network showing HospitalStore offices in Delhi, Noida, and Dubai connecting to healthcare providers across India and the world"
              >
                <defs>
                  <radialGradient id="hs-map-bg" cx="55%" cy="48%" r="50%">
                    <stop offset="0%" stopColor="#EAF5FC" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect x="0" y="0" width="540" height="400" fill="url(#hs-map-bg)" rx="12" />

                <path
                  d="M28 158 C56 142 94 148 118 172 C124 196 96 226 62 222 C36 218 22 186 28 158Z"
                  fill="#EAF5FC"
                  stroke="#1264A3"
                  strokeOpacity="0.22"
                  strokeWidth="1.2"
                />

                <path
                  d="M312 36 L348 54 L366 94 L406 116 L456 122 L470 148 L434 176 L418 214 L388 264 L354 328 L334 364 L314 330 L292 268 L266 214 L234 188 L244 152 L272 122 L286 78 Z"
                  fill="#EAF5FC"
                  stroke="#1264A3"
                  strokeOpacity="0.45"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />

                <path d="M320 120 L278 164 M320 120 L398 156 M320 120 L316 254 M320 120 L346 312" stroke="#1264A3" strokeOpacity="0.28" strokeWidth="1.4" strokeDasharray="4 4" />
                {[
                  [278, 164],
                  [398, 156],
                  [316, 254],
                  [346, 312],
                ].map(([cx, cy], idx) => (
                  <circle key={idx} cx={cx} cy={cy} r="4" fill="#20A99A" />
                ))}

                <path
                  d="M320 120 Q 204 102 88 182"
                  fill="none"
                  stroke="#20B9C9"
                  strokeWidth="2.2"
                  className="hs-dash-flow"
                />
                <path
                  d="M88 182 Q 46 110 24 68"
                  fill="none"
                  stroke="#1264A3"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  className="hs-dash-flow"
                />

                <g
                  transform="translate(88, 182)"
                  onClick={() => setActiveOfficeId('dubai')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Select Dubai office"
                >
                  <circle cx="0" cy="0" r={activeOfficeId === 'dubai' ? 16 : 12} fill="#20B9C9" fillOpacity="0.22" />
                  <circle cx="0" cy="0" r="6.5" fill={activeOfficeId === 'dubai' ? '#092D55' : '#20B9C9'} stroke="#FFFFFF" strokeWidth="1.8" />
                  <text x="0" y="26" textAnchor="middle" fill="#092D55" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                    Dubai
                  </text>
                </g>

                <g
                  transform="translate(314, 118)"
                  onClick={() => setActiveOfficeId('delhi')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Select Delhi office"
                >
                  <circle cx="0" cy="0" r="18" fill="none" stroke="#20B9C9" strokeOpacity="0.45" strokeWidth="1.4" className="hs-node-ring" />
                  <circle cx="0" cy="0" r="7.5" fill={activeOfficeId === 'delhi' ? '#092D55' : '#1264A3'} stroke="#FFFFFF" strokeWidth="2" />
                  <text x="-38" y="-12" textAnchor="middle" fill="#092D55" fontSize="11.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
                    Delhi
                  </text>
                </g>

                <g
                  transform="translate(334, 128)"
                  onClick={() => setActiveOfficeId('noida')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Select Noida office"
                >
                  <circle cx="0" cy="0" r="7" fill={activeOfficeId === 'noida' ? '#20B9C9' : '#20A99A'} stroke="#FFFFFF" strokeWidth="1.8" />
                  <text x="34" y="16" textAnchor="middle" fill="#092D55" fontSize="11.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
                    Noida
                  </text>
                </g>
              </svg>

              <p className="text-xs text-[#182B3A]/65 border-t border-slate-100 pt-3">
                Select a location marker or office panel to inspect address details.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-4">
              {OFFICE_LOCATIONS.map((office) => {
                const isSelected = activeOfficeId === office.id;
                return (
                  <div
                    key={office.id}
                    onClick={() => setActiveOfficeId(office.id)}
                    className={`rounded-2xl border p-6 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-white border-[#1264A3] shadow-xs'
                        : 'bg-white/75 border-slate-200/90 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-[#20B9C9]" aria-hidden="true" />
                          <h3 className="font-display text-lg font-bold text-[#092D55]">{office.city}</h3>
                        </div>
                        <p className="text-xs font-semibold text-[#1264A3]">{office.entity}</p>
                      </div>
                      {office.phone && (
                        <a
                          href={`tel:${office.phone}`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#092D55] hover:text-[#1264A3] tabular-nums whitespace-nowrap"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#20A99A]" aria-hidden="true" />
                          <span>{office.phone}</span>
                        </a>
                      )}
                    </div>

                    <div className="space-y-2.5 text-sm text-[#182B3A]/85 leading-relaxed">
                      {office.addresses.map((addr, idx) => (
                        <p key={addr}>
                          {office.addresses.length > 1 && (
                            <span className="font-mono text-xs font-semibold text-[#1264A3] mr-2">
                              Address {idx + 1}:
                            </span>
                          )}
                          {addr}
                        </p>
                      ))}
                    </div>

                    {office.addressFlag && (
                      <p className="mt-3 pt-3 border-t border-slate-100 text-xs text-[#182B3A]/65 leading-relaxed">
                        Note: {office.addressFlag}
                      </p>
                    )}

                    {office.hasPhotoPlaceholder && (
                      <div className="mt-4 rounded-xl border border-dashed border-[#1264A3]/35 bg-[#EAF5FC]/55 p-4 flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-white border border-[#1264A3]/20 flex items-center justify-center shrink-0">
                          <Building className="w-5 h-5 text-[#1264A3]" aria-hidden="true" />
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-xs font-semibold text-[#092D55]">
                            Dubai Office Photograph Slot
                          </p>
                          <p className="text-xs text-[#182B3A]/65">
                            Reserved for actual Dubai office photograph when supplied.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
