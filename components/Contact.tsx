"use client";

import { useState } from "react";
import { Mail, Phone, Copy, Check, Download, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { GithubIcon, LinkedinIcon, DevtoIcon } from "@/components/Icons";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    } catch {
      setCopiedPhone(false);
    }
  };

  const telHref = `tel:${PORTFOLIO_DATA.profile.phone.replace(/[^\d+]/g, "")}`;

  return (
    <section
      id="contact"
      className="py-20 md:py-28 scroll-mt-16 relative"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="p-6 sm:p-10 md:p-12 rounded-3xl bg-surface-base border border-border-default relative overflow-hidden card-specular shadow-xl shadow-black/40"
        >
          {/* Subtle top-right ambient glow */}
          <div
            aria-hidden="true"
            className="absolute -top-16 -right-16 w-80 h-80 bg-indigo-500/[0.08] blur-[100px] pointer-events-none rounded-full"
          />

          <div className="relative max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-canvas border border-border-default text-xs font-mono text-indigo-400 mb-3">
              <span>{"// 05. CONTACT & COLLABORATION"}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-white text-balance">
              Let&apos;s Build Something High-Impact.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              I am actively open for full-time software engineering roles and high-impact remote
              opportunities. Whether you have an open position, a systems challenge, or just want
              to connect, my inbox is always open.
            </p>
          </div>

          {/* Quick Contact Actions Grid */}
          <div className="relative mt-8 grid sm:grid-cols-2 gap-4">
            {/* 1-Click Email Copy Card */}
            <div className="p-5 rounded-2xl bg-surface-canvas border border-border-subtle flex flex-col justify-between">
              <div>
                <span className="text-xs uppercase font-mono tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-indigo-400" aria-hidden="true" />
                  <span>Direct Email</span>
                </span>
                <p className="mt-1.5 text-sm sm:text-base font-semibold text-white font-mono break-all">
                  {PORTFOLIO_DATA.profile.email}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={handleCopyEmail}
                  className="flex-1 min-h-11 inline-flex items-center justify-center gap-2 px-3.5 rounded-lg text-xs font-semibold bg-surface-elevated hover:bg-surface-interactive border border-border-default hover:border-border-strong text-white transition-colors"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-400">Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                      <span>Copy Address</span>
                    </>
                  )}
                </motion.button>
                <motion.a
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  href={`mailto:${PORTFOLIO_DATA.profile.email}`}
                  aria-label="Open default mail client"
                  title="Open mail client"
                  className="min-w-11 min-h-11 inline-flex items-center justify-center rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
                >
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </motion.a>
              </div>
            </div>

            {/* Phone, Location & Resume Card */}
            <div className="p-5 rounded-2xl bg-surface-canvas border border-border-subtle flex flex-col justify-between">
              <div>
                <span className="text-xs uppercase font-mono tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  <span>Phone &amp; Location</span>
                </span>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <a
                    href={telHref}
                    className="text-sm sm:text-base font-semibold text-white hover:text-indigo-300 font-mono tabular-nums transition-colors"
                  >
                    {PORTFOLIO_DATA.profile.phone}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    aria-label="Copy phone number"
                    title="Copy phone number"
                    className="min-w-11 min-h-11 sm:min-w-9 sm:min-h-9 inline-flex items-center justify-center rounded-md bg-surface-base hover:bg-surface-elevated border border-border-subtle text-slate-400 hover:text-white transition-colors"
                  >
                    {copiedPhone ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  {PORTFOLIO_DATA.profile.location} ({PORTFOLIO_DATA.profile.timezone})
                </p>
              </div>

              <div className="mt-4">
                <motion.a
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  href={PORTFOLIO_DATA.profile.resumePdf}
                  download="Rakibul_Islam_Resume.pdf"
                  className="w-full min-h-11 inline-flex items-center justify-center gap-2 px-3.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors shadow-sm shadow-indigo-600/25"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download Resume PDF</span>
                </motion.a>
              </div>
            </div>
          </div>

          {/* Social Row */}
          <div className="relative mt-8 pt-6 border-t border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={PORTFOLIO_DATA.profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 sm:min-h-9 inline-flex items-center gap-2 px-3.5 py-2 sm:py-1.5 rounded-lg text-xs font-medium text-slate-200 bg-surface-canvas hover:bg-surface-elevated border border-border-default hover:border-border-strong hover:text-white transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>github.com/rakibutsho</span>
              </a>
              <a
                href={PORTFOLIO_DATA.profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 sm:min-h-9 inline-flex items-center gap-2 px-3.5 py-2 sm:py-1.5 rounded-lg text-xs font-medium text-slate-200 bg-surface-canvas hover:bg-surface-elevated border border-border-default hover:border-border-strong hover:text-white transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>linkedin.com/in/rakibutsho</span>
              </a>
              <a
                href={PORTFOLIO_DATA.profile.devto}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 sm:min-h-9 inline-flex items-center gap-2 px-3.5 py-2 sm:py-1.5 rounded-lg text-xs font-medium text-slate-200 bg-surface-canvas hover:bg-surface-elevated border border-border-default hover:border-border-strong hover:text-white transition-colors"
              >
                <DevtoIcon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>dev.to/rakibutsho</span>
              </a>
            </div>

            <span className="text-xs font-mono text-emerald-400 inline-flex items-center gap-2 shrink-0">
              <span
                className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse motion-reduce:animate-none"
                aria-hidden="true"
              />
              <span>Response time: &lt; 24 hours</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
