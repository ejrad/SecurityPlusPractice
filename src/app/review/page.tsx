"use client";

import React, { useMemo, useState } from "react";
import { QUESTIONS } from "@/data/questions";
import { PBQ_TASKS } from "@/data/pbqs";
import { useStudy } from "@/components/study-provider";
import { QuestionCard } from "@/components/question-card";
import { PBQRunner } from "@/components/pbq-runner";

export default function ReviewPage() {
  const {
    progress,
    recordAnswer,
    toggleBookmarkQuestion,
    toggleBookmarkPBQ,
    markPBQComplete,
  } = useStudy();
  const [tab, setTab] = useState<"missed" | "bookmarked" | "pbqs">("missed");
  const [selectedMap, setSelectedMap] = useState<Record<string, number>>({});

  const missedQuestions = useMemo(
    () => QUESTIONS.filter((q) => progress.answeredQuestions[q.id]?.correct === false),
    [progress.answeredQuestions]
  );

  const bookmarkedQuestions = useMemo(
    () => QUESTIONS.filter((q) => progress.bookmarkedQuestions.includes(q.id)),
    [progress.bookmarkedQuestions]
  );

  const bookmarkedPBQs = useMemo(
    () => PBQ_TASKS.filter((p) => progress.bookmarkedPBQs.includes(p.id)),
    [progress.bookmarkedPBQs]
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Review Queue</h1>
        <p className="text-sm text-[var(--ink-soft)]">
          Revisit missed questions and bookmarked items until you can explain why every distractor is wrong.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab("missed")}
          className={`rounded-lg px-4 py-2 text-sm font-medium ${
            tab === "missed"
              ? "bg-[var(--accent)] text-[var(--bg-deep)]"
              : "border border-[var(--border-soft)] text-[var(--ink-soft)]"
          }`}
        >
          Missed Questions ({missedQuestions.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("bookmarked")}
          className={`rounded-lg px-4 py-2 text-sm font-medium ${
            tab === "bookmarked"
              ? "bg-[var(--accent)] text-[var(--bg-deep)]"
              : "border border-[var(--border-soft)] text-[var(--ink-soft)]"
          }`}
        >
          Bookmarked Questions ({bookmarkedQuestions.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("pbqs")}
          className={`rounded-lg px-4 py-2 text-sm font-medium ${
            tab === "pbqs"
              ? "bg-[var(--accent)] text-[var(--bg-deep)]"
              : "border border-[var(--border-soft)] text-[var(--ink-soft)]"
          }`}
        >
          Bookmarked PBQs ({bookmarkedPBQs.length})
        </button>
      </div>

      {tab !== "pbqs" && (
        <div className="space-y-4">
          {(tab === "missed" ? missedQuestions : bookmarkedQuestions).length === 0 ? (
            <div className="card-surface rounded-xl p-8 text-center text-sm text-[var(--ink-soft)]">
              Nothing in this queue yet.
            </div>
          ) : (
            (tab === "missed" ? missedQuestions : bookmarkedQuestions).map((q, i) => (
              <QuestionCard
                key={q.id}
                question={q}
                selectedIndex={selectedMap[q.id] ?? null}
                showFeedback={selectedMap[q.id] !== undefined}
                isBookmarked={progress.bookmarkedQuestions.includes(q.id)}
                onSelect={(idx) => {
                  setSelectedMap((prev) => ({ ...prev, [q.id]: idx }));
                  recordAnswer(q.id, idx, idx === q.correctIndex);
                }}
                onToggleBookmark={() => toggleBookmarkQuestion(q.id)}
                questionNumber={i + 1}
              />
            ))
          )}
        </div>
      )}

      {tab === "pbqs" && (
        <div className="space-y-4">
          {bookmarkedPBQs.length === 0 ? (
            <div className="card-surface rounded-xl p-8 text-center text-sm text-[var(--ink-soft)]">
              No bookmarked PBQs yet.
            </div>
          ) : (
            bookmarkedPBQs.map((task) => (
              <PBQRunner
                key={task.id}
                task={task}
                isBookmarked={true}
                onToggleBookmark={() => toggleBookmarkPBQ(task.id)}
                onComplete={(ok) => markPBQComplete(task.id, ok)}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}
