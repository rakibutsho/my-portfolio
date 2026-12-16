"use client";

import { Server, Layers } from "lucide-react";
import { motion } from "motion/react";
import { TechIcon } from "@/components/TechIcons";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export default function SkillsMatrix() {
  const { applicationStack, infrastructureStack } = PORTFOLIO_DATA.skills;

  return (
    <section
      id="skills"
      className="py-20 md:py-28 border-b border-border-subtle scroll-mt-16 relative"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header + Legend */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-base border border-border-default text-xs font-mono text-indigo-400 mb-3">
              <span>{"// 02. TECHNICAL ARSENAL"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.02em] text-white">
              Skills &amp; Architectural Capabilities
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
              Structured by full-stack application engineering (how I build) and production
              infrastructure (how I deploy and operate).
            </p>
          </div>

          {/* Clear Color-Coding Legend */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-300 shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="w-2.5 h-2.5 rounded-sm bg-indigo-500/30 border border-indigo-400/60"
                aria-hidden="true"
              />
              <span>Core Daily Stack</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="w-2.5 h-2.5 rounded-sm bg-surface-elevated border border-border-default"
                aria-hidden="true"
              />
              <span>Working Stack</span>
            </span>
          </div>
        </motion.div>

        {/* 2-Column Architectural Split */}
        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          {/* Panel 1: Application Engineering */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 sm:p-7 rounded-2xl bg-surface-base border border-border-default hover:border-border-strong transition-colors card-specular flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0 pb-4 border-b border-border-subtle mb-6">
                <div className="flex items-center gap-3">
                  <span className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/25 text-indigo-400 shrink-0">
                    <Layers className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      Application Engineering
                    </h3>
                    <p className="text-xs text-slate-400">
                      Client interfaces, state management &amp; server APIs
                    </p>
                  </div>
                </div>
                <span className="self-start sm:self-center shrink-0 text-xs font-mono text-indigo-300 font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/25">
                  BUILD
                </span>
              </div>

              <div className="space-y-6">
                {applicationStack.map((group) => (
                  <div key={group.label} className="space-y-2.5">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" aria-hidden="true" />
                      <span>{group.label}</span>
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill.name}
                          className={`group/badge inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                            skill.highlight
                              ? "bg-indigo-500/10 border border-indigo-500/30 text-indigo-200 font-medium hover:border-indigo-400/50 hover:bg-indigo-500/15"
                              : "bg-surface-canvas border border-border-subtle text-slate-300 hover:text-white hover:border-border-default"
                          }`}
                        >
                          <TechIcon
                            name={skill.name}
                            className="w-3.5 h-3.5 shrink-0 opacity-80 group-hover/badge:opacity-100 transition-opacity"
                          />
                          <span>{skill.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Panel 2: Systems & Infrastructure */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 sm:p-7 rounded-2xl bg-surface-base border border-border-default hover:border-border-strong transition-colors card-specular flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0 pb-4 border-b border-border-subtle mb-6">
                <div className="flex items-center gap-3">
                  <span className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/25 text-sky-400 shrink-0">
                    <Server className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      Systems &amp; Infrastructure
                    </h3>
                    <p className="text-xs text-slate-400">
                      Database modeling, Linux VPS &amp; continuous delivery
                    </p>
                  </div>
                </div>
                <span className="self-start sm:self-center shrink-0 text-xs font-mono text-sky-300 font-semibold px-2.5 py-0.5 rounded-full bg-sky-500/10 border border-sky-500/25">
                  OPERATE
                </span>
              </div>

              <div className="space-y-6">
                {infrastructureStack.map((group) => (
                  <div key={group.label} className="space-y-2.5">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-400" aria-hidden="true" />
                      <span>{group.label}</span>
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill.name}
                          className={`group/badge inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                            skill.highlight
                              ? "bg-sky-500/10 border border-sky-500/30 text-sky-200 font-medium hover:border-sky-400/50 hover:bg-sky-500/15"
                              : "bg-surface-canvas border border-border-subtle text-slate-300 hover:text-white hover:border-border-default"
                          }`}
                        >
                          <TechIcon
                            name={skill.name}
                            className="w-3.5 h-3.5 shrink-0 opacity-80 group-hover/badge:opacity-100 transition-opacity"
                          />
                          <span>{skill.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
