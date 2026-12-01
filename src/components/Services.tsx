import { useEffect, useState } from 'react';
import {
  Briefcase,
  Building2,
  ClipboardCheck,
  Factory,
  Home,
  ShieldCheck,
  Store,
  Truck,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  SERVICES,
  type ServiceCategory,
  type ServiceItem,
} from '../data/securityData';
import ResilientImage from './ResilientImage';
import Reveal from './Reveal';

const FILTER_CATEGORIES: ServiceCategory[] = [
  'All',
  'Gate & Access',
  'Movement & Logs',
  'Material & Dispatch',
  'Safety & Check',
];

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const props = { className: 'w-5 h-5', 'aria-hidden': true as const };
  switch (name) {
    case 'Building2':
      return <Building2 {...props} />;
    case 'Factory':
      return <Factory {...props} />;
    case 'Home':
      return <Home {...props} />;
    case 'Store':
      return <Store {...props} />;
    case 'Users':
      return <Users {...props} />;
    case 'UserCheck':
      return <UserCheck {...props} />;
    case 'Briefcase':
      return <Briefcase {...props} />;
    case 'ShieldCheck':
      return <ShieldCheck {...props} />;
    case 'ClipboardCheck':
      return <ClipboardCheck {...props} />;
    case 'Truck':
      return <Truck {...props} />;
  }
}

interface ServicesProps {
  onNavigate?: (id: string, targetId?: string) => void;
  onSelectService?: (serviceId: string) => void;
}

export default function Services({
  onNavigate: _onNavigate,
  onSelectService,
}: ServicesProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategory>('All');

  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (SERVICES.some((s) => s.id === hash)) {
        setSelectedCategory('All');
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 80);
      }
    };

    scrollToHash();
    window.addEventListener('hashchange', scrollToHash);
    return () => window.removeEventListener('hashchange', scrollToHash);
  }, []);

  const visibleServices =
    selectedCategory === 'All'
      ? SERVICES
      : SERVICES.filter((service) => service.category === selectedCategory);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-3.5 sm:py-4 lg:py-5 bg-[#F8FAFC] border-b border-slate-200/70 scroll-mt-20"
    >
      <div className="w-full px-4 sm:px-5 md:px-6 lg:px-8 xl:px-10">
        {/* Section Header + Filter Bar */}
        <Reveal className="mb-4 sm:mb-5">
          <p className="text-xs sm:text-sm font-semibold text-[#F00000] tracking-wide mb-0.5 whitespace-nowrap">
            Specialized Protection & Site Records
          </p>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-1.5">
            <h2
              id="services-heading"
              className="font-display font-bold text-2xl sm:text-3xl lg:text-[32px] text-[#112B99] tracking-tight sm:whitespace-nowrap"
            >
              Security Services & Site Records
            </h2>

            {/* Interactive Filter Controls */}
            {SERVICES.length > 0 && (
              <div
                role="tablist"
                aria-label="Filter security services by sector"
                className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-slate-200 rounded-xl self-start lg:self-auto"
              >
                {FILTER_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#112B99] ${isActive
                        ? 'bg-[#112B99] text-white'
                        : 'text-slate-600 hover:text-[#112B99] hover:bg-slate-100'
                        }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed xl:whitespace-nowrap">
            Comprehensive gatehouse guarding, visitor access management, movement logging, and complete safety inspections across every deployment.
          </p>
        </Reveal>

        {/* Responsive Service Cards Grid */}
        {visibleServices.length > 0 && (
          <div
            key={selectedCategory}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 animate-grid-switch"
          >
            {visibleServices.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 45} className="flex">
                <article
                  id={service.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectService?.(service.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectService?.(service.id);
                    }
                  }}
                  aria-label={`View full details for ${service.title}`}
                  className="group flex flex-col w-full bg-gradient-to-b from-white via-white to-[#FFF1F1]/90 rounded-2xl border-2 border-[#F00000] overflow-hidden service-card-premium scroll-mt-20 sm:scroll-mt-24 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112B99]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-900 border-b-2 border-[#F00000]">
                    <ResilientImage
                      src={service.image}
                      alt={service.alt}
                      fallbackTitle={service.title}
                      className={`w-full h-full object-cover ${service.imagePosition ?? 'object-center'
                        } transition-transform duration-300 ease-out group-hover:scale-105`}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#3B0606]/75 via-[#F00000]/15 to-transparent"
                    />
                    <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-md bg-[#F00000]/95 backdrop-blur-xs border border-white/30 font-mono text-[11px] font-bold text-white tabular-nums shadow-sm">
                      {service.number}
                    </span>
                    <div className="absolute bottom-3 left-3 w-10 h-10 rounded-xl bg-[#F00000] text-white flex items-center justify-center shadow-md border-2 border-white/95 transition-all duration-200 group-hover:bg-[#D10000] group-hover:scale-105">
                      <ServiceIcon name={service.iconName} />
                    </div>
                  </div>

                  <div className="p-4 sm:p-4.5 flex-1 flex flex-col">
                    <div className="mb-2.5">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F00000]/10 border border-[#F00000]/25 text-[11px] font-semibold text-[#D10000]">
                        <span className="font-mono font-bold text-[#F00000] tabular-nums">
                          {service.number}
                        </span>
                        <span aria-hidden="true" className="text-[#F00000]/45">
                          ·
                        </span>
                        <span>{service.category}</span>
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-[15.5px] xl:text-base text-[#F00000] mb-2 group-hover:text-[#D10000] transition-colors whitespace-nowrap truncate">
                      {service.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed text-justify flex-1">
                      {service.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
