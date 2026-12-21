"use client";

import React, { useMemo, useState, useEffect, useCallback } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { QUESTIONS } from "@/data/questions";
import { DOMAINS, OBJECTIVES } from "@/data/objectives";
import { useStudy } from "@/components/study-provider";
import { QuestionCard } from "@/components/question-card";
import { DomainId } from "@/types/study";

export default function QuizzesPage() {
  const { progress, recordAnswer, toggleBookmarkQuestion } = useStudy();

  const [domainFilter, setDomainFilter] = useState<DomainId | "all">("all");
  const [objectiveFilter, setObjectiveFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "unseen" | "missed">("all");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);

  const availableObjectives = useMemo(() => {
    if (domainFilter === "all") return OBJECTIVES;
    return OBJECTIVES.filter((o) => o.domainId === domainFilter);
  }, [domainFilter]);

  const filteredQuestions = useMemo(() => {
    return QUESTIONS.filter((q) => {
      if (domainFilter !== "all" && q.domainId !== domainFilter) return false;
      if (objectiveFilter !== "all" && q.objectiveId !== objectiveFilter) return false;
      if (statusFilter === "unseen" && progress.answeredQuestions[q.id]) return false;
      if (
        statusFilter === "missed" &&
        progress.answeredQuestions[q.id]?.correct !== false
      ) {
        return false;
      }
      return true;
    });
  }, [domainFilter, objectiveFilter, statusFilter, progress.answeredQuestions]);

  const safeIndex = Math.min(index, Math.max(0, filteredQuestions.length - 1));
  const current = filteredQuestions[safeIndex];

  const handleSelect = useCallback(
    (choiceIdx: number) => {
      if (!current || selected !== null) return;
      setSelected(choiceIdx);
      recordAnswer(current.id, choiceIdx, choiceIdx === current.correctIndex);
    },
    [current, selected, recordAnswer]
  );

  const goNext = useCallback(() => {
    if (safeIndex < filteredQuestions.length - 1) {
      setIndex(safeIndex + 1);
      setSelected(null);
    }
  }, [safeIndex, filteredQuestions.length]);

  const goPrev = useCallback(() => {
    if (safeIndex > 0) {
      setIndex(safeIndex - 1);
      setSelected(null);
    }
  }, [safeIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) {
        return;
      }
      if (!current) return;
      if (["1", "2", "3", "4"].includes(e.key)) {
        handleSelect(Number(e.key) - 1);
      } else if (e.key === "ArrowRight" || (e.key === "Enter" && selected !== null)) {
        goNext();
      } else if (e.key === "ArrowLeft") {
        goPrev();
      } else if (e.key.toLowerCase() === "b") {
        toggleBookmarkQuestion(current.id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, selected, handleSelect, goNext, goPrev, toggleBookmarkQuestion]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Untimed Practice Quizzes</h1>
        <p className="text-sm text-[var(--ink-soft)]">
          Filter by domain or objective for instant per-option explanations. Keyboard: 1-4 to answer, B to bookmark, arrows to navigate.
        </p>
      </div>

      {/* Filters */}
      <div className="card-surface rounded-xl p-4 grid gap-3 sm:grid-cols-3">
        <div>
          <label className="block text-xs font-medium text-[var(--ink-soft)] mb-1">
            Domain
          </label>
          <select
            value={domainFilter}
            onChange={(e) => {
              const val = e.target.value;
              setDomainFilter(val === "all" ? "all" : (Number(val) as DomainId));
              setObjectiveFilter("all");
              setIndex(0);
              setSelected(null);
            }}
            className="w-full rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] px-3 py-2 text-sm"
          >
            <option value="all">All Domains ({QUESTIONS.length} Qs)</option>
            {DOMAINS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.code} {d.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-[var(--ink-soft)] mb-1">
            Objective
          </label>
          <select
            value={objectiveFilter}
            onChange={(e) => {
              setObjectiveFilter(e.target.value);
              setIndex(0);
              setSelected(null);
            }}
            className="w-full rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] px-3 py-2 text-sm"
          >
            <option value="all">All Objectives</option>
            {availableObjectives.map((o) => (
              <option key={o.id} value={o.id}>
                {o.id} — {o.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-[var(--ink-soft)] mb-1">
            Status
          </label>
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as "all" | "unseen" | "missed");
              setIndex(0);
              setSelected(null);
            }}
            className="w-full rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] px-3 py-2 text-sm"
          >
            <option value="all">All Questions</option>
            <option value="unseen">Unseen Only</option>
            <option value="missed">Missed Only</option>
          </select>
        </div>
      </div>

      {current ? (
        <>
          <QuestionCard
            question={current}
            selectedIndex={selected}
            showFeedback={selected !== null}
            isBookmarked={progress.bookmarkedQuestions.includes(current.id)}
            onSelect={handleSelect}
            onToggleBookmark={() => toggleBookmarkQuestion(current.id)}
            questionNumber={safeIndex + 1}
            totalCount={filteredQuestions.length}
          />

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={goPrev}
              disabled={safeIndex === 0}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-soft)] px-4 py-2 text-sm font-medium disabled:opacity-40 hover:bg-white/5"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>

            <button
              type="button"
              onClick={() => setSelected(null)}
              className="inline-flex items-center gap-1.5 text-xs text-[var(--ink-soft)] hover:text-[var(--ink)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Retry Question
            </button>

            <button
              type="button"
              onClick={goNext}
              disabled={safeIndex >= filteredQuestions.length - 1}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--bg-deep)] disabled:opacity-40 hover:bg-[var(--accent-hover)]"
            >
              Next
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </>
      ) : (
        <div className="card-surface rounded-xl p-8 text-center space-y-2">
          <p className="font-medium">No questions match the selected filters.</p>
          <p className="text-sm text-[var(--ink-soft)]">
            Try switching Status back to All Questions.
          </p>
        </div>
      )}
    </div>
  );
}
