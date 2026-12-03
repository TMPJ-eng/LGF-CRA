'use client';

import {
  CheckCircle2,
  Flame,
  Lightbulb,
  RefreshCw,
  Shuffle,
  Sparkles,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { MathText } from '@/components/ui/MathText';
import { checkMathAnswer } from '@/lib/math-eval';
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

type FeedbackState =
  | { kind: 'idle' }
  | { kind: 'correct'; userDisplay?: string }
  | { kind: 'wrong'; userDisplay?: string; detail?: string };

export function MentalMathClient({ chapters }: MentalMathClientProps) {
  const [filter, setFilter] = useState<MentalFilterMode>({ kind: 'proba-premiere' });
  const [question, setQuestion] = useState<MentalQuestion | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<FeedbackState>({ kind: 'idle' });
  const [showTipBefore, setShowTipBefore] = useState(false);

  // Session stats
  const [answeredCount, setAnsweredCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextBtnRef = useRef<HTMLButtonElement | null>(null);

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

  const activePoolSize = useMemo(() => getGeneratorsForFilter(filter).length, [filter]);

  const loadNextQuestion = useCallback(
    (targetFilter: MentalFilterMode, excludeId?: string | null) => {
      const nextQ = generateMentalQuestion(targetFilter, {
        excludeGeneratorId: excludeId ?? null,
      });
      setQuestion(nextQ);
      setInputValue('');
      setSelectedChoice(null);
      setFeedback({ kind: 'idle' });
      setShowTipBefore(false);
    },
    []
  );

  // Génère la première question côté client (évite tout mismatch d'hydratation)
  useEffect(() => {
    loadNextQuestion(filter, null);
  }, [filter, loadNextQuestion]);

  // Focus auto sur le champ de saisie (desktop) quand une nouvelle question arrive
  useEffect(() => {
    if (
      question &&
      feedback.kind === 'idle' &&
      question.inputKind !== 'mcq' &&
      typeof window !== 'undefined' &&
      window.innerWidth >= 768
    ) {
      inputRef.current?.focus();
    }
  }, [question, feedback.kind]);

  const recordOutcome = useCallback((isCorrect: boolean) => {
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

  const handleValidateInput = useCallback(() => {
    if (!question || feedback.kind !== 'idle' || question.inputKind === 'mcq') return;
    const raw = inputValue.trim();
    if (!raw || !question.evalOptions) return;

    const result = checkMathAnswer(raw, question.evalOptions);
    if (result.isCorrect) {
      setFeedback({ kind: 'correct', userDisplay: raw });
      recordOutcome(true);
    } else {
      setFeedback({
        kind: 'wrong',
        userDisplay: raw,
        detail: result.status === 'invalid_syntax' ? 'Format non reconnu (ex. 0,5 ou 3/4).' : undefined,
      });
      recordOutcome(false);
    }
  }, [question, feedback.kind, inputValue, recordOutcome]);

  const handleSelectMcq = useCallback(
    (idx: number) => {
      if (!question || feedback.kind !== 'idle' || question.inputKind !== 'mcq') return;
      setSelectedChoice(idx);
      const isCorrect = idx === question.correctIndex;
      setFeedback({ kind: isCorrect ? 'correct' : 'wrong' });
      recordOutcome(isCorrect);
    },
    [question, feedback.kind, recordOutcome]
  );

  const handleNext = useCallback(() => {
    loadNextQuestion(filter, question?.generatorId ?? null);
  }, [filter, question?.generatorId, loadNextQuestion]);

  // Raccourcis clavier (Entrée pour suivant après correction, 1-4 pour QCM)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!question) return;
      const target = e.target as HTMLElement | null;
      const isTyping =
        target && (target.tagName === 'INPUT' || target.tagName === 'SELECT' || target.tagName === 'TEXTAREA');

      if (feedback.kind !== 'idle' && e.key === 'Enter') {
        e.preventDefault();
        handleNext();
        return;
      }

      if (feedback.kind === 'idle' && question.inputKind === 'mcq' && !isTyping) {
        const num = Number(e.key);
        if (num >= 1 && num <= (question.choices?.length ?? 0)) {
          e.preventDefault();
          handleSelectMcq(num - 1);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [question, feedback.kind, handleNext, handleSelectMcq]);

  const selectValue = useMemo(() => {
    if (filter.kind === 'all') return 'all';
    if (filter.kind === 'proba-premiere') return 'proba-premiere';
    if (filter.kind === 'premiere') return 'premiere';
    if (filter.kind === 'subject') return `subject:${filter.subject}`;
    return `chapter:${filter.subject}:${filter.chapterSlug}`;
  }, [filter]);

  const handleSelectChange = (value: string) => {
    if (value === 'all') {
      setFilter({ kind: 'all' });
    } else if (value === 'proba-premiere') {
      setFilter({ kind: 'proba-premiere' });
    } else if (value === 'premiere') {
      setFilter({ kind: 'premiere' });
    } else if (value.startsWith('subject:')) {
      setFilter({ kind: 'subject', subject: value.slice('subject:'.length) as SubjectId });
    } else if (value.startsWith('chapter:')) {
      const [, subj, slug] = value.split(':');
      setFilter({ kind: 'chapter', subject: subj as SubjectId, chapterSlug: slug! });
    }
  };

  const successRate = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : null;
  const activeSubjectMeta = question ? SUBJECTS[question.subject] : null;
  const activeChapterTitle = useMemo(() => {
    if (!question) return '';
    const found = chapters.find(
      (c) => c.subject === question.subject && c.chapterSlug === question.chapterSlug
    );
    if (!found) return question.chapterSlug;
    return found.isVirtual
      ? found.title
      : `Ch. ${found.chapterNumber} — ${found.title}`;
  }, [question, chapters]);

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
            Entraînement aléatoire illimité avec nombres propres et astuce de calcul mental.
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
            <Flame
              className={`h-3.5 w-3.5 shrink-0 ${
                streak >= 3 ? 'text-amber-500' : 'text-ink-muted'
              }`}
            />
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

      {/* Filtres rapides (raccourcis tactiles optimisés mobile) */}
      <div className="mt-4 rounded-2xl border border-border bg-surface p-3 shadow-2xs sm:p-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilter({ kind: 'proba-premiere' })}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
              filter.kind === 'proba-premiere'
                ? 'border-indigo-600 bg-indigo-600 text-white dark:border-indigo-500 dark:bg-indigo-500'
                : 'border-indigo-200 bg-indigo-50/70 text-indigo-800 hover:bg-indigo-100 dark:border-indigo-800/60 dark:bg-indigo-950/40 dark:text-indigo-200'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Spécial Probabilités (1re)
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

        {/* Sélecteur précis de matière ou chapitre (auto-alimenté par tous les chapitres) */}
        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label
            htmlFor="mental-chapter-select"
            className="text-xs font-medium text-ink-secondary whitespace-nowrap"
          >
            Choisir un chapitre précis :
          </label>
          <select
            id="mental-chapter-select"
            value={selectValue}
            onChange={(e) => handleSelectChange(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-border bg-canvas px-3 py-2 text-base text-ink focus:border-indigo-500 focus:outline-none sm:text-sm"
          >
            <option value="proba-premiere">
              ★ Spécial Probabilités conditionnelles (Première — sans calculatrice)
            </option>
            <option value="all">
              Mélange — Tous les chapitres ({chapters.length} chapitres)
            </option>
            <option value="premiere">
              Rappels de Première (Probabilités, Dérivées, 2nd degré, Trigo, Exp, Dilution…)
            </option>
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
                      {ch.isVirtual
                        ? ch.title
                        : `Ch. ${ch.chapterNumber} — ${ch.title}`}
                    </option>
                  ))}
                </optgroup>
              );
            })}
          </select>
        </div>
      </div>

      {/* Carte d'exercice active */}
      {question && (
        <section
          aria-live="polite"
          className="mt-4 rounded-2xl border border-border bg-surface p-4 shadow-xs sm:p-6"
        >
          {/* Badges chapitre & notion */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {activeSubjectMeta && (
                <span
                  className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ${activeSubjectMeta.colors.badgeClass}`}
                >
                  {activeSubjectMeta.shortLabel}
                </span>
              )}
              {question.level === 'premiere' && (
                <span className="inline-flex items-center rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/50 dark:text-amber-300">
                  Première
                </span>
              )}
              <span className="text-xs font-medium text-ink-secondary">
                {question.notion}
              </span>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-border bg-canvas px-2.5 py-1 text-xs font-medium text-ink-secondary transition-colors hover:bg-subtle hover:text-ink"
              title="Générer de nouvelles valeurs"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Nouvelles valeurs</span>
            </button>
          </div>

          <p className="mt-1 text-[11px] text-ink-muted">{activeChapterTitle}</p>

          {/* Énoncé */}
          <div className="mt-4 overflow-x-auto rounded-xl border border-border-subtle bg-canvas/70 p-4 text-base leading-relaxed text-ink sm:p-5 sm:text-lg">
            <MathText text={question.prompt} as="div" />
          </div>

          {/* Zone de réponse */}
          {question.inputKind === 'mcq' && question.choices ? (
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {question.choices.map((choice, idx) => {
                const isSelected = selectedChoice === idx;
                const isRight = idx === question.correctIndex;
                let btnStyle =
                  'border-border bg-canvas text-ink hover:border-indigo-400 hover:bg-subtle/60';
                if (feedback.kind !== 'idle') {
                  if (isRight) {
                    btnStyle =
                      'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-100';
                  } else if (isSelected) {
                    btnStyle =
                      'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-950/40 dark:text-rose-100';
                  } else {
                    btnStyle = 'border-border-subtle bg-canvas/40 text-ink-muted opacity-70';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={feedback.kind !== 'idle'}
                    onClick={() => handleSelectMcq(idx)}
                    className={`flex min-h-[52px] w-full items-center gap-3 rounded-xl border p-3.5 text-left text-sm font-medium transition-colors sm:text-base ${btnStyle}`}
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/25 font-mono text-xs font-semibold">
                      {idx + 1}
                    </span>
                    <span className="min-w-0 flex-1 overflow-x-auto">
                      <MathText text={choice} />
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (feedback.kind === 'idle') {
                  handleValidateInput();
                } else {
                  handleNext();
                }
              }}
              className="mt-4"
            >
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <div className="relative flex-1">
                  <input
                    ref={inputRef}
                    type="text"
                    inputMode={question.inputKind === 'numeric' ? 'text' : 'text'}
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    disabled={feedback.kind !== 'idle'}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={question.inputHint ?? 'Ta réponse de tête…'}
                    aria-label="Ta réponse"
                    className="min-h-[48px] w-full rounded-xl border border-border bg-canvas px-4 py-2.5 text-base font-medium text-ink placeholder:text-ink-muted focus:border-indigo-500 focus:outline-none disabled:opacity-75"
                  />
                  {question.unit && (
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded-md bg-subtle px-2 py-0.5 font-mono text-xs font-semibold text-ink-secondary">
                      {question.unit}
                    </span>
                  )}
                </div>

                {feedback.kind === 'idle' ? (
                  <button
                    type="submit"
                    disabled={!inputValue.trim()}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:opacity-40 dark:bg-indigo-500 dark:hover:bg-indigo-400"
                  >
                    Valider (Entrée)
                  </button>
                ) : (
                  <button
                    ref={nextBtnRef}
                    type="submit"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-canvas transition-opacity hover:opacity-90"
                  >
                    <RefreshCw className="h-4 w-4" />
                    Question suivante
                  </button>
                )}
              </div>

              {question.inputHint && feedback.kind === 'idle' && (
                <p className="mt-1.5 text-xs text-ink-muted">
                  Format accepté : {question.inputHint} (virgule ou point, fraction `a/b`).
                </p>
              )}
            </form>
          )}

          {/* Indice rapide optionnel avant validation */}
          {feedback.kind === 'idle' && (
            <div className="mt-3 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setShowTipBefore((v) => !v)}
                className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-ink"
              >
                <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                {showTipBefore ? 'Masquer la méthode' : 'Bloqué ? Voir la formule / astuce'}
              </button>
              <span className="text-[11px] text-ink-muted">
                {activePoolSize} générateur{activePoolSize > 1 ? 's' : ''} actif{activePoolSize > 1 ? 's' : ''}
              </span>
            </div>
          )}

          {showTipBefore && feedback.kind === 'idle' && (
            <div className="mt-2.5 overflow-x-auto rounded-xl border border-amber-200/80 bg-amber-50/70 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-100 sm:text-sm">
              <MathText text={question.mentalTip} as="div" />
            </div>
          )}

          {/* Correction pédagogique + Astuce de calcul mental */}
          {feedback.kind !== 'idle' && (
            <div
              className={`mt-4 rounded-xl border p-4 ${
                feedback.kind === 'correct'
                  ? 'border-emerald-300/80 bg-emerald-50/70 dark:border-emerald-800/60 dark:bg-emerald-950/30'
                  : 'border-rose-300/80 bg-rose-50/70 dark:border-rose-800/60 dark:bg-rose-950/30'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {feedback.kind === 'correct' ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                )}
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-sm font-bold ${
                      feedback.kind === 'correct'
                        ? 'text-emerald-900 dark:text-emerald-200'
                        : 'text-rose-900 dark:text-rose-200'
                    }`}
                  >
                    {feedback.kind === 'correct'
                      ? 'Bravo, c’est exact !'
                      : 'Pas tout à fait — voici la bonne réponse :'}
                  </p>
                  {feedback.kind === 'wrong' && feedback.detail && (
                    <p className="mt-0.5 text-xs text-rose-800 dark:text-rose-300">
                      {feedback.detail}
                    </p>
                  )}
                  <div className="mt-1.5 overflow-x-auto text-sm font-semibold text-ink sm:text-base">
                    <MathText text={question.answerDisplay} />
                  </div>
                </div>
              </div>

              <div className="mt-3 overflow-x-auto rounded-lg border border-border-subtle bg-surface/90 p-3 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                <div className="mb-1 flex items-center gap-1.5 font-semibold text-ink">
                  <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                  Astuce de calcul mental
                </div>
                <MathText text={question.mentalTip} as="div" />
              </div>

              {question.inputKind === 'mcq' && (
                <div className="mt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-canvas transition-opacity hover:opacity-90 sm:w-auto"
                  >
                    <RefreshCw className="h-4 w-4" />
                    Question suivante (Entrée)
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
