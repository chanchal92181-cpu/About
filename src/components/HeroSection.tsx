import { useState } from 'react';
import { ArrowRight, ArrowDownRight } from 'lucide-react';

const HERO_IMAGE_URL =
  'https://img.magnific.com/free-photo/businesspeople-having-good-time-meeting_1098-1786.jpg';

export function HeroSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4F5FC] via-white to-white pt-10 pb-16 lg:pt-14 lg:pb-24 border-b border-slate-200/70"
    >
      {/* Subtle multi-color atmospheric backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(circle at 82% 22%, rgba(70, 81, 167, 0.14), transparent 46%), radial-gradient(circle at 65% 84%, rgba(252, 196, 24, 0.12), transparent 40%), radial-gradient(circle at 12% 75%, rgba(215, 58, 58, 0.06), transparent 42%)',
        }}
      />

      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-7">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#4651A7]">
                About HospitalStore
              </p>
              <h1 className="font-display text-[clamp(2.25rem,3.8vw,3.65rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#092D55]">
                More Than Equipment.{' '}
                <span className="text-[#4651A7]">A Better Way to Build Healthcare.</span>
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#182B3A]/85 max-w-[46ch]">
                Every hospital begins with a vision. We bring together the products, expertise and technology that help turn that vision into reality.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#ecosystem"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#4651A7] hover:bg-[#092D55] rounded-xl transition-colors whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4651A7]"
              >
                <span>Discover Our Ecosystem</span>
                <ArrowRight className="w-4 h-4 text-[#FCC418]" />
              </a>
              <a
                href="#journey"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#092D55] hover:text-[#4651A7] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Our Journey</span>
                <ArrowDownRight className="w-4 h-4 text-[#D73A3A]" />
              </a>
            </div>

            {/* Clean unboxed multi-color ecosystem strip */}
            <div className="pt-5 border-t border-slate-200/80 space-y-2">
              <p className="text-xs font-medium text-[#182B3A]/60">Connected Healthcare Infrastructure</p>
              <p className="text-xs sm:text-[13px] font-semibold text-[#092D55] leading-relaxed">
                Planning <span className="text-[#4651A7] mx-1.5" aria-hidden="true">·</span>
                Procurement <span className="text-[#D73A3A] mx-1.5" aria-hidden="true">·</span>
                Biomedical <span className="text-[#FCC418] mx-1.5" aria-hidden="true">·</span>
                Digital Tech <span className="text-[#20B9C9] mx-1.5" aria-hidden="true">·</span>
                Consulting <span className="text-[#20A99A] mx-1.5" aria-hidden="true">·</span>
                Operations
              </p>
            </div>
          </div>

          {/* Right Editorial Photography Frame with Multi-Color Structural Accents */}
          <div className="lg:col-span-6 flex items-stretch">
            <div className="relative w-full min-h-[340px] lg:min-h-[460px] flex">
              {/* Subtle geometric accent frame behind image */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-2.5 -right-2.5 w-28 h-28 rounded-2xl bg-[#FCC418]/25 -z-0"
              />
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-2.5 -left-2.5 w-32 h-32 rounded-2xl bg-[#4651A7]/15 -z-0"
              />

              <div className="relative z-10 w-full rounded-2xl overflow-hidden border border-slate-200/90 bg-[#EAF5FC] shadow-sm flex flex-col">
                {!imgFailed ? (
                  <img
                    src={HERO_IMAGE_URL}
                    alt="HospitalStore team and healthcare leadership collaborating in a strategy meeting"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover flex-1 block"
                  />
                ) : (
                  <div className="w-full h-full min-h-[360px] bg-gradient-to-br from-[#4651A7] via-[#092D55] to-[#20B9C9] flex flex-col items-center justify-center p-8 text-center text-white space-y-2">
                    <p className="font-display text-2xl font-bold">HospitalStore</p>
                    <p className="text-sm text-white/85 max-w-sm">
                      Connecting medical equipment, biomedical expertise, and digital healthcare infrastructure.
                    </p>
                  </div>
                )}

                {/* Subtle bottom accent bar with curated multi-color progression */}
                <div className="h-1.5 w-full grid grid-cols-4 shrink-0" aria-hidden="true">
                  <div className="bg-[#4651A7]" />
                  <div className="bg-[#20B9C9]" />
                  <div className="bg-[#FCC418]" />
                  <div className="bg-[#D73A3A]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
