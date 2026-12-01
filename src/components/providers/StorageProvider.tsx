'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from 'react';

import {
  applyImport,
  buildExportEnvelope,
  chapterKey,
  createDefaultStorage,
  createEmptyChapterProgress,
  loadStorage,
  MAX_CONTROLE_HISTORY,
  normalizeStorage,
  resetStorage,
  saveStorage,
  STORAGE_KEY,
  validateImportJson,
} from '@/lib/storage';
import type { SubjectId } from '@/types/content';
import type {
  BacRevisionStorage,
  ControleRecord,
  FlashcardStatus,
  ImportMode,
  SelfEvalRating,
  ThemePreference,
} from '@/types/storage';

export interface StorageContextValue {
  state: BacRevisionStorage;
  hydrated: boolean;
  updateTheme: (theme: ThemePreference) => void;
  touchLastVisited: (subject: SubjectId, chapterSlug: string) => void;
  markCourseRead: (subject: SubjectId, chapterSlug: string, read: boolean) => void;
  recordQuizAttempt: (subject: SubjectId, chapterSlug: string, score20: number) => void;
  setFlashcardStatus: (
    subject: SubjectId,
    chapterSlug: string,
    cardId: string,
    status: FlashcardStatus
  ) => void;
  setExerciseEval: (
    subject: SubjectId,
    chapterSlug: string,
    exerciseId: string,
    rating: SelfEvalRating,
    completedPartId?: string
  ) => void;
  addControleRecord: (record: ControleRecord) => void;
  incrementPomodoroSessions: () => void;
  updatePomodoroPrefs: (focusMinutes: number, breakMinutes: number) => void;
  exportJson: () => string;
  importJson: (
    raw: string,
    mode: ImportMode
  ) => { ok: true; chaptersCount: number; controleCount: number } | { ok: false; error: string };
  resetAll: () => void;
}

const StorageContext = createContext<StorageContextValue | null>(null);

const SERVER_SNAPSHOT: BacRevisionStorage = createDefaultStorage();
let clientSnapshot: BacRevisionStorage | null = null;
const storeListeners = new Set<() => void>();

function emitStoreChange() {
  for (const listener of storeListeners) {
    listener();
  }
}

function getClientSnapshot(): BacRevisionStorage {
  if (clientSnapshot === null) {
    clientSnapshot = loadStorage();
  }
  return clientSnapshot;
}

function getServerSnapshot(): BacRevisionStorage {
  return SERVER_SNAPSHOT;
}

function subscribeStorage(listener: () => void): () => void {
  storeListeners.add(listener);
  const onStorageEvent = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    clientSnapshot = loadStorage();
    emitStoreChange();
  };
  window.addEventListener('storage', onStorageEvent);
  return () => {
    storeListeners.delete(listener);
    window.removeEventListener('storage', onStorageEvent);
  };
}

const emptySubscribe = () => () => {};

