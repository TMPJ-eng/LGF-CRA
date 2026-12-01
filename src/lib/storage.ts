import { isValidSubjectId } from '@/lib/subjects';
import type { SubjectId } from '@/types/content';
import type {
  BacRevisionExportEnvelope,
  BacRevisionStorage,
  ChapterProgressState,
  ControleRecord,
  FlashcardStatus,
  ImportMode,
  ImportValidationResult,
  SelfEvalRating,
  ThemePreference,
} from '@/types/storage';

export const STORAGE_KEY = 'bac_revision_state_v1';
export const EXPORT_APP_ID = 'bac-revision';
export const EXPORT_VERSION = 1;
export const MAX_CONTROLE_HISTORY = 50;

const VALID_THEMES: readonly ThemePreference[] = ['light', 'dark', 'system'];
const VALID_RATINGS: readonly SelfEvalRating[] = ['mastered', 'review', 'not_yet'];
const VALID_FLASHCARD_STATUSES: readonly FlashcardStatus[] = ['mastered', 'review'];
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function isSafeKey(key: string): boolean {
  return typeof key === 'string' && key.length > 0 && !FORBIDDEN_KEYS.has(key);
}

const RATING_RANK: Record<SelfEvalRating, number> = {
  not_yet: 1,
  review: 2,
  mastered: 3,
};

export function chapterKey(subject: SubjectId, chapterSlug: string): string {
  return `${subject}/${chapterSlug}`;
}

export function createEmptyChapterProgress(): ChapterProgressState {
  return {
    courseRead: false,
    bestQuizScore: null,
    lastQuizScore: null,
    quizAttempts: 0,
    flashcards: {},
    exercises: {},
  };
}

