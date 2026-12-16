"use client";

import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { TrendingUp, Zap, Server, GraduationCap } from "lucide-react";
import { motion } from "motion/react";

export default function MetricsStrip() {
  const icons = [
    <Zap key="perf" className="w-4 h-4 text-emerald-400" aria-hidden="true" />,
    <TrendingUp key="speed" className="w-4 h-4 text-emerald-400" aria-hidden="true" />,
    <Server key="exp" className="w-4 h-4 text-indigo-400" aria-hidden="true" />,
    <GraduationCap key="gpa" className="w-4 h-4 text-sky-400" aria-hidden="true" />,
  ];

  return (
    <section aria-label="Key impact metrics" className="border-b border-border-subtle bg-surface-base/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border-subtle border-x border-border-subtle">
          {PORTFOLIO_DATA.metrics.map((metric, idx) => {
            const isImpactDelta = metric.value.startsWith("+") || metric.value.startsWith("-");
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`p-5 sm:p-6 bg-surface-base/30 hover:bg-surface-elevated/50 transition-colors ${
                  idx >= 2 ? "sm:border-t lg:border-t-0 border-border-subtle" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 font-mono font-medium">
                    {metric.label}
                  </span>
                  <span className="w-7 h-7 shrink-0 flex items-center justify-center rounded-md bg-surface-elevated border border-border-subtle">
                    {icons[idx]}
                  </span>
                </div>
                <div
                  className={`text-3xl font-bold font-mono tabular-nums tracking-tight ${
                    isImpactDelta ? "text-emerald-400" : "text-white"
                  }`}
                >
                  {metric.value}
                </div>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  {metric.subtext}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
