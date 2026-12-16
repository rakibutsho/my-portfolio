"use client";

import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { GraduationCap, Award, Users, Trophy } from "lucide-react";
import { motion } from "motion/react";

export default function Education() {
  return (
    <section
      id="education"
      className="py-20 md:py-28 border-b border-border-subtle scroll-mt-16 relative"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-base border border-border-default text-xs font-mono text-indigo-400 mb-3">
            <span>{"// 04. ACADEMICS & LEADERSHIP"}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.02em] text-white">
            Education &amp; Community Leadership
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
            Strong computer science foundation paired with technical community leadership and
            national programming contest organization.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Formal Education */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-indigo-400" aria-hidden="true" />
              <span>Formal Education</span>
            </h3>

            <div className="rounded-2xl bg-surface-base border border-border-default divide-y divide-border-subtle overflow-hidden card-specular">
              {PORTFOLIO_DATA.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="p-5 sm:p-6 hover:bg-surface-elevated/40 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                    <div>
                      <h4 className="text-base font-bold text-white tracking-tight">
                        {edu.degree}
                      </h4>
                      <p className="text-sm font-medium text-indigo-300 mt-0.5">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="self-start text-xs font-mono tabular-nums text-slate-300 bg-surface-canvas px-2.5 py-1 rounded-md border border-border-subtle shrink-0 whitespace-nowrap">
                      {edu.period}
                    </span>
                  </div>

                  {edu.cgpa && (
                    <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 font-mono text-xs font-medium tabular-nums">
                      <Award className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>CGPA: {edu.cgpa}</span>
                    </div>
                  )}

                  {edu.details && (
                    <p className="mt-3 text-xs sm:text-[13px] text-slate-400 leading-relaxed">
                      {edu.details}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Leadership & Community */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-2">
              <Users className="w-4 h-4 text-sky-400" aria-hidden="true" />
              <span>Leadership &amp; Community</span>
            </h3>

            <div className="rounded-2xl bg-surface-base border border-border-default divide-y divide-border-subtle overflow-hidden card-specular">
              {PORTFOLIO_DATA.leadership.map((lead) => (
                <div
                  key={lead.role + lead.organization}
                  className="p-5 sm:p-6 hover:bg-surface-elevated/40 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                    <div>
                      <h4 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
                        <span>{lead.role}</span>
                        <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                      </h4>
                      <p className="text-sm font-medium text-sky-300 mt-0.5">
                        {lead.organization}
                      </p>
                    </div>
                    <span className="self-start text-xs font-mono tabular-nums text-slate-300 bg-surface-canvas px-2.5 py-1 rounded-md border border-border-subtle shrink-0 whitespace-nowrap">
                      {lead.period}
                    </span>
                  </div>

                  <p className="mt-3 text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                    {lead.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
