"use client";

import React from "react";
import { Bookmark, CheckCircle2, XCircle } from "lucide-react";
import { Question } from "@/types/study";

interface QuestionCardProps {
  question: Question;
  selectedIndex: number | null;
  showFeedback: boolean;
  isBookmarked: boolean;
  onSelect: (index: number) => void;
  onToggleBookmark: () => void;
  questionNumber?: number;
  totalCount?: number;
}

const LETTERS = ["A", "B", "C", "D"] as const;

export function QuestionCard({
  question,
  selectedIndex,
  showFeedback,
  isBookmarked,
  onSelect,
  onToggleBookmark,
  questionNumber,
  totalCount,
}: QuestionCardProps) {
  return (
    <div className="card-surface rounded-xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {questionNumber !== undefined && (
            <span className="font-mono font-semibold text-[var(--ink)]">
              Q{questionNumber}
              {totalCount ? ` / ${totalCount}` : ""}
            </span>
          )}
          <span className="rounded bg-[var(--bg-deep)] px-2 py-0.5 font-mono text-[var(--accent)]">
            Domain {question.domainId}.0 · Obj {question.objectiveId}
          </span>
          <span className="rounded bg-[var(--bg-deep)] px-2 py-0.5 capitalize text-[var(--ink-soft)]">
            {question.difficulty}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleBookmark}
          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
            isBookmarked
              ? "bg-[var(--accent)] text-[var(--bg-deep)]"
              : "border border-[var(--border-soft)] text-[var(--ink-soft)] hover:text-[var(--ink)]"
          }`}
          aria-pressed={isBookmarked}
        >
          <Bookmark className="h-3.5 w-3.5" />
          <span>{isBookmarked ? "Bookmarked" : "Bookmark"}</span>
        </button>
      </div>

      <p className="text-base font-medium leading-relaxed text-[var(--ink)]">
        {question.stem}
      </p>

      <div className="space-y-2.5" role="radiogroup" aria-label="Answer choices">
        {question.options.map((opt, idx) => {
          const isSelected = selectedIndex === idx;
          const isCorrect = question.correctIndex === idx;

          let style =
            "border-[var(--border-soft)] bg-[var(--bg-deep)]/60 hover:border-[var(--border)]";
          if (showFeedback) {
            if (isCorrect) {
              style = "border-[var(--success)] bg-[var(--success)]/10";
            } else if (isSelected && !isCorrect) {
              style = "border-[var(--danger)] bg-[var(--danger)]/10";
            }
          } else if (isSelected) {
            style = "border-[var(--accent)] bg-[var(--accent)]/15";
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelect(idx)}
              className={`w-full text-left rounded-lg border p-3.5 transition ${style}`}
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--bg-deep)] font-mono text-xs font-bold text-[var(--accent)]">
                  {LETTERS[idx]}
                </span>
                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium">{opt}</span>
                    {showFeedback && isCorrect && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--success)]" />
                    )}
                    {showFeedback && isSelected && !isCorrect && (
                      <XCircle className="h-4 w-4 shrink-0 text-[var(--danger)]" />
                    )}
                  </div>
                  {showFeedback && (
                    <p className="text-xs leading-relaxed text-[var(--ink-soft)]">
                      {question.optionExplanations[idx]}
                    </p>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
