'use client';

import {
  Award,
  BookOpen,
  Calendar,
  Clock,
  ExternalLink,
  FileText,
  MapPin,
  Search,
} from 'lucide-react';
import Link from 'next/link';
import React, { useMemo, useState } from 'react';

import {
  ExerciseRunner,
  type PartSelfStatus,
} from '@/components/exercises/ExerciseRunner';
import { useStorage } from '@/components/providers/StorageProvider';
import type { ControleExercisePool } from '@/lib/content';
import { chapterKey } from '@/lib/storage';
import { SUBJECT_ORDER, SUBJECTS } from '@/lib/subjects';
import type { Difficulty, Exercise, SubjectId } from '@/types/content';

interface CatalogExerciseItem {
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

  const allItems = useMemo<CatalogExerciseItem[]>(() => {
    const items: CatalogExerciseItem[] = [];
    for (const p of pools) {
      for (const ex of p.exercices) {
        items.push({
          subject: p.subject,
          chapterSlug: p.chapterSlug,
          chapterTitle: p.chapterTitle,
          formulasHtml: p.formulasHtml,
          exercise: ex,
        });
      }
    }
    items.sort((a, b) => {
      const annDiff = Number(Boolean(b.exercise.isAnnale)) - Number(Boolean(a.exercise.isAnnale));
      if (annDiff !== 0) return annDiff;
      const yrDiff = (b.exercise.annale?.annee ?? 0) - (a.exercise.annale?.annee ?? 0);
      if (yrDiff !== 0) return yrDiff;
      return b.exercise.parts.length - a.exercise.parts.length;
    });
    return items;
  }, [pools]);

  const annalesCount = useMemo(
    () => allItems.filter((i) => i.exercise.isAnnale && i.exercise.annale).length,
    [allItems]
  );

  const [scopeFilter, setScopeFilter] = useState<'all' | 'annales'>('all');
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | Difficulty>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(allItems[0]?.exercise.id ?? '');
  const [partStatusesByEx, setPartStatusesByEx] = useState<
    Record<string, Record<string, PartSelfStatus>>
  >({});

