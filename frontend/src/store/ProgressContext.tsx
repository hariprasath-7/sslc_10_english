import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { ExamAttempt, ProgressState } from '../lib/types';
import { todayKey, uid } from '../lib/utils';

const PROGRESS_KEY = 'magizh_english_progress_v1';

const EMPTY_PROGRESS: ProgressState = {
  xp: 0,
  streak: 0,
  lastActiveDate: null,
  practice: {},
  bookmarks: [],
  readUnits: [],
  examAttempts: [],
};

function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return { ...EMPTY_PROGRESS, ...parsed };
  } catch {
    return EMPTY_PROGRESS;
  }
}

function bumpStreak(state: ProgressState): Pick<ProgressState, 'streak' | 'lastActiveDate'> {
  const today = todayKey();
  if (state.lastActiveDate === today) return { streak: state.streak, lastActiveDate: today };
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yKey = yesterday.toISOString().slice(0, 10);
  return {
    streak: state.lastActiveDate === yKey ? state.streak + 1 : 1,
    lastActiveDate: today,
  };
}

interface ProgressContextValue {
  progress: ProgressState;
  recordPractice: (questionId: string, correct: boolean) => void;
  recordBulkPractice: (ids: string[], correct: boolean) => void;
  toggleBookmark: (id: string) => void;
  isBookmarked: (id: string) => boolean;
  markUnitRead: (unitId: number) => void;
  isUnitRead: (unitId: number) => boolean;
  createAttempt: (examId: string, examTitle: string) => ExamAttempt;
  submitAttempt: (attemptId: string, answers: ExamAttempt['answers'], autoScore: number, maxScore: number) => void;
  setSelfEvaluation: (attemptId: string, questionId: string, marks: number, correct: boolean) => void;
  setLastVisited: (label: string, path: string) => void;
  resetProgress: () => void;
  accuracy: number;
  practicedCount: number;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  const recordPractice = useCallback((questionId: string, correct: boolean) => {
    setProgress((prev) => {
      const streak = bumpStreak(prev);
      return {
        ...prev,
        ...streak,
        xp: prev.xp + (correct ? 10 : 2),
        practice: {
          ...prev.practice,
          [questionId]: { correct, at: new Date().toISOString() },
        },
      };
    });
  }, []);

  const recordBulkPractice = useCallback((ids: string[], correct: boolean) => {
    if (!ids.length) return;
    setProgress((prev) => {
      const streak = bumpStreak(prev);
      const practice = { ...prev.practice };
      const at = new Date().toISOString();
      ids.forEach((id) => {
        practice[id] = { correct, at };
      });
      return { ...prev, ...streak, xp: prev.xp + (correct ? 10 : 2) * ids.length, practice };
    });
  }, []);

  const toggleBookmark = useCallback((id: string) => {
    setProgress((prev) => ({
      ...prev,
      bookmarks: prev.bookmarks.includes(id)
        ? prev.bookmarks.filter((b) => b !== id)
        : [...prev.bookmarks, id],
    }));
  }, []);

  const isBookmarked = useCallback((id: string) => progress.bookmarks.includes(id), [progress.bookmarks]);

  const markUnitRead = useCallback((unitId: number) => {
    setProgress((prev) => {
      if (prev.readUnits.includes(unitId)) return prev;
      return { ...prev, readUnits: [...prev.readUnits, unitId] };
    });
  }, []);

  const isUnitRead = useCallback((unitId: number) => progress.readUnits.includes(unitId), [progress.readUnits]);

  const createAttempt = useCallback((examId: string, examTitle: string) => {
    const attempt: ExamAttempt = {
      id: uid('attempt'),
      examId,
      examTitle,
      startedAt: new Date().toISOString(),
      submittedAt: '',
      autoScore: 0,
      selfScore: 0,
      totalScore: 0,
      maxScore: 0,
      answers: [],
    };
    setProgress((prev) => ({ ...prev, examAttempts: [attempt, ...prev.examAttempts] }));
    return attempt;
  }, []);

  const submitAttempt = useCallback(
    (attemptId: string, answers: ExamAttempt['answers'], autoScore: number, maxScore: number) => {
      setProgress((prev) => {
        const streak = bumpStreak(prev);
        const submittedAt = new Date().toISOString();
        const existing = prev.examAttempts.find((a) => a.id === attemptId);
        const base: ExamAttempt = existing ?? {
          id: attemptId,
          examId: '',
          examTitle: 'Mock Exam',
          startedAt: submittedAt,
          submittedAt,
          autoScore: 0,
          selfScore: 0,
          totalScore: 0,
          maxScore,
          answers: [],
        };
        const updated: ExamAttempt = {
          ...base,
          answers,
          autoScore,
          selfScore: 0,
          totalScore: autoScore,
          maxScore,
          submittedAt,
        };
        const others = prev.examAttempts.filter((a) => a.id !== attemptId);
        return {
          ...prev,
          ...streak,
          xp: prev.xp + 50,
          examAttempts: [updated, ...others],
          lastVisited: { label: 'Mock exam result', path: `/exam/result/${attemptId}`, at: submittedAt },
        };
      });
    },
    [],
  );

  const setSelfEvaluation = useCallback((attemptId: string, questionId: string, marks: number, correct: boolean) => {
    setProgress((prev) => {
      const attempts = prev.examAttempts.map((attempt) => {
        if (attempt.id !== attemptId) return attempt;
        const question = attempt.answers.find((a) => a.questionId === questionId);
        const previous = question?.selfCorrect === true ? marks : 0;
        const answers = attempt.answers.map((a) =>
          a.questionId === questionId ? { ...a, selfCorrect: correct } : a,
        );
        const selfScore = Math.max(0, attempt.selfScore - previous + (correct ? marks : 0));
        return { ...attempt, answers, selfScore, totalScore: Math.min(attempt.autoScore + selfScore, attempt.maxScore) };
      });
      return { ...prev, examAttempts: attempts };
    });
  }, []);

  const setLastVisited = useCallback((label: string, path: string) => {
    setProgress((prev) => {
      if (prev.lastVisited?.path === path && prev.lastVisited?.label === label) return prev;
      return { ...prev, lastVisited: { label, path, at: new Date().toISOString() } };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(EMPTY_PROGRESS);
  }, []);

  const practicedIds = Object.keys(progress.practice);
  const correctCount = practicedIds.filter((id) => progress.practice[id]?.correct).length;

  const value = useMemo<ProgressContextValue>(
    () => ({
      progress,
      recordPractice,
      recordBulkPractice,
      toggleBookmark,
      isBookmarked,
      markUnitRead,
      isUnitRead,
      createAttempt,
      submitAttempt,
      setSelfEvaluation,
      setLastVisited,
      resetProgress,
      accuracy: practicedIds.length ? Math.round((correctCount / practicedIds.length) * 100) : 0,
      practicedCount: practicedIds.length,
    }),
    [
      progress,
      recordPractice,
      recordBulkPractice,
      toggleBookmark,
      isBookmarked,
      markUnitRead,
      isUnitRead,
      createAttempt,
      submitAttempt,
      setSelfEvaluation,
      setLastVisited,
      resetProgress,
      practicedIds,
      correctCount,
    ],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
