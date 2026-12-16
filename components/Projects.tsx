"use client";

import { useState } from "react";
import {
  ExternalLink,
  CheckCircle2,
  Activity,
  ShieldCheck,
  FileCheck,
  ChevronDown,
  ChevronUp,
  Bell,
  CalendarClock,
  CreditCard,
} from "lucide-react";
import { motion } from "motion/react";
import { GithubIcon } from "@/components/Icons";
import { PORTFOLIO_DATA, type ProjectItem } from "@/data/portfolio-data";

function ProjectVisualPreview({ projectId }: { projectId: string }) {
  if (projectId === "spidernode") {
    const endpoints = [
      { host: "api.spidernode.site", latency: "38ms", uptime: "99.98%" },
      { host: "webhooks.telegram", latency: "52ms", uptime: "100.0%" },
      { host: "cron.health-worker", latency: "19ms", uptime: "99.95%" },
    ];
    return (
      <div
        aria-hidden="true"
        className="rounded-xl bg-surface-canvas border border-border-default overflow-hidden card-specular h-full flex flex-col justify-between"
      >
        {/* Minimal Window Chrome */}
        <div className="px-3.5 py-2.5 border-b border-border-subtle bg-surface-base/80 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            spidernode.site / status
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            ONLINE
          </span>
        </div>

        {/* Live-styled Monitoring Telemetry */}
        <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
          <div className="space-y-2">
            {endpoints.map((ep) => (
              <div
                key={ep.host}
                className="px-3 py-2 rounded-lg bg-surface-base border border-border-subtle flex items-center justify-between gap-2 text-xs font-mono"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span className="text-slate-200 truncate">{ep.host}</span>
                </div>
                <div className="flex items-center gap-2.5 shrink-0 tabular-nums">
                  <span className="text-slate-400">{ep.latency}</span>
                  <span className="text-emerald-400 font-semibold">{ep.uptime}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Uptime Bars */}
          <div className="space-y-1.5 pt-2 border-t border-border-subtle">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>Promise.allSettled · 30d window</span>
              <span className="text-emerald-400">0 incidents</span>
            </div>
            <div className="grid grid-cols-18 gap-1">
              {Array.from({ length: 18 }).map((_, i) => (
                <span
                  key={i}
                  className={`h-4 rounded-[2px] ${
                    i === 11 ? "bg-amber-400/70" : "bg-emerald-500/65"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Telegram Alert Strip */}
          <div className="px-3 py-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-between text-[11px] font-mono">
            <span className="inline-flex items-center gap-1.5 text-indigo-300">
              <Bell className="w-3 h-3" />
              Telegram Bot Webhook
            </span>
            <span className="text-slate-300">/start linked</span>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "petcare") {
    return (
      <div
        aria-hidden="true"
        className="rounded-xl bg-surface-canvas border border-border-subtle overflow-hidden p-3.5 space-y-2.5"
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pb-2 border-b border-border-subtle">
          <span className="inline-flex items-center gap-1.5 text-slate-300">
            <CalendarClock className="w-3.5 h-3.5 text-indigo-400" />
            Booking &amp; Cron Pipeline
          </span>
          <span className="text-emerald-400">PM2 + Nginx</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
          <div className="p-2 rounded-lg bg-surface-base border border-border-subtle">
            <span className="text-slate-400 block text-[10px]">Auth</span>
            <span className="text-white font-semibold">JWT + OTP</span>
          </div>
          <div className="p-2 rounded-lg bg-surface-base border border-border-subtle">
            <span className="text-slate-400 block text-[10px]">Jobs</span>
            <span className="text-indigo-300 font-semibold">Cron Sync</span>
          </div>
          <div className="p-2 rounded-lg bg-surface-base border border-border-subtle">
            <span className="text-slate-400 block text-[10px]">Billing</span>
            <span className="text-emerald-400 font-semibold">PDF Engine</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="rounded-xl bg-surface-canvas border border-border-subtle overflow-hidden p-3.5 space-y-2.5"
    >
      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pb-2 border-b border-border-subtle">
        <span className="inline-flex items-center gap-1.5 text-slate-300">
          <CreditCard className="w-3.5 h-3.5 text-sky-400" />
          Dual-Role Portal Architecture
        </span>
        <span className="text-emerald-400">Zod Validated</span>
      </div>
      <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
        <div className="p-2 rounded-lg bg-surface-base border border-border-subtle">
          <span className="text-slate-400 block text-[10px]">Roles</span>
          <span className="text-white font-semibold">Facility / MD</span>
        </div>
        <div className="p-2 rounded-lg bg-surface-base border border-border-subtle">
          <span className="text-slate-400 block text-[10px]">Forms</span>
          <span className="text-sky-300 font-semibold">Multi-Step</span>
        </div>
        <div className="p-2 rounded-lg bg-surface-base border border-border-subtle">
          <span className="text-slate-400 block text-[10px]">Payouts</span>
          <span className="text-emerald-400 font-semibold">Stripe API</span>
        </div>
      </div>
    </div>
  );
}

function ProjectActions({ project }: { project: ProjectItem }) {
  return (
    <div className="flex items-center gap-2 shrink-0">
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-11 sm:min-h-9 inline-flex items-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-lg text-xs font-medium text-slate-200 bg-surface-elevated hover:bg-surface-interactive border border-border-default hover:border-border-strong hover:text-white transition-colors"
        >
          <GithubIcon className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Code</span>
        </a>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-11 sm:min-h-9 inline-flex items-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors shadow-sm shadow-indigo-600/25"
        >
          <span>Live Preview</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const projectIcons: Record<string, React.ReactNode> = {
    spidernode: <Activity className="w-4 h-4 text-emerald-400" aria-hidden="true" />,
    petcare: <ShieldCheck className="w-4 h-4 text-indigo-400" aria-hidden="true" />,
    "healthcare-staffing": <FileCheck className="w-4 h-4 text-sky-400" aria-hidden="true" />,
  };

  const [flagship, ...secondaryProjects] = PORTFOLIO_DATA.projects;

  return (
    <section
      id="projects"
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
            <span>{"// 01. FLAGSHIP WORK"}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.02em] text-white text-balance">
            Featured Engineering Projects
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
            Production full-stack systems engineered for high-concurrency monitoring, automated
            booking workflows, and role-partitioned medical staffing.
          </p>
        </motion.div>

        {/* Bento Layout: Flagship Full-Width Split + 2-Column Secondary Grid */}
        <div className="space-y-6">
          {flagship && (
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="p-6 sm:p-8 rounded-2xl bg-surface-base border border-border-default hover:border-border-strong transition-colors card-specular shadow-xl shadow-black/30"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                {/* Left Narrative Column */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border-subtle">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="p-1.5 rounded-lg bg-surface-elevated border border-border-default">
                          {projectIcons[flagship.id]}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                          {flagship.title}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 font-medium">
                          {flagship.category}
                        </span>
                      </div>
                      <ProjectActions project={flagship} />
                    </div>

                    <p className="mt-4 text-sm font-medium text-indigo-300">
                      {flagship.tagline}
                    </p>
                    <p className="mt-2 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                      {flagship.description}
                    </p>

                    <ul className="mt-5 space-y-2 text-xs sm:text-[13px] text-slate-300">
                      {flagship.architectureHighlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-indigo-400 mt-1 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack Row */}
                  <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-mono text-slate-400 mr-1.5 uppercase tracking-wider">
                      Stack:
                    </span>
                    {flagship.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-surface-canvas border border-border-subtle text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Visual Proof-of-Work Column */}
                <div className="lg:col-span-5">
                  <ProjectVisualPreview projectId={flagship.id} />
                </div>
              </div>
            </motion.article>
          )}

          {/* Secondary Projects: 2-Column Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {secondaryProjects.map((project, index) => {
              const isExpanded = !!expandedIds[project.id];
              const visibleHighlights = isExpanded
                ? project.architectureHighlights
                : project.architectureHighlights.slice(0, 2);

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="p-6 rounded-2xl bg-surface-base border border-border-default hover:border-border-strong transition-colors card-specular shadow-lg shadow-black/25 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    {/* Top Visual Module */}
                    <ProjectVisualPreview projectId={project.id} />

                    {/* Title & Category */}
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="p-1.5 rounded-lg bg-surface-elevated border border-border-default">
                          {projectIcons[project.id] ?? (
                            <Activity className="w-4 h-4 text-indigo-400" aria-hidden="true" />
                          )}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                          {project.title}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 font-medium">
                          {project.category}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-slate-300">
                        {project.tagline}
                      </p>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Expandable Architecture Highlights */}
                    <div className="space-y-2">
                      <ul className="space-y-2 text-xs text-slate-300">
                        {visibleHighlights.map((highlight, hIdx) => (
                          <li
                            key={hIdx}
                            className="flex items-start gap-2 leading-relaxed bg-surface-canvas/70 p-2.5 rounded-lg border border-border-subtle"
                          >
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-indigo-400 mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      {project.architectureHighlights.length > 2 && (
                        <button
                          type="button"
                          onClick={() => toggleExpanded(project.id)}
                          aria-expanded={isExpanded}
                          className="min-h-11 sm:min-h-9 inline-flex items-center gap-1.5 text-xs font-mono text-indigo-400 hover:text-indigo-300 transition-colors pt-1"
                        >
                          {isExpanded ? (
                            <>
                              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Show fewer highlights</span>
                            </>
                          ) : (
                            <>
                              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>
                                +{project.architectureHighlights.length - 2} more architecture details
                              </span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Footer: Tags + Actions */}
                  <div className="pt-4 border-t border-border-subtle space-y-4">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-surface-canvas border border-border-subtle text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <ProjectActions project={project} />
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
