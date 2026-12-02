'use client';

import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  Lightbulb,
  PenLine,
  Sparkles,
  XCircle,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';

import { ExerciseFigure } from '@/components/exercises/ExerciseFigure';
import { MathFieldInput } from '@/components/exercises/MathFieldInput';
import { MathText } from '@/components/ui/MathText';
import { checkMathAnswer, type MathEvalResult } from '@/lib/math-eval';
import type { Difficulty, Exercise, ExerciseQuestionPart, SubjectId } from '@/types/content';
import type { SelfEvalRating } from '@/types/storage';

export const DIFFICULTY_META: Record<Difficulty, { label: string; cls: string }> = {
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

export const RATING_LABELS: Record<SelfEvalRating, { label: string; cls: string }> = {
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

export type PartSelfStatus = 'ok' | 'partial' | 'wrong';

interface ExercisePartCardProps {
  exercise: Exercise;
  part: ExerciseQuestionPart;
  partIndex: number;
  subject: SubjectId;
  solutionOpen: boolean;
  onToggleSolution: () => void;
  isActiveStep?: boolean;
  onFocusStep?: () => void;
  partStatus?: PartSelfStatus;
  onPartStatusChange?: (partId: string, status: PartSelfStatus) => void;
  onPartCompleted?: (partId: string) => void;
}

function ExercisePartCard({
  exercise,
  part,
  partIndex,
  subject,
  solutionOpen,
  onToggleSolution,
  isActiveStep = false,
  onFocusStep,
  partStatus,
  onPartStatusChange,
  onPartCompleted,
}: ExercisePartCardProps) {
  const [latexInput, setLatexInput] = useState('');
  const [evalResult, setEvalResult] = useState<MathEvalResult | null>(null);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [hintsShown, setHintsShown] = useState(0);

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
      onPartCompleted?.(part.id);
      onPartStatusChange?.(part.id, 'ok');
    } else {
      onPartStatusChange?.(part.id, 'wrong');
    }
  };

  const handleSelectMcq = (idx: number) => {
    if (selectedChoice !== null) return;
    setSelectedChoice(idx);
    if (idx === part.correctIndex) {
      onPartCompleted?.(part.id);
      onPartStatusChange?.(part.id, 'ok');
    } else {
      onPartStatusChange?.(part.id, 'wrong');
    }
  };

  return (
    <div
      id={`${exercise.id}-${part.id}`}
      onClick={onFocusStep}
      className={`rounded-xl border p-4 transition-colors sm:p-5 ${
        isActiveStep
          ? 'border-accent-math/50 bg-canvas shadow-2xs'
          : 'border-border bg-canvas/50'
      }`}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-subtle font-mono text-[11px] font-semibold text-ink">
            {partIndex + 1}
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            <MathText text={part.label} />
          </span>
        </div>

        <div className="flex items-center gap-2">
          {part.unit && (
            <span className="rounded-md border border-border-subtle bg-subtle px-2 py-0.5 text-[11px] font-medium text-ink-secondary">
              Unité : {part.unit}
            </span>
          )}
          {partStatus && (
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                partStatus === 'ok'
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : partStatus === 'partial'
                    ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                    : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
              }`}
            >
              {partStatus === 'ok'
                ? 'Réussi'
                : partStatus === 'partial'
                  ? 'Partiel'
                  : 'À revoir'}
            </span>
          )}
        </div>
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
              Vérifier cette étape
            </button>
            {part.unit && (
              <span className="text-xs text-ink-muted">
                Valeur numérique attendue en {part.unit}.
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
                    Attendu : <MathText text={part.expectedDisplay} />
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

      {(part.inputMode === 'self-eval' || part.inputMode === 'editorial') && (
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-dashed border-border bg-subtle/50 px-3.5 py-2.5 text-xs text-ink-secondary">
          <PenLine className="h-3.5 w-3.5 shrink-0 text-ink-muted" />
          <span>
            Question à rédiger à l’écrit sur feuille. Utilise un indice si besoin, puis clique sur
            « Corriger cette étape ».
          </span>
        </div>
      )}

      {/* Action bar: Hint + Corriger cette étape */}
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
          data-testid={`correct-step-${part.id}`}
          onClick={onToggleSolution}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
            solutionOpen
              ? 'border-ink bg-ink text-canvas'
              : 'border-border bg-surface text-ink-secondary hover:bg-subtle hover:text-ink'
          }`}
        >
          {solutionOpen ? (
            <>
              <ChevronUp className="h-3.5 w-3.5" />
              <span>Masquer la correction</span>
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5" />
              <span>Corriger cette étape ({part.solutionSteps.length} ét.)</span>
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

      {/* Step-by-step solution + step self-eval */}
      {solutionOpen && (
        <div className="mt-3 space-y-3 rounded-xl border border-border bg-surface p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Corrigé détaillé de l’étape
          </p>
          <ol className="space-y-2.5">
            {part.solutionSteps.map((step, i) => (
              <li key={i} className="text-xs leading-relaxed text-ink-secondary">
                <p className="font-semibold text-ink">
                  Étape {i + 1} — <MathText text={step.title} />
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

          {onPartStatusChange && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-2.5">
              <span className="text-[11px] font-medium text-ink-muted">
                As-tu réussi cette étape à l’écrit ?
              </span>
              <div className="flex gap-1.5">
                {(
                  [
                    ['ok', 'Réussi'],
                    ['partial', 'Partiel'],
                    ['wrong', 'À revoir'],
                  ] as const
                ).map(([st, lbl]) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => {
                      onPartStatusChange(part.id, st);
                      if (st === 'ok') onPartCompleted?.(part.id);
                    }}
                    className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      partStatus === st
                        ? 'border-ink bg-ink text-canvas'
                        : 'border-border bg-subtle/60 text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export interface ExerciseRunnerProps {
  exercise: Exercise;
  subject: SubjectId;
  formulasHtml?: string;
  currentRating?: SelfEvalRating;
  partStatuses?: Record<string, PartSelfStatus>;
  onPartStatusChange?: (partId: string, status: PartSelfStatus) => void;
  onPartCompleted?: (partId: string) => void;
  onRateExercise?: (rating: SelfEvalRating) => void;
}

export function ExerciseRunner({
  exercise,
  subject,
  formulasHtml,
  currentRating,
  partStatuses = {},
  onPartStatusChange,
  onPartCompleted,
  onRateExercise,
}: ExerciseRunnerProps) {
  const [showFormulas, setShowFormulas] = useState(false);
  const [showReflexe, setShowReflexe] = useState(false);
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  // Reset per-exercise toggles when exercise changes
  useEffect(() => {
    setShowFormulas(false);
    setShowReflexe(false);
    setOpenSolutions({});
    setActiveStepIdx(0);
  }, [exercise.id]);

  const allRevealed =
    exercise.parts.length > 0 && exercise.parts.every((p) => Boolean(openSolutions[p.id]));

  const toggleAllSolutions = () => {
    if (allRevealed) {
      setOpenSolutions({});
    } else {
      const next: Record<string, boolean> = {};
      for (const p of exercise.parts) next[p.id] = true;
      setOpenSolutions(next);
    }
  };

  const togglePartSolution = (partId: string) => {
    setOpenSolutions((prev) => ({ ...prev, [partId]: !prev[partId] }));
  };

  return (
    <div className="min-w-0 space-y-5 rounded-2xl border border-border bg-surface p-5 shadow-xs sm:p-7">
      {/* Header */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span
              className={`rounded-full border px-2.5 py-0.5 font-medium ${DIFFICULTY_META[exercise.difficulty].cls}`}
            >
              {DIFFICULTY_META[exercise.difficulty].label}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-subtle px-2.5 py-0.5 text-ink-secondary">
              <Clock className="h-3 w-3" />
              {exercise.estimatedMinutes} min
            </span>
            {exercise.isAnnale && exercise.annale ? (
              <a
                href={exercise.annale.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 font-medium text-indigo-700 transition-colors hover:bg-indigo-500/20 dark:text-indigo-300"
              >
                <Award className="h-3 w-3" />
                <span>
                  {exercise.annale.session} ({exercise.annale.annee})
                </span>
                <ExternalLink className="h-3 w-3" />
              </a>
            ) : (
              <span className="rounded-full border border-border-subtle bg-subtle px-2.5 py-0.5 text-ink-muted">
                Type Bac / DS (original)
              </span>
            )}
          </div>
        </div>

        <h2 className="mt-3 text-lg font-semibold tracking-tight text-ink">{exercise.title}</h2>

        {/* Assistance bar: Trou de formule ? / Réflexe / Corriger tout */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {formulasHtml && (
            <button
              type="button"
              data-testid="trou-de-formule-btn"
              onClick={() => setShowFormulas((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                showFormulas
                  ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300'
                  : 'border-border bg-subtle/70 text-ink-secondary hover:bg-subtle hover:text-ink'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>
                {subject === 'philosophie' || subject === 'histoire' || subject === 'geographie'
                  ? 'Aide méthodo / Repères ?'
                  : 'Trou de formule ?'}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowReflexe((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
              showReflexe
                ? 'border-accent-math/40 bg-accent-math/10 text-ink'
                : 'border-border bg-subtle/70 text-ink-secondary hover:bg-subtle hover:text-ink'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-accent-math" />
            <span>{showReflexe ? 'Masquer le réflexe' : 'Méthode / Réflexe clé'}</span>
          </button>

          <button
            type="button"
            data-testid="correct-all-btn"
            onClick={toggleAllSolutions}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
              allRevealed
                ? 'border-ink bg-ink text-canvas'
                : 'border-border bg-subtle/70 text-ink-secondary hover:bg-subtle hover:text-ink'
            }`}
          >
            {allRevealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            <span>{allRevealed ? 'Tout masquer' : 'Corriger tout l’exercice'}</span>
          </button>
        </div>

        {/* Trou de formule drawer */}
        {showFormulas && formulasHtml && (
          <div className="mt-3 rounded-xl border border-indigo-500/30 bg-indigo-500/5 p-4">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                {subject === 'philosophie' || subject === 'histoire' || subject === 'geographie'
                  ? 'Repères & notions clés du chapitre (sans spoiler le corrigé)'
                  : 'Formules clés du chapitre (sans spoiler le corrigé)'}
              </p>
              <button
                type="button"
                onClick={() => setShowFormulas(false)}
                className="text-xs text-ink-muted hover:text-ink"
              >
                Fermer
              </button>
            </div>
            <div
              className="course-prose text-sm"
              dangerouslySetInnerHTML={{ __html: formulasHtml }}
            />
          </div>
        )}

        {/* Réflexe clé */}
        {showReflexe && (
          <div className="mt-3 rounded-xl border border-accent-math/25 bg-accent-math/5 p-3.5 text-xs leading-relaxed text-ink-secondary">
            <p className="mb-1 flex items-center gap-1.5 font-semibold text-ink">
              <Sparkles className="h-3.5 w-3.5 text-accent-math" />
              <span>Réflexe à avoir face à ce sujet</span>
            </p>
            <MathText text={exercise.reflexeCle} as="div" />
          </div>
        )}

        {/* Context / Énoncé */}
        <div className="mt-4 rounded-xl border border-border-subtle bg-subtle/40 p-4 text-sm leading-relaxed text-ink">
          <MathText text={exercise.context} as="div" />
          <ExerciseFigure exercise={exercise} subject={subject} />
        </div>
      </div>

      {/* Step navigator if multiple parts */}
      {exercise.parts.length > 1 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] font-medium text-ink-muted">Étapes :</span>
          {exercise.parts.map((p, idx) => {
            const st = partStatuses[p.id];
            return (
              <a
                key={p.id}
                href={`#${exercise.id}-${p.id}`}
                onClick={() => setActiveStepIdx(idx)}
                className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                  activeStepIdx === idx
                    ? 'border-ink bg-ink text-canvas'
                    : st === 'ok'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : st === 'partial'
                        ? 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300'
                        : st === 'wrong'
                          ? 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                          : 'border-border bg-surface text-ink-secondary hover:bg-subtle'
                }`}
              >
                Q{idx + 1}
              </a>
            );
          })}
        </div>
      )}

      {/* Parts */}
      <div className="space-y-4">
        {exercise.parts.map((part, idx) => (
          <ExercisePartCard
            key={`${exercise.id}-${part.id}`}
            exercise={exercise}
            part={part}
            partIndex={idx}
            subject={subject}
            solutionOpen={Boolean(openSolutions[part.id])}
            onToggleSolution={() => togglePartSolution(part.id)}
            isActiveStep={activeStepIdx === idx}
            onFocusStep={() => setActiveStepIdx(idx)}
            partStatus={partStatuses[part.id]}
            onPartStatusChange={onPartStatusChange}
            onPartCompleted={onPartCompleted}
          />
        ))}
      </div>

      {/* Self-evaluation bar */}
      {onRateExercise && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
          <p className="text-xs font-medium text-ink-secondary">
            Bilan sur cet exercice :
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {(['not_yet', 'review', 'mastered'] as const).map((rating) => {
              const active = currentRating === rating;
              return (
                <button
                  key={rating}
                  type="button"
                  onClick={() => onRateExercise(rating)}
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
      )}
    </div>
  );
}
