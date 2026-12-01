import type { SubjectId } from './content';

export type ThemePreference = 'light' | 'dark' | 'system';

export type SelfEvalRating = 'mastered' | 'review' | 'not_yet';

export type FlashcardStatus = 'mastered' | 'review';

export interface LastVisitedChapter {
  subject: SubjectId;
  chapterSlug: string;
  visitedAt: string; // ISO 8601
}

export interface PomodoroSettings {
  focusMinutes: number; // default 25
  breakMinutes: number; // default 5
  completedSessions: number;
}

export interface ExerciseProgressEntry {
  rating: SelfEvalRating;
  completedParts: string[];
  updatedAt: string; // ISO 8601
}

export interface ChapterProgressState {
  courseRead: boolean;
  bestQuizScore: number | null; // 0..20
  lastQuizScore: number | null; // 0..20
  quizAttempts: number;
  flashcards: Record<string, FlashcardStatus>;
  exercises: Record<string, ExerciseProgressEntry>;
}

export interface ControleRecord {
  id: string;
  dateIso: string; // ISO 8601
  subject: SubjectId;
  chapterSlugs: string[];
  durationSec: number;
  timeLimitSec: number;
  score20: number;
  correctCount: number;
  totalCount: number;
  perChapter: Record<string, { correct: number; total: number }>;
  timedOut: boolean;
}

export interface BacRevisionStorage {
  version: 1;
  theme: ThemePreference;
  lastVisitedChapter: LastVisitedChapter | null;
  pomodoro: PomodoroSettings;
  chapters: Record<string, ChapterProgressState>; // Key: `${subject}/${chapterSlug}`
  controleHistory: ControleRecord[]; // Capped at 50 most recent
}

export interface BacRevisionExportEnvelope {
  app: 'bac-revision';
  version: 1;
  exportedAt: string; // ISO 8601
  payload: BacRevisionStorage;
}

export type ImportMode = 'merge' | 'replace';

export type ImportValidationResult =
  | {
      ok: true;
      envelope: BacRevisionExportEnvelope;
      stats: { chaptersCount: number; controleCount: number };
    }
  | {
      ok: false;
      error: string;
    };
