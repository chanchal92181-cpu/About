import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { EXPO_GALLERY_ITEMS, type ExpoPhotoItem } from '../data/aboutData';

const CATEGORIES: Array<'All' | ExpoPhotoItem['category']> = [
  'All',
  'Healthcare Expos',
  'Speaking',
  'Platform Showcase',
];

export function ExpoGallerySection() {
  const [filter, setFilter] = useState<'All' | ExpoPhotoItem['category']>('All');
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});

  const visibleItems =
    filter === 'All'
      ? EXPO_GALLERY_ITEMS
      : EXPO_GALLERY_ITEMS.filter((item) => item.category === filter);

  const activeIdx = lightboxId ? visibleItems.findIndex((i) => i.id === lightboxId) : -1;
  const activeItem = activeIdx >= 0 ? visibleItems[activeIdx] : null;

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxId(null);
      } else if (e.key === 'ArrowRight') {
        const next = visibleItems[(activeIdx + 1) % visibleItems.length];
        if (next) setLightboxId(next.id);
      } else if (e.key === 'ArrowLeft') {
        const prev = visibleItems[(activeIdx - 1 + visibleItems.length) % visibleItems.length];
        if (prev) setLightboxId(prev.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeItem, activeIdx, visibleItems]);

  return (
    <section id="events" className="py-20 lg:py-28 bg-[#F5F8FB] border-b border-slate-200/70">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-10">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1264A3]">
              12 · News, Events & Expo Gallery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[#092D55] leading-[1.15]">
              Where Healthcare Meets Innovation.
            </h2>
            <p className="text-base text-[#182B3A]/75 leading-relaxed">
              Moments from healthcare planning conferences, national medical equipment expos, speaking engagements, and platform showcases.
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg self-start lg:self-auto" role="group" aria-label="Filter gallery by event category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === cat
                    ? 'bg-[#092D55] text-white'
                    : 'text-[#182B3A]/70 hover:text-[#092D55]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Asymmetric Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {visibleItems.map((item, idx) => {
            const spanClass =
              idx === 0
                ? 'md:col-span-5'
                : idx === 1
                ? 'md:col-span-7'
                : idx === 2
                ? 'md:col-span-4'
                : idx === 3
                ? 'md:col-span-4'
                : idx === 4
                ? 'md:col-span-4'
                : 'md:col-span-12';

            const heightClass = idx === 5 ? 'h-[280px] sm:h-[340px]' : 'h-[280px] sm:h-[320px]';

            return (
              <article
                key={item.id}
                className={`${spanClass} group rounded-2xl overflow-hidden bg-white border border-slate-200/90 flex flex-col`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxId(item.id)}
                  className={`relative w-full ${heightClass} overflow-hidden bg-[#092D55] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1264A3]`}
                  aria-label={`Expand photo: ${item.title}`}
                >
                  {!brokenIds[item.id] ? (
                    <img
                      src={item.imageUrl}
                      alt={`${item.title} (${item.year})`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => setBrokenIds((prev) => ({ ...prev, [item.id]: true }))}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#092D55] to-[#1264A3] text-white p-6 text-center">
                      <span className="font-display font-bold">{item.title}</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#092D55]/75 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                  <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-lg bg-white/92 text-[#092D55] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-xs">
                    <Expand className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>

                <div className="p-5 sm:p-6 space-y-2 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-[#1264A3] font-medium">
                      <span className="font-mono font-semibold tabular-nums">{item.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#092D55] leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#182B3A]/75 leading-relaxed">{item.caption}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-[#092D55]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setLightboxId(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200">
              <div className="flex items-center gap-2 text-xs font-medium text-[#1264A3]">
                <span className="font-mono font-semibold tabular-nums">{activeItem.year}</span>
                <span aria-hidden="true">·</span>
                <span>{activeItem.category}</span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxId(null)}
                className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-[#092D55] cursor-pointer"
                aria-label="Close photo viewer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#092D55] max-h-[65vh] flex items-center justify-center overflow-hidden">
              <img
                src={activeItem.imageUrl}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[65vh] w-auto object-contain"
              />
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-display text-lg font-bold text-[#092D55]">{activeItem.title}</h3>
                <p className="text-sm text-[#182B3A]/75">{activeItem.caption}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const prev = visibleItems[(activeIdx - 1 + visibleItems.length) % visibleItems.length];
                    if (prev) setLightboxId(prev.id);
                  }}
                  className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-[#092D55] hover:bg-[#EAF5FC] cursor-pointer"
                  aria-label="Previous event photo"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = visibleItems[(activeIdx + 1) % visibleItems.length];
                    if (next) setLightboxId(next.id);
                  }}
                  className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-[#092D55] hover:bg-[#EAF5FC] cursor-pointer"
                  aria-label="Next event photo"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
