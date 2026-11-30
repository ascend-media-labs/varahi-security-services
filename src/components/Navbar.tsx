import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { BRAND_LOGO_URL, CONTACT_INFO, NAV_ITEMS } from '../data/securityData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_12px_32px_-12px_rgba(23,32,51,0.16)] border-b border-[#D58A2B]/30'
          : 'bg-white/98 backdrop-blur-xs shadow-[0_4px_16px_-8px_rgba(23,32,51,0.08)] border-b border-slate-200/90'
      }`}
    >
      {/* Precision Tri-Color Brand Crest Strip */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#102FAD] via-[#D58A2B] to-[#F00000]"
      />

      <div className="w-full px-3 sm:px-5 md:px-6 lg:px-8 xl:px-10 h-16 sm:h-[72px] flex items-center justify-between gap-2 md:gap-4 lg:gap-6">
        {/* Zone 1: Official Logo + Executive Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="group flex items-center gap-2 sm:gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102FAD] rounded-lg"
        >
          <div className="p-0.5 sm:p-1 rounded-lg bg-white border border-slate-200/90 shadow-2xs transition-transform duration-200 group-hover:scale-[1.03]">
            <img
              src={BRAND_LOGO_URL}
              alt="VARAHI SECURITY SERVICES Official Logo"
              className="h-8 sm:h-9 lg:h-10 w-auto object-contain shrink-0"
            />
          </div>
          <span className="font-display font-extrabold text-[12.5px] sm:text-sm md:text-[13px] lg:text-[15.5px] xl:text-[17px] tracking-tight whitespace-nowrap">
            <span className="text-[#172033] group-hover:text-[#102FAD] transition-colors">
              VARAHI SECURITY{' '}
            </span>
            <span className="text-gradient-red-animated">SERVICES</span>
          </span>
        </a>

        {/* Zone 2: Executive Navigation Rail (Visible from 768px+) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-3.5 lg:gap-6 xl:gap-7 px-3.5 lg:px-5 py-1.5 rounded-xl bg-[#F8FAFC] border border-slate-200/80"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative py-1.5 text-[12.5px] lg:text-[13.5px] xl:text-[14px] tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102FAD] ${
                  isActive
                    ? 'text-[#102FAD] font-bold'
                    : 'text-[#172033]/80 font-semibold hover:text-[#102FAD]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full transition-transform duration-200 origin-center ${
                    isActive
                      ? 'bg-gradient-to-r from-[#102FAD] via-[#D58A2B] to-[#F00000] scale-x-100'
                      : 'bg-[#F00000] scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Executive Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className="hidden md:inline-flex items-center justify-center gap-1.5 px-3.5 lg:px-5 py-2 lg:py-2.5 text-[12.5px] lg:text-sm font-semibold text-white bg-[#102FAD] hover:bg-[#F00000] rounded-lg border border-[#D58A2B]/45 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102FAD]"
          >
            <span>Contact Us</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#D58A2B] transition-colors"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#172033] hover:border-[#102FAD]/40 hover:text-[#102FAD] transition-colors focus-visible:outline-2 focus-visible:outline-[#102FAD]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-200 ease-out bg-white/98 backdrop-blur-md border-t border-slate-200/80 ${
          mobileOpen
            ? 'max-h-[420px] opacity-100 shadow-lg'
            : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <nav
          aria-label="Mobile Navigation"
          className="px-4 py-4 flex flex-col divide-y divide-slate-100"
        >
          <div className="flex flex-col gap-1 pb-3">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-[#102FAD]/8 text-[#102FAD] font-bold'
                      : 'text-[#172033] font-medium hover:bg-slate-50'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="w-5 h-0.5 rounded-full bg-gradient-to-r from-[#102FAD] to-[#F00000]"
                    />
                  )}
                </a>
              );
            })}
          </div>

          <div className="pt-3 flex flex-col gap-2.5">
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-mono font-medium text-[#172033] bg-[#F8FAFC] border border-slate-200 rounded-lg"
            >
              <Phone className="w-4 h-4 text-[#D58A2B]" aria-hidden="true" />
              <span>{CONTACT_INFO.phoneDisplay}</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('contact');
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#102FAD] hover:bg-[#F00000] rounded-lg border border-[#D58A2B]/40 transition-colors"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="w-4 h-4 text-[#D58A2B]" aria-hidden="true" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