export function StorageProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(subscribeStorage, getClientSnapshot, getServerSnapshot);
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const commit = useCallback((updater: (prev: BacRevisionStorage) => BacRevisionStorage) => {
    const current = getClientSnapshot();
    const next = normalizeStorage(updater(current));
    clientSnapshot = next;
    saveStorage(next);
    emitStoreChange();
  }, []);

  const updateTheme = useCallback(
    (theme: ThemePreference) => {
      commit((prev) => ({ ...prev, theme }));
    },
    [commit]
  );

  const touchLastVisited = useCallback(
    (subject: SubjectId, chapterSlug: string) => {
      commit((prev) => ({
        ...prev,
        lastVisitedChapter: {
          subject,
          chapterSlug,
          visitedAt: new Date().toISOString(),
        },
      }));
    },
    [commit]
  );

  const markCourseRead = useCallback(
    (subject: SubjectId, chapterSlug: string, read: boolean) => {
      const key = chapterKey(subject, chapterSlug);
      commit((prev) => {
        const current = prev.chapters[key] ?? createEmptyChapterProgress();
        return {
          ...prev,
          chapters: {
            ...prev.chapters,
            [key]: { ...current, courseRead: read },
          },
        };
      });
    },
    [commit]
  );

  const recordQuizAttempt = useCallback(
    (subject: SubjectId, chapterSlug: string, score20: number) => {
      const key = chapterKey(subject, chapterSlug);
      const bounded = Math.min(20, Math.max(0, Math.round(score20 * 10) / 10));
      commit((prev) => {
        const current = prev.chapters[key] ?? createEmptyChapterProgress();
        const bestQuizScore =
          current.bestQuizScore === null ? bounded : Math.max(current.bestQuizScore, bounded);
        return {
          ...prev,
          chapters: {
            ...prev.chapters,
            [key]: {
              ...current,
              bestQuizScore,
              lastQuizScore: bounded,
              quizAttempts: current.quizAttempts + 1,
            },
          },
        };
      });
    },
    [commit]
  );

  const setFlashcardStatus = useCallback(
    (subject: SubjectId, chapterSlug: string, cardId: string, status: FlashcardStatus) => {
      const key = chapterKey(subject, chapterSlug);
      commit((prev) => {
        const current = prev.chapters[key] ?? createEmptyChapterProgress();
        return {
          ...prev,
          chapters: {
            ...prev.chapters,
            [key]: {
              ...current,
              flashcards: {
                ...current.flashcards,
                [cardId]: status,
              },
            },
          },
        };
      });
    },
    [commit]
  );

  const setExerciseEval = useCallback(
    (
      subject: SubjectId,
      chapterSlug: string,
      exerciseId: string,
      rating: SelfEvalRating,
      completedPartId?: string
    ) => {
      const key = chapterKey(subject, chapterSlug);
      commit((prev) => {
        const current = prev.chapters[key] ?? createEmptyChapterProgress();
        const prevEntry = current.exercises[exerciseId] ?? {
          rating: 'not_yet',
          completedParts: [],
          updatedAt: new Date().toISOString(),
        };
        const completedParts =
          completedPartId && !prevEntry.completedParts.includes(completedPartId)
            ? [...prevEntry.completedParts, completedPartId]
            : prevEntry.completedParts;
        return {
          ...prev,
          chapters: {
            ...prev.chapters,
            [key]: {
              ...current,
              exercises: {
                ...prev.chapters[key]?.exercises,
                [exerciseId]: {
                  rating,
                  completedParts,
                  updatedAt: new Date().toISOString(),
                },
              },
            },
          },
        };
      });
    },
    [commit]
  );

  const addControleRecord = useCallback(
    (record: ControleRecord) => {
      commit((prev) => ({
        ...prev,
        controleHistory: [record, ...prev.controleHistory].slice(0, MAX_CONTROLE_HISTORY),
      }));
    },
    [commit]
  );

  const incrementPomodoroSessions = useCallback(() => {
    commit((prev) => ({
      ...prev,
      pomodoro: {
        ...prev.pomodoro,
        completedSessions: prev.pomodoro.completedSessions + 1,
      },
    }));
  }, [commit]);

  const updatePomodoroPrefs = useCallback(
    (focusMinutes: number, breakMinutes: number) => {
      commit((prev) => ({
        ...prev,
        pomodoro: {
          ...prev.pomodoro,
          focusMinutes,
          breakMinutes,
        },
      }));
    },
    [commit]
  );

  const exportJson = useCallback(() => {
    return JSON.stringify(buildExportEnvelope(getClientSnapshot()), null, 2);
  }, []);

  const importJson = useCallback((raw: string, mode: ImportMode) => {
    const validation = validateImportJson(raw);
    if (!validation.ok) {
      return { ok: false as const, error: validation.error };
    }
    const next = applyImport(getClientSnapshot(), validation.envelope, mode);
    clientSnapshot = next;
    saveStorage(next);
    emitStoreChange();
    return {
      ok: true as const,
      chaptersCount: validation.stats.chaptersCount,
      controleCount: validation.stats.controleCount,
    };
  }, []);

  const resetAll = useCallback(() => {
    const fresh = resetStorage();
    clientSnapshot = fresh;
    emitStoreChange();
  }, []);

  const value = useMemo<StorageContextValue>(
    () => ({
      state,
      hydrated,
      updateTheme,
      touchLastVisited,
      markCourseRead,
      recordQuizAttempt,
      setFlashcardStatus,
      setExerciseEval,
      addControleRecord,
      incrementPomodoroSessions,
      updatePomodoroPrefs,
      exportJson,
      importJson,
      resetAll,
    }),
    [
      state,
      hydrated,
      updateTheme,
      touchLastVisited,
      markCourseRead,
      recordQuizAttempt,
      setFlashcardStatus,
      setExerciseEval,
      addControleRecord,
      incrementPomodoroSessions,
      updatePomodoroPrefs,
      exportJson,
      importJson,
      resetAll,
    ]
  );

  return <StorageContext.Provider value={value}>{children}</StorageContext.Provider>;
}

export function useStorage(): StorageContextValue {
  const ctx = useContext(StorageContext);
  if (!ctx) {
    throw new Error('useStorage must be used inside <StorageProvider>');
  }
  return ctx;
}
