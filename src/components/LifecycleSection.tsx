import { useState } from 'react';
import { LIFECYCLE_STAGES } from '../data/aboutData';

const STAGE_ANGLES = [-90, -30, 30, 90, 150, 210];
const STAGE_COLORS = ['#4651A7', '#D73A3A', '#FCC418', '#20B9C9', '#20A99A', '#4651A7'];

export function LifecycleSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = LIFECYCLE_STAGES[activeIndex];
  const currentColor = STAGE_COLORS[activeIndex];

  const cx = 240;
  const cy = 240;
  const radius = 156;

  return (
    <section id="lifecycle" className="py-20 lg:py-28 bg-[#F5F8FB] border-b border-slate-200/70">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#4651A7]">
              07 · What We Do Across the Hospital Lifecycle
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[#092D55] leading-[1.15]">
              Supporting Every Stage of the Hospital Journey.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#182B3A]/75 max-w-[40ch]">
            Hospital infrastructure is a continuous cycle — not a one-time transaction. Select any stage to explore.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-6">
            <svg viewBox="0 0 480 480" className="w-full max-w-[460px] mx-auto h-auto block select-none" role="img" aria-label="Six-stage circular hospital lifecycle diagram from Plan to Grow">
              <defs>
                <linearGradient id="hs-lifecycle-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4651A7" />
                  <stop offset="35%" stopColor="#D73A3A" />
                  <stop offset="70%" stopColor="#FCC418" />
                  <stop offset="100%" stopColor="#20B9C9" />
                </linearGradient>
              </defs>

              <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#EEF0FA" strokeWidth="20" />
              <circle cx={cx} cy={cy} r={radius} fill="none" stroke="url(#hs-lifecycle-grad)" strokeOpacity="0.65" strokeWidth="3" className="hs-dash-flow" />

              <circle cx={cx} cy={cy} r="78" fill="#4651A7" />
              <circle cx={cx} cy={cy} r="84" fill="none" stroke={currentColor} strokeOpacity="0.6" strokeWidth="2" />
              <text x={cx} y={cy - 18} textAnchor="middle" fill="#FCC418" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                STAGE {current.step}
              </text>
              <text x={cx} y={cy + 8} textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
                {current.title.toUpperCase()}
              </text>
              <text x={cx} y={cy + 30} textAnchor="middle" fill="#EAF5FC" fillOpacity="0.85" fontSize="10" fontWeight="500">
                Continuous Lifecycle
              </text>

              {LIFECYCLE_STAGES.map((stage, idx) => {
                const rad = (STAGE_ANGLES[idx] * Math.PI) / 180;
                const x = cx + radius * Math.cos(rad);
                const y = cy + radius * Math.sin(rad);
                const isActive = idx === activeIndex;
                const color = STAGE_COLORS[idx];
                const isGold = color === '#FCC418';
                return (
                  <g
                    key={stage.step}
                    transform={`translate(${x}, ${y})`}
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Stage ${stage.step}: ${stage.title}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveIndex(idx);
                      }
                    }}
                  >
                    <circle
                      cx="0"
                      cy="0"
                      r={isActive ? 42 : 36}
                      fill={isActive ? color : '#FFFFFF'}
                      stroke={color}
                      strokeWidth={isActive ? 2.6 : 1.8}
                    />
                    <text
                      x="0"
                      y="-5"
                      textAnchor="middle"
                      fill={isActive ? (isGold ? '#092D55' : '#FFFFFF') : (isGold ? '#B48300' : color)}
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {stage.step}
                    </text>
                    <text
                      x="0"
                      y="12"
                      textAnchor="middle"
                      fill={isActive ? (isGold ? '#092D55' : '#FFFFFF') : '#092D55'}
                      fontSize="12.5"
                      fontWeight="800"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {stage.title}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {LIFECYCLE_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              const accent = STAGE_COLORS[idx];
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`text-left rounded-2xl p-5 border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#4651A7] text-white border-[#4651A7] shadow-sm'
                      : 'bg-white text-[#182B3A] border-slate-200/90 hover:border-[#4651A7]/45'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className="font-mono text-xs font-bold tabular-nums"
                      style={{ color: isActive ? '#FCC418' : accent === '#FCC418' ? '#B48300' : accent }}
                    >
                      Stage {stage.step}
                    </span>
                    <span
                      className={`text-[11px] font-medium ${
                        isActive ? 'text-white/75' : 'text-[#182B3A]/55'
                      }`}
                    >
                      {stage.focus}
                    </span>
                  </div>
                  <h3 className={`font-display text-lg font-bold mb-1.5 ${isActive ? 'text-white' : 'text-[#092D55]'}`}>
                    {stage.title}
                  </h3>
                  <p className={`text-xs sm:text-sm leading-relaxed ${isActive ? 'text-white/85' : 'text-[#182B3A]/75'}`}>
                    {stage.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
