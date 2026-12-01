'use client';

import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  Lightbulb,
  Sparkles,
  XCircle,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';

import { MathFieldInput } from '@/components/exercises/MathFieldInput';
import { useStorage } from '@/components/providers/StorageProvider';
import { MathText } from '@/components/ui/MathText';
import { checkMathAnswer, type MathEvalResult } from '@/lib/math-eval';
import { chapterKey } from '@/lib/storage';
import type {
  Difficulty,
  Exercise,
  ExerciseQuestionPart,
  ExercicesFile,
  SubjectId,
} from '@/types/content';
import type { SelfEvalRating } from '@/types/storage';

interface ExercicesTabProps {
  subject: SubjectId;
  chapterSlug: string;
  exercices: ExercicesFile;
}

const DIFFICULTY_META: Record<Difficulty, { label: string; cls: string }> = {
  facile: {
    label: 'Facile',
    cls: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  },
  moyen: {
    label: 'Moyen',
    cls: 'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300',
  },
  bac: {
    label: 'Niveau Bac',
    cls: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
  },
};

const RATING_LABELS: Record<SelfEvalRating, { label: string; cls: string }> = {
  mastered: {
    label: 'Maîtrisé',
    cls: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  },
  review: {
    label: 'À revoir',
    cls: 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300',
  },
  not_yet: {
    label: 'Pas encore',
    cls: 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300',
  },
};

