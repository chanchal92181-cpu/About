export function MissionVisionSection() {
  return (
    <section id="mission-vision" className="py-20 lg:py-28 bg-[#F5F8FB] border-b border-slate-200/70">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-10">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1264A3]">
            05 · Purpose & Direction
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#092D55]">
            Built for Today’s Hospitals. Architected for What Comes Next.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* OUR MISSION */}
          <div className="rounded-2xl bg-[#EAF5FC] border border-[#1264A3]/18 p-7 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1264A3]">
                Our Mission
              </p>
              <p className="font-display text-xl sm:text-2xl font-bold text-[#092D55] leading-[1.45]">
                To simplify healthcare infrastructure and procurement through an integrated ecosystem of products, expertise and technology — helping healthcare providers make better decisions and operate more efficiently.
              </p>
            </div>

            {/* Mission Illustration: Multiple requirements converging into one streamlined system */}
            <div className="bg-white/85 rounded-xl border border-[#1264A3]/12 p-5">
              <svg viewBox="0 0 460 150" className="w-full h-auto block" role="img" aria-label="Multiple hospital requirements converging into one streamlined system">
                <g>
                  <rect x="12" y="14" width="96" height="28" rx="6" fill="#FFFFFF" stroke="#1264A3" strokeOpacity="0.45" />
                  <text x="60" y="32" textAnchor="middle" fill="#092D55" fontSize="10" fontWeight="600">Products</text>

                  <rect x="12" y="61" width="96" height="28" rx="6" fill="#FFFFFF" stroke="#1264A3" strokeOpacity="0.45" />
                  <text x="60" y="79" textAnchor="middle" fill="#092D55" fontSize="10" fontWeight="600">Expertise</text>

                  <rect x="12" y="108" width="96" height="28" rx="6" fill="#FFFFFF" stroke="#1264A3" strokeOpacity="0.45" />
                  <text x="60" y="126" textAnchor="middle" fill="#092D55" fontSize="10" fontWeight="600">Technology</text>
                </g>

                <path d="M108 28 C172 28, 178 75, 224 75" fill="none" stroke="#1264A3" strokeWidth="1.8" className="hs-dash-flow" />
                <path d="M108 75 L224 75" fill="none" stroke="#20B9C9" strokeWidth="2" className="hs-dash-flow" />
                <path d="M108 122 C172 122, 178 75, 224 75" fill="none" stroke="#20A99A" strokeWidth="1.8" className="hs-dash-flow" />

                <rect x="224" y="43" width="92" height="64" rx="12" fill="#092D55" />
                <path d="M270 59V85M257 72H283" stroke="#20B9C9" strokeWidth="3.2" strokeLinecap="round" />

                <path d="M316 75H354" fill="none" stroke="#092D55" strokeWidth="2" />
                <path d="M348 70L356 75L348 80" fill="none" stroke="#092D55" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

                <rect x="360" y="47" width="88" height="56" rx="10" fill="#FFFFFF" stroke="#20A99A" strokeWidth="1.6" />
                <text x="404" y="71" textAnchor="middle" fill="#092D55" fontSize="10.5" fontWeight="700">Efficient</text>
                <text x="404" y="86" textAnchor="middle" fill="#1264A3" fontSize="10" fontWeight="600">Operations</text>
              </svg>
            </div>
          </div>

          {/* OUR VISION */}
          <div className="rounded-2xl bg-[#092D55] text-white p-7 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#20B9C9]">
                Our Vision
              </p>
              <p className="font-display text-xl sm:text-2xl font-bold text-white leading-[1.45]">
                To become a trusted healthcare infrastructure and technology ecosystem that connects every essential requirement of a hospital, from its first blueprint to its everyday operations.
              </p>
            </div>

            {/* Vision Illustration: Blueprint to Intelligent Connected Hospital */}
            <div className="bg-[#0D3868] rounded-xl border border-white/12 p-5">
              <svg viewBox="0 0 460 150" className="w-full h-auto block" role="img" aria-label="Blueprint evolving into an intelligent technology-connected hospital ecosystem">
                <g transform="translate(14, 24)">
                  <rect width="112" height="100" rx="8" fill="#092D55" stroke="#20B9C9" strokeOpacity="0.45" strokeDasharray="4 3" />
                  <path d="M16 28H96M16 52H96M16 76H96M42 16V88M72 16V88" stroke="#20B9C9" strokeOpacity="0.22" strokeWidth="1" />
                  <rect x="26" y="34" width="60" height="36" fill="none" stroke="#20B9C9" strokeWidth="1.5" />
                  <text x="56" y="92" textAnchor="middle" fill="#EAF5FC" fontSize="9.5" fontWeight="600">FIRST BLUEPRINT</text>
                </g>

                <path d="M132 74H188" stroke="#20B9C9" strokeWidth="2" className="hs-dash-flow" />
                <circle cx="160" cy="74" r="14" fill="#1264A3" stroke="#20B9C9" strokeWidth="1.5" />
                <path d="M153 74H167M162 69L167 74L162 79" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

                <g transform="translate(196, 16)">
                  <rect width="250" height="118" rx="10" fill="#092D55" stroke="#20B9C9" strokeOpacity="0.6" strokeWidth="1.4" />
                  <rect x="92" y="34" width="66" height="58" rx="4" fill="#1264A3" stroke="#EAF5FC" strokeWidth="1.3" />
                  <path d="M125 46V64M116 55H134" stroke="#20B9C9" strokeWidth="2.8" strokeLinecap="round" />
                  <circle cx="42" cy="40" r="14" fill="#0D3868" stroke="#20B9C9" strokeWidth="1.3" />
                  <circle cx="42" cy="86" r="14" fill="#0D3868" stroke="#20A99A" strokeWidth="1.3" />
                  <circle cx="208" cy="40" r="14" fill="#0D3868" stroke="#20B9C9" strokeWidth="1.3" />
                  <circle cx="208" cy="86" r="14" fill="#0D3868" stroke="#20A99A" strokeWidth="1.3" />

                  <path d="M56 44L92 54M56 82L92 72M194 44L158 54M194 82L158 72" stroke="#20B9C9" strokeWidth="1.4" strokeOpacity="0.8" />
                  <text x="125" y="108" textAnchor="middle" fill="#20B9C9" fontSize="9.5" fontWeight="700">EVERYDAY OPERATIONS</text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
