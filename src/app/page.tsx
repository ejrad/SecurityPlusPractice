"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Target, Award, AlertCircle, Calendar } from "lucide-react";
import { useStudy } from "@/components/study-provider";
import { DOMAINS, OBJECTIVES } from "@/data/objectives";
import { QUESTIONS } from "@/data/questions";
import {
  computeDomainStats,
  estimateScaledScore,
  getStudyRecommendation,
} from "@/lib/analytics";

export default function DashboardPage() {
  const { progress } = useStudy();
  const domainStats = computeDomainStats(progress, QUESTIONS);
  const recommendation = getStudyRecommendation(domainStats, progress);

  const totalAnswered = Object.keys(progress.answeredQuestions).length;
  const totalCorrect = Object.values(progress.answeredQuestions).filter(
    (r) => r.correct
  ).length;
  const overallRatio = totalAnswered > 0 ? totalCorrect / totalAnswered : 0;
  const latestExam = progress.examHistory[0];

  const daysUntilExam = progress.examDate
    ? Math.max(
        0,
        Math.ceil(
          (new Date(progress.examDate).getTime() - Date.now()) /
            (1000 * 60 * 60 * 24)
        )
      )
    : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            SY0-701 Study Dashboard
          </h1>
          <p className="text-sm text-[var(--ink-soft)]">
            Track domain mastery, target weak objectives, and build exam readiness.
          </p>
        </div>
        {daysUntilExam !== null && (
          <div className="card-subtle inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium">
            <Calendar className="h-4 w-4 text-[var(--accent)]" />
            <span>{daysUntilExam} days until exam</span>
          </div>
        )}
      </div>

      {/* Top Metrics */}
      <div className="card-surface rounded-xl grid divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-soft)] sm:grid-cols-2 lg:grid-cols-4">
        <div className="p-4">
          <div className="text-xs font-medium text-[var(--ink-soft)]">
            Questions Answered
          </div>
          <div className="mt-1 text-2xl font-bold">{totalAnswered}</div>
          <div className="mt-1 text-xs text-[var(--ink-soft)]">
            {totalAnswered > 0
              ? `${Math.round(overallRatio * 100)}% accuracy`
              : "Start a quiz to track accuracy"}
          </div>
        </div>

        <div className="p-4">
          <div className="text-xs font-medium text-[var(--ink-soft)]">
            Objectives Reviewed
          </div>
          <div className="mt-1 text-2xl font-bold">
            {progress.completedObjectives.length} / {OBJECTIVES.length}
          </div>
          <div className="mt-1 text-xs text-[var(--ink-soft)]">
            Official SY0-701 blueprint
          </div>
        </div>

        <div className="p-4">
          <div className="text-xs font-medium text-[var(--ink-soft)]">
            PBQs Completed
          </div>
          <div className="mt-1 text-2xl font-bold">
            {Object.values(progress.completedPBQs).filter(Boolean).length}
          </div>
          <div className="mt-1 text-xs text-[var(--ink-soft)]">
            Hands-on lab simulations
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--ink-soft)]">
            <span>Latest Score (Estimate)</span>
            <Award className="h-4 w-4 text-[var(--accent)]" />
          </div>
          <div className="mt-1 text-2xl font-bold">
            {latestExam
              ? `${latestExam.estimatedScaledScore} / 900`
              : totalAnswered > 0
              ? `~${estimateScaledScore(overallRatio)} / 900`
              : "—"}
          </div>
          <div className="mt-1 text-xs text-[var(--ink-soft)]">
            Passing target: 750 (estimated scale)
          </div>
        </div>
      </div>

      {/* Recommended Next Step */}
      <div className="card-surface rounded-xl p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Target className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
          <div>
            <div className="font-semibold">{recommendation.title}</div>
            <p className="text-sm text-[var(--ink-soft)]">
              {recommendation.reason}
            </p>
          </div>
        </div>
        <Link
          href={recommendation.href}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--bg-deep)] transition hover:bg-[var(--accent-hover)]"
        >
          <span>{recommendation.cta}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Domain Progress */}
      <div className="card-surface rounded-xl p-5">
        <h2 className="text-base font-semibold mb-4">
          Domain Readiness & Exam Weights
        </h2>
        <div className="space-y-4">
          {DOMAINS.map((domain) => {
            const stat = domainStats.find((s) => s.domainId === domain.id);
            const accuracy = stat?.accuracy ?? 0;
            const answered = stat?.answered ?? 0;
            const isWeak = answered >= 3 && accuracy < 75;
            return (
              <div key={domain.id} className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <div className="flex items-center gap-2 font-medium">
                    <span className="font-mono text-xs text-[var(--accent)]">
                      {domain.code}
                    </span>
                    <span>{domain.title}</span>
                    {isWeak && (
                      <span className="inline-flex items-center gap-1 rounded bg-[var(--warning)]/20 px-2 py-0.5 text-xs text-[var(--warning)]">
                        <AlertCircle className="h-3 w-3" /> Weak Area
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-[var(--ink-soft)]">
                    Weight: {domain.weight}% ·{" "}
                    {answered > 0 ? `${accuracy}% (${stat?.correct}/${answered})` : "Not started"}
                  </div>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-deep)]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-all"
                    style={{ width: `${answered > 0 ? accuracy : 0}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
