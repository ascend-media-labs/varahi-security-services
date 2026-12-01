import { useEffect, useRef, useState } from 'react';
import { Compass, Eye, ShieldCheck } from 'lucide-react';
import ResilientImage from './ResilientImage';
import Reveal from './Reveal';

interface MetricItem {
  label: string;
  target: number;
  suffix: string;
}

const OPERATIONS_METRICS: MetricItem[] = [
  { label: 'Command & Field Support', target: 24, suffix: '/7' },
  { label: 'Police-Verified Personnel', target: 100, suffix: '%' },
  { label: 'Supervisor Escalation', target: 15, suffix: ' Min' },
  { label: 'Continuous Site Coverage', target: 365, suffix: ' Days' },
];

function AnimatedMetric({
  target,
  suffix,
  active,
}: {
  target: number;
  suffix: string;
  active: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setCount(target);
      return;
    }

    let frameId = 0;
    const duration = 1400;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [active, target]);

  return (
    <span className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const metricsRef = useRef<HTMLDivElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const node = metricsRef.current;
    if (!node || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-6 sm:py-8 lg:py-10 bg-[#FFFFFF] border-b border-slate-200/70 scroll-mt-20"
    >
      <div className="w-full px-4 sm:px-5 md:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-stretch">
          {/* Left Column: Operations Image */}
          <Reveal direction="left" className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[300px] sm:min-h-[360px] lg:min-h-0 rounded-2xl overflow-hidden border-2 border-[#F00000] bg-white service-card-premium flex flex-col justify-end">
              <ResilientImage
                src="/src/assets/images/about_varahi_security.jpg"
                alt="VARAHI SECURITY SERVICES comprehensive protection, guarding, and surveillance operations"
                fallbackTitle="VARAHI Security Operations"
                className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#172033]/90 via-[#172033]/40 to-transparent"
              />
              <div className="relative z-10 p-4 sm:p-5 flex items-center justify-between text-white">
                <div>
                  <p className="text-xs font-semibold text-[#F00000] tracking-wide mb-0.5">
                    Complete Guarding & Electronic Surveillance
                  </p>
                  <p className="text-sm sm:text-base font-bold">
                    Comprehensive Security Across Every Premises
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Company Intro, Mission & Vision, Highlights */}
          <Reveal direction="right" delay={80} className="lg:col-span-7 flex flex-col justify-between">
            <div className="flex flex-col justify-between h-full space-y-4">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#F00000] tracking-wide mb-1">
                  About Our Agency
                </p>
                <h2
                  id="about-heading"
                  className="font-display font-extrabold text-2xl sm:text-3xl lg:text-[32px] text-[#112B99] tracking-tight leading-tight mb-2.5"
                >
                  About VARAHI SECURITY SERVICES
                </h2>

                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed text-justify mb-4">
                  VARAHI SECURITY SERVICES is committed to providing reliable,
                  professional, and dependable security solutions. We focus on
                  safety, discipline, vigilance, and customer satisfaction to
                  create secure environments for businesses, institutions, and
                  residential properties.
                </p>

                {/* Mission & Vision Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-4">
                  <div className="group p-4 rounded-2xl bg-gradient-to-b from-white via-white to-[#FFF1F1]/90 border-2 border-[#F00000] service-card-premium flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2.5 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-[#F00000] text-white flex items-center justify-center shrink-0 shadow-xs transition-all duration-200 group-hover:bg-[#D10000] group-hover:scale-105">
                          <Compass className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <h3 className="font-display font-bold text-base text-[#F00000] group-hover:text-[#D10000] transition-colors">
                          Our Mission
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
                        Deliver disciplined, well-trained guarding and site
                        protection that prevents risk before incidents occur.
                      </p>
                    </div>
                  </div>

                  <div className="group p-4 rounded-2xl bg-gradient-to-b from-white via-white to-[#FFF1F1]/90 border-2 border-[#F00000] service-card-premium flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2.5 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-[#F00000] text-white flex items-center justify-center shrink-0 shadow-xs transition-all duration-200 group-hover:bg-[#D10000] group-hover:scale-105">
                          <Eye className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <h3 className="font-display font-bold text-base text-[#F00000] group-hover:text-[#D10000] transition-colors">
                          Our Vision
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
                        Be the most trusted corporate, industrial, and residential
                        security partner known for integrity and swift response.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Why Choose Us Summary */}
                <div className="pt-3.5 border-t border-slate-200">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#112B99]/10 text-[#112B99] flex items-center justify-center shrink-0 mt-0.5">
                      <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-sm sm:text-base text-[#112B99] mb-1">
                        Why Choose Us?
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
                        We pair thorough background verification and structured
                        drill training with active field supervision—ensuring
                        every gate, lobby, and perimeter stays accountable.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Operational Metrics Strip */}
        <Reveal delay={140}>
          <div
            ref={metricsRef}
            className="mt-5 sm:mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
          >
            {OPERATIONS_METRICS.map((item) => (
              <div
                key={item.label}
                className="px-4 py-3 sm:py-3.5 rounded-2xl bg-gradient-to-b from-white via-white to-[#FFF1F1]/90 border-2 border-[#F00000] flex flex-col justify-between service-card-premium"
              >
                <p className="font-mono text-xl sm:text-2xl font-bold text-[#F00000] tabular-nums mb-0.5">
                  <AnimatedMetric
                    target={item.target}
                    suffix={item.suffix}
                    active={hasAnimated}
                  />
                </p>
                <p className="text-xs sm:text-[13px] font-semibold text-slate-700">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
