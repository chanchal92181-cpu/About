import { BUSINESS_PILLARS } from '../data/aboutData';
import { Activity, Building2, Cpu, Layers, Stethoscope } from 'lucide-react';

const PILLAR_THEMES = [
  { bg: 'bg-[#EEF0FA]', icon: 'text-[#4651A7]', border: 'hover:border-[#4651A7]', num: 'text-[#4651A7]' },
  { bg: 'bg-[#FEF2F2]', icon: 'text-[#D73A3A]', border: 'hover:border-[#D73A3A]', num: 'text-[#D73A3A]' },
  { bg: 'bg-[#FFFBEB]', icon: 'text-[#B48300]', border: 'hover:border-[#FCC418]', num: 'text-[#B48300]' },
  { bg: 'bg-[#EAF5FC]', icon: 'text-[#1264A3]', border: 'hover:border-[#20B9C9]', num: 'text-[#1264A3]' },
  { bg: 'bg-[#ECFDF5]', icon: 'text-[#20A99A]', border: 'hover:border-[#20A99A]', num: 'text-[#20A99A]' },
];

function PillarIcon({ id, className }: { id: string; className: string }) {
  switch (id) {
    case 'products':
      return <Stethoscope className={className} aria-hidden="true" />;
    case 'procurement':
      return <Layers className={className} aria-hidden="true" />;
    case 'biomedical':
      return <Activity className={className} aria-hidden="true" />;
    case 'consulting':
      return <Building2 className={className} aria-hidden="true" />;
    default:
      return <Cpu className={className} aria-hidden="true" />;
  }
}

export function BusinessModelSection() {
  return (
    <section id="business-model" className="py-20 lg:py-28 bg-white border-b border-slate-200/70">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#4651A7]">
              08 · How Our Business Model Works
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[#092D55] leading-[1.15]">
              One Ecosystem. Multiple Ways to Create Value.
            </h2>
          </div>
          <p className="lg:col-span-5 text-base text-[#182B3A]/75 leading-relaxed lg:text-right">
            Five interconnected business pillars working together across every hospital requirement.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-[#F5F8FB] p-6 sm:p-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200/90">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#4651A7] text-white flex items-center justify-center font-display font-extrabold text-sm shrink-0">
                HS
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#092D55]">
                  HospitalStore Connected Value Engine
                </h3>
                <p className="text-xs sm:text-sm text-[#182B3A]/70">
                  Products, procurement, engineering, consulting, and software unified for healthcare providers.
                </p>
              </div>
            </div>
            <span className="font-display text-sm sm:text-base font-bold text-[#4651A7] whitespace-nowrap">
              Create value beyond the transaction.
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            {BUSINESS_PILLARS.map((pillar, idx) => {
              const colSpan = idx < 2 ? 'md:col-span-3' : 'md:col-span-2';
              const theme = PILLAR_THEMES[idx];
              return (
                <div
                  key={pillar.id}
                  className={`${colSpan} rounded-xl bg-white border border-slate-200/90 ${theme.border} p-6 flex flex-col justify-between gap-5 transition-colors`}
                >
                  <div className="flex items-center justify-between">
                    <div className={`w-10 h-10 rounded-lg ${theme.bg} flex items-center justify-center`}>
                      <PillarIcon id={pillar.id} className={`w-5 h-5 ${theme.icon}`} />
                    </div>
                    <span className={`font-mono text-xs font-bold tabular-nums ${theme.num}`}>
                      {pillar.index}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-display text-lg font-bold text-[#092D55] leading-snug">
                      {pillar.title}
                    </h4>
                    <p className="text-sm text-[#182B3A]/75 leading-relaxed">
                      {pillar.role}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
