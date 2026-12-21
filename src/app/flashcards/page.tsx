"use client";

import React, { useMemo, useState, useEffect, useCallback } from "react";
import { RotateCw, CheckCircle } from "lucide-react";
import { FLASHCARDS } from "@/data/flashcards";
import { DOMAINS } from "@/data/objectives";
import { useStudy } from "@/components/study-provider";
import { isCardDue, SRSQuality } from "@/lib/srs";
import { DomainId, Flashcard } from "@/types/study";

export default function FlashcardsPage() {
  const { progress, reviewFlashcard } = useStudy();
  const [domainFilter, setDomainFilter] = useState<DomainId | "all">("all");
  const [categoryFilter, setCategoryFilter] = useState<Flashcard["category"] | "all">("all");
  const [dueOnly, setDueOnly] = useState(true);
  const [requeuedIds, setRequeuedIds] = useState<string[]>([]);
  const [flipped, setFlipped] = useState(false);
  const [index, setIndex] = useState(0);

  const deck = useMemo(() => {
    const base = FLASHCARDS.filter((c) => {
      if (domainFilter !== "all" && c.domainId !== domainFilter) return false;
      if (categoryFilter !== "all" && c.category !== categoryFilter) return false;
      if (
        dueOnly &&
        !isCardDue(progress.flashcardSRS[c.id]) &&
        !requeuedIds.includes(c.id)
      ) {
        return false;
      }
      return true;
    });
    // Put re-queued "Again" cards at the end of the current deck
    return [
      ...base.filter((c) => !requeuedIds.includes(c.id)),
      ...base.filter((c) => requeuedIds.includes(c.id)),
    ];
  }, [domainFilter, categoryFilter, dueOnly, progress.flashcardSRS, requeuedIds]);

  const safeIndex = Math.min(index, Math.max(0, deck.length - 1));
  const current = deck[safeIndex];

  const handleRate = useCallback(
    (quality: SRSQuality) => {
      if (!current) return;
      reviewFlashcard(current.id, quality);
      if (quality === 1) {
        setRequeuedIds((prev) =>
          prev.includes(current.id) ? prev : [...prev, current.id]
        );
      } else {
        setRequeuedIds((prev) => prev.filter((id) => id !== current.id));
      }
      setFlipped(false);
      setIndex((prev) => (prev + 1 < deck.length ? prev : 0));
    },
    [current, reviewFlashcard, deck.length]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLSelectElement) return;
      if (e.code === "Space") {
        e.preventDefault();
        setFlipped((v) => !v);
      } else if (flipped && e.key === "1") handleRate(1);
      else if (flipped && e.key === "2") handleRate(3);
      else if (flipped && e.key === "3") handleRate(4);
      else if (flipped && e.key === "4") handleRate(5);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [flipped, handleRate]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Spaced Repetition Flashcards</h1>
        <p className="text-sm text-[var(--ink-soft)]">
          Terms, concepts, ports, and protocols scheduled with SM-2 intervals. Press Space to flip, 1–4 to rate.
        </p>
      </div>

      {/* Filters */}
      <div className="card-surface rounded-xl p-4 flex flex-wrap items-end gap-4">
        <div className="flex-1 min-w-[180px]">
          <label className="block text-xs font-medium text-[var(--ink-soft)] mb-1">
            Domain
          </label>
          <select
            value={domainFilter}
            onChange={(e) => {
              const v = e.target.value;
              setDomainFilter(v === "all" ? "all" : (Number(v) as DomainId));
              setIndex(0);
              setFlipped(false);
            }}
            className="w-full rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] px-3 py-2 text-sm"
          >
            <option value="all">All Domains ({FLASHCARDS.length})</option>
            {DOMAINS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.code} {d.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1 min-w-[150px]">
          <label className="block text-xs font-medium text-[var(--ink-soft)] mb-1">
            Category
          </label>
          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value as Flashcard["category"] | "all");
              setIndex(0);
              setFlipped(false);
            }}
            className="w-full rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] px-3 py-2 text-sm"
          >
            <option value="all">All Categories</option>
            <option value="port">Ports & Protocols</option>
            <option value="concept">Concepts</option>
            <option value="term">Terms</option>
          </select>
        </div>

        <label className="inline-flex items-center gap-2 text-sm cursor-pointer pb-2">
          <input
            type="checkbox"
            checked={dueOnly}
            onChange={(e) => {
              setDueOnly(e.target.checked);
              setIndex(0);
              setFlipped(false);
            }}
            className="h-4 w-4 accent-[var(--accent)]"
          />
          <span>Due for review only ({deck.length})</span>
        </label>
      </div>

      {current ? (
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => setFlipped((v) => !v)}
            className="card-surface w-full min-h-[260px] rounded-xl p-6 sm:p-10 text-left flex flex-col justify-between transition hover:border-[var(--border)]"
          >
            <div className="flex items-center justify-between text-xs text-[var(--ink-soft)]">
              <span className="font-mono text-[var(--accent)]">
                Domain {current.domainId}.0 · Obj {current.objectiveId} · {current.category}
              </span>
              <span>
                Card {safeIndex + 1} / {deck.length}
              </span>
            </div>

            <div className="my-6 text-center space-y-3">
              <div className="text-xs uppercase tracking-wider text-[var(--ink-soft)]">
                {flipped ? "Answer" : "Prompt"}
              </div>
              <p className="text-xl sm:text-2xl font-semibold leading-snug">
                {flipped ? current.back : current.front}
              </p>
              {!flipped && current.hint && (
                <p className="text-xs text-[var(--ink-soft)]">Hint: {current.hint}</p>
              )}
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-[var(--ink-soft)]">
              <RotateCw className="h-3.5 w-3.5" />
              <span>Click card or press Space to flip</span>
            </div>
          </button>

          {flipped && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button
                type="button"
                onClick={() => handleRate(1)}
                className="rounded-lg border border-[var(--danger)]/50 bg-[var(--danger)]/10 px-4 py-3 text-sm font-medium hover:bg-[var(--danger)]/20"
              >
                <div>1 · Again</div>
                <div className="text-xs text-[var(--ink-soft)]">Re-queue (~1m)</div>
              </button>
              <button
                type="button"
                onClick={() => handleRate(3)}
                className="rounded-lg border border-[var(--warning)]/50 bg-[var(--warning)]/10 px-4 py-3 text-sm font-medium hover:bg-[var(--warning)]/20"
              >
                <div>2 · Hard</div>
                <div className="text-xs text-[var(--ink-soft)]">Shorter interval</div>
              </button>
              <button
                type="button"
                onClick={() => handleRate(4)}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm font-medium hover:bg-[var(--surface-subtle)]"
              >
                <div>3 · Good</div>
                <div className="text-xs text-[var(--ink-soft)]">Standard SM-2</div>
              </button>
              <button
                type="button"
                onClick={() => handleRate(5)}
                className="rounded-lg bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-[var(--bg-deep)] hover:bg-[var(--accent-hover)]"
              >
                <div>4 · Easy</div>
                <div className="text-xs opacity-80">Longest interval</div>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="card-surface rounded-xl p-10 text-center space-y-3">
          <CheckCircle className="mx-auto h-8 w-8 text-[var(--success)]" />
          <p className="font-semibold">All due cards reviewed!</p>
          <p className="text-sm text-[var(--ink-soft)]">
            Uncheck &ldquo;Due for review only&rdquo; to study the full deck anytime.
          </p>
        </div>
      )}
    </div>
  );
}
