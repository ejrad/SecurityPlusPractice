"use client";

import React, { useEffect, useState, useCallback } from "react";
import {
  Clock,
  Play,
  Flag,
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Printer,
} from "lucide-react";
import { QUESTIONS } from "@/data/questions";
import { PBQ_TASKS } from "@/data/pbqs";
import { DOMAINS } from "@/data/objectives";
import { useStudy } from "@/components/study-provider";
import { QuestionCard } from "@/components/question-card";
import { PBQRunner } from "@/components/pbq-runner";
import { estimateScaledScore } from "@/lib/analytics";
import { DomainId, ExamAttempt, PBQTask, Question } from "@/types/study";

const DOMAIN_WEIGHTS: Record<DomainId, number> = {
  1: 0.12,
  2: 0.22,
  3: 0.18,
  4: 0.28,
  5: 0.2,
};

const TOTAL_QUESTION_OPTIONS = [20, 30, 45, 60, 90];
const PBQ_COUNT_OPTIONS = [0, 2, 4, 6, 8, 10, 15, 25];

function pickWeightedQuestions(
  answeredMap: Record<string, unknown>,
  mcGoal: number
): Question[] {
  if (mcGoal <= 0) return [];
  const picked: Question[] = [];
  const usedIds = new Set<string>();

  ([1, 2, 3, 4, 5] as DomainId[]).forEach((d) => {
    const target = Math.round(mcGoal * DOMAIN_WEIGHTS[d]);
    const pool = QUESTIONS.filter((q) => q.domainId === d);
    const unseen = pool
      .filter((q) => !answeredMap[q.id])
      .sort(() => 0.5 - Math.random());
    const seen = pool
      .filter((q) => Boolean(answeredMap[q.id]))
      .sort(() => 0.5 - Math.random());
    const combined = [...unseen, ...seen].slice(0, target);
    for (const q of combined) {
      picked.push(q);
      usedIds.add(q.id);
    }
  });

  if (picked.length < mcGoal) {
    const remaining = QUESTIONS.filter((q) => !usedIds.has(q.id)).sort(
      () => 0.5 - Math.random()
    );
    picked.push(...remaining.slice(0, mcGoal - picked.length));
  }

  return picked.slice(0, mcGoal);
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function ExamPage() {
  const {
    progress,
    recordAnswer,
    toggleBookmarkQuestion,
    toggleBookmarkPBQ,
    addExamAttempt,
  } = useStudy();

  const [phase, setPhase] = useState<"setup" | "running" | "results">("setup");
  const [totalQuestions, setTotalQuestions] = useState(90);
  const [pbqCount, setPbqCount] = useState(4);

  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [examPBQs, setExamPBQs] = useState<PBQTask[]>([]);
  const [mcAnswers, setMcAnswers] = useState<Record<string, number>>({});
  const [pbqResults, setPbqResults] = useState<Record<string, boolean>>({});
  const [pbqTouched, setPbqTouched] = useState<Record<string, boolean>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [activeSlot, setActiveSlot] = useState(0);
  const [totalExamSeconds, setTotalExamSeconds] = useState(90 * 60);
  const [secondsLeft, setSecondsLeft] = useState(90 * 60);
  const [lastAttempt, setLastAttempt] = useState<ExamAttempt | null>(null);
  const [missedObjectivesByDomain, setMissedObjectivesByDomain] = useState<
    Record<DomainId, string[]>
  >({ 1: [], 2: [], 3: [], 4: [], 5: [] });
  const [showReview, setShowReview] = useState(false);

  const effectivePbqCount = Math.min(pbqCount, totalQuestions, PBQ_TASKS.length);
  const totalSlots = examPBQs.length + examQuestions.length;

  const finishExam = useCallback(() => {
    let mcCorrect = 0;
    const breakdown: Record<DomainId, { correct: number; total: number }> = {
      1: { correct: 0, total: 0 },
      2: { correct: 0, total: 0 },
      3: { correct: 0, total: 0 },
      4: { correct: 0, total: 0 },
      5: { correct: 0, total: 0 },
    };
    const missedObjs: Record<DomainId, Set<string>> = {
      1: new Set(),
      2: new Set(),
      3: new Set(),
      4: new Set(),
      5: new Set(),
    };

    for (const q of examQuestions) {
      const sel = mcAnswers[q.id];
      const isCorrect = sel === q.correctIndex;
      breakdown[q.domainId].total++;
      if (isCorrect) {
        mcCorrect++;
        breakdown[q.domainId].correct++;
      } else {
        missedObjs[q.domainId].add(q.objectiveId);
      }
      if (sel !== undefined) {
        recordAnswer(q.id, sel, isCorrect);
      }
    }

    let pbqCorrect = 0;
    for (const p of examPBQs) {
      const ok = Boolean(pbqResults[p.id]);
      breakdown[p.domainId].total++;
      if (ok) {
        pbqCorrect++;
        breakdown[p.domainId].correct++;
      } else {
        missedObjs[p.domainId].add(p.objectiveId);
      }
    }

    const totalItems = examQuestions.length + examPBQs.length;
    const totalRight = mcCorrect + pbqCorrect;
    const ratio = totalItems > 0 ? totalRight / totalItems : 0;

    const attempt: ExamAttempt = {
      id: `exam-${Date.now()}`,
      date: new Date().toISOString(),
      totalQuestions: totalItems,
      correctCount: mcCorrect,
      pbqCount: examPBQs.length,
      pbqCorrect,
      estimatedScaledScore: estimateScaledScore(ratio),
      durationSeconds: totalExamSeconds - secondsLeft,
      domainBreakdown: breakdown,
    };

    setMissedObjectivesByDomain({
      1: Array.from(missedObjs[1]).sort(),
      2: Array.from(missedObjs[2]).sort(),
      3: Array.from(missedObjs[3]).sort(),
      4: Array.from(missedObjs[4]).sort(),
      5: Array.from(missedObjs[5]).sort(),
    });

    addExamAttempt(attempt);
    setLastAttempt(attempt);
    setShowReview(false);
    setPhase("results");
  }, [
    examQuestions,
    examPBQs,
    mcAnswers,
    pbqResults,
    totalExamSeconds,
    secondsLeft,
    recordAnswer,
    addExamAttempt,
  ]);

  useEffect(() => {
    if (phase !== "running") return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          finishExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [phase, finishExam]);

  const startExam = () => {
    const selectedPBQs = [...PBQ_TASKS]
      .sort(() => 0.5 - Math.random())
      .slice(0, effectivePbqCount);
    const mcGoal = Math.max(0, totalQuestions - selectedPBQs.length);
    const selectedMC = pickWeightedQuestions(progress.answeredQuestions, mcGoal);
    const examDuration = totalQuestions * 60;

    setExamPBQs(selectedPBQs);
    setExamQuestions(selectedMC);
    setMcAnswers({});
    setPbqResults({});
    setPbqTouched({});
    setFlagged({});
    setActiveSlot(0);
    setTotalExamSeconds(examDuration);
    setSecondsLeft(examDuration);
    setPhase("running");
  };

  if (phase === "setup") {
    const mcCountPreview = Math.max(0, totalQuestions - effectivePbqCount);
    return (
      <div className="space-y-6 max-w-3xl">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Practice Exam Simulator</h1>
          <p className="text-sm text-[var(--ink-soft)]">
            Weighted across Domains 1–5 (12/22/18/28/20%), favoring unseen questions. No right/wrong feedback is shown until you submit.
          </p>
        </div>

        <div className="card-surface rounded-xl p-6 space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[var(--ink-soft)] mb-1">
                Total Questions (Including PBQs)
              </label>
              <select
                value={totalQuestions}
                onChange={(e) => {
                  const nextTotal = Number(e.target.value);
                  setTotalQuestions(nextTotal);
                  if (pbqCount > nextTotal) {
                    setPbqCount(nextTotal);
                  }
                }}
                className="w-full rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] px-3 py-2 text-sm"
              >
                {TOTAL_QUESTION_OPTIONS.map((n) => (
                  <option key={n} value={n}>
                    {n} Questions ({n} mins){n === 90 ? " — Standard SY0-701" : ""}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--ink-soft)] mb-1">
                PBQs Included (Available: {PBQ_TASKS.length})
              </label>
              <select
                value={effectivePbqCount}
                onChange={(e) => setPbqCount(Number(e.target.value))}
                className="w-full rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)] px-3 py-2 text-sm"
              >
                {PBQ_COUNT_OPTIONS.filter((n) => n <= totalQuestions).map((n) => (
                  <option key={n} value={n}>
                    {n} PBQs {n === 4 ? "(Standard Estimate)" : n >= 10 ? "(Heavy PBQ Practice)" : ""}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="card-subtle rounded-lg p-3.5 text-xs space-y-1">
            <div className="font-semibold">Exam Summary</div>
            <div className="text-[var(--ink-soft)]">
              • Composition: <strong>{effectivePbqCount} PBQs</strong> (P1–P{effectivePbqCount || 0}) +{" "}
              <strong>{mcCountPreview} Multiple Choice</strong> = <strong>{totalQuestions} total items</strong>
            </div>
            <div className="text-[var(--ink-soft)]">
              • Time Limit: <strong>{totalQuestions}:00</strong> · Score Report: 100–900 Scale (Estimate, Passing Target 750)
            </div>
          </div>

          <button
            type="button"
            onClick={startExam}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-deep)] hover:bg-[var(--accent-hover)]"
          >
            <Play className="h-4 w-4" />
            Begin Practice Exam
          </button>
        </div>

        {progress.examHistory.length > 0 && (
          <div className="card-surface rounded-xl p-5 space-y-3">
            <h2 className="text-base font-semibold">Recent Score Reports</h2>
            <div className="space-y-2">
              {progress.examHistory.slice(0, 5).map((ex) => (
                <div
                  key={ex.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)]/50 px-3 py-2 text-xs"
                >
                  <span>{new Date(ex.date).toLocaleDateString()}</span>
                  <span>
                    {ex.correctCount + ex.pbqCorrect}/{ex.totalQuestions} total ({ex.pbqCorrect}/{ex.pbqCount} PBQs)
                  </span>
                  <span className="font-mono font-semibold text-[var(--accent)]">
                    {ex.estimatedScaledScore} / 900 (Estimate)
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (phase === "results" && lastAttempt) {
    const passed = lastAttempt.estimatedScaledScore >= 750;
    const totalCorrect = lastAttempt.correctCount + lastAttempt.pbqCorrect;
    return (
      <div className="space-y-6 max-w-4xl">
        {/* CompTIA-Style Score Report */}
        <div className="card-surface rounded-xl p-6 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-soft)] pb-4">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent)]">
                CompTIA Security+ (SY0-701) · Practice Score Report
              </div>
              <h1 className="mt-1 text-2xl font-bold">
                {passed ? "PASS (Estimate)" : "DID NOT PASS (Estimate)"}
              </h1>
              <p className="text-xs text-[var(--ink-soft)] mt-1">
                Date: {new Date(lastAttempt.date).toLocaleString()} · Time Used:{" "}
                {formatDuration(lastAttempt.durationSeconds)} · Items: {lastAttempt.totalQuestions} (
                {lastAttempt.pbqCount} PBQs)
              </p>
            </div>

            <div className="flex items-center gap-2 no-print">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-soft)] px-3 py-2 text-xs font-medium hover:bg-white/5"
              >
                <Printer className="h-3.5 w-3.5" />
                Print Report
              </button>
              <button
                type="button"
                onClick={() => setPhase("setup")}
                className="rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--bg-deep)]"
              >
                New Exam
              </button>
            </div>
          </div>

          {/* Scaled Score Box */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="card-subtle rounded-lg p-4">
              <div className="text-xs text-[var(--ink-soft)]">Candidate Score (Estimate)</div>
              <div className="mt-1 font-mono text-3xl font-bold text-[var(--ink)]">
                {lastAttempt.estimatedScaledScore}
              </div>
              <div className="mt-1 text-xs text-[var(--ink-soft)]">Scale: 100 – 900</div>
            </div>

            <div className="card-subtle rounded-lg p-4">
              <div className="text-xs text-[var(--ink-soft)]">Passing Score</div>
              <div className="mt-1 font-mono text-3xl font-bold text-[var(--accent)]">750</div>
              <div className="mt-1 inline-flex items-center gap-1 text-xs">
                {passed ? (
                  <span className="text-[var(--success)] inline-flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Target Met
                  </span>
                ) : (
                  <span className="text-[var(--warning)] inline-flex items-center gap-1">
                    <AlertTriangle className="h-3.5 w-3.5" /> Below Target
                  </span>
                )}
              </div>
            </div>

            <div className="card-subtle rounded-lg p-4">
              <div className="text-xs text-[var(--ink-soft)]">Raw Accuracy</div>
              <div className="mt-1 font-mono text-3xl font-bold">
                {lastAttempt.totalQuestions > 0
                  ? Math.round((totalCorrect / lastAttempt.totalQuestions) * 100)
                  : 0}
                %
              </div>
              <div className="mt-1 text-xs text-[var(--ink-soft)]">
                {totalCorrect} / {lastAttempt.totalQuestions} correct (PBQs: {lastAttempt.pbqCorrect}/
                {lastAttempt.pbqCount})
              </div>
            </div>
          </div>

          <p className="text-xs text-[var(--ink-soft)]">
            Disclaimer: CompTIA&apos;s official psychometric scoring algorithm is proprietary; this scaled score is a linear estimate for practice purposes.
          </p>

          {/* Domain Breakdown & Missed Objectives */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">
              Domain Performance & Areas for Review
            </h2>
            <div className="divide-y divide-[var(--border-soft)] rounded-lg border border-[var(--border-soft)] bg-[var(--bg-deep)]/40">
              {DOMAINS.map((d) => {
                const b = lastAttempt.domainBreakdown[d.id];
                const pct = b.total > 0 ? Math.round((b.correct / b.total) * 100) : 0;
                const missed = missedObjectivesByDomain[d.id];
                return (
                  <div key={d.id} className="p-3.5 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                      <span className="font-medium">
                        <span className="font-mono text-xs text-[var(--accent)] mr-2">
                          {d.code}
                        </span>
                        {d.title}
                      </span>
                      <span className="font-mono text-xs">
                        {b.total > 0 ? `${pct}% (${b.correct}/${b.total})` : "No items"}
                      </span>
                    </div>
                    {missed.length > 0 && (
                      <div className="text-xs text-[var(--ink-soft)]">
                        Objectives with missed items:{" "}
                        <span className="font-mono text-[var(--warning)]">
                          {missed.join(", ")}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Post-Exam Review Toggle */}
        <div className="no-print">
          <button
            type="button"
            onClick={() => setShowReview((v) => !v)}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium"
          >
            {showReview ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            <span>{showReview ? "Hide" : "Review"} All Exam Questions & Explanations</span>
          </button>
        </div>

        {showReview && (
          <div className="space-y-4">
            {examPBQs.map((task, idx) => (
              <div key={task.id} className="card-surface rounded-xl p-5 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[var(--accent)]">
                    PBQ #{idx + 1} · Domain {task.domainId}.0 · Obj {task.objectiveId}
                  </span>
                  <span
                    className={`font-semibold ${
                      pbqResults[task.id] ? "text-[var(--success)]" : "text-[var(--danger)]"
                    }`}
                  >
                    {pbqResults[task.id] ? "Correct" : "Incorrect"}
                  </span>
                </div>
                <div className="font-semibold">{task.title}</div>
                <p className="text-xs text-[var(--ink-soft)]">{task.explanation}</p>
              </div>
            ))}

            {examQuestions.map((q, idx) => (
              <QuestionCard
                key={q.id}
                question={q}
                selectedIndex={mcAnswers[q.id] ?? null}
                showFeedback={true}
                isBookmarked={progress.bookmarkedQuestions.includes(q.id)}
                onSelect={() => {}}
                onToggleBookmark={() => toggleBookmarkQuestion(q.id)}
                questionNumber={examPBQs.length + idx + 1}
                totalCount={totalSlots}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  const isPBQ = activeSlot < examPBQs.length;
  const currentPBQ = isPBQ ? examPBQs[activeSlot] : null;
  const currentMC = !isPBQ ? examQuestions[activeSlot - examPBQs.length] : null;
  const slotKey = isPBQ ? `pbq-${activeSlot}` : `mc-${activeSlot - examPBQs.length}`;

  return (
    <div className="space-y-5">
      <div className="card-surface rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Clock className="h-5 w-5 text-[var(--accent)]" />
          <span className="font-mono text-lg font-bold">{formatDuration(secondsLeft)}</span>
          <span className="text-xs text-[var(--ink-soft)]">
            Question {activeSlot + 1} of {totalSlots}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFlagged((prev) => ({ ...prev, [slotKey]: !prev[slotKey] }))}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium border ${
              flagged[slotKey]
                ? "border-[var(--warning)] bg-[var(--warning)]/15 text-[var(--warning)]"
                : "border-[var(--border-soft)] text-[var(--ink-soft)]"
            }`}
          >
            <Flag className="h-3.5 w-3.5" />
            Flag
          </button>
          <button
            type="button"
            onClick={finishExam}
            className="rounded-lg bg-[var(--accent)] px-4 py-1.5 text-xs font-semibold text-[var(--bg-deep)]"
          >
            Submit Exam
          </button>
        </div>
      </div>

      {isPBQ && currentPBQ && (
        <PBQRunner
          key={currentPBQ.id}
          task={currentPBQ}
          examMode={true}
          isBookmarked={progress.bookmarkedPBQs.includes(currentPBQ.id)}
          onToggleBookmark={() => toggleBookmarkPBQ(currentPBQ.id)}
          onComplete={(ok) => {
            setPbqResults((prev) => ({ ...prev, [currentPBQ.id]: ok }));
            setPbqTouched((prev) => ({ ...prev, [currentPBQ.id]: true }));
          }}
        />
      )}

      {!isPBQ && currentMC && (
        <QuestionCard
          question={currentMC}
          selectedIndex={mcAnswers[currentMC.id] ?? null}
          showFeedback={false}
          isBookmarked={progress.bookmarkedQuestions.includes(currentMC.id)}
          onSelect={(idx) =>
            setMcAnswers((prev) => ({ ...prev, [currentMC.id]: idx }))
          }
          onToggleBookmark={() => toggleBookmarkQuestion(currentMC.id)}
          questionNumber={activeSlot + 1}
          totalCount={totalSlots}
        />
      )}

      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setActiveSlot((s) => Math.max(0, s - 1))}
          disabled={activeSlot === 0}
          className="rounded-lg border border-[var(--border-soft)] px-4 py-2 text-sm disabled:opacity-40"
        >
          Previous
        </button>
        <button
          type="button"
          onClick={() => setActiveSlot((s) => Math.min(totalSlots - 1, s + 1))}
          disabled={activeSlot >= totalSlots - 1}
          className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--bg-deep)] disabled:opacity-40"
        >
          Next
        </button>
      </div>

      {/* Unified 1..N Navigator (PBQs included in total) */}
      <div className="card-surface rounded-xl p-4">
        <div className="text-xs font-medium text-[var(--ink-soft)] mb-2">
          Exam Navigator ({totalSlots} Total)
        </div>
        <div className="flex flex-wrap gap-1.5">
          {Array.from({ length: totalSlots }).map((_, i) => {
            const isSlotPBQ = i < examPBQs.length;
            const key = isSlotPBQ ? `pbq-${i}` : `mc-${i - examPBQs.length}`;
            const answered = isSlotPBQ
              ? Boolean(pbqTouched[examPBQs[i].id])
              : mcAnswers[examQuestions[i - examPBQs.length].id] !== undefined;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveSlot(i)}
                className={`h-7 min-w-[2.4rem] rounded px-1.5 font-mono text-xs transition ${
                  i === activeSlot
                    ? "bg-[var(--accent)] text-[var(--bg-deep)] font-bold"
                    : flagged[key]
                    ? "border border-[var(--warning)] text-[var(--warning)]"
                    : answered
                    ? "bg-[var(--surface-subtle)] text-[var(--ink)] border border-[var(--border)]"
                    : "bg-[var(--bg-deep)] text-[var(--ink-soft)]"
                }`}
              >
                {isSlotPBQ ? `P${i + 1}` : i + 1}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
