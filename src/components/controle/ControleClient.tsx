'use client';

import {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Eye,
  EyeOff,
  FileText,
  History,
  Layers,
  ListChecks,
  Play,
  RefreshCw,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import Link from 'next/link';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { ExerciseRunner, type PartSelfStatus } from '@/components/exercises/ExerciseRunner';
import { useStorage } from '@/components/providers/StorageProvider';
import { MathText } from '@/components/ui/MathText';
import type { ControleExercisePool } from '@/lib/content';
import { LGF_DS_PRESETS, type LgfDsPreset } from '@/lib/lgf-ds-catalog';
import { checkMathAnswer } from '@/lib/math-eval';
import {
  generateParametricExercisesForSubject,
  PARAMETRIC_TEMPLATES,
} from '@/lib/parametric-exercises';
import { SUBJECTS } from '@/lib/subjects';
import type { Exercise, QuizQuestion, SubjectId } from '@/types/content';
import type { ControleRecord } from '@/types/storage';

export interface ControlePool {
  subject: SubjectId;
  chapterSlug: string;
  chapterNumber: number;
  chapterTitle: string;
  questions: QuizQuestion[];
}

interface ControleClientProps {
  quizPools: ControlePool[];
  exercisePools: ControleExercisePool[];
}

type ControleFormat = 'written' | 'quiz' | 'mixed';

interface ExamQuestion {
  question: QuizQuestion;
  chapterSlug: string;
  chapterTitle: string;
}

interface ExamExercise {
  exercise: Exercise;
  chapterSlug: string;
  chapterTitle: string;
  formulasHtml: string;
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

export function ControleClient({ quizPools, exercisePools }: ControleClientProps) {
  const { state, addControleRecord } = useStorage();

  const availableSubjects = useMemo(() => {
    const set = new Set<SubjectId>();
    for (const p of quizPools) set.add(p.subject);
    for (const p of exercisePools) set.add(p.subject);
    return Array.from(set);
  }, [quizPools, exercisePools]);

  const [subject, setSubject] = useState<SubjectId>(availableSubjects[0] ?? 'mathematiques');
  const [format, setFormat] = useState<ControleFormat>('written');

  const subjectQuizPools = useMemo(
    () => quizPools.filter((p) => p.subject === subject),
    [quizPools, subject]
  );
  const subjectExPools = useMemo(
    () => exercisePools.filter((p) => p.subject === subject),
    [exercisePools, subject]
  );

  const chapterOptions = useMemo(() => {
    const map = new Map<
      string,
      { slug: string; number: number; title: string; qCount: number; exCount: number }
    >();
    for (const p of subjectQuizPools) {
      map.set(p.chapterSlug, {
        slug: p.chapterSlug,
        number: p.chapterNumber,
        title: p.chapterTitle,
        qCount: p.questions.length,
        exCount: 0,
      });
    }
    for (const p of subjectExPools) {
      const prev = map.get(p.chapterSlug);
      if (prev) {
        prev.exCount = p.exercices.length;
        prev.number = p.chapterNumber;
      } else {
        map.set(p.chapterSlug, {
          slug: p.chapterSlug,
          number: p.chapterNumber,
          title: p.chapterTitle,
          qCount: 0,
          exCount: p.exercices.length,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => a.number - b.number);
  }, [subjectQuizPools, subjectExPools]);

  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(() =>
    chapterOptions.map((c) => c.slug)
  );
  const [questionLimit, setQuestionLimit] = useState<number>(10);
  const [exerciseLimit, setExerciseLimit] = useState<number>(2);
  const [longOnly, setLongOnly] = useState<boolean>(true);
  const [variableMode, setVariableMode] = useState<boolean>(false);
  const [blindMode, setBlindMode] = useState<boolean>(false);
  const [durationMin, setDurationMin] = useState<number>(60);

  const [phase, setPhase] = useState<'setup' | 'running' | 'summary'>('setup');
  const [examQuestions, setExamQuestions] = useState<ExamQuestion[]>([]);
  const [examExercises, setExamExercises] = useState<ExamExercise[]>([]);
  const [runningSection, setRunningSection] = useState<'written' | 'quiz'>('written');
  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [currentExIdx, setCurrentExIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, ExamAnswer>>({});
  const [partStatuses, setPartStatuses] = useState<Record<string, Record<string, PartSelfStatus>>>(
    {}
  );
  const [remainingSec, setRemainingSec] = useState(0);
  const [lastRecord, setLastRecord] = useState<ControleRecord | null>(null);
  const [evalMap, setEvalMap] = useState<Record<string, boolean>>({});

  const startTimeRef = useRef<number>(0);
  const submittedRef = useRef<boolean>(false);

  const handleChangeSubject = (nextSubject: SubjectId) => {
    setSubject(nextSubject);
    const slugs = new Set<string>();
    for (const p of quizPools) if (p.subject === nextSubject) slugs.add(p.chapterSlug);
    for (const p of exercisePools) if (p.subject === nextSubject) slugs.add(p.chapterSlug);
    setSelectedSlugs(Array.from(slugs));
  };

  const handleChangeFormat = (nextFormat: ControleFormat) => {
    setFormat(nextFormat);
    if (nextFormat === 'quiz') setDurationMin(15);
    else if (nextFormat === 'written') setDurationMin(60);
    else setDurationMin(90);
  };

  const toggleSlug = (slug: string) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const availableQuizCount = useMemo(
    () =>
      subjectQuizPools
        .filter((p) => selectedSlugs.includes(p.chapterSlug))
        .reduce((acc, p) => acc + p.questions.length, 0),
    [subjectQuizPools, selectedSlugs]
  );

  const availableExCount = useMemo(
    () =>
      subjectExPools
        .filter((p) => selectedSlugs.includes(p.chapterSlug))
        .reduce((acc, p) => acc + p.exercices.length, 0),
    [subjectExPools, selectedSlugs]
  );

  const canStart =
    (format === 'quiz' && availableQuizCount > 0) ||
    (format === 'written' && availableExCount > 0) ||
    (format === 'mixed' && (availableQuizCount > 0 || availableExCount > 0));

  const finishExam = useCallback(
    (timedOut: boolean) => {
      if (submittedRef.current) return;
      submittedRef.current = true;

      const perChapter: Record<string, { correct: number; total: number }> = {};
      const nextEval: Record<string, boolean> = {};
      let earnedUnits = 0;
      let totalUnits = 0;

      // 1. Score QCM / numeric questions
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
        totalUnits += 1;
        if (isCorrect) earnedUnits += 1;

        if (!perChapter[item.chapterSlug]) {
          perChapter[item.chapterSlug] = { correct: 0, total: 0 };
        }
        perChapter[item.chapterSlug].total += 1;
        if (isCorrect) perChapter[item.chapterSlug].correct += 1;
      }

      // 2. Score written exercise steps (ok = 1, partial = 0.5, wrong/unmarked = 0)
      for (const exItem of examExercises) {
        const exMap = partStatuses[exItem.exercise.id] ?? {};
        if (!perChapter[exItem.chapterSlug]) {
          perChapter[exItem.chapterSlug] = { correct: 0, total: 0 };
        }
        for (const part of exItem.exercise.parts) {
          const st = exMap[part.id];
          totalUnits += 1;
          perChapter[exItem.chapterSlug].total += 1;
          if (st === 'ok') {
            earnedUnits += 1;
            perChapter[exItem.chapterSlug].correct += 1;
          } else if (st === 'partial') {
            earnedUnits += 0.5;
            perChapter[exItem.chapterSlug].correct += 0.5;
          }
        }
      }

      const elapsedSec = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
      const score20 = totalUnits > 0 ? Math.round((earnedUnits / totalUnits) * 20 * 10) / 10 : 0;

      const chapterSlugs = Array.from(
        new Set([
          ...examQuestions.map((e) => e.chapterSlug),
          ...examExercises.map((e) => e.chapterSlug),
        ])
      );

      const record: ControleRecord = {
        id: `ctrl-${Date.now()}`,
        dateIso: new Date().toISOString(),
        subject,
        chapterSlugs,
        durationSec: elapsedSec,
        timeLimitSec: durationMin * 60,
        score20,
        correctCount: Math.round(earnedUnits * 10) / 10,
        totalCount: totalUnits,
        perChapter,
        timedOut,
      };

      setEvalMap(nextEval);
      setLastRecord(record);
      addControleRecord(record);
      setPhase('summary');
    },
    [examQuestions, examExercises, answers, partStatuses, subject, durationMin, addControleRecord]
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

  const formulasBySlug = useMemo(() => {
    const m = new Map<string, string>();
    for (const p of exercisePools) m.set(`${p.subject}/${p.chapterSlug}`, p.formulasHtml);
    return m;
  }, [exercisePools]);

  const launchPreset = (
    presetSubject: SubjectId,
    exCount: number,
    minutes: number,
    useVariable: boolean
  ) => {
    setSubject(presetSubject);
    setFormat('written');
    setExerciseLimit(exCount);
    setDurationMin(minutes);
    setVariableMode(useVariable);

    const allSlugsForSubj = exercisePools
      .filter((p) => p.subject === presetSubject)
      .map((p) => p.chapterSlug);
    setSelectedSlugs(allSlugsForSubj);

    let pickedEx: ExamExercise[] = [];
    if (useVariable) {
      const generated = generateParametricExercisesForSubject(presetSubject, allSlugsForSubj, exCount);
      pickedEx = generated.map((g) => ({
        exercise: g.exercise,
        chapterSlug: g.chapterSlug,
        chapterTitle: g.chapterTitle,
        formulasHtml: formulasBySlug.get(`${presetSubject}/${g.chapterSlug}`) ?? '',
      }));
    } else {
      const pool: ExamExercise[] = [];
      for (const p of exercisePools) {
        if (p.subject !== presetSubject) continue;
        for (const ex of p.exercices) {
          if (ex.parts.length >= 5) {
            pool.push({
              exercise: ex,
              chapterSlug: p.chapterSlug,
              chapterTitle: p.chapterTitle,
              formulasHtml: p.formulasHtml,
            });
          }
        }
      }
      for (let i = pool.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      pickedEx = pool.slice(0, Math.min(exCount, pool.length));
    }

    if (pickedEx.length === 0) return;
    submittedRef.current = false;
    startTimeRef.current = Date.now();
    setExamQuestions([]);
    setExamExercises(pickedEx);
    setRunningSection('written');
    setAnswers({});
    setPartStatuses({});
    setEvalMap({});
    setCurrentQIdx(0);
    setCurrentExIdx(0);
    setRemainingSec(minutes * 60);
    setPhase('running');
  };

  const launchLgfDs = (preset: LgfDsPreset) => {
    setSubject(preset.subject);
    setFormat('written');
    setVariableMode(false);
    setDurationMin(preset.durationMinutes);

    const slugs = Array.from(new Set(preset.exercices.map((e) => e.chapterSlug)));
    setSelectedSlugs(slugs);

    const pickedEx: ExamExercise[] = preset.exercices.map((item) => ({
      exercise: item.exercise,
      chapterSlug: item.chapterSlug,
      chapterTitle: item.chapterTitle,
      formulasHtml: formulasBySlug.get(`${preset.subject}/${item.chapterSlug}`) ?? '',
    }));

    if (pickedEx.length === 0) return;
    submittedRef.current = false;
    startTimeRef.current = Date.now();
    setExamQuestions([]);
    setExamExercises(pickedEx);
    setRunningSection('written');
    setAnswers({});
    setPartStatuses({});
    setEvalMap({});
    setCurrentQIdx(0);
    setCurrentExIdx(0);
    setRemainingSec(preset.durationMinutes * 60);
    setPhase('running');
  };

  const regenerateCurrentExercise = () => {
    const current = examExercises[currentExIdx];
    if (!current) return;
    const tpl = PARAMETRIC_TEMPLATES.find(
      (t) => t.subject === subject && t.chapterSlug === current.chapterSlug
    );
    if (!tpl) return;
    const freshEx = tpl.generate();
    setExamExercises((prev) =>
      prev.map((item, idx) => (idx === currentExIdx ? { ...item, exercise: freshEx } : item))
    );
  };

  const startExam = () => {
    const qPool: ExamQuestion[] = [];
    if (format === 'quiz' || format === 'mixed') {
      for (const p of subjectQuizPools) {
        if (!selectedSlugs.includes(p.chapterSlug)) continue;
        for (const q of p.questions) {
          qPool.push({ question: q, chapterSlug: p.chapterSlug, chapterTitle: p.chapterTitle });
        }
      }
      for (let i = qPool.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [qPool[i], qPool[j]] = [qPool[j], qPool[i]];
      }
    }

    const exPool: ExamExercise[] = [];
    if (format === 'written' || format === 'mixed') {
      if (variableMode) {
        const generated = generateParametricExercisesForSubject(
          subject,
          selectedSlugs,
          exerciseLimit
        );
        for (const g of generated) {
          exPool.push({
            exercise: g.exercise,
            chapterSlug: g.chapterSlug,
            chapterTitle: g.chapterTitle,
            formulasHtml: formulasBySlug.get(`${subject}/${g.chapterSlug}`) ?? '',
          });
        }
      }
      if (exPool.length === 0) {
        for (const p of subjectExPools) {
          if (!selectedSlugs.includes(p.chapterSlug)) continue;
          for (const ex of p.exercices) {
            exPool.push({
              exercise: ex,
              chapterSlug: p.chapterSlug,
              chapterTitle: p.chapterTitle,
              formulasHtml: p.formulasHtml,
            });
          }
        }
        // If longOnly is enabled, keep only full Bac/DS subjects (>= 5 questions) when available
        const longPool = exPool.filter((e) => e.exercise.parts.length >= 5);
        const effectivePool = longOnly && longPool.length > 0 ? longPool : exPool;
        effectivePool.sort((a, b) => {
          const scoreA =
            a.exercise.parts.length * 3 +
            (a.exercise.isAnnale ? 3 : 0) +
            (a.exercise.difficulty === 'bac' ? 2 : 0);
          const scoreB =
            b.exercise.parts.length * 3 +
            (b.exercise.isAnnale ? 3 : 0) +
            (b.exercise.difficulty === 'bac' ? 2 : 0);
          return scoreB - scoreA;
        });
        const topSlice = effectivePool.slice(0, Math.max(exerciseLimit * 2, 4));
        for (let i = topSlice.length - 1; i > 0; i -= 1) {
          const j = Math.floor(Math.random() * (i + 1));
          [topSlice[i], topSlice[j]] = [topSlice[j], topSlice[i]];
        }
        exPool.length = 0;
        exPool.push(...topSlice, ...effectivePool.slice(topSlice.length));
      }
    }

    const pickedQ = qPool.slice(0, Math.min(questionLimit, qPool.length));
    const pickedEx = exPool.slice(0, Math.min(exerciseLimit, exPool.length));

    if (pickedQ.length === 0 && pickedEx.length === 0) return;

    submittedRef.current = false;
    startTimeRef.current = Date.now();
    setExamQuestions(pickedQ);
    setExamExercises(pickedEx);
    setRunningSection(pickedEx.length > 0 ? 'written' : 'quiz');
    setAnswers({});
    setPartStatuses({});
    setEvalMap({});
    setCurrentQIdx(0);
    setCurrentExIdx(0);
    setRemainingSec(durationMin * 60);
    setPhase('running');
  };

  if (quizPools.length === 0 && exercisePools.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="rounded-2xl border border-border bg-surface p-8 text-center text-sm text-ink-muted">
          Aucun contenu disponible pour lancer un contrôle blanc.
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
              Entraîne-toi avec de vrais gros sujets de Bac/DS à faire à l’écrit (annales ou sujets
              à <strong>valeurs variables à l’infini</strong>), avec « Trou de formule ? » et
              correction étape par étape.
            </p>

            {/* Quick Presets: Grands Contrôles Complets */}
            <div className="mt-6 rounded-xl border border-border bg-subtle/50 p-4">
              <p className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                <Sparkles className="h-3.5 w-3.5 text-accent-math" />
                <span>Lancement rapide — Grands Contrôles & Bac Blancs</span>
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => launchPreset('mathematiques', 3, 120, true)}
                  className="rounded-xl border border-border bg-surface px-3.5 py-2.5 text-left transition-colors hover:border-ink"
                >
                  <p className="text-xs font-semibold text-ink">
                    DS Complet Maths — 2h (valeurs variables)
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-muted">
                    3 gros sujets de 6 questions régénérés à chaque clic
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => launchPreset('mathematiques', 4, 240, false)}
                  className="rounded-xl border border-border bg-surface px-3.5 py-2.5 text-left transition-colors hover:border-ink"
                >
                  <p className="text-xs font-semibold text-ink">
                    Bac Blanc Maths — 4h (Annales & sujets complets)
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-muted">
                    4 gros sujets (6–7 questions chacun) sur tout le programme
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => launchPreset('physique-chimie', 3, 120, true)}
                  className="rounded-xl border border-border bg-surface px-3.5 py-2.5 text-left transition-colors hover:border-ink"
                >
                  <p className="text-xs font-semibold text-ink">
                    DS Complet Physique-Chimie — 2h (valeurs variables)
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-muted">
                    3 gros sujets de 6 questions (Chimie, Mécanique, Ondes)
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => launchPreset('physique-chimie', 4, 210, false)}
                  className="rounded-xl border border-border bg-surface px-3.5 py-2.5 text-left transition-colors hover:border-ink"
                >
                  <p className="text-xs font-semibold text-ink">
                    Bac Blanc Physique-Chimie — 3h30 (Annales Labolycée)
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-muted">
                    4 gros sujets officiels complets (6–7 questions chacun)
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => launchPreset('philosophie', 2, 240, false)}
                  className="rounded-xl border border-border bg-surface px-3.5 py-2.5 text-left transition-colors hover:border-ink"
                >
                  <p className="text-xs font-semibold text-ink">
                    Bac Blanc Philosophie — 4h (Dissertation & Explication)
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-muted">
                    2 sujets guidés en 6 étapes (Conscience/Liberté, Bonheur, Méthode LGF)
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => launchPreset('histoire', 2, 120, false)}
                  className="rounded-xl border border-border bg-surface px-3.5 py-2.5 text-left transition-colors hover:border-ink"
                >
                  <p className="text-xs font-semibold text-ink">
                    DS Complet Histoire — 2h (Crise de 1929, Totalitarismes, WW2)
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-muted">
                    Question problématisée + Étude critique de document
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => launchPreset('geographie', 2, 120, false)}
                  className="rounded-xl border border-border bg-surface px-3.5 py-2.5 text-left transition-colors hover:border-ink"
                >
                  <p className="text-xs font-semibold text-ink">
                    DS Complet Géographie — 2h (Mers et océans)
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-muted">
                    Question problématisée + Étude de cartes / Océan Arctique
                  </p>
                </button>
              </div>
            </div>

            {/* Vrais D.S.T. inspirés des contrôles donnés à LGF */}
            <div className="mt-5 rounded-xl border border-accent-math/25 bg-accent-math/5 p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent-math">
                  <ClipboardCheck className="h-3.5 w-3.5" />
                  <span>Vrais D.S.T. donnés à LGF (Maths — sujets complets notés sur 20)</span>
                </p>
                <span className="text-[11px] text-ink-muted">
                  Basés sur les DS1 à DS5 de Terminale à LGF
                </span>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {LGF_DS_PRESETS.map((ds) => {
                  const hours = Math.floor(ds.durationMinutes / 60);
                  const mins = ds.durationMinutes % 60;
                  const durationLabel =
                    hours > 0
                      ? `${hours}h${mins > 0 ? String(mins).padStart(2, '0') : ''}`
                      : `${mins} min`;
                  const totalParts = ds.exercices.reduce(
                    (acc, item) => acc + item.exercise.parts.length,
                    0
                  );
                  return (
                    <button
                      key={ds.id}
                      type="button"
                      data-testid={`lgf-ds-${ds.id}`}
                      onClick={() => launchLgfDs(ds)}
                      className="group flex flex-col justify-between rounded-xl border border-border bg-surface p-3.5 text-left transition-all hover:border-accent-math hover:shadow-xs"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-md bg-accent-math/10 px-2 py-0.5 text-[11px] font-semibold text-accent-math">
                            {ds.code}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-muted">
                            <Clock className="h-3 w-3" />
                            {durationLabel} · /{ds.totalPoints}
                          </span>
                        </div>
                        <p className="mt-2 text-xs font-semibold leading-snug text-ink group-hover:text-accent-math">
                          {ds.title}
                        </p>
                        <p className="mt-1 text-[11px] leading-snug text-ink-muted">
                          {ds.subtitle}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1">
                          {Array.from(new Set(ds.exercices.map((e) => e.chapterTitle))).map((chTitle) => (
                            <span
                              key={chTitle}
                              className="rounded-md border border-border-subtle bg-subtle px-1.5 py-0.5 text-[10px] font-medium text-ink-secondary"
                            >
                              {chTitle.split(':')[0]?.trim()}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="mt-2.5 text-[11px] font-medium text-ink-secondary">
                        {ds.exercices.length} gros blocs · {totalParts} questions corrigées →
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 1. Format */}
            <div className="mt-6">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                1. Type de contrôle
              </p>
              <div className="grid gap-2.5 sm:grid-cols-3">
                {(
                  [
                    {
                      id: 'written',
                      title: 'Sujet Écrit (Type DS / Bac)',
                      desc: 'Gros exercices rédigés sur feuille, correction par étape & trou de formule',
                      icon: <FileText className="h-4 w-4" />,
                    },
                    {
                      id: 'mixed',
                      title: 'Bac Blanc Mixte',
                      desc: 'Questions rapides (QCM) + gros exercices à faire à l’écrit',
                      icon: <Layers className="h-4 w-4" />,
                    },
                    {
                      id: 'quiz',
                      title: 'QCM & Calcul rapide',
                      desc: 'Série chronométrée auto-corrigée pour tester tes réflexes',
                      icon: <ListChecks className="h-4 w-4" />,
                    },
                  ] as const
                ).map((item) => {
                  const active = format === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-testid={`format-${item.id}`}
                      onClick={() => handleChangeFormat(item.id)}
                      className={`rounded-xl border p-3.5 text-left transition-all ${
                        active
                          ? 'border-ink bg-subtle/80 text-ink ring-1 ring-ink/20'
                          : 'border-border bg-surface text-ink-secondary hover:bg-subtle/40'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                        {item.icon}
                        <span>{item.title}</span>
                      </div>
                      <p className="mt-1 text-xs leading-snug text-ink-muted">{item.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Subject selector */}
            <div className="mt-6">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                2. Matière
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

            {/* 3. Chapter selector */}
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  3. Chapitres inclus ({selectedSlugs.length}/{chapterOptions.length})
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedSlugs(
                      selectedSlugs.length === chapterOptions.length
                        ? []
                        : chapterOptions.map((c) => c.slug)
                    )
                  }
                  className="text-xs font-medium text-ink-secondary underline hover:text-ink"
                >
                  {selectedSlugs.length === chapterOptions.length
                    ? 'Tout désélectionner'
                    : 'Tout sélectionner'}
                </button>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {chapterOptions.map((ch) => {
                  const checked = selectedSlugs.includes(ch.slug);
                  return (
                    <label
                      key={ch.slug}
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
                          onChange={() => toggleSlug(ch.slug)}
                          className="h-4 w-4 shrink-0 rounded border-border"
                        />
                        <span className="shrink-0 rounded-md bg-subtle px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink-secondary">
                          Ch. {ch.number}
                        </span>
                        <span className="truncate font-medium">{ch.title}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[11px] text-ink-muted">
                        {ch.exCount} ex · {ch.qCount} q
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* 4. Volume & Duration */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {(format === 'written' || format === 'mixed') && (
                <div className="space-y-3">
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Nombre de gros sujets écrits
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {[1, 2, 3, 4].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setExerciseLimit(n)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                            exerciseLimit === n
                              ? 'border-ink bg-ink text-canvas'
                              : 'border-border bg-surface text-ink-secondary hover:bg-subtle'
                          }`}
                        >
                          {n} sujet{n > 1 ? 's' : ''}
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="flex cursor-pointer items-center gap-2 text-xs text-ink-secondary">
                    <input
                      type="checkbox"
                      checked={longOnly}
                      onChange={(e) => setLongOnly(e.target.checked)}
                      className="h-3.5 w-3.5 rounded border-border"
                    />
                    <span>Uniquement les vrais gros sujets complets (≥ 5 questions)</span>
                  </label>

                  <label className="flex cursor-pointer items-center gap-2 text-xs text-ink-secondary">
                    <input
                      type="checkbox"
                      data-testid="variable-mode-toggle"
                      checked={variableMode}
                      onChange={(e) => setVariableMode(e.target.checked)}
                      className="h-3.5 w-3.5 rounded border-border"
                    />
                    <span>
                      <strong>Sujets à valeurs variables</strong> (nouvelles données générées à
                      chaque fois)
                    </span>
                  </label>
                </div>
              )}

              {(format === 'quiz' || format === 'mixed') && (
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Nombre de questions QCM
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
              )}

              <div className="sm:col-span-2">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Durée du chronomètre (choix libre jusqu’à 4h)
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { m: 30, label: '30 min' },
                    { m: 60, label: '1h' },
                    { m: 90, label: '1h30' },
                    { m: 120, label: '2h' },
                    { m: 210, label: '3h30 (PC)' },
                    { m: 240, label: '4h (Maths)' },
                  ].map((opt) => (
                    <button
                      key={opt.m}
                      type="button"
                      onClick={() => setDurationMin(opt.m)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                        durationMin === opt.m
                          ? 'border-ink bg-ink text-canvas'
                          : 'border-border bg-surface text-ink-secondary hover:bg-subtle'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                  <div className="flex items-center gap-1.5 rounded-lg border border-border bg-canvas px-2.5 py-1 text-xs">
                    <span className="text-ink-muted">Perso :</span>
                    <input
                      type="number"
                      min={5}
                      max={300}
                      value={durationMin}
                      onChange={(e) =>
                        setDurationMin(Math.min(300, Math.max(5, Number(e.target.value) || 30)))
                      }
                      aria-label="Durée personnalisée en minutes"
                      className="w-14 bg-transparent text-right font-mono font-semibold text-ink focus:outline-none"
                    />
                    <span className="text-ink-muted">min</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5">
              <p className="text-xs text-ink-secondary">
                Disponible sur la sélection :{' '}
                <strong className="text-ink">{availableExCount}</strong> exercice
                {availableExCount > 1 ? 's' : ''} ·{' '}
                <strong className="text-ink">{availableQuizCount}</strong> QCM
              </p>
              <button
                type="button"
                data-testid="start-controle-btn"
                disabled={!canStart}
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
                        ({rec.correctCount}/{rec.totalCount} pts · {formatClock(rec.durationSec)})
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

      {phase === 'running' && (
        <div className="space-y-5">
          {/* Top bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-5 py-3.5 shadow-xs">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <ClipboardCheck className="h-4 w-4 text-ink-muted" />
              <span className="font-semibold text-ink">
                {SUBJECTS[subject].shortLabel} — Contrôle Blanc
              </span>
              {examExercises.length > 0 && examQuestions.length > 0 && (
                <div className="flex gap-1 rounded-lg border border-border bg-subtle p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setRunningSection('written')}
                    className={`rounded-md px-2.5 py-1 font-medium ${
                      runningSection === 'written' ? 'bg-surface text-ink shadow-2xs' : 'text-ink-muted'
                    }`}
                  >
                    Écrit ({examExercises.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setRunningSection('quiz')}
                    className={`rounded-md px-2.5 py-1 font-medium ${
                      runningSection === 'quiz' ? 'bg-surface text-ink shadow-2xs' : 'text-ink-muted'
                    }`}
                  >
                    QCM ({examQuestions.length})
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setBlindMode((b) => !b)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-subtle px-2.5 py-1 text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
                title="Masquer les noms de chapitres pendant le chrono pour s'entraîner comme au vrai Bac"
              >
                {blindMode ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                <span className="hidden sm:inline">
                  {blindMode ? 'Afficher chapitres' : 'Mode aveugle'}
                </span>
              </button>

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
                Terminer & noter /20
              </button>
            </div>
          </div>

          {/* Written Exercises Section */}
          {runningSection === 'written' && examExercises.length > 0 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-2">
                  {examExercises.map((exItem, idx) => (
                    <button
                      key={exItem.exercise.id}
                      type="button"
                      onClick={() => setCurrentExIdx(idx)}
                      className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors ${
                        idx === currentExIdx
                          ? 'border-ink bg-ink text-canvas'
                          : 'border-border bg-surface text-ink-secondary hover:bg-subtle'
                      }`}
                    >
                      Exercice {idx + 1}
                      {!blindMode && ` · ${exItem.chapterTitle}`}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {!blindMode && examExercises[currentExIdx] && (
                    <Link
                      href={`/matiere/${subject}/${examExercises[currentExIdx].chapterSlug}/`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-ink-muted hover:text-ink"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Fiche : {examExercises[currentExIdx].chapterTitle}</span>
                    </Link>
                  )}

                  {examExercises[currentExIdx] &&
                    PARAMETRIC_TEMPLATES.some(
                      (t) =>
                        t.subject === subject &&
                        t.chapterSlug === examExercises[currentExIdx].chapterSlug
                    ) && (
                      <button
                        type="button"
                        data-testid="regenerate-values-btn"
                        onClick={regenerateCurrentExercise}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/35 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-700 transition-colors hover:bg-indigo-500/20 dark:text-indigo-300"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        <span>Nouvelles valeurs</span>
                      </button>
                    )}
                </div>
              </div>

              {examExercises[currentExIdx] && (
                <ExerciseRunner
                  exercise={examExercises[currentExIdx].exercise}
                  subject={subject}
                  formulasHtml={examExercises[currentExIdx].formulasHtml}
                  partStatuses={partStatuses[examExercises[currentExIdx].exercise.id] ?? {}}
                  onPartStatusChange={(partId, st) =>
                    setPartStatuses((prev) => ({
                      ...prev,
                      [examExercises[currentExIdx].exercise.id]: {
                        ...(prev[examExercises[currentExIdx].exercise.id] ?? {}),
                        [partId]: st,
                      },
                    }))
                  }
                />
              )}
            </div>
          )}

          {/* QCM Section */}
          {runningSection === 'quiz' && examQuestions[currentQIdx] && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {examQuestions.map((item, idx) => {
                  const ans = answers[item.question.id];
                  const answered =
                    ans?.choiceIdx !== undefined || Boolean(ans?.numericText?.trim());
                  const isCurrent = idx === currentQIdx;
                  return (
                    <button
                      key={item.question.id}
                      type="button"
                      onClick={() => setCurrentQIdx(idx)}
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

              {(() => {
                const current = examQuestions[currentQIdx].question;
                const currentAns = answers[current.id];
                return (
                  <div className="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8">
                    <p className="mb-2 text-xs font-medium text-ink-muted">
                      {examQuestions[currentQIdx].chapterTitle} · {current.notion}
                    </p>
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
                        disabled={currentQIdx === 0}
                        onClick={() => setCurrentQIdx((i) => Math.max(0, i - 1))}
                        className="rounded-xl border border-border bg-surface px-4 py-2 text-xs font-medium text-ink-secondary hover:bg-subtle disabled:opacity-40"
                      >
                        ← Précédente
                      </button>
                      {currentQIdx + 1 < examQuestions.length ? (
                        <button
                          type="button"
                          onClick={() => setCurrentQIdx((i) => i + 1)}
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
                          Terminer & noter /20 →
                        </button>
                      )}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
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
              {lastRecord.correctCount} / {lastRecord.totalCount} points · Durée :{' '}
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

          {examExercises.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-ink">Bilan des exercices écrits</h2>
              {examExercises.map((exItem) => {
                const stMap = partStatuses[exItem.exercise.id] ?? {};
                return (
                  <div
                    key={exItem.exercise.id}
                    className="rounded-xl border border-border bg-surface p-4 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold text-ink">{exItem.exercise.title}</p>
                      <Link
                        href={`/matiere/${subject}/${exItem.chapterSlug}/`}
                        className="inline-flex items-center gap-1 rounded-lg border border-border bg-subtle px-2.5 py-1 text-[11px] font-medium text-ink-secondary transition-colors hover:border-ink-muted hover:text-ink"
                      >
                        <BookOpen className="h-3 w-3" />
                        <span>Revoir : {exItem.chapterTitle}</span>
                      </Link>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {exItem.exercise.parts.map((p, idx) => {
                        const st = stMap[p.id];
                        return (
                          <span
                            key={p.id}
                            className={`rounded-md border px-2 py-0.5 ${
                              st === 'ok'
                                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                                : st === 'partial'
                                  ? 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300'
                                  : 'border-border bg-subtle text-ink-muted'
                            }`}
                          >
                            Q{idx + 1} :{' '}
                            {st === 'ok' ? 'Réussi' : st === 'partial' ? 'Partiel' : 'À revoir'}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {examQuestions.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-ink">Correction détaillée QCM</h2>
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
          )}
        </div>
      )}
    </div>
  );
}
