import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Phone } from 'lucide-react';
import { HERO_SLIDES } from '../data/securityData';
import ResilientImage from './ResilientImage';

interface HeroCarouselProps {
  onNavigate: (id: string) => void;
}

export default function HeroCarousel({ onNavigate }: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = HERO_SLIDES.length;

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(goToNext, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, goToNext]);

  const activeSlide = HERO_SLIDES[currentIndex];

  return (
    <section
      id="home"
      aria-label="Hero showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full min-h-[480px] sm:min-h-[calc(100svh-75px)] max-h-[960px] flex flex-col justify-between overflow-hidden bg-[#172033]"
    >
      {/* Background Carousel Slides */}
      <div className="absolute inset-0 w-full h-full">
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === currentIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-out ${
                isCurrent ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <ResilientImage
                src={slide.image}
                alt={slide.alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                fallbackTitle={slide.focusLabel}
                className={`absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[6000ms] ease-out ${
                  isCurrent ? 'scale-105' : 'scale-100'
                }`}
              />
            </div>
          );
        })}

        {/* Measured Dark Contrast Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0C1428]/90 via-[#0C1428]/70 to-[#0C1428]/35 z-10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0C1428]/80 via-transparent to-[#0C1428]/25 z-10"
        />
      </div>

      {/* Hero Foreground Copy (Vertically Centered in Viewport) */}
      <div className="relative z-20 w-full px-4 sm:px-5 md:px-6 lg:px-8 xl:px-10 my-auto py-8 sm:py-10">
        <div>
          <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-[#F00000] tracking-wide mb-3 whitespace-nowrap animate-hero-item">
            <span>VARAHI SECURITY SERVICES</span>
            <span aria-hidden="true" className="text-white/40">
              /
            </span>
            <span
              key={activeSlide.id}
              className="text-slate-200 truncate animate-grid-switch"
            >
              {activeSlide.focusLabel}
            </span>
          </div>

          <h1
            className="font-display font-extrabold text-white tracking-tight leading-[1.1] mb-3 md:whitespace-nowrap animate-hero-item [animation-delay:80ms]"
            style={{
              fontSize: 'clamp(1.85rem, 3.8vw, 3.5rem)',
            }}
          >
            Your Safety, Our Responsibility.
          </h1>

          <p className="font-display text-base sm:text-lg lg:text-xl font-semibold text-slate-100 mb-2.5 md:whitespace-nowrap animate-hero-item [animation-delay:150ms]">
            Professional Security Solutions You Can Trust.
          </p>

          <p className="text-sm sm:text-base lg:text-[17px] text-slate-200/90 leading-relaxed max-w-xl lg:max-w-2xl text-justify mb-6 animate-hero-item [animation-delay:220ms]">
            Providing reliable, disciplined, and professional security services to
            protect your people, property, and business.
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 animate-hero-item [animation-delay:290ms]">
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('services');
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#F00000] hover:bg-[#D10000] rounded-lg shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#112B99] hover:bg-[#0D2278] border border-white/25 rounded-lg shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Phone className="w-4 h-4 text-[#D58A2B]" aria-hidden="true" />
              <span>Contact Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Carousel Controls Bar */}
      <div className="relative z-20 w-full pb-5 sm:pb-7">
        <div className="w-full px-4 sm:px-5 md:px-6 lg:px-8 xl:px-10 flex items-center justify-between gap-4">
          {/* Active Slide Caption + Pagination Dots */}
          <div className="flex items-center gap-4">
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Hero slide selection"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isSelected = idx === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Show slide ${idx + 1}: ${slide.focusLabel}`}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isSelected
                        ? 'w-8 bg-[#F00000]'
                        : 'w-2.5 bg-white/50 hover:bg-white/80'
                    }`}
                  />
                );
              })}
            </div>
            <p
              key={activeSlide.id}
              className="hidden md:block text-xs text-slate-200/85 truncate max-w-md animate-grid-switch"
            >
              {activeSlide.caption}
            </p>
          </div>

          {/* Previous / Next Buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous security showcase slide"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-[#172033]/75 hover:bg-[#112B99] hover:border-[#F00000]/60 border border-white/20 text-white flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next security showcase slide"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-[#172033]/75 hover:bg-[#112B99] hover:border-[#F00000]/60 border border-white/20 text-white flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
