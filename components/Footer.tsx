import { ArrowUp } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export default function Footer() {
  return (
    <footer className="py-10 border-t border-border-subtle bg-surface-canvas text-xs text-slate-400">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left */}
        <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3 text-center sm:text-left">
          <span className="font-semibold text-slate-200">
            {PORTFOLIO_DATA.profile.fullName}
          </span>
          <span className="hidden sm:inline text-slate-600" aria-hidden="true">
            ·
          </span>
          <span>{PORTFOLIO_DATA.profile.role}</span>
          <span className="hidden sm:inline text-slate-600" aria-hidden="true">
            ·
          </span>
          <span>{PORTFOLIO_DATA.profile.location}</span>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          <span className="font-mono text-[11px] text-slate-400">
            Next.js 16 · React 19 · Tailwind v4 · ⌘K
          </span>
          <a
            href="#"
            className="min-w-11 min-h-11 sm:min-w-9 sm:min-h-9 inline-flex items-center justify-center rounded-lg bg-surface-base hover:bg-surface-elevated border border-border-default text-slate-300 hover:text-white transition-colors"
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
