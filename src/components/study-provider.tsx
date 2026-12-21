"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { UserProgress, QuestionAnswerRecord, SRSState, ExamAttempt } from "@/types/study";
import {
  createDefaultProgress,
  loadProgress,
  saveProgress,
  parseImportedProgress,
  resetStoredProgress,
} from "@/lib/storage";
import { calculateNextSRS, SRSQuality } from "@/lib/srs";

interface StudyContextValue {
  progress: UserProgress;
  hydrated: boolean;
  toggleTheme: () => void;
  recordAnswer: (questionId: string, selectedIndex: number, correct: boolean) => void;
  toggleBookmarkQuestion: (questionId: string) => void;
  toggleBookmarkPBQ: (pbqId: string) => void;
  markPBQComplete: (pbqId: string, passed: boolean) => void;
  toggleObjectiveComplete: (objectiveId: string) => void;
  reviewFlashcard: (cardId: string, quality: SRSQuality) => void;
  addExamAttempt: (attempt: ExamAttempt) => void;
  setExamDate: (date: string | null) => void;
  toggleStudyPlanTask: (taskId: string) => void;
  importProgress: (jsonText: string) => void;
  resetProgress: () => void;
}

const StudyContext = createContext<StudyContextValue | null>(null);

export function StudyProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(createDefaultProgress);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const loaded = loadProgress();
    setProgress(loaded);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.setAttribute("data-theme", progress.theme);
    saveProgress(progress);
  }, [progress, hydrated]);

  const toggleTheme = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      theme: prev.theme === "dark" ? "light" : "dark",
    }));
  }, []);

  const recordAnswer = useCallback(
    (questionId: string, selectedIndex: number, correct: boolean) => {
      const record: QuestionAnswerRecord = {
        selectedIndex,
        correct,
        timestamp: Date.now(),
      };
      setProgress((prev) => ({
        ...prev,
        answeredQuestions: {
          ...prev.answeredQuestions,
          [questionId]: record,
        },
      }));
    },
    []
  );

  const toggleBookmarkQuestion = useCallback((questionId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedQuestions.includes(questionId);
      return {
        ...prev,
        bookmarkedQuestions: exists
          ? prev.bookmarkedQuestions.filter((id) => id !== questionId)
          : [...prev.bookmarkedQuestions, questionId],
      };
    });
  }, []);

  const toggleBookmarkPBQ = useCallback((pbqId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedPBQs.includes(pbqId);
      return {
        ...prev,
        bookmarkedPBQs: exists
          ? prev.bookmarkedPBQs.filter((id) => id !== pbqId)
          : [...prev.bookmarkedPBQs, pbqId],
      };
    });
  }, []);

  const markPBQComplete = useCallback((pbqId: string, passed: boolean) => {
    setProgress((prev) => ({
      ...prev,
      completedPBQs: {
        ...prev.completedPBQs,
        [pbqId]: passed,
      },
    }));
  }, []);

  const toggleObjectiveComplete = useCallback((objectiveId: string) => {
    setProgress((prev) => {
      const exists = prev.completedObjectives.includes(objectiveId);
      return {
        ...prev,
        completedObjectives: exists
          ? prev.completedObjectives.filter((id) => id !== objectiveId)
          : [...prev.completedObjectives, objectiveId],
      };
    });
  }, []);

  const reviewFlashcard = useCallback((cardId: string, quality: SRSQuality) => {
    setProgress((prev) => {
      const current: SRSState | undefined = prev.flashcardSRS[cardId];
      const next = calculateNextSRS(current, quality);
      return {
        ...prev,
        flashcardSRS: {
          ...prev.flashcardSRS,
          [cardId]: next,
        },
      };
    });
  }, []);

  const addExamAttempt = useCallback((attempt: ExamAttempt) => {
    setProgress((prev) => ({
      ...prev,
      examHistory: [attempt, ...prev.examHistory].slice(0, 30),
    }));
  }, []);

  const setExamDate = useCallback((date: string | null) => {
    setProgress((prev) => ({ ...prev, examDate: date }));
  }, []);

  const toggleStudyPlanTask = useCallback((taskId: string) => {
    setProgress((prev) => ({
      ...prev,
      studyPlanCompleted: {
        ...prev.studyPlanCompleted,
        [taskId]: !prev.studyPlanCompleted[taskId],
      },
    }));
  }, []);

  const importProgress = useCallback((jsonText: string) => {
    const imported = parseImportedProgress(jsonText);
    setProgress(imported);
    saveProgress(imported);
  }, []);

  const resetProgress = useCallback(() => {
    const fresh = resetStoredProgress();
    setProgress(fresh);
  }, []);

  return (
    <StudyContext.Provider
      value={{
        progress,
        hydrated,
        toggleTheme,
        recordAnswer,
        toggleBookmarkQuestion,
        toggleBookmarkPBQ,
        markPBQComplete,
        toggleObjectiveComplete,
        reviewFlashcard,
        addExamAttempt,
        setExamDate,
        toggleStudyPlanTask,
        importProgress,
        resetProgress,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
}

export function useStudy() {
  const ctx = useContext(StudyContext);
  if (!ctx) {
    throw new Error("useStudy must be used inside StudyProvider");
  }
  return ctx;
}
