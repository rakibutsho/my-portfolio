"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Save,
  Plus,
  Trash2,
  ExternalLink,
  Lock,
  LogOut,
  Check,
  AlertCircle,
  User,
  BarChart3,
  FolderGit2,
  Cpu,
  Briefcase,
  GraduationCap,
  Code2,
  GitBranch,
  HardDrive,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import type {
  PortfolioData,
  ProjectItem,
  ExperienceItem,
  MetricItem,
  EducationItem,
  LeadershipItem,
  SkillGroup,
} from "@/data/portfolio-data";

type TabId =
  | "profile"
  | "metrics"
  | "projects"
  | "skills"
  | "experience"
  | "education"
  | "json";

interface AuthStatus {
  authenticated: boolean;
  disabled: boolean;
  requiresPassword: boolean;
  storageMode: "local" | "github" | "disabled";
}

const INPUT_CLASS =
  "w-full rounded-lg bg-surface-canvas border border-border-default px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none transition-colors";
const LABEL_CLASS =
  "block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5";

export default function AdminStudio() {
  const [auth, setAuth] = useState<AuthStatus | null>(null);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [data, setData] = useState<PortfolioData | null>(null);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>("profile");
  const [commitMessage, setCommitMessage] = useState("");

  const loadPortfolio = useCallback(async () => {
    const res = await fetch("/api/admin/portfolio", { cache: "no-store" });
    if (!res.ok) {
      throw new Error("Could not load portfolio data.");
    }
    const json = (await res.json()) as { data: PortfolioData };
    setData(json.data);
    setDirty(false);
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function init() {
      try {
        const res = await fetch("/api/admin/auth", { cache: "no-store" });
        const status = (await res.json()) as AuthStatus;
        if (cancelled) return;
        setAuth(status);
        if (status.authenticated) {
          await loadPortfolio();
        }
      } catch {
        if (!cancelled) {
          setStatusMessage({
            type: "error",
            text: "Failed to initialize admin studio.",
          });
        }
      }
    }
    init();
    return () => {
      cancelled = true;
    };
  }, [loadPortfolio]);

  const updateData = (updater: (prev: PortfolioData) => PortfolioData) => {
    setData((prev) => (prev ? updater(prev) : prev));
    setDirty(true);
    setStatusMessage(null);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const json = (await res.json()) as { authenticated?: boolean; error?: string };
      if (!res.ok || !json.authenticated) {
        setAuthError(json.error || "Invalid password.");
        return;
      }
      setPassword("");
      setAuth((prev) => (prev ? { ...prev, authenticated: true } : prev));
      await loadPortfolio();
    } catch {
      setAuthError("Authentication request failed.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuth((prev) => (prev ? { ...prev, authenticated: false } : prev));
    setData(null);
  };

  const handleSave = async () => {
    if (!data) return;
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/admin/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data,
          commitMessage: commitMessage.trim() || undefined,
        }),
      });
      const json = (await res.json()) as {
        success?: boolean;
        storageMode?: string;
        error?: string;
      };
      if (!res.ok || !json.success) {
        setStatusMessage({
          type: "error",
          text: json.error || "Failed to save changes.",
        });
        return;
      }
      setDirty(false);
      setCommitMessage("");
      setStatusMessage({
        type: "success",
        text:
          json.storageMode === "github"
            ? "Committed data/portfolio.json to GitHub. Vercel will auto-redeploy shortly."
            : "Saved to data/portfolio.json locally. Commit & push when ready to publish.",
      });
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while saving changes.",
      });
    } finally {
      setSaving(false);
    }
  };

  // Loading state
  if (!auth) {
    return (
      <div className="min-h-screen bg-surface-canvas text-slate-300 flex items-center justify-center p-6 font-mono text-sm">
        Loading Portfolio Studio...
      </div>
    );
  }

  // Disabled in production without ADMIN_PASSWORD
  if (auth.disabled) {
    return (
      <div className="min-h-screen bg-surface-canvas text-slate-200 flex items-center justify-center p-6">
        <div className="max-w-md w-full p-6 sm:p-8 rounded-2xl bg-surface-base border border-border-default space-y-4 card-specular">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400">
            <Lock className="w-5 h-5" aria-hidden="true" />
          </div>
          <h1 className="text-xl font-bold text-white">Admin Studio Locked</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            For security, <code className="text-slate-200">/admin</code> is always locked until you
            set <code className="text-indigo-300">ADMIN_PASSWORD</code> (at least 8 characters) in{" "}
            <code className="text-slate-200">.env.local</code> for local editing, or in Vercel
            Environment Variables along with <code className="text-indigo-300">GITHUB_TOKEN</code>{" "}
            and <code className="text-indigo-300">GITHUB_REPO</code> for production.
          </p>
          <Link
            href="/"
            className="min-h-11 inline-flex items-center gap-2 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors"
          >
            <span>Return to Portfolio</span>
          </Link>
        </div>
      </div>
    );
  }

  // Password login gate
  if (!auth.authenticated) {
    return (
      <div className="min-h-screen bg-surface-canvas text-slate-200 flex items-center justify-center p-6">
        <form
          onSubmit={handleLogin}
          className="max-w-sm w-full p-6 sm:p-8 rounded-2xl bg-surface-base border border-border-default space-y-5 card-specular"
        >
          <div className="space-y-1.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-3">
              <Lock className="w-5 h-5" aria-hidden="true" />
            </div>
            <h1 className="text-xl font-bold text-white">Portfolio Studio</h1>
            <p className="text-xs text-slate-400">
              Enter your admin password to edit portfolio content.
            </p>
          </div>

          <div>
            <label htmlFor="admin-password" className={LABEL_CLASS}>
              Admin Password
            </label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoFocus
              className={INPUT_CLASS}
              placeholder="••••••••••••"
            />
          </div>

          {authError && (
            <p className="text-xs text-rose-400 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{authError}</span>
            </p>
          )}

          <button
            type="submit"
            disabled={loggingIn}
            className="w-full min-h-11 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-sm font-semibold transition-colors"
          >
            {loggingIn ? "Signing in..." : "Unlock Studio"}
          </button>
        </form>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-surface-canvas text-slate-300 flex items-center justify-center p-6 font-mono text-sm">
        Loading portfolio.json...
      </div>
    );
  }

  const tabs: { id: TabId; label: string; icon: React.ReactNode; count?: number }[] = [
    { id: "profile", label: "Profile", icon: <User className="w-4 h-4" aria-hidden="true" /> },
    {
      id: "metrics",
      label: "Metrics",
      icon: <BarChart3 className="w-4 h-4" aria-hidden="true" />,
      count: data.metrics.length,
    },
    {
      id: "projects",
      label: "Projects",
      icon: <FolderGit2 className="w-4 h-4" aria-hidden="true" />,
      count: data.projects.length,
    },
    { id: "skills", label: "Skills", icon: <Cpu className="w-4 h-4" aria-hidden="true" /> },
    {
      id: "experience",
      label: "Experience",
      icon: <Briefcase className="w-4 h-4" aria-hidden="true" />,
      count: data.experience.length,
    },
    {
      id: "education",
      label: "Education & Lead",
      icon: <GraduationCap className="w-4 h-4" aria-hidden="true" />,
      count: data.education.length + data.leadership.length,
    },
    { id: "json", label: "Raw JSON", icon: <Code2 className="w-4 h-4" aria-hidden="true" /> },
  ];

  // Helpers for array reordering
  const moveItem = <T,>(list: T[], index: number, direction: -1 | 1): T[] => {
    const nextIdx = index + direction;
    if (nextIdx < 0 || nextIdx >= list.length) return list;
    const copy = [...list];
    const [removed] = copy.splice(index, 1);
    copy.splice(nextIdx, 0, removed);
    return copy;
  };

  return (
    <div className="min-h-screen bg-surface-canvas text-foreground flex flex-col">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 bg-surface-canvas/90 backdrop-blur-md border-b border-border-subtle">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 font-mono text-xs font-bold">
              RI
            </span>
            <div>
              <h1 className="text-sm font-bold text-white leading-tight">Portfolio Studio</h1>
              <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
                {auth.storageMode === "github" ? (
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <GitBranch className="w-3 h-3" aria-hidden="true" />
                    GitHub Auto-Commit
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-indigo-300">
                    <HardDrive className="w-3 h-3" aria-hidden="true" />
                    Local JSON · data/portfolio.json
                  </span>
                )}
                {dirty && (
                  <span className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/25">
                    Unsaved changes
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="min-h-9 inline-flex items-center gap-1.5 px-3 rounded-lg bg-surface-base hover:bg-surface-elevated border border-border-default text-xs font-medium text-slate-200 transition-colors"
            >
              <span>View Site</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving || !dirty}
              className="min-h-9 inline-flex items-center gap-1.5 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold transition-colors shadow-sm shadow-indigo-600/25"
            >
              <Save className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{saving ? "Saving..." : "Save Changes"}</span>
            </button>

            {auth.requiresPassword && (
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Log out"
                title="Log out"
                className="min-w-9 min-h-9 inline-flex items-center justify-center rounded-lg bg-surface-base hover:bg-surface-elevated border border-border-default text-slate-400 hover:text-white transition-colors"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Navigation Tabs */}
        <aside className="lg:col-span-3 lg:sticky lg:top-20 space-y-4">
          <nav
            aria-label="Portfolio sections"
            className="p-2 rounded-2xl bg-surface-base border border-border-default flex lg:flex-col gap-1 overflow-x-auto"
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-10 px-3 py-2 rounded-xl text-xs font-medium inline-flex items-center justify-between gap-2 whitespace-nowrap transition-colors ${
                    active
                      ? "bg-surface-interactive text-white border border-border-strong"
                      : "text-slate-400 hover:text-white hover:bg-surface-elevated/60 border border-transparent"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    {tab.icon}
                    <span>{tab.label}</span>
                  </span>
                  {typeof tab.count === "number" && (
                    <span className="text-[11px] font-mono text-slate-400">{tab.count}</span>
                  )}
                </button>
              );
            })}
          </nav>

          {auth.storageMode === "github" && (
            <div className="p-4 rounded-2xl bg-surface-base border border-border-subtle space-y-2">
              <label htmlFor="commit-msg" className={LABEL_CLASS}>
                Optional Commit Message
              </label>
              <input
                id="commit-msg"
                type="text"
                value={commitMessage}
                onChange={(e) => setCommitMessage(e.target.value)}
                placeholder="chore(portfolio): update projects"
                className={INPUT_CLASS}
              />
            </div>
          )}
        </aside>

        {/* Right Editor Pane */}
        <main className="lg:col-span-9 space-y-5">
          {statusMessage && (
            <div
              role="status"
              className={`p-3.5 rounded-xl border text-xs font-medium flex items-center gap-2 ${
                statusMessage.type === "success"
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                  : "bg-rose-500/10 border-rose-500/30 text-rose-300"
              }`}
            >
              {statusMessage.type === "success" ? (
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>{statusMessage.text}</span>
            </div>
          )}

          {/* PROFILE TAB */}
          {activeTab === "profile" && (
            <section className="p-6 rounded-2xl bg-surface-base border border-border-default space-y-5 card-specular">
              <div>
                <h2 className="text-lg font-bold text-white">Profile &amp; Contact Details</h2>
                <p className="text-xs text-slate-400">
                  Controls your hero headline, availability badge, contact links, and resume path.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {(
                  [
                    ["fullName", "Full Name"],
                    ["preferredName", "Preferred Name"],
                    ["role", "Role / Title"],
                    ["statusText", "Availability Badge Text"],
                    ["location", "Location"],
                    ["timezone", "Timezone"],
                    ["email", "Email Address"],
                    ["phone", "Phone Number"],
                    ["github", "GitHub URL"],
                    ["linkedin", "LinkedIn URL"],
                    ["devto", "Dev.to URL"],
                    ["resumePdf", "Resume PDF Path (in /public)"],
                  ] as const
                ).map(([field, label]) => (
                  <div key={field}>
                    <label htmlFor={`profile-${field}`} className={LABEL_CLASS}>
                      {label}
                    </label>
                    <input
                      id={`profile-${field}`}
                      name={field}
                      type="text"
                      value={data.profile[field]}
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          profile: { ...prev.profile, [field]: e.target.value },
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className={LABEL_CLASS}>Bio Summary</label>
                <textarea
                  rows={3}
                  value={data.profile.bio}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, bio: e.target.value },
                    }))
                  }
                  className={INPUT_CLASS}
                />
              </div>
            </section>
          )}

          {/* METRICS TAB */}
          {activeTab === "metrics" && (
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-white">Key Impact Metrics</h2>
                  <p className="text-xs text-slate-400">
                    Displayed in the hairline stat strip directly below the hero.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateData((prev) => ({
                      ...prev,
                      metrics: [
                        ...prev.metrics,
                        { value: "+10%", label: "New Metric", subtext: "Brief impact summary" },
                      ],
                    }))
                  }
                  className="min-h-9 inline-flex items-center gap-1.5 px-3 rounded-lg bg-surface-elevated hover:bg-surface-interactive border border-border-default text-xs font-medium text-white"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add Metric</span>
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {data.metrics.map((metric: MetricItem, idx: number) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-surface-base border border-border-default space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-indigo-400">Metric #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateData((prev) => ({
                            ...prev,
                            metrics: prev.metrics.filter((_, i) => i !== idx),
                          }))
                        }
                        aria-label={`Delete metric ${idx + 1}`}
                        className="p-1.5 rounded-md text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className={LABEL_CLASS}>Value</label>
                        <input
                          type="text"
                          value={metric.value}
                          onChange={(e) =>
                            updateData((prev) => ({
                              ...prev,
                              metrics: prev.metrics.map((m, i) =>
                                i === idx ? { ...m, value: e.target.value } : m
                              ),
                            }))
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>Label</label>
                        <input
                          type="text"
                          value={metric.label}
                          onChange={(e) =>
                            updateData((prev) => ({
                              ...prev,
                              metrics: prev.metrics.map((m, i) =>
                                i === idx ? { ...m, label: e.target.value } : m
                              ),
                            }))
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Subtext</label>
                      <input
                        type="text"
                        value={metric.subtext}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            metrics: prev.metrics.map((m, i) =>
                              i === idx ? { ...m, subtext: e.target.value } : m
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* PROJECTS TAB */}
          {activeTab === "projects" && (
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-white">Featured Projects</h2>
                  <p className="text-xs text-slate-400">
                    The first project renders as the full-width flagship Bento card.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateData((prev) => ({
                      ...prev,
                      projects: [
                        ...prev.projects,
                        {
                          id: `project-${Date.now()}`,
                          title: "New Project",
                          category: "Full-Stack",
                          tagline: "Short project tagline",
                          description: "Describe the engineering problem and solution.",
                          architectureHighlights: ["Key architectural highlight"],
                          tags: ["Next.js", "TypeScript"],
                          liveUrl: "",
                          githubUrl: "",
                          featured: true,
                        },
                      ],
                    }))
                  }
                  className="min-h-9 inline-flex items-center gap-1.5 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add Project</span>
                </button>
              </div>

              {data.projects.map((project: ProjectItem, idx: number) => (
                <div
                  key={project.id}
                  className="p-6 rounded-2xl bg-surface-base border border-border-default space-y-4 card-specular"
                >
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-border-subtle">
                    <span className="text-xs font-mono text-indigo-400">
                      {idx === 0 ? "★ Flagship Project #1" : `Project #${idx + 1}`}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() =>
                          updateData((prev) => ({
                            ...prev,
                            projects: moveItem(prev.projects, idx, -1),
                          }))
                        }
                        aria-label="Move project up"
                        className="p-1.5 rounded-md text-slate-400 hover:text-white disabled:opacity-30"
                      >
                        <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === data.projects.length - 1}
                        onClick={() =>
                          updateData((prev) => ({
                            ...prev,
                            projects: moveItem(prev.projects, idx, 1),
                          }))
                        }
                        aria-label="Move project down"
                        className="p-1.5 rounded-md text-slate-400 hover:text-white disabled:opacity-30"
                      >
                        <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateData((prev) => ({
                            ...prev,
                            projects: prev.projects.filter((_, i) => i !== idx),
                          }))
                        }
                        aria-label={`Delete ${project.title}`}
                        className="p-1.5 rounded-md text-slate-400 hover:text-rose-400 hover:bg-rose-500/10"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className={LABEL_CLASS}>Title</label>
                      <input
                        type="text"
                        value={project.title}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p, i) =>
                              i === idx ? { ...p, title: e.target.value } : p
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Category Badge</label>
                      <input
                        type="text"
                        value={project.category}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p, i) =>
                              i === idx ? { ...p, category: e.target.value } : p
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={LABEL_CLASS}>Tagline</label>
                      <input
                        type="text"
                        value={project.tagline}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p, i) =>
                              i === idx ? { ...p, tagline: e.target.value } : p
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Live URL</label>
                      <input
                        type="text"
                        value={project.liveUrl ?? ""}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p, i) =>
                              i === idx ? { ...p, liveUrl: e.target.value } : p
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>GitHub URL</label>
                      <input
                        type="text"
                        value={project.githubUrl ?? ""}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p, i) =>
                              i === idx ? { ...p, githubUrl: e.target.value } : p
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>Description</label>
                    <textarea
                      rows={2}
                      value={project.description}
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          projects: prev.projects.map((p, i) =>
                            i === idx ? { ...p, description: e.target.value } : p
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>
                      Architecture Highlights (one per line)
                    </label>
                    <textarea
                      rows={4}
                      value={project.architectureHighlights.join("\n")}
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          projects: prev.projects.map((p, i) =>
                            i === idx
                              ? {
                                  ...p,
                                  architectureHighlights: e.target.value.split("\n"),
                                }
                              : p
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>Tech Stack Tags (comma-separated)</label>
                    <input
                      type="text"
                      value={project.tags.join(", ")}
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          projects: prev.projects.map((p, i) =>
                            i === idx
                              ? {
                                  ...p,
                                  tags: e.target.value
                                    .split(",")
                                    .map((t) => t.trim())
                                    .filter(Boolean),
                                }
                              : p
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* SKILLS TAB */}
          {activeTab === "skills" && (
            <section className="space-y-6">
              <div>
                <h2 className="text-lg font-bold text-white">Skills Matrix</h2>
                <p className="text-xs text-slate-400">
                  Click any skill pill to toggle Core Daily Stack highlighting, or add/remove skills.
                </p>
              </div>

              {(
                [
                  ["applicationStack", "Application Engineering (BUILD)"],
                  ["infrastructureStack", "Systems & Infrastructure (OPERATE)"],
                ] as const
              ).map(([stackKey, title]) => (
                <div
                  key={stackKey}
                  className="p-6 rounded-2xl bg-surface-base border border-border-default space-y-5 card-specular"
                >
                  <h3 className="text-sm font-bold text-white pb-3 border-b border-border-subtle">
                    {title}
                  </h3>
                  {data.skills[stackKey].map((group: SkillGroup, gIdx: number) => (
                    <div key={group.label} className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono text-indigo-300">{group.label}</span>
                        <button
                          type="button"
                          onClick={() => {
                            const name = window.prompt(`Add skill to "${group.label}":`);
                            if (!name?.trim()) return;
                            updateData((prev) => ({
                              ...prev,
                              skills: {
                                ...prev.skills,
                                [stackKey]: prev.skills[stackKey].map((g, idx) =>
                                  idx === gIdx
                                    ? {
                                        ...g,
                                        skills: [
                                          ...g.skills,
                                          { name: name.trim(), highlight: true },
                                        ],
                                      }
                                    : g
                                ),
                              },
                            }));
                          }}
                          className="text-xs font-mono text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1"
                        >
                          <Plus className="w-3 h-3" aria-hidden="true" />
                          <span>Add Skill</span>
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {group.skills.map((skill, sIdx) => (
                          <div
                            key={`${skill.name}-${sIdx}`}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono border ${
                              skill.highlight
                                ? "bg-indigo-500/15 border-indigo-500/35 text-indigo-200"
                                : "bg-surface-canvas border-border-subtle text-slate-300"
                            }`}
                          >
                            <button
                              type="button"
                              title="Toggle Core Daily Stack highlight"
                              onClick={() =>
                                updateData((prev) => ({
                                  ...prev,
                                  skills: {
                                    ...prev.skills,
                                    [stackKey]: prev.skills[stackKey].map((g, idx) =>
                                      idx === gIdx
                                        ? {
                                            ...g,
                                            skills: g.skills.map((sk, si) =>
                                              si === sIdx
                                                ? { ...sk, highlight: !sk.highlight }
                                                : sk
                                            ),
                                          }
                                        : g
                                    ),
                                  },
                                }))
                              }
                            >
                              {skill.name}
                            </button>
                            <button
                              type="button"
                              aria-label={`Remove ${skill.name}`}
                              onClick={() =>
                                updateData((prev) => ({
                                  ...prev,
                                  skills: {
                                    ...prev.skills,
                                    [stackKey]: prev.skills[stackKey].map((g, idx) =>
                                      idx === gIdx
                                        ? {
                                            ...g,
                                            skills: g.skills.filter((_, si) => si !== sIdx),
                                          }
                                        : g
                                    ),
                                  },
                                }))
                              }
                              className="text-slate-500 hover:text-rose-400 ml-0.5"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </section>
          )}

          {/* EXPERIENCE TAB */}
          {activeTab === "experience" && (
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-white">Professional Experience</h2>
                  <p className="text-xs text-slate-400">
                    Add, reorder, or update roles and impact bullets.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateData((prev) => ({
                      ...prev,
                      experience: [
                        {
                          role: "Software Engineer",
                          company: "Company Name",
                          location: "Remote",
                          period: "2026 – Present",
                          type: "Full-Time",
                          responsibilities: ["Key engineering achievement with measurable impact."],
                          tags: ["TypeScript", "Next.js"],
                        },
                        ...prev.experience,
                      ],
                    }))
                  }
                  className="min-h-9 inline-flex items-center gap-1.5 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add Role</span>
                </button>
              </div>

              {data.experience.map((exp: ExperienceItem, idx: number) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-surface-base border border-border-default space-y-4 card-specular"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
                    <span className="text-xs font-mono text-indigo-400">Role #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateData((prev) => ({
                          ...prev,
                          experience: prev.experience.filter((_, i) => i !== idx),
                        }))
                      }
                      aria-label={`Delete ${exp.company}`}
                      className="p-1.5 rounded-md text-slate-400 hover:text-rose-400 hover:bg-rose-500/10"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className={LABEL_CLASS}>Role Title</label>
                      <input
                        type="text"
                        value={exp.role}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            experience: prev.experience.map((item, i) =>
                              i === idx ? { ...item, role: e.target.value } : item
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Company</label>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            experience: prev.experience.map((item, i) =>
                              i === idx ? { ...item, company: e.target.value } : item
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Location</label>
                      <input
                        type="text"
                        value={exp.location}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            experience: prev.experience.map((item, i) =>
                              i === idx ? { ...item, location: e.target.value } : item
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Period</label>
                      <input
                        type="text"
                        value={exp.period}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            experience: prev.experience.map((item, i) =>
                              i === idx ? { ...item, period: e.target.value } : item
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>Responsibilities (one per line)</label>
                    <textarea
                      rows={4}
                      value={exp.responsibilities.join("\n")}
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          experience: prev.experience.map((item, i) =>
                            i === idx
                              ? { ...item, responsibilities: e.target.value.split("\n") }
                              : item
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>Tags (comma-separated)</label>
                    <input
                      type="text"
                      value={exp.tags.join(", ")}
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          experience: prev.experience.map((item, i) =>
                            i === idx
                              ? {
                                  ...item,
                                  tags: e.target.value
                                    .split(",")
                                    .map((t) => t.trim())
                                    .filter(Boolean),
                                }
                              : item
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* EDUCATION & LEADERSHIP TAB */}
          {activeTab === "education" && (
            <section className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-white">Formal Education</h2>
                  <button
                    type="button"
                    onClick={() =>
                      updateData((prev) => ({
                        ...prev,
                        education: [
                          ...prev.education,
                          {
                            degree: "New Degree",
                            institution: "University",
                            period: "2026 – Present",
                            cgpa: "",
                            details: "",
                          },
                        ],
                      }))
                    }
                    className="min-h-9 inline-flex items-center gap-1.5 px-3 rounded-lg bg-surface-elevated border border-border-default text-xs font-medium text-white"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add Degree</span>
                  </button>
                </div>

                {data.education.map((edu: EducationItem, idx: number) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-surface-base border border-border-default space-y-3"
                  >
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className={LABEL_CLASS}>Degree</label>
                        <input
                          type="text"
                          value={edu.degree}
                          onChange={(e) =>
                            updateData((prev) => ({
                              ...prev,
                              education: prev.education.map((item, i) =>
                                i === idx ? { ...item, degree: e.target.value } : item
                              ),
                            }))
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>Institution</label>
                        <input
                          type="text"
                          value={edu.institution}
                          onChange={(e) =>
                            updateData((prev) => ({
                              ...prev,
                              education: prev.education.map((item, i) =>
                                i === idx ? { ...item, institution: e.target.value } : item
                              ),
                            }))
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>Period</label>
                        <input
                          type="text"
                          value={edu.period}
                          onChange={(e) =>
                            updateData((prev) => ({
                              ...prev,
                              education: prev.education.map((item, i) =>
                                i === idx ? { ...item, period: e.target.value } : item
                              ),
                            }))
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>CGPA</label>
                        <input
                          type="text"
                          value={edu.cgpa ?? ""}
                          onChange={(e) =>
                            updateData((prev) => ({
                              ...prev,
                              education: prev.education.map((item, i) =>
                                i === idx ? { ...item, cgpa: e.target.value } : item
                              ),
                            }))
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Details</label>
                      <input
                        type="text"
                        value={edu.details ?? ""}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            education: prev.education.map((item, i) =>
                              i === idx ? { ...item, details: e.target.value } : item
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-white">Leadership &amp; Community</h2>
                  <button
                    type="button"
                    onClick={() =>
                      updateData((prev) => ({
                        ...prev,
                        leadership: [
                          ...prev.leadership,
                          {
                            role: "Role",
                            organization: "Organization",
                            period: "2026",
                            description: "Impact description",
                          },
                        ],
                      }))
                    }
                    className="min-h-9 inline-flex items-center gap-1.5 px-3 rounded-lg bg-surface-elevated border border-border-default text-xs font-medium text-white"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add Leadership</span>
                  </button>
                </div>

                {data.leadership.map((lead: LeadershipItem, idx: number) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-surface-base border border-border-default space-y-3"
                  >
                    <div className="grid sm:grid-cols-3 gap-3">
                      <div>
                        <label className={LABEL_CLASS}>Role</label>
                        <input
                          type="text"
                          value={lead.role}
                          onChange={(e) =>
                            updateData((prev) => ({
                              ...prev,
                              leadership: prev.leadership.map((item, i) =>
                                i === idx ? { ...item, role: e.target.value } : item
                              ),
                            }))
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>Organization</label>
                        <input
                          type="text"
                          value={lead.organization}
                          onChange={(e) =>
                            updateData((prev) => ({
                              ...prev,
                              leadership: prev.leadership.map((item, i) =>
                                i === idx ? { ...item, organization: e.target.value } : item
                              ),
                            }))
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>Period</label>
                        <input
                          type="text"
                          value={lead.period}
                          onChange={(e) =>
                            updateData((prev) => ({
                              ...prev,
                              leadership: prev.leadership.map((item, i) =>
                                i === idx ? { ...item, period: e.target.value } : item
                              ),
                            }))
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Description</label>
                      <textarea
                        rows={2}
                        value={lead.description}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            leadership: prev.leadership.map((item, i) =>
                              i === idx ? { ...item, description: e.target.value } : item
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* RAW JSON TAB */}
          {activeTab === "json" && (
            <section className="p-6 rounded-2xl bg-surface-base border border-border-default space-y-3 card-specular">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-white">data/portfolio.json</h2>
                  <p className="text-xs text-slate-400">
                    Read-only preview of the exact JSON that will be saved and committed.
                  </p>
                </div>
              </div>
              <pre className="p-4 rounded-xl bg-surface-canvas border border-border-subtle text-xs font-mono text-slate-300 overflow-x-auto max-h-[65vh]">
                {JSON.stringify(data, null, 2)}
              </pre>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
