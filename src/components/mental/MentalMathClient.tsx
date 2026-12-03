'use client';

import {
  CheckCircle2,
  Flame,
  Shuffle,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import React, { useCallback, useEffect, useMemo, useState } from 'react';

import { MentalQuestionCard } from '@/components/mental/MentalQuestionCard';
import {
  generateMentalQuestion,
  getGeneratorsForFilter,
  type MentalChapterDescriptor,
  type MentalFilterMode,
  type MentalQuestion,
} from '@/lib/mental-math/registry';
import { SUBJECT_ORDER, SUBJECTS } from '@/lib/subjects';
import type { SubjectId } from '@/types/content';

interface MentalMathClientProps {
  chapters: MentalChapterDescriptor[];
}

export function MentalMathClient({ chapters }: MentalMathClientProps) {
  const [filter, setFilter] = useState<MentalFilterMode>({ kind: 'proba-13' });
  const [question, setQuestion] = useState<MentalQuestion | null>(null);

  const [answeredCount, setAnsweredCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  const chaptersBySubject = useMemo(() => {
    const map = new Map<SubjectId, MentalChapterDescriptor[]>();
    for (const s of SUBJECT_ORDER) {
      map.set(s, []);
    }
    for (const ch of chapters) {
      if (ch.generatorCount > 0) {
        map.get(ch.subject)?.push(ch);
      }
    }
    return map;
  }, [chapters]);

  const proba13List = useMemo(
    () =>
      getGeneratorsForFilter({ kind: 'proba-13' }).sort(
        (a, b) => (a.orderIndex ?? 99) - (b.orderIndex ?? 99)
      ),
    []
  );

  const vaPremiereList = useMemo(
    () => getGeneratorsForFilter({ kind: 'va-premiere' }),
    []
  );

  const activePoolSize = useMemo(() => getGeneratorsForFilter(filter).length, [filter]);

  const loadNextQuestion = useCallback(
    (targetFilter: MentalFilterMode, excludeId?: string | null) => {
      const nextQ = generateMentalQuestion(targetFilter, {
        excludeGeneratorId: excludeId ?? null,
      });
      setQuestion(nextQ);
    },
    []
  );

  useEffect(() => {
    loadNextQuestion(filter, null);
  }, [filter, loadNextQuestion]);

  const handleOutcome = useCallback((isCorrect: boolean) => {
    setAnsweredCount((c) => c + 1);
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      setStreak((s) => {
        const next = s + 1;
        setBestStreak((b) => Math.max(b, next));
        return next;
      });
    } else {
      setStreak(0);
    }
  }, []);

  const selectValue = useMemo(() => {
    if (filter.kind === 'all') return 'all';
    if (filter.kind === 'proba-13') return 'proba-13';
    if (filter.kind === 'va-premiere') return 'va-premiere';
    if (filter.kind === 'proba-premiere') return 'proba-premiere';
    if (filter.kind === 'premiere') return 'premiere';
    if (filter.kind === 'subject') return `subject:${filter.subject}`;
    if (filter.kind === 'generator') return `generator:${filter.generatorId}`;
    return `chapter:${filter.subject}:${filter.chapterSlug}`;
  }, [filter]);

  const handleSelectChange = (value: string) => {
    if (value === 'all') setFilter({ kind: 'all' });
    else if (value === 'proba-13') setFilter({ kind: 'proba-13' });
    else if (value === 'va-premiere') setFilter({ kind: 'va-premiere' });
    else if (value === 'proba-premiere') setFilter({ kind: 'proba-premiere' });
    else if (value === 'premiere') setFilter({ kind: 'premiere' });
    else if (value.startsWith('subject:')) {
      setFilter({ kind: 'subject', subject: value.slice('subject:'.length) as SubjectId });
    } else if (value.startsWith('generator:')) {
      setFilter({ kind: 'generator', generatorId: value.slice('generator:'.length) });
    } else if (value.startsWith('chapter:')) {
      const [, subj, slug] = value.split(':');
      setFilter({ kind: 'chapter', subject: subj as SubjectId, chapterSlug: slug! });
    }
  };

  const successRate = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : null;
  const activeChapter = useMemo(() => {
    if (!question) return null;
    return (
      chapters.find(
        (c) => c.subject === question.subject && c.chapterSlug === question.chapterSlug
      ) ?? null
    );
  }, [question, chapters]);

  const activeChapterTitle = useMemo(() => {
    if (!question) return '';
    if (!activeChapter) return question.chapterSlug;
    return activeChapter.isVirtual
      ? activeChapter.title
      : `Ch. ${activeChapter.chapterNumber} — ${activeChapter.title}`;
  }, [question, activeChapter]);

  return (
    <div className="mx-auto max-w-4xl px-3 py-4 pb-24 sm:px-6 sm:py-8 md:pb-12">
      {/* En-tête + Compteurs compacts */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:border-indigo-800/60 dark:bg-indigo-950/50 dark:text-indigo-300">
            <Zap className="h-3.5 w-3.5" />
            Sans calculatrice · 30 à 60 s
          </div>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Exos de tête
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Entraînement aléatoire illimité avec nombres propres, arbres, tableaux et astuces de calcul mental.
          </p>
        </div>

        {/* Barre de score / série — 1 ligne compacte sur iPhone */}
        <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center">
          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-surface px-2.5 py-2 text-xs shadow-2xs sm:px-3">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span className="font-semibold text-ink">
              {correctCount}/{answeredCount}
            </span>
            {successRate !== null && (
              <span className="hidden text-ink-muted sm:inline">({successRate}%)</span>
            )}
          </div>
          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-surface px-2.5 py-2 text-xs shadow-2xs sm:px-3">
            <Flame className={`h-3.5 w-3.5 shrink-0 ${streak >= 3 ? 'text-amber-500' : 'text-ink-muted'}`} />
            <span className="font-semibold text-ink">{streak}</span>
            <span className="text-ink-muted">série</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-surface px-2.5 py-2 text-xs shadow-2xs sm:px-3">
            <Trophy className="h-3.5 w-3.5 shrink-0 text-indigo-500" />
            <span className="font-semibold text-ink">{bestStreak}</span>
            <span className="text-ink-muted">record</span>
          </div>
        </div>
      </div>

      {/* Filtres rapides */}
      <div className="mt-4 rounded-2xl border border-border bg-surface p-3 shadow-2xs sm:p-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilter({ kind: 'proba-13' })}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
              filter.kind === 'proba-13'
                ? 'border-indigo-600 bg-indigo-600 text-white dark:border-indigo-500 dark:bg-indigo-500'
                : 'border-indigo-200 bg-indigo-50/70 text-indigo-800 hover:bg-indigo-100 dark:border-indigo-800/60 dark:bg-indigo-950/40 dark:text-indigo-200'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            13 Exos Probas (de tête)
          </button>

          <button
            type="button"
            onClick={() => setFilter({ kind: 'va-premiere' })}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
              filter.kind === 'va-premiere'
                ? 'border-indigo-600 bg-indigo-600 text-white dark:border-indigo-500 dark:bg-indigo-500'
                : 'border-border bg-canvas text-ink-secondary hover:bg-subtle hover:text-ink'
            }`}
          >
            Variables aléatoires (1re)
          </button>

          <button
            type="button"
            onClick={() => setFilter({ kind: 'proba-premiere' })}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
              filter.kind === 'proba-premiere'
                ? 'border-indigo-600 bg-indigo-600 text-white dark:border-indigo-500 dark:bg-indigo-500'
                : 'border-border bg-canvas text-ink-secondary hover:bg-subtle hover:text-ink'
            }`}
          >
            Toutes Probas 1re
          </button>

          <button
            type="button"
            onClick={() => setFilter({ kind: 'all' })}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
              filter.kind === 'all'
                ? 'border-ink bg-ink text-canvas'
                : 'border-border bg-canvas text-ink-secondary hover:bg-subtle hover:text-ink'
            }`}
          >
            <Shuffle className="h-3.5 w-3.5" />
            Mélange (Tous)
          </button>

          <button
            type="button"
            onClick={() => setFilter({ kind: 'premiere' })}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
              filter.kind === 'premiere'
                ? 'border-amber-600 bg-amber-600 text-white dark:border-amber-500 dark:bg-amber-500'
                : 'border-border bg-canvas text-ink-secondary hover:bg-subtle hover:text-ink'
            }`}
          >
            Rappels Première
          </button>
        </div>

        {/* Sélecteur précis */}
        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label
            htmlFor="mental-chapter-select"
            className="text-xs font-medium text-ink-secondary whitespace-nowrap"
          >
            Chapitre ou type précis :
          </label>
          <select
            id="mental-chapter-select"
            value={selectValue}
            onChange={(e) => handleSelectChange(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-border bg-canvas px-3 py-2 text-base text-ink focus:border-indigo-500 focus:outline-none sm:text-sm"
          >
            <option value="proba-13">
              ★ Les 13 exercices de Probabilités conditionnelles (100 % de tête)
            </option>
            <option value="va-premiere">
              ★ Variables aléatoires (Première — 4 exercices de tête)
            </option>
            <option value="proba-premiere">
              Toutes les Probabilités & Variables aléatoires (Première)
            </option>
            <option value="all">
              Mélange — Tous les chapitres ({chapters.length} chapitres)
            </option>
            <option value="premiere">
              Rappels de Première (Probabilités, Variables aléatoires, Dérivées, 2nd degré, Trigo…)
            </option>
            <optgroup label="Variables aléatoires (1re) — 4 exercices">
              {vaPremiereList.map((g) => (
                <option key={g.id} value={`generator:${g.id}`}>
                  {g.notion}
                </option>
              ))}
            </optgroup>
            <optgroup label="S'entraîner sur 1 des 13 exercices de Probabilités">
              {proba13List.map((g) => (
                <option key={g.id} value={`generator:${g.id}`}>
                  {g.notion}
                </option>
              ))}
            </optgroup>
            {SUBJECT_ORDER.map((subjId) => {
              const list = chaptersBySubject.get(subjId) ?? [];
              if (list.length === 0) return null;
              return (
                <optgroup key={subjId} label={SUBJECTS[subjId].label}>
                  <option value={`subject:${subjId}`}>
                    Tout {SUBJECTS[subjId].label} (mélange)
                  </option>
                  {list.map((ch) => (
                    <option
                      key={`${ch.subject}:${ch.chapterSlug}`}
                      value={`chapter:${ch.subject}:${ch.chapterSlug}`}
                    >
                      {ch.isVirtual ? ch.title : `Ch. ${ch.chapterNumber} — ${ch.title}`}
                    </option>
                  ))}
                </optgroup>
              );
            })}
          </select>
        </div>
      </div>

      {/* Carte d'exercice */}
      {question && (
        <div className="mt-4">
          <MentalQuestionCard
            question={question}
            chapterTitle={activeChapterTitle}
            courseToc={activeChapter?.toc}
            poolSize={activePoolSize}
            onOutcome={handleOutcome}
            onNext={() => loadNextQuestion(filter, question.generatorId)}
          />
        </div>
      )}
    </div>
  );
}
