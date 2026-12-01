import {
  Activity,
  Award,
  Clock,
  Dumbbell,
  MapPin,
  UserCheck,
  Users,
} from 'lucide-react';
import { CONTACT_INFO, OPERATIONAL_STANDARDS } from '../data/securityData';
import Reveal from './Reveal';

export default function OperationalStandards() {
  return (
    <section
      id="operations-standards"
      aria-labelledby="operations-standards-heading"
      className="py-3.5 sm:py-4 lg:py-5 bg-[#FFFFFF] border-b border-slate-200/70 scroll-mt-20"
    >
      <div className="w-full px-4 sm:px-5 md:px-6 lg:px-8 xl:px-10">
        <Reveal className="mb-4 sm:mb-5">
          <p className="text-xs sm:text-sm font-semibold text-[#F00000] tracking-wide mb-0.5 whitespace-nowrap">
            Service Execution & Compliance
          </p>
          <h2
            id="operations-standards-heading"
            className="font-display font-bold text-xl sm:text-2xl lg:text-[30px] text-[#112B99] tracking-tight mb-1 md:whitespace-nowrap"
          >
            Training, Duty Structure & Statutory Compliance
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed xl:whitespace-nowrap">
            Structured guard training, shift schedules, physical readiness, standby manpower, and full statutory compliance across every deployment.
          </p>
        </Reveal>

        {/* Row 1: 01 Training Program + 02 Duty & Working Hours + 03 Physical Activities */}
        <Reveal delay={60}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-4 sm:mb-5">
            {/* 01. Training Program */}
            <article className="group p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-white via-white to-[#FFF1F1]/90 border-2 border-[#F00000] flex flex-col justify-between service-card-premium h-full">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F00000] text-white flex items-center justify-center shrink-0 shadow-sm transition-all duration-200 group-hover:bg-[#D10000] group-hover:scale-105">
                    <Dumbbell className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-bold text-[#F00000] tabular-nums">
                      01
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#F00000] group-hover:text-[#D10000] transition-colors leading-snug">
                      Training Program
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 mb-3.5 leading-relaxed">
                  Structured induction and physical readiness curriculum before and during post assignment:
                </p>

                <ul className="space-y-2">
                  {OPERATIONAL_STANDARDS.trainingModules.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-white border border-[#F00000]/25 text-xs sm:text-sm font-medium text-[#172033] subcard-glow"
                    >
                      <span className="font-mono text-xs font-bold text-[#F00000] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[#F00000]/35" aria-hidden="true">
                        /
                      </span>
                      <span className="truncate">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* 02. Duty & Working Hours */}
            <article className="group p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-white via-white to-[#FFF1F1]/90 border-2 border-[#F00000] flex flex-col justify-between service-card-premium h-full">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F00000] text-white flex items-center justify-center shrink-0 shadow-sm transition-all duration-200 group-hover:bg-[#D10000] group-hover:scale-105">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-bold text-[#F00000] tabular-nums">
                      02
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#F00000] group-hover:text-[#D10000] transition-colors leading-snug">
                      Duty & Working Hours
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 mb-3.5 leading-relaxed">
                  Punctual shift rotations and structured rest intervals across all active deployments:
                </p>

                <ul className="space-y-2">
                  {OPERATIONAL_STANDARDS.dutyAndHours.map((row) => (
                    <li
                      key={row.value}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-white border border-[#F00000]/25 text-xs sm:text-sm subcard-glow"
                    >
                      <span className="text-slate-600 font-medium">{row.label}</span>
                      <span className="font-semibold text-[#172033] tabular-nums">
                        {row.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* 03. Physical Activities */}
            <article className="group p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-white via-white to-[#FFF1F1]/90 border-2 border-[#F00000] flex flex-col justify-between service-card-premium h-full md:col-span-2 lg:col-span-1">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F00000] text-white flex items-center justify-center shrink-0 shadow-sm transition-all duration-200 group-hover:bg-[#D10000] group-hover:scale-105">
                    <Activity className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-bold text-[#F00000] tabular-nums">
                      03
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#F00000] group-hover:text-[#D10000] transition-colors leading-snug">
                      Physical Activities
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 mb-3.5 leading-relaxed">
                  Mandatory endurance exercises, fitness conditioning, and practical field trials:
                </p>

                <ul className="space-y-2.5">
                  {OPERATIONAL_STANDARDS.physicalActivities.map((item) => (
                    <li
                      key={item.activity}
                      className="flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-white border border-[#F00000]/25 text-xs sm:text-sm subcard-glow"
                    >
                      <span className="font-mono font-bold text-[#F00000] tabular-nums">
                        {item.stage}
                      </span>
                      <span
                        className="text-[#F00000]/50 font-semibold"
                        aria-hidden="true"
                      >
                        →
                      </span>
                      <span className="font-semibold text-[#172033]">
                        {item.activity}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </Reveal>

        {/* Row 2: 04 Certification + 05 Manpower + 06 Eligibility & Training Center */}
        <Reveal delay={100}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {/* 04. Certification */}
            <article className="group p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-white via-white to-[#FFF1F1]/90 border-2 border-[#F00000] flex flex-col justify-between service-card-premium h-full">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F00000] text-white flex items-center justify-center shrink-0 shadow-sm transition-all duration-200 group-hover:bg-[#D10000] group-hover:scale-105">
                    <Award className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-bold text-[#F00000] tabular-nums">
                      04
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#F00000] group-hover:text-[#D10000] transition-colors">
                      Certification
                    </h3>
                  </div>
                </div>

                <div className="px-4 py-3 rounded-lg bg-white border border-[#F00000]/25 mb-3 flex items-center justify-between gap-2 subcard-glow">
                  <span className="font-mono text-base sm:text-lg font-bold text-[#F00000] tabular-nums">
                    {OPERATIONAL_STANDARDS.certification.duration}
                  </span>
                  <span className="text-[#F00000]/50 font-semibold" aria-hidden="true">
                    →
                  </span>
                  <span className="font-display font-bold text-sm sm:text-base text-[#172033]">
                    {OPERATIONAL_STANDARDS.certification.outcome}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {OPERATIONAL_STANDARDS.certification.description}
                </p>
              </div>
            </article>

            {/* 05. Manpower */}
            <article className="group p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-white via-white to-[#FFF1F1]/90 border-2 border-[#F00000] flex flex-col justify-between service-card-premium h-full">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F00000] text-white flex items-center justify-center shrink-0 shadow-sm transition-all duration-200 group-hover:bg-[#D10000] group-hover:scale-105">
                    <Users className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-bold text-[#F00000] tabular-nums">
                      05
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#F00000] group-hover:text-[#D10000] transition-colors">
                      Manpower & Relievers
                    </h3>
                  </div>
                </div>

                <div className="px-4 py-3 rounded-lg bg-white border border-[#F00000]/25 mb-3 subcard-glow">
                  <p className="font-display font-bold text-base sm:text-lg text-[#F00000] tabular-nums">
                    {OPERATIONAL_STANDARDS.manpower.highlight}
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {OPERATIONAL_STANDARDS.manpower.description}
                </p>
              </div>
            </article>

            {/* 06. Eligibility & Training Center */}
            <article className="group p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-white via-white to-[#FFF1F1]/90 border-2 border-[#F00000] flex flex-col justify-between service-card-premium h-full md:col-span-2 lg:col-span-1">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F00000] text-white flex items-center justify-center shrink-0 shadow-sm transition-all duration-200 group-hover:bg-[#D10000] group-hover:scale-105">
                    <UserCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-bold text-[#F00000] tabular-nums">
                      06
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#F00000] group-hover:text-[#D10000] transition-colors leading-snug">
                      Eligibility & Training Center
                    </h3>
                  </div>
                </div>

                <ul className="space-y-2 mb-3">
                  {OPERATIONAL_STANDARDS.eligibilityAndCenter.specs.map((row) => (
                    <li
                      key={row.label}
                      className="flex items-center justify-between gap-3 px-3.5 py-2 rounded-lg bg-white border border-[#F00000]/25 text-xs sm:text-sm subcard-glow"
                    >
                      <span className="text-slate-600 font-medium">{row.label}</span>
                      <span className="font-bold text-[#F00000] tabular-nums">
                        {row.value}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href={CONTACT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 p-3 rounded-lg bg-white border border-[#F00000]/25 text-xs text-slate-700 hover:border-[#F00000] transition-colors subcard-glow"
                >
                  <MapPin
                    className="w-4 h-4 text-[#F00000] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block font-bold text-[#172033] mb-0.5">
                      Training Center Location
                    </span>
                    <span className="leading-snug block text-slate-600">
                      {OPERATIONAL_STANDARDS.eligibilityAndCenter.centerAddress}
                    </span>
                  </div>
                </a>
              </div>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
