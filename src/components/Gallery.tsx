import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/securityData';
import ResilientImage from './ResilientImage';
import Reveal from './Reveal';

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem: GalleryItem | null =
    activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="py-3.5 sm:py-4 lg:py-5 bg-[#FFFFFF] border-b border-slate-200/70 scroll-mt-20"
    >
      <div className="w-full px-4 sm:px-5 md:px-6 lg:px-8 xl:px-10">
        <Reveal className="mb-4 sm:mb-5">
          <p className="text-xs sm:text-sm font-semibold text-[#F00000] tracking-wide mb-0.5 whitespace-nowrap">
            Field Operations Showcase
          </p>
          <h2
            id="gallery-heading"
            className="font-display font-bold text-2xl sm:text-3xl lg:text-[32px] text-[#112B99] tracking-tight mb-1 sm:whitespace-nowrap"
          >
            Security Operations Gallery
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed xl:whitespace-nowrap">
            A closer look at our uniformed personnel, perimeter checkpoints,
            event teams, and monitoring facilities in action. Click any photo to
            inspect in full view.
          </p>
        </Reveal>

        {/* 3x3 Responsive Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GALLERY_ITEMS.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 3) * 60}>
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${item.title} in full screen`}
                className="group relative w-full text-left rounded-2xl overflow-hidden border-2 border-[#F00000] bg-slate-900 service-card-premium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F00000]"
              >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <ResilientImage
                  src={item.image}
                  alt={item.alt}
                  fallbackTitle={item.title}
                  className={`w-full h-full object-cover ${
                    item.imagePosition ?? 'object-center'
                  } transition-transform duration-300 ease-out group-hover:scale-105`}
                />
              </div>

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#240606]/90 via-[#0C1428]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
              />

              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                <div className="flex items-center gap-2 text-xs text-[#F00000] font-semibold mb-1">
                  <span>{item.category}</span>
                  <span aria-hidden="true" className="text-white/45">
                    ·
                  </span>
                  <span className="text-slate-200">{item.location}</span>
                </div>
                <h3 className="font-display font-semibold text-base sm:text-lg text-white">
                  {item.title}
                </h3>
              </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal with React Portal (covers full screen & fits viewport) */}
      {activeItem !== null &&
        activeIndex !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={closeLightbox}
            className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-md flex flex-col justify-between select-none animate-modal-backdrop"
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full flex items-center justify-between px-4 sm:px-8 py-3 bg-[#0A1020]/90 border-b border-white/10 z-20 shrink-0"
            >
              <div className="min-w-0 pr-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#F00000] mb-0.5">
                  <span>{activeItem.category}</span>
                  <span className="text-white/40">·</span>
                  <span className="text-slate-300">{activeItem.location}</span>
                </div>
                <h3 className="font-display font-bold text-base sm:text-lg text-white truncate">
                  {activeItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                <span className="font-mono text-xs sm:text-sm text-slate-300 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(GALLERY_ITEMS.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close fullscreen view"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/10 hover:bg-[#F00000] border border-white/20 text-white flex items-center justify-center transition-all duration-200 cursor-pointer shadow-lg hover:scale-105"
                >
                  <X className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Middle Stage: Image strictly fitted to screen */}
            <div
              onClick={closeLightbox}
              className="relative flex-1 w-full min-h-0 flex items-center justify-center px-3 sm:px-14 md:px-20 py-2 sm:py-3 overflow-hidden"
            >
              {/* Previous Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous gallery image"
                className="absolute left-2 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/70 hover:bg-[#112B99] border border-white/25 text-white flex items-center justify-center transition-all duration-200 cursor-pointer shadow-2xl hover:scale-110 active:scale-95"
              >
                <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true" />
              </button>

              {/* Centered Image */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-full max-w-full flex items-center justify-center rounded-xl overflow-hidden shadow-2xl border border-white/15 bg-black/60"
              >
                <ResilientImage
                  src={activeItem.image}
                  alt={activeItem.alt}
                  loading="eager"
                  fallbackTitle={activeItem.title}
                  className="max-h-[calc(100vh-170px)] max-w-[calc(100vw-24px)] sm:max-w-[calc(100vw-160px)] w-auto h-auto object-contain rounded-xl select-none"
                />
              </div>

              {/* Next Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next gallery image"
                className="absolute right-2 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/70 hover:bg-[#112B99] border border-white/25 text-white flex items-center justify-center transition-all duration-200 cursor-pointer shadow-2xl hover:scale-110 active:scale-95"
              >
                <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true" />
              </button>
            </div>

            {/* Bottom Caption Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full px-4 sm:px-8 py-3 bg-[#0A1020]/90 border-t border-white/10 z-20 shrink-0 text-center"
            >
              <p className="max-w-3xl mx-auto text-xs sm:text-sm text-slate-200 leading-relaxed drop-shadow">
                {activeItem.description}
              </p>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
