'use client';

import { CheckCircle2, Flame, Shuffle, Sparkles, Trophy, Zap } from 'lucide-react';
import Link from 'next/link';
import React, { useCallback, useEffect, useMemo, useState } from 'react';

import { MentalQuestionCard } from '@/components/mental/MentalQuestionCard';
import {
  generateMentalQuestion,
  getGeneratorsForChapter,
  type MentalFilterMode,
  type MentalQuestion,
} from '@/lib/mental-math/registry';
import type { SubjectId } from '@/types/content';

interface ChapterMentalTabProps {
  subject: SubjectId;
  chapterSlug: string;
  chapterTitle: string;
  courseToc?: Array<{ id: string; text: string }>;
  onOpenCourse?: (anchorId?: string) => void;
}

export function ChapterMentalTab({
  subject,
  chapterSlug,
  chapterTitle,
  courseToc,
  onOpenCourse,
}: ChapterMentalTabProps) {
  const chapterGenerators = useMemo(
    () => getGeneratorsForChapter(subject, chapterSlug),
    [subject, chapterSlug]
  );
  const proba13Generators = useMemo(
    () =>
      chapterGenerators
        .filter((g) => g.tags?.includes('proba-13'))
        .sort((a, b) => (a.orderIndex ?? 99) - (b.orderIndex ?? 99)),
    [chapterGenerators]
  );

  const [selectedGeneratorId, setSelectedGeneratorId] = useState<string>('all');
  const [question, setQuestion] = useState<MentalQuestion | null>(null);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  const activeFilter: MentalFilterMode = useMemo(() => {
    if (selectedGeneratorId === 'all') {
      return { kind: 'chapter', subject, chapterSlug };
    }
    if (selectedGeneratorId === 'proba-13') {
      return { kind: 'proba-13' };
    }
    return { kind: 'generator', generatorId: selectedGeneratorId };
  }, [selectedGeneratorId, subject, chapterSlug]);

  const loadNext = useCallback(
    (excludeId?: string | null) => {
      const nextQ = generateMentalQuestion(activeFilter, {
        excludeGeneratorId: excludeId ?? null,
      });
      setQuestion(nextQ);
    },
    [activeFilter]
  );

  useEffect(() => {
    loadNext(null);
  }, [loadNext]);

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

  if (chapterGenerators.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-6 text-center text-sm text-ink-secondary">
        Aucun générateur de tête n’est encore configuré pour ce chapitre.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Bandeau résumé + score session */}
      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 shadow-2xs sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            <Zap className="h-3.5 w-3.5" />
            Entraînement de tête · Sans calculatrice
          </div>
          <p className="mt-0.5 text-xs text-ink-secondary">
            {chapterGenerators.length} générateurs aléatoires sur ce chapitre (valeurs renouvelées à l’infini).
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center">
          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-canvas px-2.5 py-1.5 text-xs">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span className="font-semibold text-ink">
              {correctCount}/{answeredCount}
            </span>
          </div>
          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-canvas px-2.5 py-1.5 text-xs">
            <Flame className={`h-3.5 w-3.5 ${streak >= 3 ? 'text-amber-500' : 'text-ink-muted'}`} />
            <span className="font-semibold text-ink">{streak}</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-canvas px-2.5 py-1.5 text-xs">
            <Trophy className="h-3.5 w-3.5 text-indigo-500" />
            <span className="font-semibold text-ink">{bestStreak}</span>
          </div>
        </div>
      </div>

      {/* Sélecteur de notion / type d'exercice (avec les 13 types pour Probabilités) */}
      <div className="rounded-2xl border border-border bg-surface p-3.5 shadow-2xs sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-ink-secondary">
            Choisir un type précis ou tout mélanger :
          </span>
          <Link
            href="/exos-de-tete/"
            className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Ouvrir le mode Mélange (tous chapitres) →
          </Link>
        </div>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedGeneratorId('all')}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
              selectedGeneratorId === 'all'
                ? 'border-ink bg-ink text-canvas'
                : 'border-border bg-canvas text-ink-secondary hover:bg-subtle hover:text-ink'
            }`}
          >
            <Shuffle className="h-3.5 w-3.5" />
            Tout le chapitre ({chapterGenerators.length})
          </button>

          {proba13Generators.length > 0 && (
            <button
              type="button"
              onClick={() => setSelectedGeneratorId('proba-13')}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedGeneratorId === 'proba-13'
                  ? 'border-indigo-600 bg-indigo-600 text-white dark:border-indigo-500 dark:bg-indigo-500'
                  : 'border-indigo-200 bg-indigo-50/70 text-indigo-800 hover:bg-indigo-100 dark:border-indigo-800/60 dark:bg-indigo-950/40 dark:text-indigo-200'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Série des 13 types (Probas 1re)
            </button>
          )}
        </div>

        {/* Liste déroulante compacte sur iPhone / chips lisibles */}
        <div className="mt-2.5">
          <select
            aria-label="Filtrer un exercice de tête précis"
            value={selectedGeneratorId}
            onChange={(e) => setSelectedGeneratorId(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-border bg-canvas px-3 py-2 text-base text-ink focus:border-indigo-500 focus:outline-none sm:text-sm"
          >
            <option value="all">Mélange de tout le chapitre ({chapterGenerators.length} modèles)</option>
            {proba13Generators.length > 0 && (
              <option value="proba-13">
                ★ Série complète des 13 exercices de Probabilités conditionnelles (de tête)
              </option>
            )}
            <optgroup label="S'entraîner en boucle sur un type précis">
              {chapterGenerators.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.notion}
                </option>
              ))}
            </optgroup>
          </select>
        </div>
      </div>

      {/* Carte d'exercice interactive */}
      {question && (
        <MentalQuestionCard
          question={question}
          chapterTitle={chapterTitle}
          courseToc={courseToc}
          onOpenCourse={onOpenCourse}
          poolSize={
            selectedGeneratorId === 'all'
              ? chapterGenerators.length
              : selectedGeneratorId === 'proba-13'
              ? proba13Generators.length
              : 1
          }
          onOutcome={handleOutcome}
          onNext={() => loadNext(question.generatorId)}
        />
      )}
    </div>
  );
}
