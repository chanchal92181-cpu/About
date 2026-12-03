import { useState } from 'react';
import { ECOSYSTEM_NODES } from '../data/aboutData';

const NODE_POSITIONS: Record<string, { x: number; y: number; color: string }> = {
  'medical-equipment': { x: 130, y: 92, color: '#D73A3A' },
  'hospital-essentials': { x: 470, y: 92, color: '#FCC418' },
  'biomedical-engineering': { x: 525, y: 245, color: '#20B9C9' },
  'project-support': { x: 470, y: 398, color: '#4651A7' },
  consulting: { x: 130, y: 398, color: '#20A99A' },
  'digital-solutions': { x: 75, y: 245, color: '#4651A7' },
};

function renderServiceIcon(id: string, active: boolean, accentColor: string) {
  const stroke = active ? '#FFFFFF' : '#092D55';
  const accent = active ? '#FCC418' : accentColor;
  switch (id) {
    case 'medical-equipment':
      return (
        <g>
          <rect x="-11" y="-8" width="22" height="15" rx="2.5" stroke={stroke} strokeWidth="1.7" />
          <path d="M-7 0H-3L-1 -4L1.5 4L3.5 0H7" stroke={accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 'hospital-essentials':
      return (
        <g>
          <path d="M-10 4H10M-8 4V-4H3L10 0V4" stroke={stroke} strokeWidth="1.7" strokeLinejoin="round" />
          <circle cx="-6" cy="7" r="1.6" fill={accent} />
          <circle cx="6" cy="7" r="1.6" fill={accent} />
        </g>
      );
    case 'biomedical-engineering':
      return (
        <g>
          <circle cx="0" cy="0" r="9" stroke={stroke} strokeWidth="1.7" />
          <path d="M0 -4.5V4.5M-4.5 0H4.5" stroke={accent} strokeWidth="2.1" strokeLinecap="round" />
        </g>
      );
    case 'project-support':
      return (
        <g>
          <rect x="-9" y="-9" width="18" height="18" rx="3" stroke={stroke} strokeWidth="1.7" />
          <path d="M-4 -2L-1 1L5 -4" stroke={accent} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-4 5H5" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
        </g>
      );
    case 'consulting':
      return (
        <g>
          <circle cx="0" cy="-2" r="8" stroke={stroke} strokeWidth="1.7" />
          <path d="M-3 8H3M0 -6V0L3 2" stroke={accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    default:
      return (
        <g>
          <rect x="-10" y="-8" width="20" height="14" rx="2.5" stroke={stroke} strokeWidth="1.7" />
          <circle cx="-4" cy="-1" r="1.8" fill={accent} />
          <circle cx="4" cy="-1" r="1.8" fill={accent} />
          <path d="M-5 9H5" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
        </g>
      );
  }
}

export function EcosystemHubSection() {
  const [activeId, setActiveId] = useState<string>(ECOSYSTEM_NODES[0].id);
  const activeNode = ECOSYSTEM_NODES.find((n) => n.id === activeId) ?? ECOSYSTEM_NODES[0];
  const activeColor = NODE_POSITIONS[activeNode.id]?.color ?? '#4651A7';

  const cx = 300;
  const cy = 245;

  return (
    <section id="ecosystem" className="py-20 lg:py-28 bg-white border-b border-slate-200/70">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#4651A7]">
              06 · Our Connected Healthcare Ecosystem
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[#092D55] leading-[1.15]">
              One Hospital. Hundreds of Requirements. One Connected Partner.
            </h2>
          </div>
          <p className="lg:col-span-5 text-base text-[#182B3A]/80 leading-relaxed">
            From medical equipment and hospital essentials to biomedical engineering, project support, consulting and digital solutions, we help healthcare providers find the right resources for every stage of their journey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive Central Hospital SVG Hub */}
          <div className="lg:col-span-7 bg-[#F5F8FB] rounded-2xl border border-slate-200/90 p-4 sm:p-6">
            <svg
              viewBox="0 0 600 490"
              className="w-full h-auto block select-none"
              role="img"
              aria-label="Interactive hub diagram connecting a hospital to six service capabilities"
            >
              <circle cx={cx} cy={cy} r="176" fill="none" stroke="#4651A7" strokeOpacity="0.16" strokeWidth="1.2" strokeDasharray="5 5" />

              {ECOSYSTEM_NODES.map((node) => {
                const pos = NODE_POSITIONS[node.id];
                const isActive = node.id === activeId;
                return (
                  <g key={`beam-${node.id}`}>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={pos.x}
                      y2={pos.y}
                      stroke={pos.color}
                      strokeOpacity={isActive ? 0.95 : 0.25}
                      strokeWidth={isActive ? 3.2 : 1.5}
                    />
                    {isActive && (
                      <line
                        x1={cx}
                        y1={cy}
                        x2={pos.x}
                        y2={pos.y}
                        stroke="#092D55"
                        strokeWidth="2"
                        className="hs-dash-flow"
                      />
                    )}
                  </g>
                );
              })}

              <g transform={`translate(${cx}, ${cy})`}>
                <circle cx="0" cy="0" r="76" fill="#FFFFFF" stroke="#4651A7" strokeOpacity="0.24" strokeWidth="1.6" />
                <circle cx="0" cy="0" r="88" fill="none" stroke="#FCC418" strokeOpacity="0.4" strokeWidth="1.3" className="hs-node-ring" />
                <rect x="-34" y="-32" width="68" height="58" rx="6" fill="#4651A7" />
                <rect x="-46" y="-10" width="14" height="36" rx="3" fill="#092D55" />
                <rect x="32" y="-10" width="14" height="36" rx="3" fill="#092D55" />
                <circle cx="0" cy="-9" r="11" fill="#D73A3A" />
                <path d="M0 -14V-4M-5 -9H5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
                <rect x="-10" y="10" width="20" height="16" rx="2" fill="#FCC418" />
                <text
                  x="0"
                  y="46"
                  textAnchor="middle"
                  fill="#092D55"
                  fontSize="10.5"
                  fontWeight="800"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  HOSPITAL ECOSYSTEM
                </text>
              </g>

              {ECOSYSTEM_NODES.map((node) => {
                const pos = NODE_POSITIONS[node.id];
                const isActive = node.id === activeId;
                return (
                  <g
                    key={node.id}
                    transform={`translate(${pos.x}, ${pos.y})`}
                    onClick={() => setActiveId(node.id)}
                    onMouseEnter={() => setActiveId(node.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`${node.title}: ${node.description}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveId(node.id);
                      }
                    }}
                  >
                    <circle
                      cx="0"
                      cy="0"
                      r="34"
                      fill={isActive ? '#4651A7' : '#FFFFFF'}
                      stroke={pos.color}
                      strokeWidth={isActive ? 2.6 : 1.8}
                    />
                    {renderServiceIcon(node.id, isActive, pos.color)}
                    <text
                      x="0"
                      y="50"
                      textAnchor="middle"
                      fill={isActive ? '#4651A7' : '#182B3A'}
                      fontSize="11.5"
                      fontWeight={isActive ? '800' : '600'}
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {node.title}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl bg-[#4651A7] text-white p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-[#FCC418]">
                <span>Capability {activeNode.index}</span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: activeColor }} aria-hidden="true" />
                  Connected Node
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white">{activeNode.title}</h3>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed">{activeNode.description}</p>
              <p className="text-xs font-medium text-[#FCC418] pt-2 border-t border-white/15">
                {activeNode.tags.join('  ·  ')}
              </p>
            </div>

            <div className="divide-y divide-slate-200/80 border border-slate-200/90 rounded-2xl bg-white overflow-hidden">
              {ECOSYSTEM_NODES.map((node) => {
                const isActive = node.id === activeId;
                const nodeColor = NODE_POSITIONS[node.id]?.color ?? '#4651A7';
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveId(node.id)}
                    className={`w-full px-5 py-3.5 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      isActive ? 'bg-[#EEF0FA] text-[#092D55]' : 'hover:bg-[#F5F8FB] text-[#182B3A]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className="font-mono text-xs font-bold tabular-nums"
                        style={{ color: nodeColor === '#FCC418' ? '#B48300' : nodeColor }}
                      >
                        {node.index}
                      </span>
                      <span className={`text-sm font-semibold ${isActive ? 'text-[#092D55]' : 'text-[#182B3A]'}`}>
                        {node.title}
                      </span>
                    </div>
                    <span
                      className={`text-xs font-semibold ${
                        isActive ? 'text-[#4651A7]' : 'text-slate-400'
                      }`}
                    >
                      {isActive ? 'Active' : 'Inspect'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