  const chapterOptions = useMemo(() => {
    const map = new Map<string, { number: number; label: string }>();
    for (const p of pools) {
      if (subjectFilter !== 'all' && p.subject !== subjectFilter) continue;
      map.set(`${p.subject}/${p.chapterSlug}`, {
        number: p.chapterNumber,
        label: `${SUBJECTS[p.subject].shortLabel} · Ch. ${p.chapterNumber} — ${p.chapterTitle}`,
      });
    }
    return Array.from(map.entries())
      .sort((a, b) => a[1].number - b[1].number)
      .map(([k, v]) => [k, v.label] as [string, string]);
  }, [pools, subjectFilter]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => {
      if (scopeFilter === 'annales' && !(item.exercise.isAnnale && item.exercise.annale)) {
        return false;
      }
      if (subjectFilter !== 'all' && item.subject !== subjectFilter) return false;
      if (chapterFilter !== 'all' && `${item.subject}/${item.chapterSlug}` !== chapterFilter) {
        return false;
      }
      if (difficultyFilter !== 'all' && item.exercise.difficulty !== difficultyFilter) return false;
      if (q) {
        const hay = `${item.exercise.title} ${item.exercise.notion} ${item.chapterTitle} ${item.exercise.annale?.titre ?? ''} ${item.exercise.annale?.session ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allItems, scopeFilter, subjectFilter, chapterFilter, difficultyFilter, query]);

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
              Banque complète · Exercices, TP & Archives APMEP / Labolycée
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-ink">
              Exercices & Annales du Baccalauréat
            </h1>
            <p className="mt-1.5 text-sm text-ink-secondary">
              Accède en un clic à tous les exercices du site et aux sujets officiels d’annales,
              filtrables par matière, chapitre, difficulté ou thème (ex. « plan incliné », « radar »,
              « Galileo », « Spinoza »).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-secondary">
            <span className="rounded-xl border border-border bg-subtle px-3 py-2 font-mono font-semibold text-ink">
              {allItems.length} exercices · {annalesCount} annales
            </span>
          </div>
        </div>

        {/* Scope toggle + Search */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-xl border border-border bg-subtle p-1 text-xs">
            <button
              type="button"
              onClick={() => setScopeFilter('all')}
              className={`rounded-lg px-3 py-1.5 font-medium transition-colors ${
                scopeFilter === 'all' ? 'bg-surface text-ink shadow-2xs' : 'text-ink-muted hover:text-ink'
              }`}
            >
              Tout ({allItems.length})
            </button>
            <button
              type="button"
              onClick={() => setScopeFilter('annales')}
              className={`rounded-lg px-3 py-1.5 font-medium transition-colors ${
                scopeFilter === 'annales' ? 'bg-surface text-ink shadow-2xs' : 'text-ink-muted hover:text-ink'
              }`}
            >
              Annales officielles ({annalesCount})
            </button>
          </div>

          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-ink-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filtrer par thème : plan incliné, radar, Galileo, titrage…"
              className="w-full rounded-xl border border-border bg-canvas py-2 pl-8 pr-3 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
          </div>
        </div>

        {/* Subject filter */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setSubjectFilter('all');
              setChapterFilter('all');
            }}
            className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
              subjectFilter === 'all'
                ? 'border-ink bg-ink text-canvas'
                : 'border-border bg-surface text-ink-secondary hover:bg-subtle hover:text-ink'
            }`}
          >
            Toutes matières
          </button>
          {SUBJECT_ORDER.map((sid) => {
            const meta = SUBJECTS[sid];
            const count = allItems.filter((i) => i.subject === sid).length;
            if (count === 0) return null;
            return (
              <button
                key={sid}
                type="button"
                onClick={() => {
                  setSubjectFilter(sid);
                  setChapterFilter('all');
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                  subjectFilter === sid
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-border bg-surface text-ink-secondary hover:bg-subtle hover:text-ink'
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${meta.colors.dotClass}`} />
                <span>
                  {meta.shortLabel} ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Chapter + Difficulty row */}
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <select
            value={chapterFilter}
            onChange={(e) => setChapterFilter(e.target.value)}
            aria-label="Filtrer par chapitre"
            className="max-w-full rounded-xl border border-border bg-canvas px-3 py-1.5 text-xs text-ink focus:border-ink focus:outline-none"
          >
            <option value="all">Tous les chapitres ({chapterOptions.length})</option>
            {chapterOptions.map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>

          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value as 'all' | Difficulty)}
            aria-label="Filtrer par difficulté"
            className="rounded-xl border border-border bg-canvas px-3 py-1.5 text-xs text-ink focus:border-ink focus:outline-none"
          >
            <option value="all">Toutes difficultés</option>
            <option value="facile">Facile</option>
            <option value="moyen">Moyen</option>
            <option value="bac">Niveau Bac</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center text-sm text-ink-muted">
          Aucun exercice trouvé pour ces filtres.
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          {/* Left column: Exercises list */}
          <div className="max-h-[75vh] space-y-2.5 overflow-y-auto pr-1">
            {filtered.map((item) => {
              const ex = item.exercise;
              const annale = ex.annale;
              const meta = SUBJECTS[item.subject];
              const isSelected = activeItem?.exercise.id === ex.id;

              return (
                <button
                  key={`${item.subject}-${item.chapterSlug}-${ex.id}`}
                  type="button"
                  onClick={() => setSelectedId(ex.id)}
                  className={`w-full rounded-2xl border border-l-2 p-3.5 text-left transition-all ${meta.colors.accentBorderClass} ${
                    isSelected
                      ? 'border-ink bg-surface shadow-xs'
                      : 'border-border bg-surface/70 hover:bg-subtle/60'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
                    <span className={`rounded-full border px-2 py-0.5 font-medium ${meta.colors.badgeClass}`}>
                      {meta.shortLabel}
                    </span>
                    {ex.isAnnale && annale ? (
                      <span className="inline-flex items-center gap-1 font-mono text-indigo-700 dark:text-indigo-300">
                        <Calendar className="h-3 w-3" />
                        Bac {annale.annee}
                      </span>
                    ) : (
                      <span className="rounded-md bg-subtle px-1.5 py-0.5 text-[10px] text-ink-muted">
                        {ex.difficulty === 'bac' ? 'Niveau Bac' : ex.difficulty === 'moyen' ? 'Moyen' : 'Facile'}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-xs font-semibold leading-snug text-ink">
                    {annale?.titre ?? ex.title}
                  </p>

                  <p className="mt-1 truncate text-[11px] text-ink-secondary">
                    {item.chapterTitle}
                  </p>

                  {annale?.session && (
                    <p className="mt-0.5 flex items-center gap-1 text-[10px] text-ink-muted">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span className="truncate">{annale.session}</span>
                    </p>
                  )}

                  <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-ink-muted">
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

          {/* Right column: Active exercise full runner */}
          {activeItem && (
            <div className="min-w-0 space-y-4">
              {/* Chapter & optional Official Source Banner */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-subtle/50 px-5 py-3.5">
                <div className="space-y-1">
                  {activeItem.exercise.isAnnale && activeItem.exercise.annale ? (
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 font-semibold text-indigo-700 dark:text-indigo-300">
                        <Award className="h-3.5 w-3.5" />
                        Sujet officiel du Bac ({activeItem.exercise.annale.annee})
                      </span>
                      <span className="text-ink-muted">·</span>
                      <span className="font-medium text-ink">
                        {activeItem.exercise.annale.session}
                      </span>
                    </div>
                  ) : (
                    <p className="text-xs font-semibold text-ink">
                      {SUBJECTS[activeItem.subject].label} · {activeItem.exercise.notion}
                    </p>
                  )}
                  <p className="text-xs text-ink-secondary">
                    Chapitre lié :{' '}
                    <Link
                      href={`/matiere/${activeItem.subject}/${activeItem.chapterSlug}/`}
                      className="inline-flex items-center gap-1 font-medium text-ink underline decoration-border underline-offset-4 hover:decoration-ink"
                    >
                      <BookOpen className="h-3 w-3" />
                      <span>{activeItem.chapterTitle}</span>
                    </Link>
                  </p>
                </div>

                {activeItem.exercise.isAnnale && activeItem.exercise.annale && (
                  <a
                    href={activeItem.exercise.annale.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-3.5 py-2 text-xs font-medium text-canvas transition-opacity hover:opacity-90"
                  >
                    <span>Sujet officiel</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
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
