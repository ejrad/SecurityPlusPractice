"use client";

import React, { useMemo, useState } from "react";
import { Search, Zap, List } from "lucide-react";
import { ACRONYMS } from "@/data/acronyms";
import { DOMAINS } from "@/data/objectives";
import { DomainId } from "@/types/study";
import { buildPlausibleDrillOptions } from "@/lib/acronym-drill";

export default function AcronymsPage() {
  const [mode, setMode] = useState<"browse" | "drill">("browse");
  const [search, setSearch] = useState("");
  const [domainFilter, setDomainFilter] = useState<DomainId | "all">("all");

  // Drill state
  const [drillIndex, setDrillIndex] = useState(0);
  const [drillOptions, setDrillOptions] = useState<string[]>(() =>
    buildPlausibleDrillOptions(ACRONYMS[0], ACRONYMS)
  );
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ACRONYMS.filter((a) => {
      if (domainFilter !== "all" && a.domainId !== domainFilter) return false;
      if (!q) return true;
      return (
        a.acronym.toLowerCase().includes(q) ||
        a.fullName.toLowerCase().includes(q) ||
        a.objectiveId.includes(q)
      );
    });
  }, [search, domainFilter]);

  const startDrill = () => {
    const pool = filtered.length >= 4 ? filtered : ACRONYMS;
    const first = pool[Math.floor(Math.random() * pool.length)];
    setDrillIndex(ACRONYMS.indexOf(first));
    setDrillOptions(buildPlausibleDrillOptions(first, ACRONYMS));
    setSelectedAnswer(null);
    setMode("drill");
  };

  const nextDrill = () => {
    const pool = filtered.length >= 4 ? filtered : ACRONYMS;
    const next = pool[Math.floor(Math.random() * pool.length)];
    setDrillIndex(ACRONYMS.indexOf(next));
    setDrillOptions(buildPlausibleDrillOptions(next, ACRONYMS));
    setSelectedAnswer(null);
  };

  const currentDrill = ACRONYMS[drillIndex];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Official SY0-701 Acronym List ({ACRONYMS.length})
          </h1>
          <p className="text-sm text-[var(--ink-soft)]">
            Complete CompTIA SY0-701 acronym reference mapped to domains and objectives.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setMode("browse")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium ${
              mode === "browse"
                ? "bg-[var(--accent)] text-[var(--bg-deep)]"
                : "border border-[var(--border-soft)] text-[var(--ink-soft)]"
            }`}
          >
            <List className="h-4 w-4" />
            Browse
          </button>
          <button
            type="button"
            onClick={startDrill}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium ${
              mode === "drill"
                ? "bg-[var(--accent)] text-[var(--bg-deep)]"
                : "border border-[var(--border-soft)] text-[var(--ink-soft)]"
            }`}
          >
            <Zap className="h-4 w-4" />
            Drill Mode
          </button>
        </div>
      </div>

      {mode === "browse" ? (
        <>
          <div className="card-surface rounded-xl p-4 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-soft)]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter acronyms (e.g. SAML, SIEM, 4.5)..."
                className="w-full rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] py-2 pl-9 pr-3 text-sm"
              />
            </div>
            <select
              value={domainFilter}
              onChange={(e) =>
                setDomainFilter(
                  e.target.value === "all" ? "all" : (Number(e.target.value) as DomainId)
                )
              }
              className="rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] px-3 py-2 text-sm"
            >
              <option value="all">All Domains</option>
              {DOMAINS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.code} {d.title}
                </option>
              ))}
            </select>
          </div>

          <div className="card-surface rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[var(--bg-deep)] text-xs uppercase text-[var(--ink-soft)]">
                  <tr>
                    <th className="px-4 py-3">Acronym</th>
                    <th className="px-4 py-3">Spelled Out</th>
                    <th className="px-4 py-3">Objective</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-soft)]">
                  {filtered.map((item) => (
                    <tr key={item.id} className="hover:bg-white/5">
                      <td className="px-4 py-2.5 font-mono font-semibold text-[var(--accent)] whitespace-nowrap">
                        {item.acronym}
                      </td>
                      <td className="px-4 py-2.5">
                        <div>{item.fullName}</div>
                        {item.note && (
                          <div className="text-xs text-[var(--ink-soft)]">{item.note}</div>
                        )}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-xs text-[var(--ink-soft)] whitespace-nowrap">
                        D{item.domainId} · {item.objectiveId}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <div className="card-surface rounded-xl p-6 space-y-5 max-w-2xl">
          <div className="flex items-center justify-between text-xs text-[var(--ink-soft)]">
            <span className="font-mono text-[var(--accent)]">
              Domain {currentDrill.domainId}.0 · Obj {currentDrill.objectiveId}
            </span>
            <span>Streak: {streak}</span>
          </div>

          <div className="text-center py-4">
            <div className="text-xs uppercase tracking-wider text-[var(--ink-soft)]">
              What does this acronym stand for?
            </div>
            <div className="mt-2 font-mono text-3xl font-bold text-[var(--accent)]">
              {currentDrill.acronym}
            </div>
          </div>

          <div className="space-y-2.5">
            {drillOptions.map((opt) => {
              const isSelected = selectedAnswer === opt;
              const isCorrect = opt === currentDrill.fullName;
              let cls = "border-[var(--border-soft)] bg-[var(--bg-deep)]/60 hover:border-[var(--border)]";
              if (selectedAnswer !== null) {
                if (isCorrect) cls = "border-[var(--success)] bg-[var(--success)]/15";
                else if (isSelected) cls = "border-[var(--danger)] bg-[var(--danger)]/15";
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={selectedAnswer !== null}
                  onClick={() => {
                    setSelectedAnswer(opt);
                    setStreak((s) => (opt === currentDrill.fullName ? s + 1 : 0));
                  }}
                  className={`w-full rounded-lg border p-3.5 text-left text-sm font-medium transition ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {selectedAnswer !== null && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={nextDrill}
                className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--bg-deep)] hover:bg-[var(--accent-hover)]"
              >
                Next Acronym
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
