"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import {
  Search,
  FolderGit2,
  Cpu,
  Briefcase,
  GraduationCap,
  Mail,
  Download,
  Copy,
  Check,
  Phone,
  ExternalLink,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

interface CommandItem {
  id: string;
  label: string;
  group: "Navigation" | "Actions" | "Social";
  shortcut?: string;
  icon: React.ReactNode;
  action: () => void;
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const openPalette = () => {
    setQuery("");
    setSelectedIndex(0);
    setOpen(true);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          if (!prev) {
            setQuery("");
            setSelectedIndex(0);
          }
          return !prev;
        });
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const onOpenEvent = () => openPalette();

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 30);
    return () => clearTimeout(timer);
  }, [open]);

  const showToast = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 2200);
  };

  const navigateTo = (hash: string) => {
    setOpen(false);
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const commands: CommandItem[] = useMemo(
    () => [
      {
        id: "nav-projects",
        label: "Go to Projects",
        group: "Navigation",
        shortcut: "01",
        icon: <FolderGit2 className="w-4 h-4 text-indigo-400" aria-hidden="true" />,
        action: () => navigateTo("#projects"),
      },
      {
        id: "nav-skills",
        label: "Go to Skills & Stack",
        group: "Navigation",
        shortcut: "02",
        icon: <Cpu className="w-4 h-4 text-sky-400" aria-hidden="true" />,
        action: () => navigateTo("#skills"),
      },
      {
        id: "nav-experience",
        label: "Go to Experience",
        group: "Navigation",
        shortcut: "03",
        icon: <Briefcase className="w-4 h-4 text-indigo-400" aria-hidden="true" />,
        action: () => navigateTo("#experience"),
      },
      {
        id: "nav-education",
        label: "Go to Education & Leadership",
        group: "Navigation",
        shortcut: "04",
        icon: <GraduationCap className="w-4 h-4 text-slate-300" aria-hidden="true" />,
        action: () => navigateTo("#education"),
      },
      {
        id: "nav-contact",
        label: "Go to Contact",
        group: "Navigation",
        shortcut: "05",
        icon: <Mail className="w-4 h-4 text-emerald-400" aria-hidden="true" />,
        action: () => navigateTo("#contact"),
      },
      {
        id: "act-copy-email",
        label: `Copy Email (${PORTFOLIO_DATA.profile.email})`,
        group: "Actions",
        icon: <Copy className="w-4 h-4 text-slate-300" aria-hidden="true" />,
        action: async () => {
          try {
            await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
            showToast("Email copied to clipboard");
          } catch {
            showToast("Could not copy email");
          }
          setOpen(false);
        },
      },
      {
        id: "act-copy-phone",
        label: `Copy Phone (${PORTFOLIO_DATA.profile.phone})`,
        group: "Actions",
        icon: <Phone className="w-4 h-4 text-slate-300" aria-hidden="true" />,
        action: async () => {
          try {
            await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.phone);
            showToast("Phone number copied");
          } catch {
            showToast("Could not copy phone");
          }
          setOpen(false);
        },
      },
      {
        id: "act-resume",
        label: "Download Resume PDF",
        group: "Actions",
        icon: <Download className="w-4 h-4 text-indigo-400" aria-hidden="true" />,
        action: () => {
          const link = document.createElement("a");
          link.href = PORTFOLIO_DATA.profile.resumePdf;
          link.download = "Rakibul_Islam_Resume.pdf";
          link.click();
          setOpen(false);
        },
      },
      {
        id: "soc-github",
        label: "Open GitHub (github.com/rakibutsho)",
        group: "Social",
        icon: <ExternalLink className="w-4 h-4 text-slate-400" aria-hidden="true" />,
        action: () => {
          window.open(PORTFOLIO_DATA.profile.github, "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "soc-linkedin",
        label: "Open LinkedIn",
        group: "Social",
        icon: <ExternalLink className="w-4 h-4 text-slate-400" aria-hidden="true" />,
        action: () => {
          window.open(PORTFOLIO_DATA.profile.linkedin, "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "soc-devto",
        label: "Open Dev.to (dev.to/rakibutsho)",
        group: "Social",
        icon: <ExternalLink className="w-4 h-4 text-slate-400" aria-hidden="true" />,
        action: () => {
          window.open(PORTFOLIO_DATA.profile.devto, "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setSelectedIndex(0);
  };

  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].action();
    }
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <div
            className="fixed inset-0 z-[100] flex items-start justify-center pt-[14vh] px-4"
            role="dialog"
            aria-modal="true"
            aria-label="Quick command palette"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            />

            {/* Dialog Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              onKeyDown={handleListKeyDown}
              className="relative z-10 w-full max-w-lg rounded-2xl bg-surface-base border border-border-default shadow-2xl shadow-black/80 overflow-hidden card-specular"
            >
              {/* Search Input */}
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border-subtle">
                <Search className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => handleQueryChange(e.target.value)}
                  placeholder="Jump to section, copy email, download resume..."
                  aria-label="Search commands"
                  className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close command palette"
                  className="min-w-8 min-h-8 flex items-center justify-center rounded-md text-slate-400 hover:text-white hover:bg-surface-elevated transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Command List */}
              <div className="max-h-80 overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <p className="py-8 text-center text-sm text-slate-400">
                    No matching commands.
                  </p>
                ) : (
                  <ul role="listbox" className="space-y-0.5">
                    {filtered.map((item, idx) => {
                      const active = idx === selectedIndex;
                      return (
                        <li key={item.id} role="option" aria-selected={active}>
                          <button
                            type="button"
                            onMouseEnter={() => setSelectedIndex(idx)}
                            onClick={item.action}
                            className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left text-sm transition-colors ${
                              active
                                ? "bg-surface-elevated text-white"
                                : "text-slate-300 hover:bg-surface-elevated/60"
                            }`}
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              {item.icon}
                              <span className="truncate">{item.label}</span>
                            </span>
                            <span className="text-[11px] font-mono text-slate-400 shrink-0">
                              {item.shortcut ?? item.group}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Footer Hints */}
              <div className="px-4 py-2.5 border-t border-border-subtle bg-surface-canvas/70 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <div className="flex items-center gap-3">
                  <span>↑↓ navigate</span>
                  <span>↵ select</span>
                  <span>esc close</span>
                </div>
                <span>rakibutsho.dev</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Lightweight Toast Feedback */}
      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-[110] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-elevated border border-emerald-500/30 text-emerald-300 text-xs font-mono shadow-xl shadow-black/60"
          >
            <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
            <span>{feedback}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
