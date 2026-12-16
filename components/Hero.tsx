"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Download, Copy, Check, Clock, MapPin, ArrowDownRight } from "lucide-react";
import { motion } from "motion/react";
import { GithubIcon, LinkedinIcon, DevtoIcon } from "@/components/Icons";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString("en-US", {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setCurrentTime(timeStr);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 16 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
        delay: custom * 0.08,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    }),
  };

  return (
    <section className="relative pt-24 pb-14 md:pt-32 md:pb-20 overflow-hidden border-b border-border-subtle">
      {/* Subtle architectural grid with radial mask */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-arch-grid [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,#000_40%,transparent_100%)] pointer-events-none"
      />
      {/* Restrained top ambient indigo glow */}
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[300px] bg-indigo-500/[0.08] blur-[120px] pointer-events-none rounded-full"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Column: Always first on mobile so headline & CTAs stay above the fold */}
          <div className="lg:col-span-7 space-y-6">
            {/* Compact Mobile Avatar + Availability Row */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="flex flex-wrap items-center gap-3"
            >
              {/* Mobile-only compact avatar so face is immediately visible above the fold */}
              <div className="lg:hidden relative w-11 h-11 rounded-full overflow-hidden border border-border-strong shrink-0 bg-surface-base">
                <Image
                  src="/profile.jpg"
                  alt="Md. Rakibul Islam"
                  width={88}
                  height={88}
                  priority
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-medium">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>{PORTFOLIO_DATA.profile.statusText}</span>
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={1}
              className="space-y-2.5"
            >
              <p className="text-xs uppercase tracking-[0.16em] font-mono text-indigo-400 font-semibold">
                {PORTFOLIO_DATA.profile.role}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] text-white leading-[1.08] text-balance">
                <span className="text-slate-300 font-medium text-2xl sm:text-3xl lg:text-4xl block mb-1 tracking-tight">
                  Hi, I&apos;m{" "}
                </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-slate-300">
                  {PORTFOLIO_DATA.profile.fullName}
                </span>
              </h1>
            </motion.div>

            {/* Authentic Technical Bio */}
            <motion.p
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className="text-base sm:text-[17px] text-slate-300 leading-relaxed max-w-[60ch]"
            >
              Building reliable, high-performance web applications end-to-end. Specialized in{" "}
              <span className="text-white font-medium">React / Next.js</span> frontends and{" "}
              <span className="text-white font-medium">Node.js</span> services backed by{" "}
              <span className="text-white font-medium">PostgreSQL &amp; MongoDB</span>. Delivered a{" "}
              <span className="text-emerald-400 font-mono font-medium">+25% load speed boost</span>{" "}
              and engineered real-time, job-scheduled systems on Linux VPS infrastructure.
            </motion.p>

            {/* Action Controls & Social Strip (>=44px touch targets) */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={3}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1"
            >
              {/* Primary CTA: Download Resume */}
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={PORTFOLIO_DATA.profile.resumePdf}
                download="Rakibul_Islam_Resume.pdf"
                className="min-h-11 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-colors shadow-md shadow-indigo-600/25 hover:shadow-indigo-500/40"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </motion.a>

              {/* Secondary CTA: Copy Email */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCopyEmail}
                className="min-h-11 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-base hover:bg-surface-elevated border border-border-default hover:border-border-strong text-slate-200 hover:text-white font-medium text-sm transition-colors group"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-400 font-medium">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy
                      className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors"
                      aria-hidden="true"
                    />
                    <span>{PORTFOLIO_DATA.profile.email}</span>
                  </>
                )}
              </motion.button>

              {/* Social Icon Buttons (44x44px minimum) */}
              <div className="flex items-center gap-2">
                <motion.a
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.96 }}
                  href={PORTFOLIO_DATA.profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  title="GitHub Profile"
                  className="min-w-11 min-h-11 inline-flex items-center justify-center rounded-lg bg-surface-base hover:bg-surface-elevated border border-border-default hover:border-border-strong text-slate-300 hover:text-white transition-colors"
                >
                  <GithubIcon className="w-4 h-4" aria-hidden="true" />
                </motion.a>

                <motion.a
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.96 }}
                  href={PORTFOLIO_DATA.profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn Profile"
                  className="min-w-11 min-h-11 inline-flex items-center justify-center rounded-lg bg-surface-base hover:bg-surface-elevated border border-border-default hover:border-border-strong text-slate-300 hover:text-white transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" aria-hidden="true" />
                </motion.a>

                <motion.a
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.96 }}
                  href={PORTFOLIO_DATA.profile.devto}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Dev.to Profile"
                  title="Dev.to Profile"
                  className="min-w-11 min-h-11 inline-flex items-center justify-center rounded-lg bg-surface-base hover:bg-surface-elevated border border-border-default hover:border-border-strong text-slate-300 hover:text-white transition-colors"
                >
                  <DevtoIcon className="w-4 h-4" aria-hidden="true" />
                </motion.a>
              </div>
            </motion.div>

            {/* Quick Tech Pill Row + Projects Anchor */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={4}
              className="pt-5 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-mono">
                <span className="text-slate-400 font-sans uppercase tracking-wider text-[11px] font-medium">
                  Core Stack
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {["Next.js", "TypeScript", "Node.js", "PostgreSQL", "MongoDB", "Linux VPS"].map(
                    (tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-surface-base border border-border-subtle text-slate-300 text-[11px]"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </div>

              <a
                href="#projects"
                className="hidden sm:inline-flex items-center gap-1 text-xs font-mono text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                <span>View work</span>
                <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Framed Portrait Card (shown on desktop, compactly below on mobile) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 w-full flex justify-center lg:justify-end"
          >
            <div className="relative group flex flex-col items-center lg:items-end w-full max-w-[300px] sm:max-w-[320px]">
              {/* Subtle specular frame */}
              <div className="relative w-full rounded-2xl overflow-hidden bg-surface-base border border-border-default shadow-2xl shadow-black/70 card-specular">
                <Image
                  src="/profile.jpg"
                  alt="Md. Rakibul Islam - Full-Stack Software Engineer"
                  width={400}
                  height={480}
                  priority
                  className="w-full h-auto aspect-[4/5] object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />

                {/* Bottom vignette */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-surface-canvas via-transparent to-transparent opacity-70 pointer-events-none"
                />

                {/* Bottom Card Telemetry Pill */}
                <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-surface-canvas/90 backdrop-blur-md border border-border-default flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse motion-reduce:animate-none shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-semibold text-white truncate">
                      Md. Rakibul Islam
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-indigo-300 shrink-0">
                    Full-Stack
                  </span>
                </div>
              </div>

              {/* Live Timezone & Local Clock Bar */}
              <div className="mt-3 w-full flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-surface-base border border-border-subtle text-slate-300 text-xs font-mono tabular-nums">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                <span>Dhaka, BD (UTC+6)</span>
                <span className="text-slate-600" aria-hidden="true">
                  ·
                </span>
                <Clock className="w-3.5 h-3.5 text-indigo-400 shrink-0" aria-hidden="true" />
                <span className="text-white font-semibold min-w-[82px]">
                  {currentTime || "--:--:-- --"}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
