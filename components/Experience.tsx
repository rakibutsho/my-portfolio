"use client";

import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { Calendar, MapPin } from "lucide-react";
import { motion } from "motion/react";

export default function Experience() {
  const roleCount = PORTFOLIO_DATA.experience.length;
  const experienceMetric = PORTFOLIO_DATA.metrics.find((m) =>
    m.label.toLowerCase().includes("experience")
  );
  const experienceValue = experienceMetric?.value?.trim();

  return (
    <section
      id="experience"
      className="py-20 md:py-28 border-b border-border-subtle scroll-mt-16 relative"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Left Column Header (Desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 lg:sticky lg:top-24 space-y-3"
          >
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-base border border-border-default text-xs font-mono text-indigo-400">
              <span>{"// 03. CAREER TRAJECTORY"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-white text-balance">
              Professional Experience
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Track record of shipping production features, optimizing Core Web Vitals, and
              maintaining Linux VPS infrastructure.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="px-2.5 py-1 rounded-md bg-surface-base border border-border-subtle text-slate-300">
                {roleCount} {roleCount === 1 ? "Role" : "Roles"}
              </span>
              {experienceValue && (
                <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                  {experienceValue} yrs production
                </span>
              )}
            </div>
          </motion.div>

          {/* Right Column: Clean Hairline Timeline (full-width readable on mobile) */}
          <div className="lg:col-span-8 space-y-6">
            {PORTFOLIO_DATA.experience.map((item, idx) => (
              <motion.article
                key={`${item.company}-${item.period}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative p-5 sm:p-6 rounded-2xl bg-surface-base border border-border-default hover:border-border-strong transition-colors card-specular"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5 pb-4 border-b border-border-subtle">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                      {item.role}
                    </h3>
                    <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-1 sm:gap-2 mt-1 text-sm font-medium text-indigo-300">
                      <span>{item.company}</span>
                      <span
                        className="hidden sm:inline text-slate-600"
                        aria-hidden="true"
                      >
                        ·
                      </span>
                      <span className="text-slate-400 font-normal inline-flex items-center gap-1 text-xs">
                        <MapPin className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
                        <span>{item.location}</span>
                      </span>
                    </div>
                  </div>

                  <span className="self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono tabular-nums bg-surface-canvas border border-border-subtle text-slate-300 shrink-0 whitespace-nowrap">
                    <Calendar className="w-3 h-3 text-slate-400" aria-hidden="true" />
                    <span>{item.period}</span>
                  </span>
                </div>

                {/* Responsibilities */}
                <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                  {item.responsibilities.map((resp, rIdx) => (
                    <li key={rIdx} className="flex items-start gap-2.5 leading-relaxed">
                      <span
                        className="text-indigo-400 font-mono text-xs mt-1 shrink-0"
                        aria-hidden="true"
                      >
                        ▸
                      </span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="mt-5 pt-4 border-t border-border-subtle flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-surface-canvas border border-border-subtle text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
