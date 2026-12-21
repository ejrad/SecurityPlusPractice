import { DOMAINS, OBJECTIVES } from "@/data/objectives";
import { DomainId, Question, UserProgress } from "@/types/study";

export interface DomainStat {
  domainId: DomainId;
  code: string;
  title: string;
  weight: number;
  answered: number;
  correct: number;
  totalAvailable: number;
  accuracy: number;
}

export function computeDomainStats(
  progress: UserProgress,
  questions: Question[]
): DomainStat[] {
  return DOMAINS.map((domain) => {
    const domainQuestions = questions.filter((q) => q.domainId === domain.id);
    let answered = 0;
    let correct = 0;
    for (const q of domainQuestions) {
      const rec = progress.answeredQuestions[q.id];
      if (rec) {
        answered++;
        if (rec.correct) correct++;
      }
    }
    return {
      domainId: domain.id,
      code: domain.code,
      title: domain.title,
      weight: domain.weight,
      answered,
      correct,
      totalAvailable: domainQuestions.length,
      accuracy: answered > 0 ? Math.round((correct / answered) * 100) : 0,
    };
  });
}

/**
 * CompTIA's official scoring algorithm is proprietary; this provides a linear
 * estimate on the 100-900 scale (750 passing = ~75-80% weighted performance).
 */
export function estimateScaledScore(correctRatio: number): number {
  const clamped = Math.max(0, Math.min(1, correctRatio));
  return Math.round(100 + clamped * 800);
}

export function getStudyRecommendation(
  stats: DomainStat[],
  progress: UserProgress
): {
  title: string;
  reason: string;
  href: string;
  cta: string;
} {
  const weakDomain = [...stats]
    .filter((s) => s.answered >= 3 && s.accuracy < 75)
    .sort((a, b) => a.accuracy - b.accuracy || b.weight - a.weight)[0];

  if (weakDomain) {
    return {
      title: `Reinforce Domain ${weakDomain.code}: ${weakDomain.title}`,
      reason: `Current accuracy is ${weakDomain.accuracy}% (${weakDomain.weight}% exam weight).`,
      href: `/quizzes?domain=${weakDomain.domainId}`,
      cta: "Practice Domain Quiz",
    };
  }

  const missedCount = Object.values(progress.answeredQuestions).filter(
    (r) => !r.correct
  ).length;
  if (missedCount >= 5) {
    return {
      title: `Review ${missedCount} Missed Questions`,
      reason: "Closing missed-item gaps is the fastest way to raise your score.",
      href: "/review",
      cta: "Open Review Queue",
    };
  }

  const nextObjective = OBJECTIVES.find(
    (o) => !progress.completedObjectives.includes(o.id)
  );
  if (nextObjective) {
    return {
      title: `Study Objective ${nextObjective.id}`,
      reason: nextObjective.title,
      href: `/guide?obj=${nextObjective.id}`,
      cta: "Read Lesson",
    };
  }

  return {
    title: "Take a Full 90-Question Practice Exam",
    reason: "Test your pacing across all five weighted SY0-701 domains.",
    href: "/exam",
    cta: "Start Practice Exam",
  };
}
