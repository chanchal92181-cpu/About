import { useState } from 'react';
import { JOURNEY_MILESTONES } from '../data/aboutData';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const MILESTONE_ACCENTS = [
  '#D73A3A', // 2015 Medsun
  '#4651A7', // 2018 HospitalStore.com
  '#20B9C9', // 2019-2021 Expanding Reach
  '#FCC418', // 2022 First Export
  '#20A99A', // 2023-2024 Ecosystem
  '#D73A3A', // 2025 EquipTrax
  '#4651A7', // 2026 HospitalCloud.ai & Hospitrax.ai
];

function renderMilestoneGraphic(year: string) {
  switch (year) {
    case '2015':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20" aria-hidden="true">
          <rect x="20" y="20" width="80" height="52" rx="8" fill="#FEF2F2" stroke="#D73A3A" strokeWidth="1.6" />
          <path d="M60 32V58M47 45H73" stroke="#D73A3A" strokeWidth="4" strokeLinecap="round" />
          <circle cx="94" cy="24" r="6" fill="#FCC418" />
        </svg>
      );
    case '2018':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20" aria-hidden="true">
          <rect x="14" y="14" width="92" height="62" rx="7" fill="#FFFFFF" stroke="#4651A7" strokeWidth="1.6" />
          <path d="M14 28H106" stroke="#4651A7" strokeOpacity="0.35" strokeWidth="1.4" />
          <rect x="24" y="37" width="32" height="28" rx="4" fill="#EEF0FA" stroke="#4651A7" strokeWidth="1.4" />
          <path d="M65 40H96M65 49H90M65 58H84" stroke="#FCC418" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case '2019–2021':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20" aria-hidden="true">
          <circle cx="60" cy="45" r="14" fill="#4651A7" />
          <circle cx="24" cy="26" r="8" fill="#FEF2F2" stroke="#D73A3A" strokeWidth="1.6" />
          <circle cx="96" cy="26" r="8" fill="#FFFBEB" stroke="#FCC418" strokeWidth="1.8" />
          <circle cx="24" cy="64" r="8" fill="#EAF5FC" stroke="#20B9C9" strokeWidth="1.6" />
          <circle cx="96" cy="64" r="8" fill="#ECFDF5" stroke="#20A99A" strokeWidth="1.6" />
          <path d="M31 30L48 40M89 30L72 40M31 60L48 50M89 60L72 50" stroke="#4651A7" strokeWidth="1.6" />
        </svg>
      );
    case '2022':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20" aria-hidden="true">
          <circle cx="60" cy="45" r="28" fill="#FFFBEB" stroke="#FCC418" strokeWidth="1.8" />
          <ellipse cx="60" cy="45" rx="13" ry="28" fill="none" stroke="#4651A7" strokeOpacity="0.45" strokeWidth="1.2" />
          <path d="M32 45H88" stroke="#4651A7" strokeOpacity="0.45" strokeWidth="1.2" />
          <path d="M46 32C58 18 76 20 88 34" fill="none" stroke="#D73A3A" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="88" cy="34" r="4.5" fill="#4651A7" />
        </svg>
      );
    case '2023–2024':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20" aria-hidden="true">
          <rect x="24" y="42" width="18" height="32" rx="3" fill="#FCC418" />
          <rect x="51" y="28" width="18" height="46" rx="3" fill="#4651A7" />
          <rect x="78" y="18" width="18" height="56" rx="3" fill="#20A99A" />
          <path d="M18 74H102" stroke="#092D55" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case '2025':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20" aria-hidden="true">
          <rect x="20" y="18" width="80" height="54" rx="8" fill="#092D55" />
          <path d="M32 46H44L51 32L59 58L66 40L72 46H88" fill="none" stroke="#FCC418" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="88" cy="46" r="3.5" fill="#D73A3A" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20" aria-hidden="true">
          <path
            d="M36 62C25 62 18 54 18 44C18 34 25 26 35 25C39 15 49 9 61 9C76 9 88 20 89 35C97 37 103 44 103 52C103 61 95 68 86 68H36"
            fill="#EEF0FA"
            stroke="#4651A7"
            strokeWidth="1.8"
          />
          <circle cx="48" cy="46" r="4.5" fill="#D73A3A" />
          <circle cx="72" cy="46" r="4.5" fill="#FCC418" />
          <circle cx="60" cy="30" r="4.5" fill="#20B9C9" />
          <path d="M48 46L60 30L72 46L48 46Z" fill="none" stroke="#4651A7" strokeWidth="1.5" />
        </svg>
      );
  }
}

