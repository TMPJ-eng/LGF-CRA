'use client';

import { Award, Calendar, Clock, ExternalLink, FileText, MapPin } from 'lucide-react';
import Link from 'next/link';
import React, { useMemo, useState } from 'react';

import {
  ExerciseRunner,
  type PartSelfStatus,
} from '@/components/exercises/ExerciseRunner';
import { useStorage } from '@/components/providers/StorageProvider';
import type { ControleExercisePool } from '@/lib/content';
import { chapterKey } from '@/lib/storage';
import { SUBJECTS } from '@/lib/subjects';
import type { Exercise, SubjectId } from '@/types/content';

interface AnnaleItem {
  subject: SubjectId;
  chapterSlug: string;
  chapterTitle: string;
  formulasHtml: string;
  exercise: Exercise;
}

interface AnnalesClientProps {
  pools: ControleExercisePool[];
}

export function AnnalesClient({ pools }: AnnalesClientProps) {
  const { state, setExerciseEval } = useStorage();

  const allAnnales = useMemo<AnnaleItem[]>(() => {
    const items: AnnaleItem[] = [];
    for (const p of pools) {
      for (const ex of p.exercices) {
        if (ex.isAnnale && ex.annale) {
          items.push({
            subject: p.subject,
            chapterSlug: p.chapterSlug,
            chapterTitle: p.chapterTitle,
            formulasHtml: p.formulasHtml,
            exercise: ex,
          });
        }
      }
    }
    // Sort: newest year first, then most questions first
    items.sort((a, b) => {
      const yrDiff = (b.exercise.annale?.annee ?? 0) - (a.exercise.annale?.annee ?? 0);
      if (yrDiff !== 0) return yrDiff;
      return b.exercise.parts.length - a.exercise.parts.length;
    });
    return items;
  }, [pools]);

  const [subjectFilter, setSubjectFilter] = useState<'all' | 'mathematiques' | 'physique-chimie'>(
    'all'
  );
  const [selectedId, setSelectedId] = useState<string>(allAnnales[0]?.exercise.id ?? '');
  const [partStatusesByEx, setPartStatusesByEx] = useState<
    Record<string, Record<string, PartSelfStatus>>
  >({});

  const filtered = useMemo(() => {
    if (subjectFilter === 'all') return allAnnales;
    return allAnnales.filter((a) => a.subject === subjectFilter);
  }, [allAnnales, subjectFilter]);

  const activeItem =
    filtered.find((item) => item.exercise.id === selectedId) ?? filtered[0] ?? null;

  const activeKey = activeItem ? chapterKey(activeItem.subject, activeItem.chapterSlug) : '';
  const activeRating = activeItem
    ? state.chapters[activeKey]?.exercises?.[activeItem.exercise.id]?.rating
    : undefined;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6 rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Archives officielles · APMEP & Labolycée
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-ink">
              Annales officielles du Baccalauréat
            </h1>
            <p className="mt-1.5 text-sm text-ink-secondary">
              Travaille sur de vrais sujets d’examen complets avec date, session, lien direct vers
              l’archive officielle, bouton « Trou de formule ? » et correction étape par étape.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-ink-secondary">
            <span className="rounded-xl border border-border bg-subtle px-3 py-2 font-mono font-semibold text-ink">
              {allAnnales.length} annales vérifiées
            </span>
          </div>
        </div>

        {/* Subject filter */}
        <div className="mt-5 flex flex-wrap gap-2">
          {(
            [
              ['all', `Toutes les matières (${allAnnales.length})`],
              [
                'mathematiques',
                `Mathématiques (${allAnnales.filter((a) => a.subject === 'mathematiques').length})`,
              ],
              [
                'physique-chimie',
                `Physique-Chimie (${allAnnales.filter((a) => a.subject === 'physique-chimie').length})`,
              ],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setSubjectFilter(val)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors ${
                subjectFilter === val
                  ? 'border-ink bg-ink text-canvas'
                  : 'border-border bg-surface text-ink-secondary hover:bg-subtle hover:text-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center text-sm text-ink-muted">
          Aucune annale disponible pour ce filtre.
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[310px_minmax(0,1fr)]">
          {/* Left column: Annales list */}
          <div className="space-y-2.5">
            {filtered.map((item) => {
              const ex = item.exercise;
              const annale = ex.annale!;
              const meta = SUBJECTS[item.subject];
              const isSelected = activeItem?.exercise.id === ex.id;

              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setSelectedId(ex.id)}
                  className={`w-full rounded-2xl border border-l-2 p-4 text-left transition-all ${meta.colors.accentBorderClass} ${
                    isSelected
                      ? 'border-ink bg-surface shadow-xs'
                      : 'border-border bg-surface/70 hover:bg-subtle/60'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
                    <span className={`rounded-full border px-2 py-0.5 font-medium ${meta.colors.badgeClass}`}>
                      {meta.shortLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-ink-muted">
                      <Calendar className="h-3 w-3" />
                      {annale.annee}
                    </span>
                  </div>

                  <p className="mt-2 text-sm font-semibold leading-snug text-ink">
                    {annale.titre}
                  </p>

                  <p className="mt-1 flex items-center gap-1 text-[11px] text-ink-secondary">
                    <MapPin className="h-3 w-3 shrink-0 text-ink-muted" />
                    <span className="truncate">{annale.session}</span>
                  </p>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] text-ink-muted">
                    <span className="inline-flex items-center gap-1">
                      <FileText className="h-3 w-3" />
                      {ex.parts.length} question{ex.parts.length > 1 ? 's' : ''}
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {ex.estimatedMinutes} min
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right column: Active Annale full runner */}
          {activeItem && activeItem.exercise.annale && (
            <div className="min-w-0 space-y-4">
              {/* Official Source Metadata Banner */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-500/30 bg-indigo-500/5 px-5 py-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 font-semibold text-indigo-700 dark:text-indigo-300">
                      <Award className="h-3.5 w-3.5" />
                      Sujet officiel du Bac ({activeItem.exercise.annale.annee})
                    </span>
                    <span className="text-ink-muted">·</span>
                    <span className="text-ink-secondary">{activeItem.exercise.annale.session}</span>
                  </div>
                  <p className="text-xs text-ink-muted">
                    Chapitre associé :{' '}
                    <Link
                      href={`/matiere/${activeItem.subject}/${activeItem.chapterSlug}/`}
                      className="font-medium text-ink underline hover:opacity-80"
                    >
                      {activeItem.chapterTitle}
                    </Link>{' '}
                    · Source : {activeItem.exercise.annale.sourceName}
                  </p>
                </div>

                <a
                  href={activeItem.exercise.annale.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-3.5 py-2 text-xs font-medium text-canvas transition-opacity hover:opacity-90"
                >
                  <span>Ouvrir le sujet original</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <ExerciseRunner
                exercise={activeItem.exercise}
                subject={activeItem.subject}
                formulasHtml={activeItem.formulasHtml}
                currentRating={activeRating}
                partStatuses={partStatusesByEx[activeItem.exercise.id] ?? {}}
                onPartStatusChange={(partId, st) =>
                  setPartStatusesByEx((prev) => ({
                    ...prev,
                    [activeItem.exercise.id]: {
                      ...(prev[activeItem.exercise.id] ?? {}),
                      [partId]: st,
                    },
                  }))
                }
                onPartCompleted={(partId) =>
                  setExerciseEval(
                    activeItem.subject,
                    activeItem.chapterSlug,
                    activeItem.exercise.id,
                    activeRating ?? 'review',
                    partId
                  )
                }
                onRateExercise={(rating) =>
                  setExerciseEval(
                    activeItem.subject,
                    activeItem.chapterSlug,
                    activeItem.exercise.id,
                    rating
                  )
                }
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
