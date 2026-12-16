"use client";

import { useState, useEffect } from "react";
import { Download, Menu, X, Command } from "lucide-react";
import { motion } from "motion/react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

const NAV_LINKS = [
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "education", label: "Education", href: "#education" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY < 240) {
        setActiveSection("");
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionEls = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sectionEls.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const openCommandPalette = () => {
    window.dispatchEvent(new Event("open-command-palette"));
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-surface-canvas/85 backdrop-blur-md border-b border-border-subtle py-2.5 shadow-lg shadow-black/40"
          : "bg-surface-canvas/40 backdrop-blur-sm py-3.5 border-b border-transparent"
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
        {/* Logo / Brand */}
        <a
          href="#"
          className="group inline-flex items-center gap-2.5 min-h-11 text-slate-100 font-semibold tracking-tight text-sm sm:text-base hover:text-white transition-colors"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 font-mono text-xs font-bold transition-transform group-hover:scale-105">
            RI
          </span>
          <span className="font-medium text-slate-200">
            rakibutsho<span className="text-indigo-400 font-mono">.dev</span>
          </span>
        </a>

        {/* Desktop Navigation Links with Gliding Active Pill */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-0.5 bg-surface-base/90 border border-border-default p-1 rounded-full backdrop-blur-md"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors ${
                  isActive ? "text-white" : "text-slate-300 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-surface-interactive border border-border-strong -z-10"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions: Command Palette + Resume */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette"
            title="Quick navigation (Ctrl+K)"
            className="inline-flex items-center gap-1.5 min-h-9 px-2.5 py-1.5 rounded-lg bg-surface-base hover:bg-surface-elevated border border-border-default text-slate-300 hover:text-white text-xs font-mono transition-colors"
          >
            <Command className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <span>K</span>
          </button>

          <a
            href={PORTFOLIO_DATA.profile.resumePdf}
            download="Rakibul_Islam_Resume.pdf"
            className="inline-flex items-center gap-1.5 min-h-9 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-all shadow-sm shadow-indigo-600/30 hover:shadow-indigo-500/40 active:scale-[0.98]"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Controls (>= 44x44px touch targets) */}
        <div className="flex sm:hidden items-center gap-2">
          {!mobileMenuOpen && (
            <a
              href={PORTFOLIO_DATA.profile.resumePdf}
              download="Rakibul_Islam_Resume.pdf"
              className="inline-flex items-center justify-center gap-1.5 min-h-11 px-3.5 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>
          )}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="min-w-11 min-h-11 inline-flex items-center justify-center text-slate-300 hover:text-white rounded-lg border border-border-default bg-surface-base"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="sm:hidden bg-surface-canvas/95 border-b border-border-default px-4 pt-3 pb-5 backdrop-blur-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className={`min-h-11 px-3 flex items-center justify-between text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? "bg-surface-elevated text-white border border-border-default"
                      : "text-slate-300 hover:text-white hover:bg-surface-base"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" aria-hidden="true" />
                  )}
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-border-subtle flex flex-col gap-2">
              <a
                href={PORTFOLIO_DATA.profile.resumePdf}
                download="Rakibul_Islam_Resume.pdf"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full min-h-11 inline-flex items-center justify-center gap-2 px-4 text-sm font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume PDF</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