export function JourneyTimelineSection() {
  const [selectedIdx, setSelectedIdx] = useState<number>(6);
  const active = JOURNEY_MILESTONES[selectedIdx];
  const activeAccent = MILESTONE_ACCENTS[selectedIdx];

  return (
    <section id="journey" className="py-20 lg:py-28 bg-[#F5F8FB] border-b border-slate-200/70">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
        {/* Header + 2026 ₹32 Cr Highlight */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#4651A7]">
              03 · From Medsun to a Connected Ecosystem
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[#092D55] leading-[1.15]">
              11 Years of Growing with Healthcare.
            </h2>
            <p className="text-base sm:text-lg text-[#182B3A]/75">
              From medical equipment to healthcare technology.
            </p>
          </div>

          <div className="flex items-center gap-5 bg-white border border-[#FCC418]/70 rounded-2xl px-6 py-4 shrink-0 shadow-xs">
            <div>
              <p className="text-xs font-semibold text-[#4651A7]">2026 Scale Milestone</p>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#092D55] tabular-nums">
                ₹32 Crore
              </p>
            </div>
            <div className="h-10 w-1 rounded-full bg-[#FCC418]" aria-hidden="true" />
            <div className="text-xs text-[#182B3A]/75 leading-snug max-w-[16ch]">
              Annual turnover milestone alongside digital launch
            </div>
          </div>
        </div>

        {/* Desktop Interactive Connected Horizontal Pathway */}
        <div className="hidden lg:block space-y-8">
          <div className="relative pt-4 pb-2">
            <div className="absolute top-[38px] left-6 right-6 h-[2.5px] bg-slate-200" aria-hidden="true" />
            <div
              className="absolute top-[38px] left-6 h-[2.5px] bg-gradient-to-r from-[#D73A3A] via-[#FCC418] to-[#4651A7] transition-all duration-300"
              style={{
                width: `calc(${(selectedIdx / (JOURNEY_MILESTONES.length - 1)) * 100}% - 24px)`,
              }}
              aria-hidden="true"
            />

            <div className="relative grid grid-cols-7 gap-3">
              {JOURNEY_MILESTONES.map((item, idx) => {
                const isSelected = idx === selectedIdx;
                const isPassed = idx <= selectedIdx;
                const dotColor = MILESTONE_ACCENTS[idx];
                return (
                  <button
                    key={item.year}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className="group text-left flex flex-col items-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4651A7] cursor-pointer"
                  >
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums mb-3 transition-colors ${
                        isSelected ? 'text-[#4651A7]' : 'text-[#182B3A]/60 group-hover:text-[#4651A7]'
                      }`}
                    >
                      {item.year}
                    </span>
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all mb-3 ${
                        isSelected ? 'scale-115 bg-white shadow-xs' : 'bg-white'
                      }`}
                      style={{
                        borderColor: isSelected || isPassed ? dotColor : '#CBD5E1',
                        backgroundColor: isSelected ? dotColor : '#FFFFFF',
                      }}
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{
                          backgroundColor: isSelected ? '#FFFFFF' : isPassed ? dotColor : '#CBD5E1',
                        }}
                      />
                    </span>
                    <span
                      className={`text-sm font-semibold leading-snug transition-colors ${
                        isSelected ? 'text-[#092D55]' : 'text-[#182B3A]/75 group-hover:text-[#092D55]'
                      }`}
                    >
                      {item.title}
                    </span>
                    <span className="text-[11px] font-medium mt-0.5" style={{ color: dotColor === '#FCC418' ? '#B48300' : dotColor }}>
                      {item.phase}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Focused Milestone Stage */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-8 grid grid-cols-12 gap-8 items-center">
            <div className="col-span-3 flex items-center justify-center bg-[#F5F8FB] rounded-xl p-6 border border-slate-100">
              {renderMilestoneGraphic(active.year)}
            </div>
            <div className="col-span-6 space-y-2.5">
              <div className="flex items-center gap-3 text-xs font-medium">
                <span className="font-mono font-semibold tabular-nums text-[#4651A7]">{active.year}</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span style={{ color: activeAccent === '#FCC418' ? '#B48300' : activeAccent }} className="font-semibold">
                  {active.phase}
                </span>
                {active.highlight && (
                  <>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="font-bold text-[#D73A3A]">{active.highlight}</span>
                  </>
                )}
              </div>
              <h3 className="font-display text-2xl font-bold text-[#092D55]">{active.title}</h3>
              <p className="text-base text-[#182B3A]/80 leading-relaxed">{active.summary}</p>
            </div>
            <div className="col-span-3 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedIdx((prev) => Math.max(0, prev - 1))}
                disabled={selectedIdx === 0}
                className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-[#092D55] hover:bg-[#EEF0FA] disabled:opacity-35 disabled:pointer-events-none cursor-pointer transition-colors"
                aria-label="Previous milestone"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setSelectedIdx((prev) => Math.min(JOURNEY_MILESTONES.length - 1, prev + 1))}
                disabled={selectedIdx === JOURNEY_MILESTONES.length - 1}
                className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-[#092D55] hover:bg-[#EEF0FA] disabled:opacity-35 disabled:pointer-events-none cursor-pointer transition-colors"
                aria-label="Next milestone"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="lg:hidden relative pl-7 space-y-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2.5px] before:bg-gradient-to-b before:from-[#D73A3A] before:via-[#FCC418] before:to-[#4651A7]">
          {JOURNEY_MILESTONES.map((item, idx) => (
            <div key={item.year} className="relative bg-white rounded-xl border border-slate-200/90 p-5 space-y-2.5">
              <span
                aria-hidden="true"
                className="absolute -left-[22px] top-6 w-3.5 h-3.5 rounded-full border-2 border-white shadow-xs"
                style={{ backgroundColor: MILESTONE_ACCENTS[idx] }}
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-[#4651A7] tabular-nums">
                  {item.year} · {item.phase}
                </span>
                {item.highlight && (
                  <span className="text-xs font-semibold text-[#D73A3A]">{item.highlight}</span>
                )}
              </div>
              <h3 className="font-display text-lg font-bold text-[#092D55]">{item.title}</h3>
              <p className="text-sm text-[#182B3A]/80 leading-relaxed">{item.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