export function createDefaultStorage(): BacRevisionStorage {
  return {
    version: 1,
    theme: 'system',
    lastVisitedChapter: null,
    pomodoro: {
      focusMinutes: 25,
      breakMinutes: 5,
      completedSessions: 0,
    },
    chapters: {},
    controleHistory: [],
  };
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function isStorageAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const testKey = '__bac_rev_test__';
    window.localStorage.setItem(testKey, '1');
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

function normalizeChapterProgress(raw: unknown): ChapterProgressState {
  const empty = createEmptyChapterProgress();
  if (!isPlainObject(raw)) return empty;

  const flashcards: Record<string, FlashcardStatus> = {};
  if (isPlainObject(raw.flashcards)) {
    for (const [cardId, status] of Object.entries(raw.flashcards)) {
      if (!isSafeKey(cardId)) continue;
      if (status === 'mastered' || status === 'review') {
        flashcards[cardId] = status;
      }
    }
  }

  const exercises: ChapterProgressState['exercises'] = {};
  if (isPlainObject(raw.exercises)) {
    for (const [exId, entry] of Object.entries(raw.exercises)) {
      if (!isSafeKey(exId) || !isPlainObject(entry)) continue;
      const rating = entry.rating;
      if (rating !== 'mastered' && rating !== 'review' && rating !== 'not_yet') continue;
      const completedParts = Array.isArray(entry.completedParts)
        ? Array.from(new Set(entry.completedParts.filter((p): p is string => typeof p === 'string')))
        : [];
      const updatedAt =
        typeof entry.updatedAt === 'string' && !Number.isNaN(Date.parse(entry.updatedAt))
          ? entry.updatedAt
          : new Date(0).toISOString();
      exercises[exId] = { rating, completedParts, updatedAt };
    }
  }

  const bestQuizScore =
    typeof raw.bestQuizScore === 'number' && Number.isFinite(raw.bestQuizScore)
      ? clampNumber(raw.bestQuizScore, 0, 20, 0)
      : null;
  const lastQuizScore =
    typeof raw.lastQuizScore === 'number' && Number.isFinite(raw.lastQuizScore)
      ? clampNumber(raw.lastQuizScore, 0, 20, 0)
      : null;
  const quizAttempts =
    typeof raw.quizAttempts === 'number' && Number.isFinite(raw.quizAttempts) && raw.quizAttempts >= 0
      ? Math.floor(raw.quizAttempts)
      : 0;

  return {
    courseRead: Boolean(raw.courseRead),
    bestQuizScore,
    lastQuizScore,
    quizAttempts,
    flashcards,
    exercises,
  };
}

function normalizeControleRecord(raw: unknown): ControleRecord | null {
  if (!isPlainObject(raw)) return null;
  if (typeof raw.id !== 'string' || !raw.id.trim()) return null;
  if (typeof raw.dateIso !== 'string' || Number.isNaN(Date.parse(raw.dateIso))) return null;
  if (typeof raw.subject !== 'string' || !isValidSubjectId(raw.subject)) return null;
  if (!Array.isArray(raw.chapterSlugs)) return null;

  const chapterSlugs = raw.chapterSlugs.filter((s): s is string => typeof s === 'string' && s.length > 0);
  const totalCount =
    typeof raw.totalCount === 'number' && Number.isFinite(raw.totalCount) && raw.totalCount >= 0
      ? Math.floor(raw.totalCount)
      : 0;
  const correctCount =
    typeof raw.correctCount === 'number' && Number.isFinite(raw.correctCount) && raw.correctCount >= 0
      ? Math.min(totalCount, Math.floor(raw.correctCount))
      : 0;
  const score20 = clampNumber(raw.score20, 0, 20, 0);
  const durationSec =
    typeof raw.durationSec === 'number' && Number.isFinite(raw.durationSec) && raw.durationSec >= 0
      ? Math.floor(raw.durationSec)
      : 0;
  const timeLimitSec =
    typeof raw.timeLimitSec === 'number' && Number.isFinite(raw.timeLimitSec) && raw.timeLimitSec >= 0
      ? Math.floor(raw.timeLimitSec)
      : 0;

  const perChapter: Record<string, { correct: number; total: number }> = {};
  if (isPlainObject(raw.perChapter)) {
    for (const [slug, stats] of Object.entries(raw.perChapter)) {
      if (!isSafeKey(slug) || !isPlainObject(stats)) continue;
      const t =
        typeof stats.total === 'number' && Number.isFinite(stats.total) && stats.total >= 0
          ? Math.floor(stats.total)
          : 0;
      const c =
        typeof stats.correct === 'number' && Number.isFinite(stats.correct) && stats.correct >= 0
          ? Math.min(t, Math.floor(stats.correct))
          : 0;
      perChapter[slug] = { correct: c, total: t };
    }
  }

  return {
    id: raw.id,
    dateIso: raw.dateIso,
    subject: raw.subject,
    chapterSlugs,
    durationSec,
    timeLimitSec,
    score20,
    correctCount,
    totalCount,
    perChapter,
    timedOut: Boolean(raw.timedOut),
  };
}

export function normalizeStorage(raw: unknown): BacRevisionStorage {
  const defaults = createDefaultStorage();
  if (!isPlainObject(raw)) return defaults;

  const theme: ThemePreference =
    typeof raw.theme === 'string' && VALID_THEMES.includes(raw.theme as ThemePreference)
      ? (raw.theme as ThemePreference)
      : defaults.theme;

  let lastVisitedChapter = defaults.lastVisitedChapter;
  if (
    isPlainObject(raw.lastVisitedChapter) &&
    typeof raw.lastVisitedChapter.subject === 'string' &&
    isValidSubjectId(raw.lastVisitedChapter.subject) &&
    typeof raw.lastVisitedChapter.chapterSlug === 'string' &&
    raw.lastVisitedChapter.chapterSlug.trim().length > 0 &&
    typeof raw.lastVisitedChapter.visitedAt === 'string' &&
    !Number.isNaN(Date.parse(raw.lastVisitedChapter.visitedAt))
  ) {
    lastVisitedChapter = {
      subject: raw.lastVisitedChapter.subject,
      chapterSlug: raw.lastVisitedChapter.chapterSlug,
      visitedAt: raw.lastVisitedChapter.visitedAt,
    };
  }

  const rawPomodoro = isPlainObject(raw.pomodoro) ? raw.pomodoro : {};
  const pomodoro = {
    focusMinutes: Math.floor(clampNumber(rawPomodoro.focusMinutes, 1, 120, defaults.pomodoro.focusMinutes)),
    breakMinutes: Math.floor(clampNumber(rawPomodoro.breakMinutes, 1, 60, defaults.pomodoro.breakMinutes)),
    completedSessions: Math.floor(
      clampNumber(rawPomodoro.completedSessions, 0, 100000, defaults.pomodoro.completedSessions)
    ),
  };

  const chapters: Record<string, ChapterProgressState> = {};
  if (isPlainObject(raw.chapters)) {
    for (const [key, ch] of Object.entries(raw.chapters)) {
      if (!isSafeKey(key)) continue;
      chapters[key] = normalizeChapterProgress(ch);
    }
  }

  const seenIds = new Set<string>();
  const controleHistory: ControleRecord[] = [];
  if (Array.isArray(raw.controleHistory)) {
    for (const entry of raw.controleHistory) {
      const normalized = normalizeControleRecord(entry);
      if (!normalized || seenIds.has(normalized.id)) continue;
      seenIds.add(normalized.id);
      controleHistory.push(normalized);
    }
  }

  controleHistory.sort((a, b) => Date.parse(b.dateIso) - Date.parse(a.dateIso));

  return {
    version: 1,
    theme,
    lastVisitedChapter,
    pomodoro,
    chapters,
    controleHistory: controleHistory.slice(0, MAX_CONTROLE_HISTORY),
  };
}

export function loadStorage(): BacRevisionStorage {
  if (!isStorageAvailable()) return createDefaultStorage();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultStorage();
    return normalizeStorage(JSON.parse(raw));
  } catch {
    return createDefaultStorage();
  }
}

