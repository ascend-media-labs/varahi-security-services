import {
  Award,
  CheckCircle2,
  Clock,
  HeartHandshake,
  Lock,
  Shield,
} from 'lucide-react';
import { STRENGTHS, type StrengthItem } from '../data/securityData';
import Reveal from './Reveal';

function StrengthIcon({ name }: { name: StrengthItem['iconName'] }) {
  const props = { className: 'w-6 h-6', 'aria-hidden': true as const };
  switch (name) {
    case 'Award':
      return <Award {...props} />;
    case 'Shield':
      return <Shield {...props} />;
    case 'Clock':
      return <Clock {...props} />;
    case 'CheckCircle2':
      return <CheckCircle2 {...props} />;
    case 'HeartHandshake':
      return <HeartHandshake {...props} />;
    case 'Lock':
      return <Lock {...props} />;
  }
}

const ACCENT_STYLES: Record<StrengthItem['accentColor'], string> = {
  blue: 'bg-[#102FAD]/10 text-[#102FAD]',
  red: 'bg-[#F00000]/10 text-[#F00000]',
  gold: 'bg-[#D58A2B]/15 text-[#D58A2B]',
};

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="py-3.5 sm:py-4 lg:py-5 bg-[#F8FAFC] border-b border-slate-200/70 scroll-mt-20"
    >
      <div className="w-full px-4 sm:px-5 md:px-6 lg:px-8 xl:px-10">
        <Reveal className="mb-4 sm:mb-5">
          <p className="text-xs sm:text-sm font-semibold text-[#F00000] tracking-wide mb-0.5 whitespace-nowrap">
            Our Standards
          </p>
          <h2
            id="why-choose-heading"
            className="font-display font-bold text-xl sm:text-2xl lg:text-[30px] text-[#172033] tracking-tight mb-1 md:whitespace-nowrap"
          >
            Why Clients Trust VARAHI SECURITY SERVICES
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed xl:whitespace-nowrap">
            Built on strict vetting, disciplined supervision, and round-the-clock
            accountability across every residential, industrial, and corporate
            assignment.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {STRENGTHS.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 3) * 65} className="flex">
              <article
                className="p-4 sm:p-5 w-full rounded-xl bg-white border border-slate-200 card-glow flex flex-col"
              >
              <div className="flex items-center justify-between gap-4 mb-3.5">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    ACCENT_STYLES[item.accentColor]
                  }`}
                >
                  <StrengthIcon name={item.iconName} />
                </div>
                <span className="font-mono text-xs font-medium text-slate-500 whitespace-nowrap">
                  {item.metric}
                </span>
              </div>

              <h3 className="font-display font-bold text-[15px] xl:text-base text-[#172033] mb-2 leading-snug lg:whitespace-nowrap truncate">
                {item.title}
              </h3>

              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify">
                {item.description}
              </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
