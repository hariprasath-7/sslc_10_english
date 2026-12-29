import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  fetchRemoteProgress,
  saveRemoteExamAttempt,
  saveRemoteProgress,
  type RemoteProgressPayload,
} from '../lib/api';
import type { ExamAttempt, ProgressState } from '../lib/types';
import { todayKey, uid } from '../lib/utils';
import { useAuth } from './AuthContext';

const PROGRESS_KEY = 'magizh_english_progress_v1';

const EMPTY_PROGRESS: ProgressState = {
  xp: 0,
  streak: 0,
  lastActiveDate: null,
  practice: {},
  bookmarks: [],
  hardIds: [],
  masteredIds: [],
  readUnits: [],
  examAttempts: [],
};

export type SyncStatus = 'local' | 'syncing' | 'synced' | 'offline';

function normalizeProgress(raw: Partial<ProgressState> | null | undefined): ProgressState {
  if (!raw) return EMPTY_PROGRESS;
  return {
    ...EMPTY_PROGRESS,
    ...raw,
    practice: raw.practice && typeof raw.practice === 'object' ? raw.practice : {},
    bookmarks: Array.isArray(raw.bookmarks) ? raw.bookmarks : [],
    hardIds: Array.isArray(raw.hardIds) ? raw.hardIds : [],
    masteredIds: Array.isArray(raw.masteredIds) ? raw.masteredIds : [],
    readUnits: Array.isArray(raw.readUnits) ? raw.readUnits : [],
    examAttempts: Array.isArray(raw.examAttempts) ? raw.examAttempts : [],
  };
}

function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return EMPTY_PROGRESS;
    return normalizeProgress(JSON.parse(raw) as Partial<ProgressState>);
  } catch {
    return EMPTY_PROGRESS;
  }
}

function uniqueStrings(...lists: string[][]): string[] {
  return Array.from(new Set(lists.flat().filter(Boolean)));
}

function mergeAttempts(local: ExamAttempt[], remote: ExamAttempt[]): ExamAttempt[] {
  const byId = new Map<string, ExamAttempt>();
  for (const item of [...remote, ...local]) {
    if (!item?.id) continue;
    const prev = byId.get(item.id);
    if (!prev) {
      byId.set(item.id, item);
      continue;
    }
    const prevScore = prev.submittedAt ? prev.submittedAt : prev.startedAt;
    const nextScore = item.submittedAt ? item.submittedAt : item.startedAt;
    if (nextScore >= prevScore || item.selfScore > prev.selfScore) {
      byId.set(item.id, item);
    }
  }
  return Array.from(byId.values()).sort((a, b) =>
    (b.submittedAt || b.startedAt).localeCompare(a.submittedAt || a.startedAt),
  );
}