function ExercisePartCard({
  exercise,
  part,
  subject,
  chapterSlug,
  onPartCompleted,
}: {
  exercise: Exercise;
  part: ExerciseQuestionPart;
  subject: SubjectId;
  chapterSlug: string;
  onPartCompleted: (partId: string) => void;
}) {
  const [latexInput, setLatexInput] = useState('');
  const [evalResult, setEvalResult] = useState<MathEvalResult | null>(null);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [hintsShown, setHintsShown] = useState(0);
  const [solutionOpen, setSolutionOpen] = useState(false);

  const defaultPreset =
    part.keyboardPreset ?? (subject === 'physique-chimie' ? 'physique' : 'maths');

  const handleCheckMath = () => {
    if (!latexInput.trim()) return;
    const res = checkMathAnswer(latexInput, {
      mode: part.evalMode ?? 'numeric',
      expectedLatex: part.expectedLatex,
      expectedNumeric: part.expectedNumeric,
      acceptedVariants: part.acceptedVariants,
      tolerance: part.tolerance,
      strictExact: part.strictExact,
      symbolicVariables: part.symbolicVariables,
      requireSigFigs: part.requireSigFigs,
    });
    setEvalResult(res);
    if (res.isCorrect) {
      onPartCompleted(part.id);
    }
  };

  const handleSelectMcq = (idx: number) => {
    if (selectedChoice !== null) return;
    setSelectedChoice(idx);
    if (idx === part.correctIndex) {
      onPartCompleted(part.id);
    }
  };

  return (
    <div
      id={`${exercise.id}-${part.id}`}
      className="rounded-xl border border-border bg-canvas/50 p-4 sm:p-5"
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
          {part.label}
        </span>
        {part.unit && (
          <span className="rounded-md border border-border-subtle bg-subtle px-2 py-0.5 text-[11px] font-medium text-ink-secondary">
            Unité attendue : {part.unit}
          </span>
        )}
      </div>

      <div className="text-sm leading-relaxed text-ink">
        <MathText text={part.prompt} as="div" />
      </div>

      {/* Input area by mode */}
      {(part.inputMode === 'mathlive' || part.inputMode === 'numeric') && (
        <div className="mt-4 space-y-2.5">
          <MathFieldInput
            value={latexInput}
            onChange={setLatexInput}
            onSubmit={handleCheckMath}
            preset={defaultPreset}
            ariaLabel={`Réponse pour ${part.label}`}
          />
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCheckMath}
              disabled={!latexInput.trim()}
              className="rounded-xl bg-ink px-4 py-2 text-xs font-medium text-canvas transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Vérifier ma réponse
            </button>
            {part.unit && (
              <span className="text-xs text-ink-muted">
                Saisir uniquement la valeur numérique (en {part.unit}).
              </span>
            )}
          </div>

          {evalResult && (
            <div
              className={`mt-2 flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
                evalResult.isCorrect
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
                  : 'border-rose-500/40 bg-rose-500/10 text-rose-800 dark:text-rose-200'
              }`}
            >
              {evalResult.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <div>
                <p className="font-medium">{evalResult.feedback}</p>
                {evalResult.isCorrect && (
                  <p className="mt-1 opacity-90">
                    Réponse attendue : <MathText text={part.expectedDisplay} />
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {part.inputMode === 'mcq' && part.choices && (
        <div className="mt-4 grid gap-2">
          {part.choices.map((choice, idx) => {
            const isSelected = selectedChoice === idx;
            const isCorrect = idx === part.correctIndex;
            let cls =
              'border-border bg-surface text-ink hover:border-ink-muted hover:bg-subtle/60';
            if (selectedChoice !== null) {
              if (isCorrect) {
                cls = 'border-emerald-500 bg-emerald-500/10 text-ink ring-1 ring-emerald-500/30';
              } else if (isSelected && !isCorrect) {
                cls = 'border-rose-500 bg-rose-500/10 text-ink';
              } else {
                cls = 'border-border-subtle bg-subtle/40 text-ink-muted opacity-70';
              }
            }
            return (
              <button
                key={idx}
                type="button"
                disabled={selectedChoice !== null}
                onClick={() => handleSelectMcq(idx)}
                className={`flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-all ${cls}`}
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-current/25 text-xs font-semibold">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="min-w-0 flex-1">
                  <MathText text={choice} />
                </span>
              </button>
            );
          })}
        </div>
      )}

      {part.inputMode === 'self-eval' && (
        <div className="mt-3 rounded-lg border border-dashed border-border bg-subtle/50 px-3.5 py-2.5 text-xs text-ink-secondary">
          Question de rédaction / démonstration : travaille au brouillon, utilise les indices si
          besoin, puis compare avec le corrigé étape par étape ci-dessous.
        </div>
      )}

      {/* Progressive hints + Solution toggle */}
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border-subtle pt-3">
        {part.hints.length > 0 && hintsShown < part.hints.length && (
          <button
            type="button"
            onClick={() => setHintsShown((h) => Math.min(part.hints.length, h + 1))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:bg-subtle hover:text-ink"
          >
            <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
            <span>
              Indice {hintsShown + 1}/{part.hints.length}
            </span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setSolutionOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:bg-subtle hover:text-ink"
        >
          {solutionOpen ? (
            <>
              <ChevronUp className="h-3.5 w-3.5" />
              <span>Masquer le corrigé</span>
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5" />
              <span>Afficher le corrigé ({part.solutionSteps.length} étapes)</span>
            </>
          )}
        </button>
      </div>

      {/* Revealed hints */}
      {hintsShown > 0 && (
        <div className="mt-3 space-y-2">
          {part.hints.slice(0, hintsShown).map((hint, i) => (
            <div
              key={i}
              className="rounded-lg border border-amber-500/30 bg-amber-500/5 px-3.5 py-2 text-xs text-ink-secondary"
            >
              <strong className="font-semibold text-ink">Indice {i + 1} : </strong>
              <MathText text={hint} />
            </div>
          ))}
        </div>
      )}

      {/* Step-by-step solution */}
      {solutionOpen && (
        <div className="mt-3 space-y-2.5 rounded-xl border border-border bg-surface p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Corrigé détaillé
          </p>
          <ol className="space-y-2.5">
            {part.solutionSteps.map((step, i) => (
              <li key={i} className="text-xs leading-relaxed text-ink-secondary">
                <p className="font-semibold text-ink">
                  Étape {i + 1} — {step.title}
                </p>
                <div className="mt-0.5">
                  <MathText text={step.content} as="div" />
                </div>
              </li>
            ))}
          </ol>
          <div className="rounded-lg border border-border-subtle bg-subtle/60 px-3 py-2 text-xs text-ink">
            <strong>Résultat attendu : </strong>
            <MathText text={part.expectedDisplay} />
          </div>
        </div>
      )}
    </div>
  );
}

export function ExercicesTab({ subject, chapterSlug, exercices }: ExercicesTabProps) {
  const { state, setExerciseEval } = useStorage();
  const key = chapterKey(subject, chapterSlug);
  const progressMap = state.chapters[key]?.exercises ?? {};

  const [difficultyFilter, setDifficultyFilter] = useState<'all' | Difficulty | 'annales'>('all');
  const [selectedId, setSelectedId] = useState<string>(exercices.exercices[0]?.id ?? '');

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
                    <span className="font-mono text-ink-muted">Ex. {idx + 1}</span>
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

          {/* Active exercise detail */}
          {activeExercise && (
            <div className="min-w-0 space-y-5 rounded-2xl border border-border bg-surface p-5 shadow-xs sm:p-7">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-medium ${DIFFICULTY_META[activeExercise.difficulty].cls}`}
                  >
                    {DIFFICULTY_META[activeExercise.difficulty].label}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-subtle px-2.5 py-0.5 text-ink-secondary">
                    <Clock className="h-3 w-3" />
                    {activeExercise.estimatedMinutes} min
                  </span>
                  {activeExercise.isAnnale && activeExercise.annale ? (
                    <a
                      href={activeExercise.annale.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 font-medium text-indigo-700 transition-colors hover:bg-indigo-500/20 dark:text-indigo-300"
                    >
                      <Award className="h-3 w-3" />
                      <span>
                        {activeExercise.annale.session} ({activeExercise.annale.annee})
                      </span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="rounded-full border border-border-subtle bg-subtle px-2.5 py-0.5 text-ink-muted">
                      Type Bac (original)
                    </span>
                  )}
                </div>

                <h2 className="mt-3 text-lg font-semibold tracking-tight text-ink">
                  {activeExercise.title}
                </h2>

                {/* Réflexe clé */}
                <div className="mt-4 rounded-xl border border-accent-math/25 bg-accent-math/5 p-3.5 text-xs leading-relaxed text-ink-secondary">
                  <p className="mb-1 flex items-center gap-1.5 font-semibold text-ink">
                    <Sparkles className="h-3.5 w-3.5 text-accent-math" />
                    <span>Réflexe à avoir face à ce sujet</span>
                  </p>
                  <MathText text={activeExercise.reflexeCle} as="div" />
                </div>

                {/* Context */}
                <div className="mt-4 rounded-xl border border-border-subtle bg-subtle/40 p-4 text-sm leading-relaxed text-ink">
                  <MathText text={activeExercise.context} as="div" />
                </div>
              </div>

              {/* Parts */}
              <div className="space-y-4">
                {activeExercise.parts.map((part) => (
                  <ExercisePartCard
                    key={`${activeExercise.id}-${part.id}`}
                    exercise={activeExercise}
                    part={part}
                    subject={subject}
                    chapterSlug={chapterSlug}
                    onPartCompleted={(partId) =>
                      setExerciseEval(
                        subject,
                        chapterSlug,
                        activeExercise.id,
                        currentProgress?.rating ?? 'review',
                        partId
                      )
                    }
                  />
                ))}
              </div>

              {/* Self-evaluation bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
                <p className="text-xs font-medium text-ink-secondary">
                  Comment te sens-tu sur cet exercice ?
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {(['not_yet', 'review', 'mastered'] as const).map((rating) => {
                    const active = currentProgress?.rating === rating;
                    return (
                      <button
                        key={rating}
                        type="button"
                        onClick={() =>
                          setExerciseEval(subject, chapterSlug, activeExercise.id, rating)
                        }
                        className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                          active
                            ? `${RATING_LABELS[rating].cls} ring-1 ring-current/40`
                            : 'border-border bg-surface text-ink-secondary hover:bg-subtle hover:text-ink'
                        }`}
                      >
                        {RATING_LABELS[rating].label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
