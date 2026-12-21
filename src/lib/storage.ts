import { UserProgress } from "@/types/study";

const STORAGE_KEY = "secplus_sy0_701_progress_v1";

export function createDefaultProgress(): UserProgress {
  return {
    version: 1,
    theme: "dark",
    examDate: null,
    answeredQuestions: {},
    bookmarkedQuestions: [],
    bookmarkedPBQs: [],
    completedPBQs: {},
    completedObjectives: [],
    flashcardSRS: {},
    examHistory: [],
    studyPlanCompleted: {},
  };
}

export function loadProgress(): UserProgress {
  if (typeof window === "undefined") {
    return createDefaultProgress();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      ...createDefaultProgress(),
      ...parsed,
      answeredQuestions: parsed.answeredQuestions ?? {},
      bookmarkedQuestions: parsed.bookmarkedQuestions ?? [],
      bookmarkedPBQs: parsed.bookmarkedPBQs ?? [],
      completedPBQs: parsed.completedPBQs ?? {},
      completedObjectives: parsed.completedObjectives ?? [],
      flashcardSRS: parsed.flashcardSRS ?? {},
      examHistory: parsed.examHistory ?? [],
      studyPlanCompleted: parsed.studyPlanCompleted ?? {},
    };
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore quota errors cleanly
  }
}

export function exportProgressJSON(progress: UserProgress): string {
  return JSON.stringify(progress, null, 2);
}

export function parseImportedProgress(jsonText: string): UserProgress {
  const parsed = JSON.parse(jsonText) as Partial<UserProgress>;
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("Invalid progress file.");
  }
  return {
    ...createDefaultProgress(),
    ...parsed,
    version: 1,
  };
}

export function resetStoredProgress(): UserProgress {
  const fresh = createDefaultProgress();
  saveProgress(fresh);
  return fresh;
}