function mergeProgress(local: ProgressState, remote: RemoteProgressPayload): ProgressState {
  const practice: ProgressState['practice'] = { ...remote.practice };
  for (const [id, entry] of Object.entries(local.practice)) {
    const prev = practice[id];
    if (!prev || (entry.at || '') >= (prev.at || '')) {
      practice[id] = entry;
    }
  }

  const masteredIds = uniqueStrings(remote.masteredIds || [], local.masteredIds || []);
  const masteredSet = new Set(masteredIds);
  const hardIds = uniqueStrings(remote.hardIds || [], local.hardIds || []).filter((id) => !masteredSet.has(id));

  const lastActiveDate = [local.lastActiveDate || '', remote.lastActiveDate || '']
    .filter(Boolean)
    .sort()
    .pop() ?? null;

  const lastVisited = (() => {
    const l = local.lastVisited;
    const r = remote.lastVisited ?? undefined;
    if (l && r) return (l.at || '') >= (r.at || '') ? l : r;
    return l || r;
  })();

  return {
    xp: Math.max(local.xp, remote.xp || 0),
    streak: Math.max(local.streak, remote.streak || 0),
    lastActiveDate,
    practice,
    bookmarks: uniqueStrings(remote.bookmarks || [], local.bookmarks || []),
    hardIds,
    masteredIds,
    readUnits: Array.from(new Set([...(remote.readUnits || []), ...(local.readUnits || [])])).sort((a, b) => a - b),
    examAttempts: mergeAttempts(local.examAttempts, remote.examAttempts || []),
    lastVisited,
    name: local.name,
  };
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
  syncStatus: SyncStatus;
  recordPractice: (questionId: string, correct: boolean) => void;
  recordBulkPractice: (ids: string[], correct: boolean) => void;
  toggleBookmark: (id: string) => void;
  isBookmarked: (id: string) => boolean;
  markHard: (id: string) => void;
  markMastered: (id: string) => void;
  clearItemFlag: (id: string) => void;
  isHard: (id: string) => boolean;
  isMastered: (id: string) => boolean;
  hardCount: number;
  masteredCount: number;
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
  const { user } = useAuth();
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('local');
  const hydratedTokenRef = useRef<string | null>(null);
  const skipNextSaveRef = useRef(false);
  const progressRef = useRef(progress);
  progressRef.current = progress;

  const canSync = Boolean(user?.authProvider === 'google' && user?.token && !user?.isGuest);
  const token = canSync ? user?.token ?? null : null;

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  // Initial pull & smart merge when signed in with Google
  useEffect(() => {
    if (!token) {
      hydratedTokenRef.current = null;
      setSyncStatus('local');
      return;
    }
    if (hydratedTokenRef.current === token) return;

    let cancelled = false;
    setSyncStatus('syncing');

    fetchRemoteProgress(token)
      .then(({ progress: remote }) => {
        if (cancelled) return;
        const merged = mergeProgress(progressRef.current, remote);
        skipNextSaveRef.current = true;
        hydratedTokenRef.current = token;
        setProgress(merged);

        return saveRemoteProgress(token, {
          xp: merged.xp,
          streak: merged.streak,
          lastActiveDate: merged.lastActiveDate,
          practice: merged.practice,
          bookmarks: merged.bookmarks,
          hardIds: merged.hardIds,
          masteredIds: merged.masteredIds,
          readUnits: merged.readUnits,
          lastVisited: merged.lastVisited ?? null,
        }).then(() => {
          if (!cancelled) setSyncStatus('synced');
        });
      })
      .catch(() => {
        if (!cancelled) {
          hydratedTokenRef.current = token;
          setSyncStatus('offline');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  // Debounced background push on progress changes for signed-in Google users
  useEffect(() => {
    if (!token || hydratedTokenRef.current !== token) return;
    if (skipNextSaveRef.current) {
      skipNextSaveRef.current = false;
      return;
    }

    const timer = window.setTimeout(() => {
      setSyncStatus('syncing');
      saveRemoteProgress(token, {
        xp: progress.xp,
        streak: progress.streak,
        lastActiveDate: progress.lastActiveDate,
        practice: progress.practice,
        bookmarks: progress.bookmarks,
        hardIds: progress.hardIds,
        masteredIds: progress.masteredIds,
        readUnits: progress.readUnits,
        lastVisited: progress.lastVisited ?? null,
      })
        .then(() => setSyncStatus('synced'))
        .catch(() => setSyncStatus('offline'));
    }, 900);

    return () => window.clearTimeout(timer);
  }, [
    token,
    progress.xp,
    progress.streak,
    progress.lastActiveDate,
    progress.practice,
    progress.bookmarks,
    progress.hardIds,
    progress.masteredIds,
    progress.readUnits,
    progress.lastVisited,
  ]);

  const recordPractice = useCallback((questionId: string, correct: boolean) => {
    setProgress((prev) => {
      const streak = bumpStreak(prev);
      const hardIds = correct
        ? prev.hardIds.filter((id) => id !== questionId)
        : uniqueStrings(prev.hardIds, [questionId]);
      const masteredIds = correct ? prev.masteredIds : prev.masteredIds.filter((id) => id !== questionId);
      return {
        ...prev,
        ...streak,
        xp: prev.xp + (correct ? 10 : 2),
        hardIds,
        masteredIds,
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
      const idSet = new Set(ids);
      ids.forEach((id) => {
        practice[id] = { correct, at };
      });
      const hardIds = correct
        ? prev.hardIds.filter((id) => !idSet.has(id))
        : uniqueStrings(prev.hardIds, ids);
      const masteredIds = correct ? prev.masteredIds : prev.masteredIds.filter((id) => !idSet.has(id));
      return {
        ...prev,
        ...streak,
        xp: prev.xp + (correct ? 10 : 2) * ids.length,
        hardIds,
        masteredIds,
        practice,
      };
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

  const markHard = useCallback((id: string) => {
    setProgress((prev) => ({
      ...prev,
      hardIds: uniqueStrings(prev.hardIds, [id]),
      masteredIds: prev.masteredIds.filter((item) => item !== id),
    }));
  }, []);

  const markMastered = useCallback((id: string) => {
    setProgress((prev) => {
      const streak = bumpStreak(prev);
      const alreadyMastered = prev.masteredIds.includes(id);
      return {
        ...prev,
        ...streak,
        xp: alreadyMastered ? prev.xp : prev.xp + 5,
        masteredIds: uniqueStrings(prev.masteredIds, [id]),
        hardIds: prev.hardIds.filter((item) => item !== id),
      };
    });
  }, []);

  const clearItemFlag = useCallback((id: string) => {
    setProgress((prev) => ({
      ...prev,
      hardIds: prev.hardIds.filter((item) => item !== id),
      masteredIds: prev.masteredIds.filter((item) => item !== id),
    }));
  }, []);

  const isHard = useCallback((id: string) => progress.hardIds.includes(id), [progress.hardIds]);
  const isMastered = useCallback((id: string) => progress.masteredIds.includes(id), [progress.masteredIds]);

  const markUnitRead = useCallback((unitId: number) => {
    setProgress((prev) => {
      if (prev.readUnits.includes(unitId)) return prev;
      return { ...prev, readUnits: [...prev.readUnits, unitId] };
    });
  }, []);

  const isUnitRead = useCallback((unitId: number) => progress.readUnits.includes(unitId), [progress.readUnits]);

  const pushAttemptRemote = useCallback(
    (attempt: ExamAttempt) => {
      if (!token) return;
      saveRemoteExamAttempt(token, attempt).catch(() => setSyncStatus('offline'));
    },
    [token],
  );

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
      const submittedAt = new Date().toISOString();
      const existing = progressRef.current.examAttempts.find((a) => a.id === attemptId);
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
      setProgress((prev) => {
        const streak = bumpStreak(prev);
        const others = prev.examAttempts.filter((a) => a.id !== attemptId);
        return {
          ...prev,
          ...streak,
          xp: prev.xp + 50,
          examAttempts: [updated, ...others],
          lastVisited: { label: 'Mock exam result', path: `/exam/result/${attemptId}`, at: submittedAt },
        };
      });
      pushAttemptRemote(updated);
    },
    [pushAttemptRemote],
  );

  const setSelfEvaluation = useCallback(
    (attemptId: string, questionId: string, marks: number, correct: boolean) => {
      const current = progressRef.current.examAttempts.find((attempt) => attempt.id === attemptId);
      let updatedForRemote: ExamAttempt | null = null;
      if (current) {
        const question = current.answers.find((a) => a.questionId === questionId);
        const previous = question?.selfCorrect === true ? marks : 0;
        const answers = current.answers.map((a) =>
          a.questionId === questionId ? { ...a, selfCorrect: correct } : a,
        );
        const selfScore = Math.max(0, current.selfScore - previous + (correct ? marks : 0));
        updatedForRemote = {
          ...current,
          answers,
          selfScore,
          totalScore: Math.min(current.autoScore + selfScore, current.maxScore),
        };
      }
      setProgress((prev) => {
        const attempts = prev.examAttempts.map((attempt) => {
          if (attempt.id !== attemptId) return attempt;
          const question = attempt.answers.find((a) => a.questionId === questionId);
          const previous = question?.selfCorrect === true ? marks : 0;
          const answers = attempt.answers.map((a) =>
            a.questionId === questionId ? { ...a, selfCorrect: correct } : a,
          );
          const selfScore = Math.max(0, attempt.selfScore - previous + (correct ? marks : 0));
          return {
            ...attempt,
            answers,
            selfScore,
            totalScore: Math.min(attempt.autoScore + selfScore, attempt.maxScore),
          };
        });
        return { ...prev, examAttempts: attempts };
      });
      if (updatedForRemote) pushAttemptRemote(updatedForRemote);
    },
    [pushAttemptRemote],
  );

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
      syncStatus,
      recordPractice,
      recordBulkPractice,
      toggleBookmark,
      isBookmarked,
      markHard,
      markMastered,
      clearItemFlag,
      isHard,
      isMastered,
      hardCount: progress.hardIds.length,
      masteredCount: progress.masteredIds.length,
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
      syncStatus,
      recordPractice,
      recordBulkPractice,
      toggleBookmark,
      isBookmarked,
      markHard,
      markMastered,
      clearItemFlag,
      isHard,
      isMastered,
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
