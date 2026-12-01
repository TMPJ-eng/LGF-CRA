'use client';

import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import React, { useMemo, useState } from 'react';

import { useStorage } from '@/components/providers/StorageProvider';
import { MathText } from '@/components/ui/MathText';
import { checkMathAnswer } from '@/lib/math-eval';
import { chapterKey } from '@/lib/storage';
import type { QuizFile, QuizQuestion, SubjectId } from '@/types/content';

interface QuizTabProps {
  subject: SubjectId;
  chapterSlug: string;
  quiz: QuizFile;
}

interface AnswerRecord {
  selectedChoice?: number;
  numericInput?: string;
  isCorrect: boolean;
  feedback?: string;
}

const DIFFICULTY_LABEL: Record<QuizQuestion['difficulty'], string> = {
  facile: 'Facile',
  moyen: 'Moyen',
  bac: 'Bac',
};

export function QuizTab({ subject, chapterSlug, quiz }: QuizTabProps) {
  const { state, recordQuizAttempt } = useStorage();
  const questions = quiz.questions;

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerRecord>>({});
  const [numericDraft, setNumericDraft] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);

  const key = chapterKey(subject, chapterSlug);
  const chapterProgress = state.chapters[key];

  const currentQuestion = questions[currentIdx];
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : undefined;

  const correctCount = useMemo(
    () => Object.values(answers).filter((a) => a.isCorrect).length,
    [answers]
  );

  if (questions.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-sm text-ink-muted">
        Aucune question de quiz disponible pour ce chapitre.
      </div>
    );
  }

  const handleSelectMcq = (choiceIndex: number) => {
    if (!currentQuestion || currentAnswer) return;
    const isCorrect = choiceIndex === currentQuestion.correctIndex;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: { selectedChoice: choiceIndex, isCorrect },
    }));
  };

  const handleSubmitNumeric = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentQuestion || currentAnswer || !numericDraft.trim()) return;
    const res = checkMathAnswer(numericDraft, {
      mode: currentQuestion.evalMode ?? 'numeric',
      expectedNumeric: currentQuestion.expectedNumeric,
      expectedLatex: currentQuestion.expectedLatex,
      tolerance: currentQuestion.tolerance,
    });
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        numericInput: numericDraft,
        isCorrect: res.isCorrect,
        feedback: res.feedback,
      },
    }));
  };

  const handleNext = () => {
    setShowHint(false);
    setNumericDraft('');
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
    } else {
      const score20 = Math.round((correctCount / questions.length) * 20 * 10) / 10;
      recordQuizAttempt(subject, chapterSlug, score20);
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentIdx(0);
    setNumericDraft('');
    setShowHint(false);
    setFinished(false);
  };

  if (finished) {
    const score20 = Math.round((correctCount / questions.length) * 20 * 10) / 10;
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-border bg-surface p-6 text-center shadow-xs sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Bilan du Quiz
          </p>
          <p className="mt-2 text-4xl font-semibold tracking-tight text-ink">
            {score20} <span className="text-xl text-ink-muted">/ 20</span>
          </p>
          <p className="mt-1 text-sm text-ink-secondary">
            {correctCount} bonne{correctCount > 1 ? 's' : ''} réponse{correctCount > 1 ? 's' : ''}{' '}
            sur {questions.length}
            {chapterProgress?.bestQuizScore !== null &&
              chapterProgress?.bestQuizScore !== undefined && (
                <> · Meilleur score : {chapterProgress.bestQuizScore}/20</>
              )}
          </p>
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Recommencer le quiz</span>
            </button>
          </div>
        </div>

        {/* Review all questions */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-ink">Correction détaillée</h3>
          {questions.map((q, idx) => {
            const ans = answers[q.id];
            const ok = Boolean(ans?.isCorrect);
            return (
              <div
                key={q.id}
                className={`rounded-xl border p-4 ${
                  ok
                    ? 'border-emerald-500/30 bg-emerald-500/5'
                    : 'border-rose-500/30 bg-rose-500/5'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {ok ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                  )}
                  <div className="min-w-0 flex-1 text-sm">
                    <p className="font-medium text-ink">
                      Q{idx + 1}. <MathText text={q.prompt} />
                    </p>
                    <p className="mt-1.5 text-xs text-ink-secondary">
                      <MathText text={q.explanation} />
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Progress bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-secondary">
        <span>
          Question <strong className="text-ink">{currentIdx + 1}</strong> / {questions.length}
        </span>
        <div className="flex items-center gap-3">
          <span>
            Score actuel : <strong className="text-ink">{correctCount}</strong> /{' '}
            {Object.keys(answers).length}
          </span>
          {chapterProgress?.bestQuizScore !== null &&
            chapterProgress?.bestQuizScore !== undefined && (
              <span className="rounded-md border border-border-subtle bg-subtle px-2 py-0.5">
                Record : {chapterProgress.bestQuizScore}/20
              </span>
            )}
        </div>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-subtle">
        <div
          className="h-full rounded-full bg-accent-math transition-all duration-300"
          style={{ width: `${((currentIdx + (currentAnswer ? 1 : 0)) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="rounded-2xl border border-border bg-surface p-5 shadow-xs sm:p-7">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-border-subtle bg-subtle px-2.5 py-0.5 text-[11px] font-medium text-ink-secondary">
            {currentQuestion.notion}
          </span>
          <span className="rounded-full border border-border-subtle bg-subtle px-2.5 py-0.5 text-[11px] font-medium text-ink-muted">
            {DIFFICULTY_LABEL[currentQuestion.difficulty]}
          </span>
        </div>

        <div className="text-base font-medium leading-relaxed text-ink">
          <MathText text={currentQuestion.prompt} as="div" />
        </div>

        {/* Hint */}
        {currentQuestion.hint && !currentAnswer && (
          <div className="mt-3">
            {showHint ? (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 px-3.5 py-2.5 text-xs text-ink-secondary">
                <strong className="font-semibold text-ink">Indice : </strong>
                <MathText text={currentQuestion.hint} />
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowHint(true)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                <span>Afficher un indice</span>
              </button>
            )}
          </div>
        )}

        {/* MCQ Choices */}
        {currentQuestion.type === 'mcq' && currentQuestion.choices && (
          <div className="mt-5 grid gap-2.5">
            {currentQuestion.choices.map((choice, idx) => {
              const isSelected = currentAnswer?.selectedChoice === idx;
              const isCorrectChoice = idx === currentQuestion.correctIndex;

              let btnClass =
                'border-border bg-surface hover:border-ink-muted hover:bg-subtle/60 text-ink';
              if (currentAnswer) {
                if (isCorrectChoice) {
                  btnClass =
                    'border-emerald-500 bg-emerald-500/10 text-ink ring-1 ring-emerald-500/40';
                } else if (isSelected && !isCorrectChoice) {
                  btnClass = 'border-rose-500 bg-rose-500/10 text-ink';
                } else {
                  btnClass = 'border-border-subtle bg-subtle/30 text-ink-muted opacity-70';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={Boolean(currentAnswer)}
                  onClick={() => handleSelectMcq(idx)}
                  className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all ${btnClass}`}
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-current/25 text-xs font-semibold">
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

        {/* Numeric input */}
        {currentQuestion.type === 'numeric' && (
          <form onSubmit={handleSubmitNumeric} className="mt-5 flex flex-wrap gap-2.5">
            <input
              type="text"
              value={currentAnswer ? (currentAnswer.numericInput ?? '') : numericDraft}
              onChange={(e) => setNumericDraft(e.target.value)}
              disabled={Boolean(currentAnswer)}
              placeholder="Ex : 3/2, 0.5, 2.4e-3…"
              className="min-w-[200px] flex-1 rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-accent-math focus:outline-none"
            />
            {!currentAnswer && (
              <button
                type="submit"
                className="rounded-xl bg-ink px-4 py-2.5 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
              >
                Vérifier
              </button>
            )}
          </form>
        )}

        {/* Immediate feedback & explanation */}
        {currentAnswer && (
          <div
            className={`mt-5 rounded-xl border p-4 ${
              currentAnswer.isCorrect
                ? 'border-emerald-500/35 bg-emerald-500/5'
                : 'border-rose-500/35 bg-rose-500/5'
            }`}
          >
            <div className="flex items-center gap-2 text-sm font-semibold">
              {currentAnswer.isCorrect ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-emerald-700 dark:text-emerald-300">Bonne réponse !</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                  <span className="text-rose-700 dark:text-rose-300">
                    Réponse incorrecte
                    {currentQuestion.expectedDisplay ? (
                      <>
                        {' '}
                        — attendu : <MathText text={currentQuestion.expectedDisplay} />
                      </>
                    ) : null}
                  </span>
                </>
              )}
            </div>
            <div className="mt-2 text-sm leading-relaxed text-ink-secondary">
              <MathText text={currentQuestion.explanation} as="div" />
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="rounded-xl bg-ink px-4 py-2 text-xs font-medium text-canvas transition-opacity hover:opacity-90"
              >
                {currentIdx + 1 < questions.length ? 'Question suivante →' : 'Voir mon bilan →'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
