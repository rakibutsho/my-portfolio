import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-surface-canvas text-foreground flex items-center justify-center px-4 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-arch-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_30%,transparent_100%)] pointer-events-none"
      />
      <div className="relative max-w-md w-full p-8 rounded-2xl bg-surface-base border border-border-default text-center space-y-5 card-specular shadow-2xl shadow-black/60">
        <div className="mx-auto w-12 h-12 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
          <Terminal className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-widest text-indigo-400">
            404 · Route Not Found
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            This page doesn&apos;t exist.
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            The route you requested could not be found. Head back to the portfolio homepage to
            explore projects, skills, and experience.
          </p>
        </div>
        <Link
          href="/"
          className="min-h-11 inline-flex items-center justify-center gap-2 px-5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    </div>
  );
}
