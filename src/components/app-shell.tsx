"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  Layers,
  ListChecks,
  HelpCircle,
  Terminal,
  ClipboardCheck,
  Bookmark,
  FileText,
  Search,
  Sun,
  Moon,
  Database,
  Menu,
  X,
  ShieldCheck,
} from "lucide-react";
import { useStudy } from "@/components/study-provider";
import { ProgressModal } from "@/components/progress-modal";
import { OBJECTIVES } from "@/data/objectives";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/guide", label: "Study Guide", icon: BookOpen },
  { href: "/flashcards", label: "Flashcards", icon: Layers },
  { href: "/acronyms", label: "Acronym Drill", icon: ListChecks },
  { href: "/quizzes", label: "Quizzes", icon: HelpCircle },
  { href: "/pbqs", label: "PBQ Lab", icon: Terminal },
  { href: "/exam", label: "Practice Exams", icon: ClipboardCheck },
  { href: "/review", label: "Review Queue", icon: Bookmark },
  { href: "/cheatsheets", label: "Cheat Sheets", icon: FileText },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { progress, toggleTheme } = useStudy();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progressModalOpen, setProgressModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return OBJECTIVES.filter(
      (o) =>
        o.id.toLowerCase().includes(q) ||
        o.title.toLowerCase().includes(q) ||
        o.keyTopics.some((t) => t.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [searchQuery]);

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="no-print sticky top-0 z-30 flex items-center justify-between border-b border-[var(--border-soft)] bg-[var(--bg-deep)] px-4 py-3 md:hidden">
        <Link href="/" className="flex items-center gap-2 font-semibold text-[var(--ink)]">
          <ShieldCheck className="h-5 w-5 text-[var(--accent)]" />
          <span>SY0-701 Studio</span>
        </Link>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="rounded-lg p-2 hover:bg-white/10"
            aria-label="Toggle color theme"
          >
            {progress.theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-lg p-2 hover:bg-white/10"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Sidebar */}
      <aside
        className={`no-print fixed inset-y-0 left-0 z-40 w-64 shrink-0 border-r border-[var(--border-soft)] bg-[var(--bg-deep)] transition-transform md:static md:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="hidden items-center gap-2.5 border-b border-[var(--border-soft)] px-5 py-4 md:flex">
            <ShieldCheck className="h-6 w-6 text-[var(--accent)]" />
            <div>
              <div className="text-sm font-bold tracking-tight">SY0-701 Studio</div>
              <div className="text-xs text-[var(--ink-soft)]">CompTIA Security+</div>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const normalized = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
              const active = normalized === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-[var(--brand)] text-[var(--ink)] border border-[var(--border-soft)]"
                      : "text-[var(--ink-soft)] hover:bg-white/5 hover:text-[var(--ink)]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-[var(--border-soft)] p-3 space-y-2">
            <button
              onClick={() => setProgressModalOpen(true)}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-[var(--ink-soft)] hover:bg-white/5 hover:text-[var(--ink)]"
            >
              <Database className="h-4 w-4 text-[var(--accent)]" />
              <span>Backup / Reset Data</span>
            </button>
            <button
              onClick={toggleTheme}
              className="hidden md:flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-[var(--ink-soft)] hover:bg-white/5 hover:text-[var(--ink)]"
            >
              {progress.theme === "dark" ? (
                <>
                  <Sun className="h-4 w-4 text-[var(--accent)]" />
                  <span>Switch to Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-[var(--accent)]" />
                  <span>Switch to Dark Mode</span>
                </>
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Search Bar */}
        <div className="no-print sticky top-0 z-20 border-b border-[var(--border-soft)] bg-[var(--bg)]/90 backdrop-blur px-4 py-3 sm:px-8">
          <div className="relative max-w-xl">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-soft)]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search SY0-701 objectives, topics, or domain numbers (e.g. 4.5, Zero Trust)..."
              className="w-full rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] py-2 pl-9 pr-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-soft)]/60"
            />
            {searchResults.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-deep)] p-2 shadow-xl z-50">
                {searchResults.map((obj) => (
                  <Link
                    key={obj.id}
                    href={`/guide?obj=${obj.id}`}
                    onClick={() => setSearchQuery("")}
                    className="block rounded-md px-3 py-2 text-sm hover:bg-[var(--surface)]"
                  >
                    <span className="font-mono text-xs font-semibold text-[var(--accent)] mr-2">
                      Obj {obj.id}
                    </span>
                    <span>{obj.title}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        <main className="flex-1 px-4 py-6 sm:px-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>

      <ProgressModal
        open={progressModalOpen}
        onClose={() => setProgressModalOpen(false)}
      />
    </div>
  );
}
