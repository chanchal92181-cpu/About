import { useEffect, useRef, useState } from 'react';
import { GLANCE_METRICS } from '../data/aboutData';

function AnimatedNumber({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(target);
      return;
    }

    let raf = 0;
    const duration = 1100;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);

  return (
    <span className="tabular-nums">
      {display.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export function GlanceDashboardSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const products = GLANCE_METRICS[0];
  const categories = GLANCE_METRICS[1];
  const dealers = GLANCE_METRICS[2];
  const hospitals = GLANCE_METRICS[3];
  const team = GLANCE_METRICS[4];
  const exportsMetric = GLANCE_METRICS[5];

  return (
    <section ref={sectionRef} id="glance" className="py-20 lg:py-28 bg-white border-b border-slate-200/70">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#4651A7]">
              04 · HospitalStore at a Glance
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[#092D55] leading-[1.15]">
              Our Growth. Our Reach. Our Impact.
            </h2>
          </div>
          <p className="lg:col-span-5 text-base text-[#182B3A]/75 leading-relaxed">
            A connected sourcing, engineering, and distribution footprint serving healthcare institutions across India and international markets.
          </p>
        </div>

        {/* Multi-Color Asymmetric Editorial Bento Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* 1. 27,000+ Medical Products — Primary #4651A7 Anchor */}
          <div className="md:col-span-7 rounded-2xl bg-[#4651A7] text-white p-7 sm:p-8 flex flex-col justify-between gap-6 overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
              <div className="space-y-2">
                <p className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                  <AnimatedNumber target={products.value} suffix={products.suffix} active={entered} />
                </p>
                <h3 className="font-display text-lg font-bold text-[#FCC418]">{products.label}</h3>
                <p className="text-sm text-white/80 max-w-[34ch]">{products.sublabel}</p>
              </div>
              <svg viewBox="0 0 180 120" className="w-44 h-28 shrink-0" aria-hidden="true">
                <rect x="8" y="10" width="48" height="44" rx="8" fill="#343D85" stroke="#FCC418" strokeOpacity="0.85" />
                <path d="M20 32H27L31 23L35 40L39 32H45" stroke="#FCC418" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <rect x="66" y="10" width="48" height="44" rx="8" fill="#343D85" stroke="#D73A3A" strokeOpacity="0.85" />
                <circle cx="90" cy="32" r="10" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
                <path d="M90 27V37M85 32H95" stroke="#D73A3A" strokeWidth="2.2" strokeLinecap="round" />
                <rect x="124" y="10" width="48" height="44" rx="8" fill="#343D85" stroke="#20B9C9" strokeOpacity="0.85" />
                <rect x="137" y="22" width="22" height="18" rx="3" stroke="#20B9C9" strokeWidth="1.6" fill="none" />
                <rect x="24" y="64" width="132" height="42" rx="8" fill="#092D55" stroke="#20A99A" strokeOpacity="0.7" />
                <path d="M40 85H78" stroke="#FCC418" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M88 85H118" stroke="#20B9C9" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M128 85H142" stroke="#D73A3A" strokeWidth="2.8" strokeLinecap="round" />
              </svg>
            </div>
            <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-white/80">
              <span>Diagnostic Systems</span>
              <span aria-hidden="true" className="text-[#FCC418]">·</span>
              <span>Critical Care & ICU</span>
              <span aria-hidden="true" className="text-[#20B9C9]">·</span>
              <span>Surgical & OT</span>
              <span aria-hidden="true" className="text-[#D73A3A]">·</span>
              <span>Ward Essentials</span>
            </div>
          </div>

          {/* 2. 1,260+ Product Categories — Warm Gold Accent */}
          <div className="md:col-span-5 rounded-2xl bg-[#FFFBEB] border border-[#FCC418]/50 p-7 sm:p-8 flex flex-col justify-between gap-5">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <p className="font-display text-4xl font-extrabold text-[#092D55]">
                  <AnimatedNumber target={categories.value} suffix={categories.suffix} active={entered} />
                </p>
                <h3 className="font-display text-lg font-bold text-[#4651A7]">{categories.label}</h3>
              </div>
              <svg viewBox="0 0 110 86" className="w-28 h-20 shrink-0" aria-hidden="true">
                <circle cx="55" cy="43" r="10" fill="#4651A7" />
                <circle cx="18" cy="18" r="6" fill="#D73A3A" />
                <circle cx="92" cy="18" r="6" fill="#FCC418" />
                <circle cx="18" cy="68" r="6" fill="#20A99A" />
                <circle cx="92" cy="68" r="6" fill="#20B9C9" />
                <circle cx="55" cy="11" r="4.5" fill="#D73A3A" />
                <path d="M23 22L47 37M87 22L63 37M23 64L47 49M87 64L63 49M55 15V33" stroke="#4651A7" strokeOpacity="0.45" strokeWidth="1.5" />
              </svg>
            </div>
            <p className="text-sm text-[#182B3A]/80 leading-relaxed">{categories.sublabel}</p>
          </div>

          {/* 3. 8,200+ Hospitals Served — Crimson Medical Accent */}
          <div className="md:col-span-4 rounded-2xl bg-[#FEF7F7] border border-[#D73A3A]/25 p-7 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <p className="font-display text-4xl font-extrabold text-[#092D55]">
                <AnimatedNumber target={hospitals.value} suffix={hospitals.suffix} active={entered} />
              </p>
              <h3 className="font-display text-base font-bold text-[#D73A3A]">{hospitals.label}</h3>
              <p className="text-sm text-[#182B3A]/75 leading-relaxed">{hospitals.sublabel}</p>
            </div>
            <svg viewBox="0 0 220 56" className="w-full h-14" aria-hidden="true">
              <path d="M24 34H196" stroke="#D73A3A" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="3 4" />
              {[24, 68, 112, 156, 196].map((cx, i) => (
                <g key={cx} transform={`translate(${cx}, 28)`}>
                  <rect x="-12" y="-14" width="24" height="28" rx="4" fill="#FFFFFF" stroke={i === 2 ? '#4651A7' : '#D73A3A'} strokeWidth="1.4" />
                  <path d="M0 -6V2M-4 -2H4" stroke={i === 2 ? '#4651A7' : '#D73A3A'} strokeWidth="2" strokeLinecap="round" />
                </g>
              ))}
            </svg>
          </div>

          {/* 4. 4,600+ Dealers Across India */}
          <div className="md:col-span-4 rounded-2xl bg-[#F4F5FC] border border-[#4651A7]/20 p-7 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <p className="font-display text-4xl font-extrabold text-[#092D55]">
                <AnimatedNumber target={dealers.value} suffix={dealers.suffix} active={entered} />
              </p>
              <h3 className="font-display text-base font-bold text-[#4651A7]">{dealers.label}</h3>
              <p className="text-sm text-[#182B3A]/75 leading-relaxed">{dealers.sublabel}</p>
            </div>
            <svg viewBox="0 0 220 60" className="w-full h-14" aria-hidden="true">
              <path d="M26 42L66 18L112 36L154 14L194 38" fill="none" stroke="#4651A7" strokeWidth="1.8" />
              <path d="M66 18L112 36L154 14" fill="none" stroke="#FCC418" strokeWidth="1.8" />
              {[
                { x: 26, y: 42, c: '#D73A3A' },
                { x: 66, y: 18, c: '#FCC418' },
                { x: 112, y: 36, c: '#4651A7' },
                { x: 154, y: 14, c: '#20B9C9' },
                { x: 194, y: 38, c: '#20A99A' },
              ].map((p, idx) => (
                <circle key={idx} cx={p.x} cy={p.y} r="5.5" fill={p.c} stroke="#FFFFFF" strokeWidth="1.5" />
              ))}
            </svg>
          </div>

          {/* 5. 110+ Team Members */}
          <div className="md:col-span-4 rounded-2xl bg-[#EAF5FC] border border-[#20B9C9]/30 p-7 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <p className="font-display text-4xl font-extrabold text-[#092D55]">
                <AnimatedNumber target={team.value} suffix={team.suffix} active={entered} />
              </p>
              <h3 className="font-display text-base font-bold text-[#092D55]">{team.label}</h3>
              <p className="text-sm text-[#182B3A]/75 leading-relaxed">{team.sublabel}</p>
            </div>
            <svg viewBox="0 0 220 56" className="w-full h-14" aria-hidden="true">
              {[
                { x: 28, c: '#D73A3A' },
                { x: 56, c: '#FCC418' },
                { x: 84, c: '#4651A7' },
                { x: 112, c: '#092D55' },
                { x: 140, c: '#20B9C9' },
                { x: 168, c: '#20A99A' },
                { x: 196, c: '#4651A7' },
              ].map((p) => (
                <g key={p.x} transform={`translate(${p.x}, 28)`}>
                  <circle cx="0" cy="-8" r="5.5" fill={p.c} />
                  <path d="M-8 12C-8 5.5 8 5.5 8 12" fill={p.c} fillOpacity="0.85" />
                </g>
              ))}
            </svg>
          </div>

          {/* 6. 82+ Countries Reached Through Exports */}
          <div className="md:col-span-12 rounded-2xl bg-gradient-to-r from-[#EEF0FA] via-[#F5F8FB] to-[#FFFBEB] border border-[#4651A7]/18 p-7 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 space-y-2">
              <p className="font-display text-4xl sm:text-5xl font-extrabold text-[#092D55]">
                <AnimatedNumber target={exportsMetric.value} suffix={exportsMetric.suffix} active={entered} />
              </p>
              <h3 className="font-display text-lg font-bold text-[#4651A7]">{exportsMetric.label}</h3>
              <p className="text-sm text-[#182B3A]/80">{exportsMetric.sublabel}</p>
            </div>
            <div className="lg:col-span-7">
              <svg viewBox="0 0 560 130" className="w-full h-auto block" role="img" aria-label="Global export routes connecting India to 82+ countries across continents">
                <path d="M52 38C74 28 112 30 128 46C136 58 118 76 102 74C82 72 64 58 52 38Z" fill="#4651A7" fillOpacity="0.14" />
                <path d="M104 78C122 80 134 94 126 112C116 122 100 112 104 78Z" fill="#4651A7" fillOpacity="0.14" />
                <path d="M236 28C276 20 318 24 334 42C340 56 308 62 280 58C252 54 230 42 236 28Z" fill="#4651A7" fillOpacity="0.16" />
                <path d="M258 62C284 62 304 78 296 104C284 118 262 110 256 88C252 74 252 62 258 62Z" fill="#4651A7" fillOpacity="0.16" />
                <path d="M342 32C402 22 468 28 492 54C498 72 462 84 426 78C388 74 352 56 342 32Z" fill="#4651A7" fillOpacity="0.18" />
                <path d="M444 90C468 86 488 94 484 110C474 118 446 112 444 90Z" fill="#4651A7" fillOpacity="0.14" />

                <circle cx="386" cy="64" r="7" fill="#4651A7" />
                <circle cx="386" cy="64" r="14" fill="none" stroke="#FCC418" strokeWidth="1.8" className="hs-node-ring" />

                <path d="M386 64 Q 320 22 276 74" fill="none" stroke="#D73A3A" strokeWidth="1.8" className="hs-dash-flow" />
                <path d="M386 64 Q 332 16 270 38" fill="none" stroke="#FCC418" strokeWidth="1.8" className="hs-dash-flow" />
                <path d="M386 64 Q 245 4 98 48" fill="none" stroke="#4651A7" strokeWidth="1.7" className="hs-dash-flow" />
                <path d="M386 64 Q 426 42 462 56" fill="none" stroke="#20B9C9" strokeWidth="1.7" className="hs-dash-flow" />
                <path d="M386 64 Q 430 82 464 100" fill="none" stroke="#20A99A" strokeWidth="1.7" className="hs-dash-flow" />

                <circle cx="276" cy="74" r="4" fill="#D73A3A" />
                <circle cx="270" cy="38" r="4" fill="#FCC418" />
                <circle cx="98" cy="48" r="4" fill="#4651A7" />
                <circle cx="462" cy="56" r="4" fill="#20B9C9" />
                <circle cx="464" cy="100" r="4" fill="#20A99A" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
