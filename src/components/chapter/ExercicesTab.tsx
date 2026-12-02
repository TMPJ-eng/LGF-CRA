'use client';

import React, { useMemo, useState } from 'react';

import {
  DIFFICULTY_META,
  ExerciseRunner,
  type PartSelfStatus,
  RATING_LABELS,
} from '@/components/exercises/ExerciseRunner';
import { useStorage } from '@/components/providers/StorageProvider';
import { chapterKey } from '@/lib/storage';
import type { Difficulty, ExercicesFile, SubjectId } from '@/types/content';

interface ExercicesTabProps {
  subject: SubjectId;
  chapterSlug: string;
  exercices: ExercicesFile;
  formulasHtml?: string;
}

export function ExercicesTab({
  subject,
  chapterSlug,
  exercices,
  formulasHtml,
}: ExercicesTabProps) {
  const { state, setExerciseEval } = useStorage();
  const key = chapterKey(subject, chapterSlug);
  const progressMap = state.chapters[key]?.exercises ?? {};

  const [difficultyFilter, setDifficultyFilter] = useState<'all' | Difficulty | 'annales'>('all');
  const [selectedId, setSelectedId] = useState<string>(exercices.exercices[0]?.id ?? '');
  const [partStatusesByEx, setPartStatusesByEx] = useState<
    Record<string, Record<string, PartSelfStatus>>
  >({});

  const filtered = useMemo(() => {
    if (difficultyFilter === 'all') return exercices.exercices;
    if (difficultyFilter === 'annales') return exercices.exercices.filter((e) => e.isAnnale);
    return exercices.exercices.filter((e) => e.difficulty === difficultyFilter);
  }, [exercices.exercices, difficultyFilter]);

  const activeExercise =
    filtered.find((e) => e.id === selectedId) ?? filtered[0] ?? exercices.exercices[0];

  if (exercices.exercices.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-sm text-ink-muted">
        Aucun exercice disponible pour ce chapitre.
      </div>
    );
  }

  const currentProgress = activeExercise ? progressMap[activeExercise.id] : undefined;

  return (
    <div className="space-y-5">
      {/* Filter strip */}
      <div className="flex flex-wrap items-center gap-1.5">
        {(
          [
            ['all', `Tous (${exercices.exercices.length})`],
            ['facile', 'Facile'],
            ['moyen', 'Moyen'],
            ['bac', 'Niveau Bac'],
            [
              'annales',
              `Annales officielles (${exercices.exercices.filter((e) => e.isAnnale).length})`,
            ],
          ] as const
        ).map(([val, label]) => (
          <button
            key={val}
            type="button"
            onClick={() => setDifficultyFilter(val)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              difficultyFilter === val
                ? 'border-ink bg-ink text-canvas'
                : 'border-border bg-surface text-ink-secondary hover:bg-subtle hover:text-ink'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-sm text-ink-muted">
          Aucun exercice ne correspond à ce filtre.
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* Exercise list */}
          <div className="space-y-2">
            {filtered.map((ex, idx) => {
              const prog = progressMap[ex.id];
              const isSelected = activeExercise?.id === ex.id;
              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setSelectedId(ex.id)}
                  className={`w-full rounded-xl border p-3.5 text-left transition-all ${
                    isSelected
                      ? 'border-ink bg-surface shadow-xs'
                      : 'border-border bg-surface/60 hover:bg-subtle/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-mono text-ink-muted">
                      Ex. {idx + 1} · {ex.parts.length} q.
                    </span>
                    <div className="flex items-center gap-1">
                      {ex.isAnnale && (
                        <span className="rounded bg-indigo-500/15 px-1.5 py-0.5 font-semibold text-indigo-700 dark:text-indigo-300">
                          Annale
                        </span>
                      )}
                      <span
                        className={`rounded border px-1.5 py-0.5 font-medium ${DIFFICULTY_META[ex.difficulty].cls}`}
                      >
                        {DIFFICULTY_META[ex.difficulty].label}
                      </span>
                    </div>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-xs font-medium text-ink">{ex.title}</p>
                  {prog?.rating && (
                    <p className="mt-1.5 text-[11px] text-ink-muted">
                      Auto-éval :{' '}
                      <strong className="text-ink">{RATING_LABELS[prog.rating].label}</strong>
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {activeExercise && (
            <ExerciseRunner
              exercise={activeExercise}
              subject={subject}
              formulasHtml={formulasHtml}
              currentRating={currentProgress?.rating}
              partStatuses={partStatusesByEx[activeExercise.id] ?? {}}
              onPartStatusChange={(partId, st) =>
                setPartStatusesByEx((prev) => ({
                  ...prev,
                  [activeExercise.id]: {
                    ...(prev[activeExercise.id] ?? {}),
                    [partId]: st,
                  },
                }))
              }
              onPartCompleted={(partId) =>
                setExerciseEval(
                  subject,
                  chapterSlug,
                  activeExercise.id,
                  currentProgress?.rating ?? 'review',
                  partId
                )
              }
              onRateExercise={(rating) =>
                setExerciseEval(subject, chapterSlug, activeExercise.id, rating)
              }
            />
          )}
        </div>
      )}
    </div>
  );
}
