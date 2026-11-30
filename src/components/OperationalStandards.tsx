import {
  Activity,
  Award,
  Clock,
  Dumbbell,
  FileCheck2,
  Scale,
  Users,
} from 'lucide-react';
import { OPERATIONAL_STANDARDS } from '../data/securityData';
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
            className="font-display font-bold text-xl sm:text-2xl lg:text-[30px] text-[#172033] tracking-tight mb-1 md:whitespace-nowrap"
          >
            Training, Duty Structure & Statutory Compliance
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed xl:whitespace-nowrap">
            Structured guard training, shift schedules, physical readiness, standby manpower, and full statutory compliance across every deployment.
          </p>
        </Reveal>

        {/* Row 1: 01 Training Program + 02 Duty & Working Hours + 03 Physical Activities */}
        <Reveal delay={60}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 mb-3.5 sm:mb-4">
            {/* 01. Training Program */}
            <article className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] border border-slate-200 flex flex-col justify-between card-glow h-full">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[#F00000]/10 text-[#F00000] flex items-center justify-center shrink-0">
                    <Dumbbell className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#D58A2B] tabular-nums">
                      01
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#172033] leading-snug">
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
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-white border border-slate-200/90 text-xs sm:text-sm font-medium text-[#172033] subcard-glow"
                    >
                      <span className="font-mono text-xs font-semibold text-[#102FAD] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-slate-300" aria-hidden="true">
                        /
                      </span>
                      <span className="truncate">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* 02. Duty & Working Hours */}
            <article className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] border border-slate-200 flex flex-col justify-between card-glow h-full">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[#102FAD]/10 text-[#102FAD] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#D58A2B] tabular-nums">
                      02
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#172033] leading-snug">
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
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-white border border-slate-200/90 text-xs sm:text-sm subcard-glow"
                    >
                      <span className="text-slate-500 font-medium">{row.label}</span>
                      <span className="font-semibold text-[#172033] tabular-nums">
                        {row.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* 03. Physical Activities */}
            <article className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] border border-slate-200 flex flex-col justify-between card-glow h-full md:col-span-2 lg:col-span-1">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[#F00000]/10 text-[#F00000] flex items-center justify-center shrink-0">
                    <Activity className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#D58A2B] tabular-nums">
                      03
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#172033] leading-snug">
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
                      className="flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-white border border-slate-200/90 text-xs sm:text-sm subcard-glow"
                    >
                      <span className="font-mono font-semibold text-[#102FAD] tabular-nums">
                        {item.stage}
                      </span>
                      <span
                        className="text-slate-400 font-semibold"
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

        {/* Row 2: 04 Certification + 05 Manpower */}
        <Reveal delay={100}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 mb-3.5 sm:mb-4">
            {/* 04. Certification */}
            <article className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] border border-slate-200 flex flex-col justify-between card-glow h-full">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[#D58A2B]/15 text-[#D58A2B] flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#D58A2B] tabular-nums">
                      04
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#172033]">
                      Certification
                    </h3>
                  </div>
                </div>

                <div className="px-4 py-3 rounded-lg bg-white border border-slate-200/90 mb-3 flex items-center justify-between gap-2 subcard-glow">
                  <span className="font-mono text-base sm:text-lg font-bold text-[#102FAD] tabular-nums">
                    {OPERATIONAL_STANDARDS.certification.duration}
                  </span>
                  <span className="text-slate-400 font-semibold" aria-hidden="true">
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
            <article className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] border border-slate-200 flex flex-col justify-between card-glow h-full">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[#102FAD]/10 text-[#102FAD] flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#D58A2B] tabular-nums">
                      05
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#172033]">
                      Manpower & Relievers
                    </h3>
                  </div>
                </div>

                <div className="px-4 py-3 rounded-lg bg-white border border-slate-200/90 mb-3 subcard-glow">
                  <p className="font-display font-bold text-base sm:text-lg text-[#102FAD] tabular-nums">
                    {OPERATIONAL_STANDARDS.manpower.highlight}
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {OPERATIONAL_STANDARDS.manpower.description}
                </p>
              </div>
            </article>
          </div>
        </Reveal>

        {/* Row 3: 06 Statutory & Labour Compliance */}
        <Reveal delay={140}>
          <div className="grid grid-cols-1 gap-3.5 sm:gap-4">
            {/* 06. Statutory & Labour Compliance */}
            <article className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] border border-slate-200 flex flex-col justify-between card-glow">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[#D58A2B]/15 text-[#D58A2B] flex items-center justify-center shrink-0">
                    <Scale className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#D58A2B] tabular-nums">
                      06
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#172033]">
                      Statutory & Labour Compliance
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
                  {OPERATIONAL_STANDARDS.statutoryCompliance.map((item) => (
                    <div
                      key={item.code}
                      className="p-3 sm:p-3.5 rounded-lg bg-white border border-slate-200/90 flex flex-col justify-between subcard-glow"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="font-display font-bold text-sm sm:text-base text-[#172033]">
                          {item.code}
                        </span>
                        <FileCheck2
                          className="w-4 h-4 text-[#102FAD] shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="text-[11px] sm:text-xs text-slate-500 leading-snug">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
