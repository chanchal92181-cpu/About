import { useState } from 'react';
import { Building2, ExternalLink, User, Users } from 'lucide-react';
import {
  CLIENT_INSTITUTIONS,
  LEADERSHIP_TEAM,
} from '../data/aboutData';

function LinkedInIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 10.5V16.5M8 7.5V7.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M12 16.5V10.5M12 12.5C12 11.1 13.1 10.2 14.4 10.2C15.7 10.2 16.5 11.1 16.5 12.7V16.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ClientsLeadershipSection() {
  const [teamImgError, setTeamImgError] = useState(false);
  const [linkedinNotice, setLinkedinNotice] = useState<string | null>(null);

  const marqueeItems = [...CLIENT_INSTITUTIONS, ...CLIENT_INSTITUTIONS];

  return (
    <>
      {/* SECTION 09 — TRUSTED BY HEALTHCARE INSTITUTIONS (MARQUEE) */}
      <section id="clients" className="py-20 lg:py-24 bg-[#F5F8FB] border-b border-slate-200/70 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1264A3]">
                09 · Hospitals & Healthcare Institutions We Work With
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[#092D55] leading-[1.15]">
                Trusted by Healthcare Institutions.
              </h2>
            </div>
            <p className="lg:col-span-6 text-base text-[#182B3A]/80 leading-relaxed">
              Every hospital has unique requirements. We work closely with healthcare institutions to help them source the medical equipment and hospital essentials they need — with a focus on quality, reliability and suitable solutions.
            </p>
          </div>
        </div>

        {/* Full-bleed Seamless Marquee Wall */}
        <div className="relative mt-10 hs-marquee-wrap">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#F5F8FB] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#F5F8FB] to-transparent"
          />

          <div className="hs-marquee-track gap-4 px-4">
            {marqueeItems.map((client, idx) => (
              <div
                key={`${client.id}-${idx}`}
                className="w-[240px] sm:w-[260px] shrink-0 rounded-xl bg-white border border-slate-200/90 px-5 py-4 flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-lg bg-[#EAF5FC] border border-[#1264A3]/15 flex items-center justify-center shrink-0">
                  {client.logoUrl ? (
                    <img
                      src={client.logoUrl}
                      alt={`${client.name} logo`}
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 object-contain"
                    />
                  ) : (
                    <Building2 className="w-5 h-5 text-[#1264A3]" aria-hidden="true" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-[#092D55] leading-snug line-clamp-2">
                    {client.name}
                  </p>
                  <p className="text-[11px] text-[#182B3A]/55 mt-0.5 truncate">
                    {client.city}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 — THE PEOPLE BEHIND THE VISION */}
      <section id="leadership" className="py-20 lg:py-28 bg-white border-b border-slate-200/70">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1264A3]">
                10 · Meet the People Behind the Vision
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[#092D55] leading-[1.15]">
                Building HospitalStore Takes More Than a Good Idea.
              </h2>
            </div>
            <p className="lg:col-span-6 text-base text-[#182B3A]/80 leading-relaxed">
              It takes people who understand healthcare, technology, business and the realities of running a hospital.
            </p>
          </div>

          {/* Leadership Roster: Image Placeholder -> Name -> Designation -> LinkedIn URL */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LEADERSHIP_TEAM.map((leader) => {
              const isConfigured = leader.linkedinUrl.startsWith('http');
              return (
                <div
                  key={leader.id}
                  className={`rounded-2xl border overflow-hidden flex flex-col ${
                    leader.isPlaceholder
                      ? 'bg-[#F5F8FB]/70 border-dashed border-slate-300'
                      : 'bg-[#F5F8FB] border-slate-200/90'
                  }`}
                >
                  {/* 1. Image Placeholder */}
                  <div className="aspect-[4/3] w-full bg-gradient-to-br from-[#EAF5FC] to-[#DCEEFB] border-b border-slate-200/70 flex flex-col items-center justify-center relative overflow-hidden">
                    {leader.photoUrl ? (
                      <img
                        src={leader.photoUrl}
                        alt={`${leader.name} — ${leader.designation}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-2 text-center px-4">
                        <div
                          className={`w-16 h-16 rounded-full flex items-center justify-center font-display text-xl font-extrabold ${
                            leader.isPlaceholder
                              ? 'bg-white text-[#1264A3] border border-dashed border-[#1264A3]/40'
                              : 'bg-[#092D55] text-white'
                          }`}
                        >
                          {leader.isPlaceholder ? (
                            <User className="w-6 h-6" aria-hidden="true" />
                          ) : (
                            leader.initials
                          )}
                        </div>
                        <span className="text-[11px] font-medium text-[#1264A3]/75">
                          Portrait image placeholder
                        </span>
                      </div>
                    )}
                  </div>

                  {/* 2. Name, 3. Designation, 4. LinkedIn URL */}
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4 bg-white">
                    <div className="space-y-1">
                      <h3 className="font-display text-lg font-bold text-[#092D55]">
                        {leader.name}
                      </h3>
                      <p className="text-sm font-semibold text-[#1264A3]">
                        {leader.designation}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <a
                        href={isConfigured ? leader.linkedinUrl : '#leadership'}
                        target={isConfigured ? '_blank' : undefined}
                        rel={isConfigured ? 'noopener noreferrer' : undefined}
                        onClick={(e) => {
                          if (!isConfigured) {
                            e.preventDefault();
                            setLinkedinNotice(
                              `${leader.name}'s LinkedIn URL is a configurable placeholder (${leader.linkedinUrl}).`
                            );
                          }
                        }}
                        className="inline-flex items-center gap-2 text-xs font-semibold text-[#092D55] hover:text-[#1264A3] transition-colors"
                      >
                        <LinkedInIcon className="w-4 h-4 text-[#1264A3]" />
                        <span>{isConfigured ? 'LinkedIn Profile' : 'LinkedIn URL'}</span>
                        <ExternalLink className="w-3 h-3 opacity-60" aria-hidden="true" />
                      </a>
                      {!isConfigured && (
                        <span className="text-[11px] text-[#182B3A]/45 font-mono truncate max-w-[14ch]">
                          URL slot
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {linkedinNotice && (
            <div
              role="status"
              className="rounded-xl bg-[#F5F8FB] border border-[#1264A3]/25 px-4 py-3 flex items-center justify-between gap-4 text-xs sm:text-sm text-[#092D55]"
            >
              <span>{linkedinNotice}</span>
              <button
                type="button"
                onClick={() => setLinkedinNotice(null)}
                className="text-xs font-semibold text-[#1264A3] hover:underline whitespace-nowrap cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 11 — THE TEAM THAT MAKES IT HAPPEN (FULL-WIDTH PHOTO) */}
      <section id="team" className="py-20 lg:py-28 bg-[#F5F8FB] border-b border-slate-200/70">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1264A3]">
                11 · The Team That Makes It Happen
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[#092D55] leading-[1.15]">
                One Team. Many Capabilities. One Shared Purpose.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-2">
              <p className="text-base font-medium text-[#092D55]">
                Behind every hospital requirement is a team working to get it right.
              </p>
              <p className="text-sm text-[#182B3A]/75">
                We believe the best solutions happen when different perspectives work as one.
              </p>
            </div>
          </div>

          {/* Full-Width Team Photograph */}
          <div className="w-full rounded-2xl overflow-hidden border border-slate-200/90 bg-[#092D55] relative aspect-[16/9] max-h-[580px]">
            {!teamImgError ? (
              <img
                src={`${import.meta.env.BASE_URL}assets/company/team_office.jpg`}
                alt="HospitalStore team gathered together at the office under the Together We Can Do Great Things wall"
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setTeamImgError(true)}
                className="w-full h-full object-cover block"
              />
            ) : (
              <div className="w-full h-full min-h-[340px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#092D55] to-[#1264A3] text-white gap-3">
                <Users className="w-10 h-10 text-[#20B9C9]" />
                <p className="font-display text-xl font-bold">HospitalStore 110+ Member Team</p>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#092D55]/90 via-[#092D55]/40 to-transparent p-6 sm:p-10">
              <p className="font-display text-lg sm:text-2xl font-bold text-white">
                110+ Team Members Working Across Healthcare, Engineering & Technology
              </p>
              <p className="text-xs sm:text-sm text-[#EAF5FC]/85 mt-1">
                Product Sourcing · Customer Relationships · Biomedical Expertise · Technology · Operations & Logistics
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
