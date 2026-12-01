import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  CONTACT_INFO,
  SERVICES,
  type ServiceItem,
} from '../data/securityData';
import ResilientImage from './ResilientImage';
import Reveal from './Reveal';

interface ServiceDetailProps {
  service: ServiceItem;
  onBack: () => void;
  onSelectService: (serviceId: string) => void;
  onNavigate: (id: string, targetId?: string) => void;
}

export default function ServiceDetail({
  service,
  onBack,
  onSelectService,
  onNavigate,
}: ServiceDetailProps) {
  const currentIndex = SERVICES.findIndex((s) => s.id === service.id);
  const prevService =
    currentIndex > 0 ? SERVICES[currentIndex - 1] : SERVICES[SERVICES.length - 1];
  const nextService =
    currentIndex < SERVICES.length - 1 ? SERVICES[currentIndex + 1] : SERVICES[0];

  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello VARAHI SECURITY SERVICES, I would like detailed information about your "${service.title}" security service.`
  )}`;

  return (
    <article
      aria-labelledby="service-detail-heading"
      className="bg-white text-[#172033] py-3.5 sm:py-4 lg:py-5"
    >
      <div className="w-full px-4 sm:px-5 md:px-6 lg:px-8 xl:px-10">
        {/* Top Breadcrumb Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-4 border-b border-slate-200">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#112B99] hover:text-[#F00000] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All Services</span>
          </button>

          <nav
            aria-label="Service breadcrumb"
            className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500"
          >
            <button
              type="button"
              onClick={onBack}
              className="hover:text-[#112B99] transition-colors cursor-pointer"
            >
              Services
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#F00000] font-semibold">{service.category}</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#112B99] font-semibold">{service.title}</span>
          </nav>
        </div>

        {/* Hero Split Section (Open Full-Page Layout, No Cards) */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch pb-5 border-b border-slate-200">
            {/* Image Column */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 min-h-[240px] sm:min-h-[280px] lg:min-h-0 w-full overflow-hidden rounded-xl bg-slate-900">
                <ResilientImage
                  src={service.image}
                  alt={service.alt}
                  loading="eager"
                  fallbackTitle={service.title}
                  className={`w-full h-full object-cover lg:absolute lg:inset-0 ${
                    service.imagePosition ?? 'object-center'
                  }`}
                />
              </div>
            </div>

            {/* Text Overview Column */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs font-bold text-[#F00000] tracking-wider uppercase mb-1">
                  {service.number} · {service.category}
                </p>
                <h1
                  id="service-detail-heading"
                  className="font-display font-extrabold text-2xl sm:text-3xl lg:text-[34px] text-[#112B99] tracking-tight leading-tight mb-2.5"
                >
                  {service.title}
                </h1>

                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed text-justify mb-4">
                  {service.overview}
                </p>

                {/* Inline Specifications Strip (No Card Boxes) */}
                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-3 mb-4 border-y border-slate-200">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-0.5">
                      Shift Coverage
                    </dt>
                    <dd className="text-xs sm:text-sm font-bold text-[#112B99]">
                      {service.shiftCoverage}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-0.5">
                      Verification Mode
                    </dt>
                    <dd className="text-xs sm:text-sm font-bold text-[#112B99]">
                      {service.verificationMode}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-0.5">
                      Deployment Scope
                    </dt>
                    <dd className="text-xs sm:text-sm font-semibold text-slate-800">
                      {service.applicableSites}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Direct Inquiry Actions */}
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#F00000] hover:bg-[#D10000] rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>

                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#112B99] hover:bg-[#0D2278] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {CONTACT_INFO.phoneDisplay}</span>
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs sm:text-sm font-semibold text-[#112B99] hover:text-[#F00000] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Open Contact Form</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Standard Operating Procedure (Open Numbered Rows, No Cards) */}
        <Reveal delay={60}>
          <section
            aria-labelledby="sop-heading"
            className="py-4 sm:py-5 border-b border-slate-200"
          >
            <p className="text-xs font-bold text-[#F00000] uppercase tracking-wide mb-0.5">
              Execution Protocol
            </p>
            <h2
              id="sop-heading"
              className="font-display font-bold text-lg sm:text-xl text-[#112B99] mb-3"
            >
              Standard Operating Procedure
            </h2>

            <ol className="divide-y divide-slate-200">
              {service.procedures.map((proc, index) => (
                <li
                  key={proc.step}
                  className="py-2.5 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-6 items-baseline"
                >
                  <div className="md:col-span-4 flex items-baseline gap-2.5">
                    <span className="font-mono text-xs sm:text-sm font-bold text-[#F00000] tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display font-bold text-sm sm:text-base text-[#112B99]">
                      {proc.step}
                    </h3>
                  </div>
                  <p className="md:col-span-8 text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
                    {proc.detail}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </Reveal>

        {/* Key Operational Benefits (Open Two-Column Checklist, No Cards) */}
        <Reveal delay={100}>
          <section
            aria-labelledby="benefits-heading"
            className="py-4 sm:py-5 border-b border-slate-200"
          >
            <p className="text-xs font-bold text-[#F00000] uppercase tracking-wide mb-0.5">
              Why It Matters
            </p>
            <h2
              id="benefits-heading"
              className="font-display font-bold text-lg sm:text-xl text-[#112B99] mb-3"
            >
              Operational Benefits & Site Accountability
            </h2>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
              {service.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#F00000] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* Bottom Open Pagination Strip Across All 8 Services */}
        <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectService(prevService.id)}
            className="group inline-flex items-center gap-3 text-left cursor-pointer"
          >
            <ArrowLeft
              className="w-4 h-4 text-[#F00000] transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Previous Service
              </span>
              <span className="font-display font-bold text-sm sm:text-base text-[#112B99] group-hover:text-[#F00000] transition-colors">
                {prevService.number} · {prevService.title}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectService(nextService.id)}
            className="group inline-flex items-center gap-3 text-right sm:ml-auto cursor-pointer"
          >
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Next Service
              </span>
              <span className="font-display font-bold text-sm sm:text-base text-[#112B99] group-hover:text-[#F00000] transition-colors">
                {nextService.number} · {nextService.title}
              </span>
            </div>
            <ArrowRight
              className="w-4 h-4 text-[#F00000] transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  );
}
