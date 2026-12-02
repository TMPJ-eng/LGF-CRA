'use client';

import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Layers,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';
import React, { useMemo, useState } from 'react';

import { useStorage } from '@/components/providers/StorageProvider';
import { MathText } from '@/components/ui/MathText';
import type { ReviewChapterPool } from '@/lib/content';
import { chapterKey } from '@/lib/storage';
import { SUBJECT_ORDER, SUBJECTS } from '@/lib/subjects';
import type { SubjectId } from '@/types/content';

interface ReviewClientProps {
  pools: ReviewChapterPool[];
}

export function ReviewClient({ pools }: ReviewClientProps) {
  const { state, hydrated, setFlashcardStatus } = useStorage();
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');
  const [deckIdx, setDeckIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const reviewCards = useMemo(() => {
    if (!hydrated) return [];
    const list: Array<{
      subject: SubjectId;
      chapterSlug: string;
      chapterTitle: string;
      id: string;
      notion: string;
      front: string;
      back: string;
    }> = [];

    for (const pool of pools) {
      if (subjectFilter !== 'all' && pool.subject !== subjectFilter) continue;
      const prog = state.chapters[chapterKey(pool.subject, pool.chapterSlug)];
      if (!prog) continue;
      for (const card of pool.flashcards) {
        if (prog.flashcards[card.id] === 'review') {
          list.push({
            subject: pool.subject,
            chapterSlug: pool.chapterSlug,
            chapterTitle: pool.chapterTitle,
            id: card.id,
            notion: card.notion,
            front: card.front,
            back: card.back,
          });
        }
      }
    }
    return list;
  }, [hydrated, pools, state.chapters, subjectFilter]);

  const reviewExercises = useMemo(() => {
    if (!hydrated) return [];
    const list: Array<{
      subject: SubjectId;
      chapterSlug: string;
      chapterTitle: string;
      id: string;
      title: string;
      notion: string;
      rating: 'review' | 'not_yet';
    }> = [];

    for (const pool of pools) {
      if (subjectFilter !== 'all' && pool.subject !== subjectFilter) continue;
      const prog = state.chapters[chapterKey(pool.subject, pool.chapterSlug)];
      if (!prog) continue;
      for (const ex of pool.exercices) {
        const evalEntry = prog.exercises[ex.id];
        if (evalEntry && (evalEntry.rating === 'review' || evalEntry.rating === 'not_yet')) {
          list.push({
            subject: pool.subject,
            chapterSlug: pool.chapterSlug,
            chapterTitle: pool.chapterTitle,
            id: ex.id,
            title: ex.title,
            notion: ex.notion,
            rating: evalEntry.rating,
          });
        }
      }
    }
    return list;
  }, [hydrated, pools, state.chapters, subjectFilter]);

  const weakQuizzes = useMemo(() => {
    if (!hydrated) return [];
    const list: Array<{
      subject: SubjectId;
      chapterSlug: string;
      chapterTitle: string;
      bestScore: number;
      attempts: number;
    }> = [];

    for (const pool of pools) {
      if (subjectFilter !== 'all' && pool.subject !== subjectFilter) continue;
      const prog = state.chapters[chapterKey(pool.subject, pool.chapterSlug)];
      if (prog && prog.bestQuizScore !== null && prog.bestQuizScore < 14) {
        list.push({
          subject: pool.subject,
          chapterSlug: pool.chapterSlug,
          chapterTitle: pool.chapterTitle,
          bestScore: prog.bestQuizScore,
          attempts: prog.quizAttempts,
        });
      }
    }
    return list.sort((a, b) => a.bestScore - b.bestScore);
  }, [hydrated, pools, state.chapters, subjectFilter]);

  const safeIdx = reviewCards.length > 0 ? deckIdx % reviewCards.length : 0;
  const activeCard = reviewCards[safeIdx] ?? null;

  const totalItems = reviewCards.length + reviewExercises.length + weakQuizzes.length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          Révision ciblée · Répétition espacée
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">À revoir & Mes erreurs</h1>
        <p className="mt-1.5 text-sm text-ink-secondary">
          Retrouve ici toutes les flashcards marquées <strong>À revoir</strong>, les exercices non
          maîtrisés et les quiz sous 14/20 à travers toutes les matières.
        </p>

        {/* Subject filter pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setSubjectFilter('all');
              setDeckIdx(0);
              setFlipped(false);
            }}
            className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
              subjectFilter === 'all'
                ? 'border-ink bg-ink text-canvas'
                : 'border-border bg-subtle/60 text-ink-secondary hover:text-ink'
            }`}
          >
            Toutes les matières
          </button>
          {SUBJECT_ORDER.map((sid) => {
            const meta = SUBJECTS[sid];
            const active = subjectFilter === sid;
            return (
              <button
                key={sid}
                type="button"
                onClick={() => {
                  setSubjectFilter(sid);
                  setDeckIdx(0);
                  setFlipped(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-border bg-subtle/60 text-ink-secondary hover:text-ink'
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${meta.colors.dotClass}`} />
                <span>{meta.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {!hydrated ? (
        <div className="mt-8 rounded-2xl border border-border bg-surface p-8 text-center text-sm text-ink-muted">
          Chargement de ta progression…
        </div>
      ) : totalItems === 0 ? (
        <div className="mt-8 rounded-2xl border border-border bg-surface p-8 text-center">
          <Sparkles className="mx-auto h-8 w-8 text-emerald-600 dark:text-emerald-400" />
          <h2 className="mt-3 text-base font-semibold text-ink">
            Rien à revoir pour le moment !
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-ink-secondary">
            Dès que tu marques une flashcard « À revoir », qu’un quiz passe sous 14/20 ou qu’un
            exercice est noté « À revoir / Pas encore », il apparaîtra automatiquement ici.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <Link
              href="/"
              className="rounded-xl bg-ink px-4 py-2 text-xs font-medium text-canvas hover:opacity-90"
            >
              Parcourir les cours
            </Link>
            <Link
              href="/controle/"
              className="rounded-xl border border-border bg-subtle px-4 py-2 text-xs font-medium text-ink hover:bg-border-subtle"
            >
              Lancer un Contrôle Blanc
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {/* 1. Interactive Spaced-Repetition Flashcards Deck */}
          {reviewCards.length > 0 && activeCard && (
            <section className="rounded-2xl border border-border bg-surface p-6 shadow-xs">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  <h2 className="text-base font-semibold text-ink">
                    Session Flashcards à revoir ({reviewCards.length})
                  </h2>
                </div>
                <span className="text-xs font-medium text-ink-muted">
                  Carte {safeIdx + 1} / {reviewCards.length} ·{' '}
                  {SUBJECTS[activeCard.subject].shortLabel} — {activeCard.chapterTitle}
                </span>
              </div>

              <div
                role="button"
                tabIndex={0}
                onClick={() => setFlipped((f) => !f)}
                onKeyDown={(e) => {
                  if (e.key === ' ' || e.key === 'Enter') {
                    e.preventDefault();
                    setFlipped((f) => !f);
                  }
                }}
                className="cursor-pointer rounded-2xl border border-border bg-subtle/40 p-6 transition-colors hover:bg-subtle/70 sm:p-8"
              >
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  {flipped ? 'Réponse' : `Question · ${activeCard.notion}`}
                </p>
                <div className="min-h-[90px] text-base leading-relaxed text-ink">
                  <MathText text={flipped ? activeCard.back : activeCard.front} as="div" />
                </div>
                <p className="mt-4 text-xs text-ink-muted">
                  {flipped
                    ? 'Évalue ta réponse ci-dessous'
                    : 'Clique sur la carte (ou Espace) pour afficher la réponse'}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFlipped(false);
                    setDeckIdx((prev) => prev + 1);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs font-medium text-amber-800 hover:bg-amber-500/20 dark:text-amber-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Garder à revoir (suivante)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFlashcardStatus(
                      activeCard.subject,
                      activeCard.chapterSlug,
                      activeCard.id,
                      'mastered'
                    );
                    setFlipped(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-medium text-white hover:opacity-90"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Maîtrisé ! Retirer de la liste</span>
                </button>
              </div>
            </section>
          )}

          {/* 2. Exercises to rework */}
          {reviewExercises.length > 0 && (
            <section className="rounded-2xl border border-border bg-surface p-6 shadow-xs">
              <div className="mb-4 flex items-center gap-2">
                <ClipboardList className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                <h2 className="text-base font-semibold text-ink">
                  Exercices à retravailler ({reviewExercises.length})
                </h2>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {reviewExercises.map((ex) => {
                  const meta = SUBJECTS[ex.subject];
                  return (
                    <Link
                      key={`${ex.subject}/${ex.chapterSlug}/${ex.id}`}
                      href={`/matiere/${ex.subject}/${ex.chapterSlug}/?tab=exercices`}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border bg-subtle/40 p-3.5 transition-colors hover:border-ink-muted hover:bg-subtle"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[11px] font-medium text-ink-muted">
                          <span className={`h-2 w-2 rounded-full ${meta.colors.dotClass}`} />
                          <span>
                            {meta.shortLabel} · {ex.chapterTitle}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-xs font-semibold text-ink">{ex.title}</p>
                        <span
                          className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            ex.rating === 'not_yet'
                              ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                              : 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                          }`}
                        >
                          {ex.rating === 'not_yet' ? 'Pas encore' : 'À revoir'}
                        </span>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted" />
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {/* 3. Quizzes below 14/20 */}
          {weakQuizzes.length > 0 && (
            <section className="rounded-2xl border border-border bg-surface p-6 shadow-xs">
              <div className="mb-4 flex items-center gap-2">
                <RotateCcw className="h-4 w-4 text-accent-math" />
                <h2 className="text-base font-semibold text-ink">
                  Quiz à consolider (&lt; 14/20) — {weakQuizzes.length}
                </h2>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {weakQuizzes.map((q) => {
                  const meta = SUBJECTS[q.subject];
                  return (
                    <Link
                      key={`${q.subject}/${q.chapterSlug}`}
                      href={`/matiere/${q.subject}/${q.chapterSlug}/?tab=quiz`}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border bg-subtle/40 p-3.5 transition-colors hover:border-ink-muted hover:bg-subtle"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[11px] font-medium text-ink-muted">
                          <span className={`h-2 w-2 rounded-full ${meta.colors.dotClass}`} />
                          <span>{meta.shortLabel}</span>
                        </div>
                        <p className="mt-1 truncate text-xs font-semibold text-ink">
                          {q.chapterTitle}
                        </p>
                        <p className="mt-0.5 text-[11px] text-ink-muted">
                          Meilleur score : <strong>{q.bestScore}/20</strong> ({q.attempts} essai
                          {q.attempts > 1 ? 's' : ''})
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted" />
                    </Link>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
