import {
  ArrowUpRight,
  ChevronRight,
  ChevronUp,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  BRAND_LOGO_URL,
  CONTACT_INFO,
  NAV_ITEMS,
} from '../data/securityData';
import Reveal from './Reveal';

interface FooterProps {
  onNavigate: (id: string, targetId?: string) => void;
  onSelectService?: (serviceId: string) => void;
}

interface FooterServiceItem {
  id: string;
  name: string;
}

const FOOTER_SERVICES: FooterServiceItem[] = [
  { id: 'gate-pass', name: 'Gate Pass' },
  { id: 'visitor-pass', name: 'Visitor Pass' },
  { id: 'staff-movement-register', name: 'Staff Movement Register' },
  { id: 'inward-register', name: 'Inward Register' },
  { id: 'outward-register', name: 'Outward Register' },
  { id: 'information-register', name: 'Information Register' },
  { id: 'vehicle-movement-register', name: 'Vehicle Movement Register' },
  { id: 'complete-safety-check', name: 'Complete Safety Check' },
];

export default function Footer({ onNavigate, onSelectService }: FooterProps) {
  return (
    <footer className="relative bg-[#131B2E] text-slate-300 overflow-hidden">
      {/* Precision Dual-Color Brand Strip */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#112B99] to-[#F00000]"
      />

      {/* Subtle Ambient Architectural Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(17,43,153,0.25),transparent_48%)]"
      />

      <div className="relative z-10 w-full px-4 sm:px-5 md:px-6 lg:px-8 xl:px-10 pt-4 sm:pt-5 pb-4">
        {/* Executive Dispatch CTA Banner */}
        <Reveal>
          <div className="mb-4 sm:mb-5 px-4 py-3.5 sm:px-5 sm:py-4 rounded-2xl bg-[#1A243B]/90 border-2 border-[#F00000] shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3 card-glow-dark">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-[#F00000] tracking-wide mb-0.5">
              24/7 Security Operations & Rapid Deployment
            </p>
            <h2 className="font-display font-bold text-base sm:text-lg text-white tracking-tight">
              Need Trained Personnel for Your Site or Event?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-white/8 hover:bg-white/14 border border-white/15 rounded-lg transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#F00000]" aria-hidden="true" />
              <span className="tabular-nums">{CONTACT_INFO.phoneDisplay}</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#F00000] hover:bg-[#D10000] rounded-lg shadow-sm transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Request Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
        </Reveal>

        {/* 4-Column Corporate Footer Grid */}
        <Reveal delay={80}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
          {/* Column 1: Logo + Brand Summary */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center mb-3 transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-lg"
            >
              <img
                src={BRAND_LOGO_URL}
                alt="VARAHI SECURITY SERVICES Official Logo"
                className="h-16 sm:h-20 w-auto object-contain drop-shadow-md"
              />
            </a>
            <h3 className="font-display font-bold text-sm sm:text-base text-white tracking-tight mb-1.5">
              VARAHI SECURITY SERVICES
            </h3>
            <p className="text-xs sm:text-[13px] text-slate-300/85 leading-relaxed text-justify mb-3">
              Disciplined, trained, and dependable security personnel protecting
              businesses, industrial sites, events, and residential communities.
            </p>
            <div className="inline-flex items-center gap-2 text-[11px] font-medium text-slate-200 bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5">
              <ShieldCheck
                className="w-3.5 h-3.5 text-[#F00000] shrink-0"
                aria-hidden="true"
              />
              <span>Vetted Guards · 24/7 Field Supervision</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-sm text-white tracking-wide mb-1">
              Quick Links
            </h3>
            <div
              aria-hidden="true"
              className="w-7 h-0.5 rounded-full bg-[#112B99] mb-2.5"
            />
            <ul className="space-y-1.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="group inline-flex items-center gap-1.5 text-[13px] text-slate-300 hover:text-white transition-colors"
                  >
                    <ChevronRight
                      className="w-3.5 h-3.5 text-[#112B99] transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-bold text-sm text-white tracking-wide mb-1">
              Our Services
            </h3>
            <div
              aria-hidden="true"
              className="w-7 h-0.5 rounded-full bg-[#F00000] mb-2.5"
            />
            <ul className="space-y-1.5">
              {FOOTER_SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`#service/${service.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      if (onSelectService) {
                        onSelectService(service.id);
                      } else {
                        onNavigate('services', service.id);
                      }
                    }}
                    className="group inline-flex items-center gap-1.5 text-[13px] text-slate-300 hover:text-white transition-colors"
                  >
                    <ChevronRight
                      className="w-3.5 h-3.5 text-[#F00000] transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    <span>{service.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information & Official Social Icons */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-bold text-sm text-white tracking-wide mb-1">
              Contact Information
            </h3>
            <div
              aria-hidden="true"
              className="w-7 h-0.5 rounded-full bg-[#112B99] mb-2.5"
            />
            <ul className="space-y-2 text-[13px]">
              <li className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-md bg-[#112B99]/40 border border-white/10 text-[#F00000] flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <div>
                  <span className="block text-[11px] text-slate-400 leading-none mb-0.5">
                    Helpline
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="font-medium text-white hover:text-[#F00000] transition-colors tabular-nums"
                    >
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                    <a
                      href={CONTACT_INFO.secondaryPhoneHref}
                      className="font-medium text-slate-200 hover:text-[#F00000] transition-colors tabular-nums"
                    >
                      {CONTACT_INFO.secondaryPhoneDisplay}
                    </a>
                  </div>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-md bg-[#112B99]/40 border border-white/10 text-[#F00000] flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="block text-[11px] text-slate-400 leading-none mb-0.5">
                    Email
                  </span>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="text-slate-200 hover:text-white transition-colors break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-md bg-[#112B99]/40 border border-white/10 text-[#F00000] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <div>
                  <span className="block text-[11px] text-slate-400 leading-none mb-0.5">
                    Head Office & Training Center
                  </span>
                  <p className="text-slate-300/90 leading-snug mb-1">
                    {CONTACT_INFO.addressLine1}, {CONTACT_INFO.addressLine2}
                  </p>
                  <a
                    href={CONTACT_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300/90 hover:text-white transition-colors leading-snug block group"
                  >
                    <span>Training Center: {CONTACT_INFO.trainingCenter}</span>
                    <span className="block text-[10.5px] text-[#F00000] group-hover:underline mt-0.5">
                      View on Google Maps →
                    </span>
                  </a>
                </div>
              </li>
            </ul>

            {/* Official Social Media Links */}
            <div className="flex flex-wrap items-center gap-2 mt-3.5">
              {/* Facebook */}
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VARAHI SECURITY SERVICES on Facebook"
                title="Facebook"
                className="w-8 h-8 rounded-full bg-[#1877F2] hover:scale-110 text-white shadow-sm transition-transform duration-150 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4"
                  aria-hidden="true"
                >
                  <path d="M13.5 21v-7.5h2.5l.375-3H13.5V8.625c0-.87.24-1.463 1.488-1.463h1.59V4.477A21.4 21.4 0 0 0 14.26 4.35c-2.295 0-3.866 1.401-3.866 3.974V10.5H7.8v3h2.594V21h3.106Z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VARAHI SECURITY SERVICES on LinkedIn"
                title="LinkedIn"
                className="w-8 h-8 rounded-full bg-[#0A66C2] hover:scale-110 text-white shadow-sm transition-transform duration-150 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-3.5 h-3.5"
                  aria-hidden="true"
                >
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VARAHI SECURITY SERVICES on Instagram"
                title="Instagram"
                className="w-8 h-8 rounded-full hover:scale-110 text-white shadow-sm transition-transform duration-150 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                  aria-hidden="true"
                >
                  <rect width="16" height="16" x="4" y="4" rx="4.5" />
                  <circle cx="12" cy="12" r="3.6" />
                  <circle
                    cx="16.8"
                    cy="7.2"
                    r="0.9"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VARAHI SECURITY SERVICES on YouTube"
                title="YouTube"
                className="w-8 h-8 rounded-full bg-[#FF0000] hover:scale-110 text-white shadow-sm transition-transform duration-150 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4"
                  aria-hidden="true"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
                </svg>
              </a>

              {/* X (Twitter) */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VARAHI SECURITY SERVICES on X"
                title="X (Twitter)"
                className="w-8 h-8 rounded-full bg-black border border-white/20 hover:scale-110 text-white shadow-sm transition-transform duration-150 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-3.5 h-3.5"
                  aria-hidden="true"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231L18.244 2.25Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        </Reveal>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#0D1322]">
        <div className="w-full px-4 sm:px-5 md:px-6 lg:px-8 xl:px-10 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p className="text-center sm:text-left">
            © 2026 VARAHI SECURITY SERVICES. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-center sm:text-right font-semibold text-[#F00000]">
              Your Safety, Our Responsibility.
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 text-[11.5px] text-slate-300 hover:text-white transition-colors cursor-pointer py-1 px-2 rounded hover:bg-white/5"
              aria-label="Scroll to top of page"
            >
              <span>Back to Top</span>
              <ChevronUp className="w-3.5 h-3.5 text-[#F00000]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
