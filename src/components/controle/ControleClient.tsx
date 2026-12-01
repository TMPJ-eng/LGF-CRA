'use client';

import {
  CheckCircle2,
  ClipboardCheck,
  Clock,
  History,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useStorage } from '@/components/providers/StorageProvider';
import { MathText } from '@/components/ui/MathText';
import { checkMathAnswer } from '@/lib/math-eval';
import { SUBJECTS } from '@/lib/subjects';
import type { QuizQuestion, SubjectId } from '@/types/content';
import type { ControleRecord } from '@/types/storage';

export interface ControlePool {
  subject: SubjectId;
  chapterSlug: string;
  chapterTitle: string;
  questions: QuizQuestion[];
}

interface ControleClientProps {
  pools: ControlePool[];
}

interface ExamQuestion {
  question: QuizQuestion;
  chapterSlug: string;
  chapterTitle: string;
}

type ExamAnswer = {
  choiceIdx?: number;
  numericText?: string;
};

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function ControleClient({ pools }: ControleClientProps) {
  const { state, addControleRecord } = useStorage();

  const availableSubjects = useMemo(() => {
    const set = new Set<SubjectId>();
    for (const p of pools) set.add(p.subject);
    return Array.from(set);
  }, [pools]);

  const [subject, setSubject] = useState<SubjectId>(availableSubjects[0] ?? 'mathematiques');
  const subjectPools = useMemo(() => pools.filter((p) => p.subject === subject), [pools, subject]);

  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(() =>
    pools.filter((p) => p.subject === (availableSubjects[0] ?? 'mathematiques')).map((p) => p.chapterSlug)
  );
  const [questionLimit, setQuestionLimit] = useState<number>(10);
  const [durationMin, setDurationMin] = useState<number>(15);

  const [phase, setPhase] = useState<'setup' | 'running' | 'summary'>('setup');
  const [examQuestions, setExamQuestions] = useState<ExamQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, ExamAnswer>>({});
  const [remainingSec, setRemainingSec] = useState(0);
  const [lastRecord, setLastRecord] = useState<ControleRecord | null>(null);
  const [evalMap, setEvalMap] = useState<Record<string, boolean>>({});

  const startTimeRef = useRef<number>(0);
  const submittedRef = useRef<boolean>(false);

  const handleChangeSubject = (nextSubject: SubjectId) => {
    setSubject(nextSubject);
    setSelectedSlugs(pools.filter((p) => p.subject === nextSubject).map((p) => p.chapterSlug));
  };

  const toggleSlug = (slug: string) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const availableCount = useMemo(() => {
    return subjectPools
      .filter((p) => selectedSlugs.includes(p.chapterSlug))
      .reduce((acc, p) => acc + p.questions.length, 0);
  }, [subjectPools, selectedSlugs]);

  const finishExam = useCallback(
    (timedOut: boolean) => {
      if (submittedRef.current) return;
      submittedRef.current = true;

      const perChapter: Record<string, { correct: number; total: number }> = {};
      const nextEval: Record<string, boolean> = {};
      let correctCount = 0;

      for (const item of examQuestions) {
        const q = item.question;
        const ans = answers[q.id];
        let isCorrect = false;
        if (q.type === 'mcq') {
          isCorrect = ans?.choiceIdx === q.correctIndex;
        } else if (q.type === 'numeric' && ans?.numericText?.trim()) {
          const res = checkMathAnswer(ans.numericText, {
            mode: q.evalMode ?? 'numeric',
            expectedNumeric: q.expectedNumeric,
            expectedLatex: q.expectedLatex,
            tolerance: q.tolerance,
          });
          isCorrect = res.isCorrect;
        }

        nextEval[q.id] = isCorrect;
        if (isCorrect) correctCount += 1;
        if (!perChapter[item.chapterSlug]) {
          perChapter[item.chapterSlug] = { correct: 0, total: 0 };
        }
        perChapter[item.chapterSlug].total += 1;
        if (isCorrect) perChapter[item.chapterSlug].correct += 1;
      }

      const elapsedSec = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
      const totalCount = examQuestions.length;
      const score20 = totalCount > 0 ? Math.round((correctCount / totalCount) * 20 * 10) / 10 : 0;

      const record: ControleRecord = {
        id: `ctrl-${Date.now()}`,
        dateIso: new Date().toISOString(),
        subject,
        chapterSlugs: Array.from(new Set(examQuestions.map((e) => e.chapterSlug))),
        durationSec: elapsedSec,
        timeLimitSec: durationMin * 60,
        score20,
        correctCount,
        totalCount,
        perChapter,
        timedOut,
      };

      setEvalMap(nextEval);
      setLastRecord(record);
      addControleRecord(record);
      setPhase('summary');
    },
    [examQuestions, answers, subject, durationMin, addControleRecord]
  );

  // Countdown timer
  useEffect(() => {
    if (phase !== 'running') return;
    const id = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          finishExam(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, finishExam]);

  const startExam = () => {
    const pool: ExamQuestion[] = [];
    for (const p of subjectPools) {
      if (!selectedSlugs.includes(p.chapterSlug)) continue;
      for (const q of p.questions) {
        pool.push({ question: q, chapterSlug: p.chapterSlug, chapterTitle: p.chapterTitle });
      }
    }
    // Fisher-Yates shuffle
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const picked = pool.slice(0, Math.min(questionLimit, pool.length));
    if (picked.length === 0) return;

    submittedRef.current = false;
    startTimeRef.current = Date.now();
    setExamQuestions(picked);
    setAnswers({});
    setEvalMap({});
    setCurrentIdx(0);
    setRemainingSec(durationMin * 60);
    setPhase('running');
  };

  if (pools.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="rounded-2xl border border-border bg-surface p-8 text-center text-sm text-ink-muted">
          Aucun quiz de chapitre n’est encore disponible pour lancer un contrôle blanc.
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      {phase === 'setup' && (
        <div className="space-y-8">
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Simulation d’épreuve
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-ink">
              Mode Contrôle / Bac Blanc
            </h1>
            <p className="mt-1.5 text-sm text-ink-secondary">
              Compose une série chronométrée multi-chapitres avec navigation libre entre questions
              et bilan détaillé sur 20.
            </p>

            {/* Subject selector */}
            <div className="mt-6">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                1. Matière
              </p>
              <div className="flex flex-wrap gap-2">
                {availableSubjects.map((s) => {
                  const meta = SUBJECTS[s];
                  const active = subject === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => handleChangeSubject(s)}
                      className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-colors ${
                        active
                          ? 'border-ink bg-ink text-canvas'
                          : 'border-border bg-surface text-ink-secondary hover:bg-subtle hover:text-ink'
                      }`}
                    >
                      <span className={`h-2 w-2 rounded-full ${meta.colors.dotClass}`} />
                      <span>{meta.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Chapter selector */}
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  2. Chapitres inclus ({selectedSlugs.length}/{subjectPools.length})
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedSlugs(
                      selectedSlugs.length === subjectPools.length
                        ? []
                        : subjectPools.map((p) => p.chapterSlug)
                    )
                  }
                  className="text-xs font-medium text-ink-secondary underline hover:text-ink"
                >
                  {selectedSlugs.length === subjectPools.length
                    ? 'Tout désélectionner'
                    : 'Tout sélectionner'}
                </button>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {subjectPools.map((p) => {
                  const checked = selectedSlugs.includes(p.chapterSlug);
                  return (
                    <label
                      key={p.chapterSlug}
                      className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                        checked
                          ? 'border-ink bg-subtle/70 text-ink'
                          : 'border-border bg-surface text-ink-secondary hover:bg-subtle/40'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleSlug(p.chapterSlug)}
                          className="h-4 w-4 rounded border-border"
                        />
                        <span className="truncate font-medium">{p.chapterTitle}</span>
                      </span>
                      <span className="shrink-0 font-mono text-xs text-ink-muted">
                        {p.questions.length} q.
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Params */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  3. Nombre de questions
                </p>
                <div className="flex flex-wrap gap-2">
                  {[5, 10, 15, 20].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setQuestionLimit(n)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                        questionLimit === n
                          ? 'border-ink bg-ink text-canvas'
                          : 'border-border bg-surface text-ink-secondary hover:bg-subtle'
                      }`}
                    >
                      {n} questions
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  4. Durée du chronomètre
                </p>
                <div className="flex flex-wrap gap-2">
                  {[10, 15, 20, 30].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setDurationMin(m)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                        durationMin === m
                          ? 'border-ink bg-ink text-canvas'
                          : 'border-border bg-surface text-ink-secondary hover:bg-subtle'
                      }`}
                    >
                      {m} min
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5">
              <p className="text-xs text-ink-secondary">
                Pool disponible : <strong className="text-ink">{availableCount}</strong> question
                {availableCount > 1 ? 's' : ''} (tirage de{' '}
                <strong className="text-ink">{Math.min(questionLimit, availableCount)}</strong>)
              </p>
              <button
                type="button"
                data-testid="start-controle-btn"
                disabled={availableCount === 0}
                onClick={startExam}
                className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-sm font-medium text-canvas transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Play className="h-4 w-4" />
                <span>Démarrer le contrôle</span>
              </button>
            </div>
          </div>

          {/* History */}
          {state.controleHistory.length > 0 && (
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-xs">
              <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-ink">
                <History className="h-4 w-4 text-ink-muted" />
                <span>Historique des contrôles ({state.controleHistory.length})</span>
              </h2>
              <div className="space-y-2">
                {state.controleHistory.slice(0, 10).map((rec) => (
                  <div
                    key={rec.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border-subtle bg-subtle/40 px-4 py-2.5 text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-semibold text-ink">
                        {SUBJECTS[rec.subject]?.shortLabel ?? rec.subject}
                      </span>
                      <span className="text-ink-muted">
                        {new Date(rec.dateIso).toLocaleDateString('fr-FR', {
                          day: '2-digit',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                      <span className="text-ink-secondary">
                        ({rec.correctCount}/{rec.totalCount} · {formatClock(rec.durationSec)})
                      </span>
                    </div>
                    <span className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono font-semibold text-ink">
                      {rec.score20} / 20
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {phase === 'running' && examQuestions[currentIdx] && (
        <div className="space-y-5">
          {/* Top bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-5 py-3.5 shadow-xs">
            <div className="flex items-center gap-3 text-sm">
              <ClipboardCheck className="h-4 w-4 text-ink-muted" />
              <span className="font-semibold text-ink">
                Question {currentIdx + 1} / {examQuestions.length}
              </span>
              <span className="hidden text-xs text-ink-muted sm:inline">
                ({examQuestions[currentIdx].chapterTitle})
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 font-mono text-sm font-semibold ${
                  remainingSec <= 60
                    ? 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                    : 'border-border bg-subtle text-ink'
                }`}
              >
                <Clock className="h-3.5 w-3.5" />
                {formatClock(remainingSec)}
              </span>

              <button
                type="button"
                onClick={() => finishExam(false)}
                className="rounded-xl bg-ink px-3.5 py-1.5 text-xs font-medium text-canvas transition-opacity hover:opacity-90"
              >
                Terminer & corriger
              </button>
            </div>
          </div>

          {/* Free question navigation */}
          <div className="flex flex-wrap gap-1.5">
            {examQuestions.map((item, idx) => {
              const ans = answers[item.question.id];
              const answered =
                ans?.choiceIdx !== undefined || Boolean(ans?.numericText?.trim());
              const isCurrent = idx === currentIdx;
              return (
                <button
                  key={item.question.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-8 w-8 rounded-lg border font-mono text-xs font-medium transition-colors ${
                    isCurrent
                      ? 'border-ink bg-ink text-canvas'
                      : answered
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        : 'border-border bg-surface text-ink-secondary hover:bg-subtle'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {/* Current question */}
          {(() => {
            const current = examQuestions[currentIdx].question;
            const currentAns = answers[current.id];
            return (
              <div className="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8">
                <p className="mb-2 text-xs font-medium text-ink-muted">{current.notion}</p>
                <div className="text-base font-medium leading-relaxed text-ink">
                  <MathText text={current.prompt} as="div" />
                </div>

                {current.type === 'mcq' && current.choices && (
                  <div className="mt-5 grid gap-2.5">
                    {current.choices.map((choice, idx) => {
                      const selected = currentAns?.choiceIdx === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [current.id]: { choiceIdx: idx },
                            }))
                          }
                          className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                            selected
                              ? 'border-accent-math bg-accent-math/10 text-ink ring-1 ring-accent-math/30'
                              : 'border-border bg-surface text-ink hover:bg-subtle/60'
                          }`}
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

                {current.type === 'numeric' && (
                  <div className="mt-5">
                    <input
                      type="text"
                      value={currentAns?.numericText ?? ''}
                      onChange={(e) =>
                        setAnswers((prev) => ({
                          ...prev,
                          [current.id]: { numericText: e.target.value },
                        }))
                      }
                      placeholder="Saisir ta réponse numérique…"
                      className="w-full max-w-md rounded-xl border border-border bg-canvas px-4 py-2.5 text-sm text-ink focus:border-accent-math focus:outline-none"
                    />
                  </div>
                )}

                <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
                  <button
                    type="button"
                    disabled={currentIdx === 0}
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    className="rounded-xl border border-border bg-surface px-4 py-2 text-xs font-medium text-ink-secondary hover:bg-subtle disabled:opacity-40"
                  >
                    ← Précédente
                  </button>
                  {currentIdx + 1 < examQuestions.length ? (
                    <button
                      type="button"
                      onClick={() => setCurrentIdx((i) => i + 1)}
                      className="rounded-xl bg-ink px-4 py-2 text-xs font-medium text-canvas"
                    >
                      Suivante →
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => finishExam(false)}
                      className="rounded-xl bg-ink px-4 py-2 text-xs font-medium text-canvas"
                    >
                      Rendre la copie →
                    </button>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {phase === 'summary' && lastRecord && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-surface p-6 text-center shadow-xs sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Bilan du Contrôle Blanc {lastRecord.timedOut ? '(temps écoulé)' : ''}
            </p>
            <p className="mt-2 text-4xl font-semibold tracking-tight text-ink">
              {lastRecord.score20} <span className="text-xl text-ink-muted">/ 20</span>
            </p>
            <p className="mt-1 text-sm text-ink-secondary">
              {lastRecord.correctCount} / {lastRecord.totalCount} bonnes réponses · Durée :{' '}
              {formatClock(lastRecord.durationSec)}
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-medium text-canvas"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Nouveau contrôle</span>
              </button>
            </div>
          </div>

          {/* Correction list */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-ink">Correction détaillée</h2>
            {examQuestions.map((item, idx) => {
              const ok = Boolean(evalMap[item.question.id]);
              return (
                <div
                  key={item.question.id}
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
                        Q{idx + 1}. <MathText text={item.question.prompt} />
                      </p>
                      <p className="mt-1.5 text-xs text-ink-secondary">
                        <MathText text={item.question.explanation} />
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
