import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  applyImport,
  buildExportEnvelope,
  createDefaultStorage,
  mergeStorage,
  normalizeStorage,
  validateImportJson,
} from '@/lib/storage';

describe('storage validation, export/import & merge', () => {
  it('validates a well-formed export envelope and rejects malformed JSON', () => {
    const base = createDefaultStorage();
    base.chapters['mathematiques/suites'] = {
      courseRead: true,
      bestQuizScore: 16,
      lastQuizScore: 16,
      quizAttempts: 1,
      flashcards: { f1: 'mastered' },
      exercises: {
        e1: { rating: 'review', completedParts: ['q1'], updatedAt: '2026-12-01T10:00:00Z' },
      },
    };

    const envelope = buildExportEnvelope(base);
    const valid = validateImportJson(JSON.stringify(envelope));
    assert.equal(valid.ok, true);
    if (valid.ok) {
      assert.equal(valid.stats.chaptersCount, 1);
      assert.equal(valid.stats.controleCount, 0);
    }

    const badApp = validateImportJson(JSON.stringify({ ...envelope, app: 'other-app' }));
    assert.equal(badApp.ok, false);

    const badJson = validateImportJson('{not valid json');
    assert.equal(badJson.ok, false);

    const empty = validateImportJson('   ');
    assert.equal(empty.ok, false);
  });

  it('merges progress by keeping best scores, mastered status, and deduplicated history', () => {
    const current = createDefaultStorage();
    current.theme = 'dark';
    current.pomodoro.completedSessions = 3;
    current.chapters['mathematiques/suites'] = {
      courseRead: false,
      bestQuizScore: 14,
      lastQuizScore: 14,
      quizAttempts: 2,
      flashcards: { f1: 'review', f2: 'mastered' },
      exercises: {
        e1: { rating: 'review', completedParts: ['q1'], updatedAt: '2026-12-01T10:00:00Z' },
      },
    };
    current.controleHistory = [
      {
        id: 'c1',
        dateIso: '2026-12-01T09:00:00Z',
        subject: 'mathematiques',
        chapterSlugs: ['suites'],
        durationSec: 600,
        timeLimitSec: 900,
        score20: 15,
        correctCount: 3,
        totalCount: 4,
        perChapter: { suites: { correct: 3, total: 4 } },
        timedOut: false,
      },
    ];

    const incoming = createDefaultStorage();
    incoming.theme = 'light';
    incoming.pomodoro.completedSessions = 5;
    incoming.chapters['mathematiques/suites'] = {
      courseRead: true,
      bestQuizScore: 18,
      lastQuizScore: 18,
      quizAttempts: 1,
      flashcards: { f1: 'mastered', f2: 'review' },
      exercises: {
        e1: { rating: 'mastered', completedParts: ['q2'], updatedAt: '2026-12-01T12:00:00Z' },
      },
    };
    incoming.controleHistory = [
      current.controleHistory[0],
      {
        id: 'c2',
        dateIso: '2026-12-01T11:00:00Z',
        subject: 'physique-chimie',
        chapterSlugs: ['acides-bases'],
        durationSec: 500,
        timeLimitSec: 900,
        score20: 17,
        correctCount: 4,
        totalCount: 5,
        perChapter: { 'acides-bases': { correct: 4, total: 5 } },
        timedOut: false,
      },
    ];

    const merged = mergeStorage(current, incoming);
    assert.equal(merged.theme, 'dark'); // Keeps local theme
    assert.equal(merged.pomodoro.completedSessions, 5);
    assert.equal(merged.chapters['mathematiques/suites'].courseRead, true);
    assert.equal(merged.chapters['mathematiques/suites'].bestQuizScore, 18);
    assert.equal(merged.chapters['mathematiques/suites'].flashcards.f1, 'mastered');
    assert.equal(merged.chapters['mathematiques/suites'].flashcards.f2, 'mastered');
    assert.equal(merged.chapters['mathematiques/suites'].exercises.e1.rating, 'mastered');
    assert.deepEqual(
      merged.chapters['mathematiques/suites'].exercises.e1.completedParts,
      ['q1', 'q2']
    );
    assert.equal(merged.controleHistory.length, 2);
    assert.equal(merged.controleHistory[0].id, 'c2'); // Sorted newest first

    const replaced = applyImport(current, buildExportEnvelope(incoming), 'replace');
    assert.equal(replaced.theme, 'light');
    assert.equal(normalizeStorage(replaced).controleHistory.length, 2);
  });

  it('rejects __proto__/constructor/prototype keys and enforces strict controleHistory/updatedAt validation', () => {
    const base = createDefaultStorage();
    const validStr = JSON.stringify(buildExportEnvelope(base));

    const withProtoChapter = validStr.replace(
      '"chapters":{}',
      '"chapters":{"__proto__":{"courseRead":true,"bestQuizScore":20,"lastQuizScore":20,"quizAttempts":1,"flashcards":{},"exercises":{}}}'
    );
    assert.equal(validateImportJson(withProtoChapter).ok, false);

    const withCtorFlashcard = validStr.replace(
      '"chapters":{}',
      '"chapters":{"mathematiques/suites":{"courseRead":true,"bestQuizScore":null,"lastQuizScore":null,"quizAttempts":0,"flashcards":{"constructor":"mastered"},"exercises":{}}}'
    );
    assert.equal(validateImportJson(withCtorFlashcard).ok, false);

    const withProtoExercise = validStr.replace(
      '"chapters":{}',
      '"chapters":{"mathematiques/suites":{"courseRead":true,"bestQuizScore":null,"lastQuizScore":null,"quizAttempts":0,"flashcards":{},"exercises":{"__proto__":{"rating":"mastered","completedParts":[],"updatedAt":"2026-12-01T10:00:00Z"}}}}'
    );
    assert.equal(validateImportJson(withProtoExercise).ok, false);

    // normalizeStorage & mergeStorage drop forbidden keys without mutating prototype chain
    const rawDangerous = JSON.parse(withProtoChapter).payload;
    const normalized = normalizeStorage(rawDangerous);
    assert.equal(Object.getPrototypeOf(normalized.chapters), Object.prototype);
    assert.equal(Object.keys(normalized.chapters).length, 0);
    const merged = mergeStorage(base, rawDangerous);
    assert.equal(Object.getPrototypeOf(merged.chapters), Object.prototype);
    assert.equal(Object.keys(merged.chapters).length, 0);

    // Invalid ex.updatedAt
    const badUpdatedAt = JSON.parse(validStr);
    badUpdatedAt.payload.chapters['mathematiques/suites'] = {
      courseRead: true,
      bestQuizScore: null,
      lastQuizScore: null,
      quizAttempts: 0,
      flashcards: {},
      exercises: {
        e1: { rating: 'mastered', completedParts: [], updatedAt: 'not-a-date' },
      },
    };
    assert.equal(validateImportJson(JSON.stringify(badUpdatedAt)).ok, false);

    // Invalid controleHistory fields: negative durationSec, non-integer correctCount, bad perChapter
    const makeWithHistory = (override: Record<string, unknown>) => {
      const env = JSON.parse(validStr);
      env.payload.controleHistory = [
        {
          id: 'c1',
          dateIso: '2026-12-01T10:00:00Z',
          subject: 'mathematiques',
          chapterSlugs: ['suites'],
          durationSec: 120,
          timeLimitSec: 600,
          score20: 15,
          correctCount: 3,
          totalCount: 4,
          perChapter: { suites: { correct: 3, total: 4 } },
          timedOut: false,
          ...override,
        },
      ];
      return JSON.stringify(env);
    };

    assert.equal(validateImportJson(makeWithHistory({ durationSec: -5 })).ok, false);
    assert.equal(validateImportJson(makeWithHistory({ timeLimitSec: -1 })).ok, false);
    assert.equal(validateImportJson(makeWithHistory({ correctCount: 1.5 })).ok, false);
    assert.equal(validateImportJson(makeWithHistory({ totalCount: 4.2 })).ok, false);
    assert.equal(validateImportJson(makeWithHistory({ perChapter: 'bad' })).ok, false);
    assert.equal(
      validateImportJson(makeWithHistory({ perChapter: { suites: { correct: 5, total: 4 } } })).ok,
      false
    );
    assert.equal(
      validateImportJson(
        makeWithHistory(
          JSON.parse('{"perChapter":{"__proto__":{"correct":1,"total":1}}}')
        )
      ).ok,
      false
    );
    assert.equal(validateImportJson(makeWithHistory({})).ok, true);
  });
});
