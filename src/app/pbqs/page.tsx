"use client";

import React, { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { PBQ_TASKS } from "@/data/pbqs";
import { DOMAINS } from "@/data/objectives";
import { useStudy } from "@/components/study-provider";
import { PBQRunner } from "@/components/pbq-runner";
import { DomainId, PBQTask } from "@/types/study";

export default function PBQsPage() {
  const { progress, toggleBookmarkPBQ, markPBQComplete } = useStudy();
  const [domainFilter, setDomainFilter] = useState<DomainId | "all">("all");
  const [typeFilter, setTypeFilter] = useState<PBQTask["type"] | "all">("all");
  const [index, setIndex] = useState(0);

  const filtered = useMemo(() => {
    return PBQ_TASKS.filter((t) => {
      if (domainFilter !== "all" && t.domainId !== domainFilter) return false;
      if (typeFilter !== "all" && t.type !== typeFilter) return false;
      return true;
    });
  }, [domainFilter, typeFilter]);

  const safeIndex = Math.min(index, Math.max(0, filtered.length - 1));
  const current = filtered[safeIndex];
  const completedCount = Object.values(progress.completedPBQs).filter(Boolean).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Performance-Based Question (PBQ) Lab
          </h1>
          <p className="text-sm text-[var(--ink-soft)]">
            {PBQ_TASKS.length} hands-on tasks: matching, ordering, firewall ACLs, log analysis, and zone placement.
          </p>
        </div>
        <div className="card-subtle inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium">
          <CheckCircle2 className="h-4 w-4 text-[var(--success)]" />
          <span>
            {completedCount} / {PBQ_TASKS.length} passed
          </span>
        </div>
      </div>

      <div className="card-surface rounded-xl p-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium text-[var(--ink-soft)] mb-1">
            Domain
          </label>
          <select
            value={domainFilter}
            onChange={(e) => {
              const v = e.target.value;
              setDomainFilter(v === "all" ? "all" : (Number(v) as DomainId));
              setIndex(0);
            }}
            className="w-full rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] px-3 py-2 text-sm"
          >
            <option value="all">All Domains ({PBQ_TASKS.length})</option>
            {DOMAINS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.code} {d.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-[var(--ink-soft)] mb-1">
            Task Format
          </label>
          <select
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value as PBQTask["type"] | "all");
              setIndex(0);
            }}
            className="w-full rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] px-3 py-2 text-sm"
          >
            <option value="all">All Formats</option>
            <option value="matching">Matching</option>
            <option value="ordering">Ordering</option>
            <option value="firewall">Firewall Rules</option>
            <option value="log-analysis">Log Analysis</option>
            <option value="network-diagram">Network / Zone Diagram</option>
          </select>
        </div>
      </div>

      {current ? (
        <>
          <div className="flex flex-wrap gap-1.5">
            {filtered.map((t, i) => {
              const passed = progress.completedPBQs[t.id];
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`rounded-md px-2.5 py-1 font-mono text-xs transition ${
                    i === safeIndex
                      ? "bg-[var(--accent)] text-[var(--bg-deep)] font-bold"
                      : passed
                      ? "bg-[var(--success)]/20 text-[var(--success)] border border-[var(--success)]/40"
                      : "bg-[var(--bg-deep)] text-[var(--ink-soft)]"
                  }`}
                >
                  #{i + 1}
                </button>
              );
            })}
          </div>

          <PBQRunner
            key={current.id}
            task={current}
            isBookmarked={progress.bookmarkedPBQs.includes(current.id)}
            onToggleBookmark={() => toggleBookmarkPBQ(current.id)}
            onComplete={(ok) => markPBQComplete(current.id, ok)}
          />

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setIndex(Math.max(0, safeIndex - 1))}
              disabled={safeIndex === 0}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-soft)] px-4 py-2 text-sm disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous PBQ
            </button>
            <button
              type="button"
              onClick={() => setIndex(Math.min(filtered.length - 1, safeIndex + 1))}
              disabled={safeIndex >= filtered.length - 1}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--bg-deep)] disabled:opacity-40"
            >
              Next PBQ
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </>
      ) : (
        <div className="card-surface rounded-xl p-8 text-center">
          No PBQ tasks match the selected filters.
        </div>
      )}
    </div>
  );
}