export function saveStorage(next: BacRevisionStorage): boolean {
  const normalized = normalizeStorage(next);
  if (!isStorageAvailable()) return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    return true;
  } catch {
    return false;
  }
}

export function resetStorage(): BacRevisionStorage {
  if (isStorageAvailable()) {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
  return createDefaultStorage();
}

export function buildExportEnvelope(state: BacRevisionStorage): BacRevisionExportEnvelope {
  return {
    app: EXPORT_APP_ID,
    version: EXPORT_VERSION,
    exportedAt: new Date().toISOString(),
    payload: normalizeStorage(state),
  };
}

export function validateImportJson(rawText: string): ImportValidationResult {
  if (!rawText || !rawText.trim()) {
    return { ok: false, error: 'Le fichier importé est vide.' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, error: 'Le fichier sélectionné n’est pas un JSON valide.' };
  }

  if (!isPlainObject(parsed)) {
    return { ok: false, error: 'Structure JSON invalide : un objet est attendu.' };
  }

  if (parsed.app !== EXPORT_APP_ID) {
    return {
      ok: false,
      error: 'Fichier non reconnu : ce JSON ne correspond pas à Bac Révision (champ « app » invalide).',
    };
  }

  if (parsed.version !== EXPORT_VERSION) {
    return {
      ok: false,
      error: 'Version d’export non prise en charge (version 1 attendue).',
    };
  }

  if (typeof parsed.exportedAt !== 'string' || Number.isNaN(Date.parse(parsed.exportedAt))) {
    return {
      ok: false,
      error: 'Date d’export (« exportedAt ») invalide ou absente.',
    };
  }

  if (!isPlainObject(parsed.payload) || parsed.payload.version !== 1) {
    return {
      ok: false,
      error: 'Données internes (« payload ») absentes ou corrompues.',
    };
  }

  const payload = parsed.payload;

  if (typeof payload.theme !== 'string' || !VALID_THEMES.includes(payload.theme as ThemePreference)) {
    return {
      ok: false,
      error: 'Préférence de thème invalide dans le fichier importé.',
    };
  }

  if (payload.lastVisitedChapter !== null) {
    const lvc = payload.lastVisitedChapter;
    if (
      !isPlainObject(lvc) ||
      typeof lvc.subject !== 'string' ||
      !isValidSubjectId(lvc.subject) ||
      typeof lvc.chapterSlug !== 'string' ||
      !lvc.chapterSlug.trim() ||
      typeof lvc.visitedAt !== 'string' ||
      Number.isNaN(Date.parse(lvc.visitedAt))
    ) {
      return {
        ok: false,
        error: 'Champ « lastVisitedChapter » invalide dans le fichier importé.',
      };
    }
  }

  if (
    !isPlainObject(payload.pomodoro) ||
    typeof payload.pomodoro.focusMinutes !== 'number' ||
    !Number.isFinite(payload.pomodoro.focusMinutes) ||
    payload.pomodoro.focusMinutes < 1 ||
    payload.pomodoro.focusMinutes > 120 ||
    typeof payload.pomodoro.breakMinutes !== 'number' ||
    !Number.isFinite(payload.pomodoro.breakMinutes) ||
    payload.pomodoro.breakMinutes < 1 ||
    payload.pomodoro.breakMinutes > 60 ||
    typeof payload.pomodoro.completedSessions !== 'number' ||
    !Number.isFinite(payload.pomodoro.completedSessions) ||
    payload.pomodoro.completedSessions < 0
  ) {
    return {
      ok: false,
      error: 'Paramètres Pomodoro invalides dans le fichier importé.',
    };
  }

  if (!isPlainObject(payload.chapters)) {
    return {
      ok: false,
      error: 'Données « chapters » manquantes ou invalides.',
    };
  }

  for (const [key, ch] of Object.entries(payload.chapters)) {
    if (!isSafeKey(key)) {
      return { ok: false, error: `Clé de chapitre interdite ou invalide : « ${key} ».` };
    }
    if (!isPlainObject(ch)) {
      return { ok: false, error: `Progression invalide pour le chapitre « ${key} ».` };
    }
    if (typeof ch.courseRead !== 'boolean') {
      return { ok: false, error: `Champ « courseRead » invalide pour « ${key} ».` };
    }
    if (
      ch.bestQuizScore !== null &&
      (typeof ch.bestQuizScore !== 'number' ||
        !Number.isFinite(ch.bestQuizScore) ||
        ch.bestQuizScore < 0 ||
        ch.bestQuizScore > 20)
    ) {
      return { ok: false, error: `Score « bestQuizScore » invalide pour « ${key} ».` };
    }
    if (
      ch.lastQuizScore !== null &&
      (typeof ch.lastQuizScore !== 'number' ||
        !Number.isFinite(ch.lastQuizScore) ||
        ch.lastQuizScore < 0 ||
        ch.lastQuizScore > 20)
    ) {
      return { ok: false, error: `Score « lastQuizScore » invalide pour « ${key} ».` };
    }
    if (
      typeof ch.quizAttempts !== 'number' ||
      !Number.isInteger(ch.quizAttempts) ||
      ch.quizAttempts < 0
    ) {
      return { ok: false, error: `Champ « quizAttempts » invalide pour « ${key} ».` };
    }
    if (!isPlainObject(ch.flashcards)) {
      return { ok: false, error: `Données « flashcards » invalides pour « ${key} ».` };
    }
    for (const [cardId, status] of Object.entries(ch.flashcards)) {
      if (
        !isSafeKey(cardId) ||
        typeof status !== 'string' ||
        !VALID_FLASHCARD_STATUSES.includes(status as FlashcardStatus)
      ) {
        return { ok: false, error: `Statut flashcard invalide dans « ${key} ».` };
      }
    }
    if (!isPlainObject(ch.exercises)) {
      return { ok: false, error: `Données « exercises » invalides pour « ${key} ».` };
    }
    for (const [exId, ex] of Object.entries(ch.exercises)) {
      if (
        !isSafeKey(exId) ||
        !isPlainObject(ex) ||
        typeof ex.rating !== 'string' ||
        !VALID_RATINGS.includes(ex.rating as SelfEvalRating) ||
        !Array.isArray(ex.completedParts) ||
        !ex.completedParts.every((p) => typeof p === 'string') ||
        typeof ex.updatedAt !== 'string' ||
        Number.isNaN(Date.parse(ex.updatedAt))
      ) {
        return { ok: false, error: `Entrée d’exercice invalide dans « ${key} ».` };
      }
    }
  }

  if (!Array.isArray(payload.controleHistory)) {
    return { ok: false, error: 'Historique « controleHistory » manquant ou invalide.' };
  }

  for (const rec of payload.controleHistory) {
    if (
      !isPlainObject(rec) ||
      typeof rec.id !== 'string' ||
      !rec.id.trim() ||
      typeof rec.dateIso !== 'string' ||
      Number.isNaN(Date.parse(rec.dateIso)) ||
      typeof rec.subject !== 'string' ||
      !isValidSubjectId(rec.subject) ||
      !Array.isArray(rec.chapterSlugs) ||
      !rec.chapterSlugs.every((s) => typeof s === 'string') ||
      typeof rec.durationSec !== 'number' ||
      !Number.isFinite(rec.durationSec) ||
      rec.durationSec < 0 ||
      typeof rec.timeLimitSec !== 'number' ||
      !Number.isFinite(rec.timeLimitSec) ||
      rec.timeLimitSec < 0 ||
      typeof rec.score20 !== 'number' ||
      !Number.isFinite(rec.score20) ||
      rec.score20 < 0 ||
      rec.score20 > 20 ||
      typeof rec.correctCount !== 'number' ||
      !Number.isInteger(rec.correctCount) ||
      typeof rec.totalCount !== 'number' ||
      !Number.isInteger(rec.totalCount) ||
      rec.correctCount < 0 ||
      rec.totalCount < 0 ||
      rec.correctCount > rec.totalCount ||
      !isPlainObject(rec.perChapter) ||
      typeof rec.timedOut !== 'boolean'
    ) {
      return { ok: false, error: 'Entrée invalide dans « controleHistory ».' };
    }
    for (const [slug, stats] of Object.entries(rec.perChapter)) {
      if (
        !isSafeKey(slug) ||
        !isPlainObject(stats) ||
        typeof stats.total !== 'number' ||
        !Number.isInteger(stats.total) ||
        stats.total < 0 ||
        typeof stats.correct !== 'number' ||
        !Number.isInteger(stats.correct) ||
        stats.correct < 0 ||
        stats.correct > stats.total
      ) {
        return { ok: false, error: 'Entrée « perChapter » invalide dans « controleHistory ».' };
      }
    }
  }

  const normalizedPayload = normalizeStorage(payload);
  const envelope: BacRevisionExportEnvelope = {
    app: EXPORT_APP_ID,
    version: EXPORT_VERSION,
    exportedAt: parsed.exportedAt,
    payload: normalizedPayload,
  };

  return {
    ok: true,
    envelope,
    stats: {
      chaptersCount: Object.keys(normalizedPayload.chapters).length,
      controleCount: normalizedPayload.controleHistory.length,
    },
  };
}

function maxNullable(a: number | null, b: number | null): number | null {
  if (a === null) return b;
  if (b === null) return a;
  return Math.max(a, b);
}

export function mergeStorage(
  current: BacRevisionStorage,
  incoming: BacRevisionStorage
): BacRevisionStorage {
  const a = normalizeStorage(current);
  const b = normalizeStorage(incoming);

  let lastVisitedChapter = a.lastVisitedChapter;
  if (b.lastVisitedChapter) {
    if (
      !lastVisitedChapter ||
      Date.parse(b.lastVisitedChapter.visitedAt) > Date.parse(lastVisitedChapter.visitedAt)
    ) {
      lastVisitedChapter = b.lastVisitedChapter;
    }
  }

  const mergedChapters: Record<string, ChapterProgressState> = {};
  const allChapterKeys = new Set([...Object.keys(a.chapters), ...Object.keys(b.chapters)]);
  for (const key of allChapterKeys) {
    if (!isSafeKey(key)) continue;
    const chA = a.chapters[key] ?? createEmptyChapterProgress();
    const chB = b.chapters[key] ?? createEmptyChapterProgress();

    const flashcards: Record<string, FlashcardStatus> = {};
    for (const [cardId, statusA] of Object.entries(chA.flashcards)) {
      if (isSafeKey(cardId)) flashcards[cardId] = statusA;
    }
    for (const [cardId, statusB] of Object.entries(chB.flashcards)) {
      if (!isSafeKey(cardId)) continue;
      const statusA = flashcards[cardId];
      if (!statusA || statusB === 'mastered') {
        flashcards[cardId] = statusB;
      }
    }

    const exercises: ChapterProgressState['exercises'] = {};
    for (const [exId, exA] of Object.entries(chA.exercises)) {
      if (isSafeKey(exId)) exercises[exId] = exA;
    }
    for (const [exId, exB] of Object.entries(chB.exercises)) {
      if (!isSafeKey(exId)) continue;
      const exA = exercises[exId];
      if (!exA) {
        exercises[exId] = exB;
      } else {
        const rating =
          RATING_RANK[exB.rating] >= RATING_RANK[exA.rating] ? exB.rating : exA.rating;
        const completedParts = Array.from(
          new Set([...exA.completedParts, ...exB.completedParts])
        );
        const updatedAt =
          Date.parse(exB.updatedAt) >= Date.parse(exA.updatedAt) ? exB.updatedAt : exA.updatedAt;
        exercises[exId] = { rating, completedParts, updatedAt };
      }
    }

    mergedChapters[key] = {
      courseRead: chA.courseRead || chB.courseRead,
      bestQuizScore: maxNullable(chA.bestQuizScore, chB.bestQuizScore),
      lastQuizScore: chB.lastQuizScore ?? chA.lastQuizScore,
      quizAttempts: Math.max(chA.quizAttempts, chB.quizAttempts),
      flashcards,
      exercises,
    };
  }

  const byId = new Map<string, ControleRecord>();
  for (const rec of [...a.controleHistory, ...b.controleHistory]) {
    if (!byId.has(rec.id)) {
      byId.set(rec.id, rec);
    }
  }
  const controleHistory = Array.from(byId.values())
    .sort((x, y) => Date.parse(y.dateIso) - Date.parse(x.dateIso))
    .slice(0, MAX_CONTROLE_HISTORY);

  return {
    version: 1,
    theme: a.theme,
    lastVisitedChapter,
    pomodoro: {
      focusMinutes: a.pomodoro.focusMinutes,
      breakMinutes: a.pomodoro.breakMinutes,
      completedSessions: Math.max(
        a.pomodoro.completedSessions,
        b.pomodoro.completedSessions
      ),
    },
    chapters: mergedChapters,
    controleHistory,
  };
}

export function applyImport(
  current: BacRevisionStorage,
  envelope: BacRevisionExportEnvelope,
  mode: ImportMode
): BacRevisionStorage {
  if (mode === 'replace') {
    return normalizeStorage(envelope.payload);
  }
  return mergeStorage(current, envelope.payload);
}
