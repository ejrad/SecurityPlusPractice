import { SRSState } from "@/types/study";

export type SRSQuality = 1 | 3 | 4 | 5; // 1: Again, 3: Hard, 4: Good, 5: Easy

export function createInitialSRS(): SRSState {
  return {
    interval: 0,
    repetition: 0,
    efactor: 2.5,
    nextReview: 0,
  };
}

export function calculateNextSRS(
  current: SRSState | undefined,
  quality: SRSQuality,
  now = Date.now()
): SRSState {
  const state = current ?? createInitialSRS();
  let { interval, repetition, efactor } = state;

  if (quality < 3) {
    repetition = 0;
    interval = 0;
    efactor = Math.max(1.3, efactor - 0.2);
    return {
      interval,
      repetition,
      efactor: Number(efactor.toFixed(2)),
      nextReview: now + 60 * 1000, // 1 minute: re-queue in current session
    };
  }
  if (repetition === 0) {
    interval = 1;
  } else if (repetition === 1) {
    interval = 6;
  } else {
    interval = Math.round(interval * efactor);
  }
  repetition += 1;

  efactor =
    efactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (efactor < 1.3) efactor = 1.3;

  const dayMs = 24 * 60 * 60 * 1000;
  return {
    interval,
    repetition,
    efactor: Number(efactor.toFixed(2)),
    nextReview: now + interval * dayMs,
  };
}

export function isCardDue(state: SRSState | undefined, now = Date.now()): boolean {
  if (!state) return true;
  return state.nextReview <= now;
}
