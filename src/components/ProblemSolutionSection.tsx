import { TRADITIONAL_REALITY_ITEMS, ECOSYSTEM_REALITY_ITEMS } from '../data/aboutData';

export function ProblemSolutionSection() {
  return (
    <section id="problem" className="py-20 lg:py-28 bg-white border-b border-slate-200/70">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#4651A7]">
              02 · The Problem We Set Out to Solve
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[#092D55] leading-[1.15]">
              One Hospital. Hundreds of Requirements. Too Many Moving Parts.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#182B3A]/80 leading-relaxed max-w-[46ch] lg:ml-auto">
              HospitalStore was built around a simple idea: What if hospitals could access more of what they need through one connected ecosystem?
            </p>
          </div>
        </div>

        {/* Side-by-Side Comparison Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT: The Traditional Reality — Crimson (#D73A3A) Fragmentation Cues */}
          <div className="lg:col-span-6 rounded-2xl border p-6 sm:p-8 flex flex-col justify-between bg-[#FDF8F8] border-[#D73A3A]/20">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-[#D73A3A]/15 pb-4">
                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#D73A3A]">Before</p>
                  <h3 className="font-display text-xl font-bold text-[#182B3A]">The Traditional Reality</h3>
                </div>
                <span className="text-xs font-mono font-semibold text-[#D73A3A] tabular-nums">Fragmented</span>
              </div>

              <div className="bg-white rounded-xl border border-[#D73A3A]/15 p-4">
                <svg viewBox="0 0 460 175" className="w-full h-auto block" role="img" aria-label="Disconnected silos representing multiple vendors, disconnected procurement, complex specs, and fragmented coordination">
                  <path d="M96 52 L175 78 M192 92 L265 44 M210 112 L345 112 M115 126 L185 108" stroke="#D73A3A" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="4 6" />
                  <circle cx="145" cy="68" r="7.5" fill="#FEF2F2" stroke="#D73A3A" strokeWidth="1.3" />
                  <path d="M142 65L148 71M148 65L142 71" stroke="#D73A3A" strokeWidth="1.4" strokeLinecap="round" />

                  <circle cx="242" cy="64" r="7.5" fill="#FEF2F2" stroke="#D73A3A" strokeWidth="1.3" />
                  <path d="M239 61L245 67M245 61L239 67" stroke="#D73A3A" strokeWidth="1.4" strokeLinecap="round" />

                  <circle cx="282" cy="112" r="7.5" fill="#FEF2F2" stroke="#D73A3A" strokeWidth="1.3" />
                  <path d="M279 109L285 115M285 109L279 115" stroke="#D73A3A" strokeWidth="1.4" strokeLinecap="round" />

                  <g transform="translate(18, 22)">
                    <rect width="108" height="42" rx="8" fill="#FFF8F8" stroke="#D73A3A" strokeOpacity="0.4" strokeWidth="1.2" />
                    <text x="54" y="25" textAnchor="middle" fill="#182B3A" fontSize="10.5" fontWeight="600">Multiple Vendors</text>
                  </g>
                  <g transform="translate(278, 18)">
                    <rect width="160" height="42" rx="8" fill="#FFF8F8" stroke="#D73A3A" strokeOpacity="0.4" strokeWidth="1.2" />
                    <text x="80" y="25" textAnchor="middle" fill="#182B3A" fontSize="10.5" fontWeight="600">Disconnected Procurement</text>
                  </g>
                  <g transform="translate(16, 114)">
                    <rect width="128" height="42" rx="8" fill="#FFF8F8" stroke="#FCC418" strokeOpacity="0.8" strokeWidth="1.4" />
                    <text x="64" y="25" textAnchor="middle" fill="#182B3A" fontSize="10.5" fontWeight="600">Complex Equipment Specs</text>
                  </g>
                  <g transform="translate(302, 110)">
                    <rect width="144" height="42" rx="8" fill="#FFF8F8" stroke="#D73A3A" strokeOpacity="0.4" strokeWidth="1.2" />
                    <text x="72" y="25" textAnchor="middle" fill="#182B3A" fontSize="10.5" fontWeight="600">Fragmented Coordination</text>
                  </g>

                  <g transform="translate(178, 70)">
                    <rect width="68" height="44" rx="8" fill="#FFFFFF" stroke="#D73A3A" strokeWidth="1.4" strokeDasharray="3 3" />
                    <text x="34" y="26" textAnchor="middle" fill="#182B3A" fontSize="10.5" fontWeight="700">HOSPITAL</text>
                  </g>
                </svg>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TRADITIONAL_REALITY_ITEMS.map((item) => (
                  <div key={item.title} className="space-y-1">
                    <p className="text-sm font-semibold text-[#092D55]">{item.title}</p>
                    <p className="text-xs leading-relaxed text-[#182B3A]/75">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: The HospitalStore Ecosystem — Primary #4651A7 + Gold #FCC418 + Cyan #20B9C9 */}
          <div className="lg:col-span-6 rounded-2xl border p-6 sm:p-8 flex flex-col justify-between bg-[#4651A7] text-white border-[#4651A7]">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4">
                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#FCC418]">After</p>
                  <h3 className="font-display text-xl font-bold text-white">The HospitalStore Ecosystem</h3>
                </div>
                <span className="text-xs font-mono font-semibold text-[#FCC418] tabular-nums">Connected</span>
              </div>

              <div className="bg-[#343D85] rounded-xl border border-white/12 p-4">
                <svg viewBox="0 0 460 175" className="w-full h-auto block" role="img" aria-label="Unified HospitalStore ecosystem connecting unified sourcing, technical expertise, operational support, and seamless lifecycle flow">
                  <path d="M126 42 C175 42, 180 86, 200 86" fill="none" stroke="#FCC418" strokeWidth="2" className="hs-dash-flow" />
                  <path d="M334 42 C285 42, 280 86, 260 86" fill="none" stroke="#20B9C9" strokeWidth="2" className="hs-dash-flow" />
                  <path d="M126 132 C175 132, 180 86, 200 86" fill="none" stroke="#20A99A" strokeWidth="2" className="hs-dash-flow" />
                  <path d="M334 132 C285 132, 280 86, 260 86" fill="none" stroke="#FCC418" strokeWidth="2" className="hs-dash-flow" />

                  <rect x="194" y="61" width="72" height="50" rx="12" fill="#092D55" stroke="#FCC418" strokeWidth="1.6" />
                  <text x="230" y="83" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">HOSPITAL</text>
                  <text x="230" y="96" textAnchor="middle" fill="#FCC418" fontSize="9.5" fontWeight="700">STORE</text>

                  <g transform="translate(14, 21)">
                    <rect width="122" height="42" rx="8" fill="#4651A7" stroke="#FCC418" strokeOpacity="0.85" strokeWidth="1.3" />
                    <text x="61" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">Unified Sourcing</text>
                  </g>
                  <g transform="translate(324, 21)">
                    <rect width="122" height="42" rx="8" fill="#4651A7" stroke="#20B9C9" strokeOpacity="0.85" strokeWidth="1.3" />
                    <text x="61" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">Technical Expertise</text>
                  </g>
                  <g transform="translate(14, 111)">
                    <rect width="122" height="42" rx="8" fill="#4651A7" stroke="#20A99A" strokeOpacity="0.85" strokeWidth="1.3" />
                    <text x="61" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">Operational Support</text>
                  </g>
                  <g transform="translate(310, 111)">
                    <rect width="136" height="42" rx="8" fill="#4651A7" stroke="#FCC418" strokeOpacity="0.85" strokeWidth="1.3" />
                    <text x="68" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">Seamless Lifecycle Flow</text>
                  </g>
                </svg>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ECOSYSTEM_REALITY_ITEMS.map((item) => (
                  <div key={item.title} className="space-y-1">
                    <p className="text-sm font-semibold text-[#FCC418]">{item.title}</p>
                    <p className="text-xs leading-relaxed text-white/85">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
