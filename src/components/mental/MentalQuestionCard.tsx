'use client';

import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  RefreshCw,
  XCircle,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { MathText } from '@/components/ui/MathText';
import { checkMathAnswer } from '@/lib/math-eval';
import type {
  MentalQuestion,
  MentalVisual,
  TreeBranchKey,
} from '@/lib/mental-math/registry';
import {
  getSimpleExplainersForChapter,
  type SimpleExplainerItem,
} from '@/lib/simple-explainers';
import { SUBJECTS } from '@/lib/subjects';

export type MentalFeedback =
  | { kind: 'idle' }
  | { kind: 'correct' }
  | { kind: 'wrong'; detail?: string };

interface MentalQuestionCardProps {
  question: MentalQuestion;
  chapterTitle?: string;
  poolSize?: number;
  /** Ancres TOC du cours correspondant pour pointer vers le passage précis */
  courseToc?: Array<{ id: string; text: string }>;
  onOutcome: (isCorrect: boolean) => void;
  onNext: () => void;
  /** Optionnel : quand on est déjà dans la page d'un chapitre, bascule sur l'onglet Cours et scrolle vers l'ancre */
  onOpenCourse?: (anchorId?: string) => void;
}

const TREE_KEYS: TreeBranchKey[] = ['a', 'notA', 'ba', 'notBA', 'bNotA', 'notBNotA'];

const PREMIERE_FALLBACK_EXPLAINERS: Array<{ keywords: string[]; item: SimpleExplainerItem }> = [
  {
    keywords: ['dériv', 'derive', 'polynôme', 'polynome'],
    item: {
      id: 'prem-deriv',
      formulaOrNotion: 'Dérivation usuelle : $(x^n)\' = n x^{n-1}$',
      visual: 'curve',
      inPlainFrench: 'Pour dériver une puissance $a x^n$, tu fais descendre l’exposant devant en multipliant et tu baisses l’exposant de $1$. Une constante seule donne toujours $0$.',
      whenToUse: 'Dès qu’on demande une dérivée $f\'(x)$, un sens de variation ou une équation de tangente.',
      realExample: '$(3x^4 - 5x + 7)\' = 12x^3 - 5$.',
    },
  },
  {
    keywords: ['discriminant', 'second degré', 'racine', 'delta', 'somme'],
    item: {
      id: 'prem-deg2',
      formulaOrNotion: 'Second degré : $\\Delta = b^2 - 4ac$ et somme $S = -\\frac{b}{a}$',
      visual: 'curve',
      inPlainFrench: 'Le signe de $\\Delta$ dit immédiatement combien il y a de racines ($2$ si $\\Delta > 0$, $1$ si $\\Delta = 0$, $0$ si $\\Delta < 0$). Et la somme des racines vaut toujours $-b/a$.',
      whenToUse: 'Pour résoudre $ax^2 + bx + c = 0$ ou connaître son signe sans calculatrice.',
      realExample: 'Pour $x^2 - 5x + 6 = 0$ : $\\Delta = 25 - 24 = 1$, somme $S = 5$, produit $P = 6$ (racines $2$ et $3$).',
    },
  },
  {
    keywords: ['trigo', 'cos', 'sin', 'cercle'],
    item: {
      id: 'prem-trigo',
      formulaOrNotion: 'Cercle trigonométrique : valeurs remarquables',
      visual: 'orbit',
      inPlainFrench: 'Sur le cercle de rayon $1$, $\\cos(\\theta)$ est l’abscisse (horizontal) et $\\sin(\\theta)$ est l’ordonnée (vertical). Retiens l’escalier $\\frac{1}{2} < \\frac{\\sqrt{2}}{2} < \\frac{\\sqrt{3}}{2}$.',
      whenToUse: 'Pour lire instantanément $\\cos$ et $\\sin$ de $0, \\frac{\\pi}{6}, \\frac{\\pi}{4}, \\frac{\\pi}{3}, \\frac{\\pi}{2}, \\pi$.',
      realExample: 'À $\\frac{\\pi}{3}$ ($60^\\circ$), on est haut mais peu à droite : $\\cos(\\frac{\\pi}{3}) = \\frac{1}{2}$ et $\\sin(\\frac{\\pi}{3}) = \\frac{\\sqrt{3}}{2}$.',
    },
  },
  {
    keywords: ['exp', 'exponentielle'],
    item: {
      id: 'prem-exp',
      formulaOrNotion: 'Exponentielle : $e^a \\times e^b = e^{a+b}$ et $\\frac{e^a}{e^b} = e^{a-b}$',
      visual: 'curve',
      inPlainFrench: 'L’exponentielle transforme les produits en sommes d’exposants et les quotients en soustractions, exactement comme les puissances de $10$.',
      whenToUse: 'Pour simplifier une expression avec $e^x$ ou résoudre une équation.',
      realExample: '$\\frac{e^5 \\times e^2}{e^3} = e^{5 + 2 - 3} = e^4$.',
    },
  },
  {
    keywords: ['scalaire'],
    item: {
      id: 'prem-scal',
      formulaOrNotion: 'Produit scalaire : $\\overrightarrow{u}\\cdot\\overrightarrow{v} = \\|\\overrightarrow{u}\\|\\cdot\\|\\overrightarrow{v}\\|\\cdot\\cos(\\theta)$',
      visual: 'beam',
      inPlainFrench: 'Le produit scalaire mesure à quel point deux vecteurs pointent dans la même direction. S’ils sont perpendiculaires ($\\frac{\\pi}{2}$), il vaut $0$.',
      whenToUse: 'Pour calculer un angle, un travail de force ou prouver une orthogonalité.',
      realExample: 'Si $\\|\\overrightarrow{u}\\| = 4$, $\\|\\overrightarrow{v}\\| = 3$ et $\\theta = \\frac{\\pi}{3}$ : $4 \\times 3 \\times \\frac{1}{2} = 6$.',
    },
  },
];

function pickBestExplainer(question: MentalQuestion): SimpleExplainerItem | null {
  const haystack = `${question.notion} ${question.prompt}`.toLowerCase();

  // Cas spécial : Probabilités conditionnelles (Première) — rappel ciblé ultra-clair
  if (
    question.chapterSlug === 'schema-bernoulli' &&
    question.level === 'premiere'
  ) {
    return {
      id: 'quick-proba-cond',
      formulaOrNotion: 'Probabilités conditionnelles : $P_A(B) = \\dfrac{P(A \\cap B)}{P(A)}$',
      visual: 'decision',
      inPlainFrench:
        '« Sachant $A$ » signifie qu’on réduit l’univers uniquement à $A$ : on divise donc toujours par $P(A)$ (l’évènement en indice). Dans un arbre, un chemin se multiplie, deux chemins qui mènent au même résultat s’additionnent (probabilités totales), et les branches d’un même nœud somment à $1$.',
      whenToUse:
        'Dès qu’il y a un arbre pondéré, un tableau d’effectifs, une question d’indépendance ($P(A\\cap B) = P(A)P(B)$) ou une inversion $P_B(A)$ (Bayes).',
      realExample:
        'Si $P(A) = 0{,}4$ et $P(A\\cap B) = 0{,}12$, alors $P_A(B) = \\frac{0{,}12}{0{,}4} = \\frac{12}{40} = 0{,}3$.',
    };
  }

  if (question.chapterSlug === 'premiere-maths') {
    const found = PREMIERE_FALLBACK_EXPLAINERS.find((e) =>
      e.keywords.some((kw) => haystack.includes(kw))
    );
    return found?.item ?? PREMIERE_FALLBACK_EXPLAINERS[0]!.item;
  }

  const list = getSimpleExplainersForChapter(question.subject, question.chapterSlug);
  if (list.length === 0) return null;

  const words = haystack
    .replace(/[^a-zàâçéèêëîïôûùüÿñ0-9]+/g, ' ')
    .split(' ')
    .filter((w) => w.length >= 4);

  let best = list[0]!;
  let bestScore = -1;
  for (const item of list) {
    const target = `${item.formulaOrNotion} ${item.inPlainFrench} ${item.whenToUse}`.toLowerCase();
    let score = 0;
    for (const w of words) {
      if (target.includes(w)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }
  return best;
}

function normalizeForMatch(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function pickBestCourseHeading(
  question: MentalQuestion,
  toc?: Array<{ id: string; text: string }>
): { id: string; text: string } | null {
  // 1. Ancre explicite sur la question (priorité absolue)
  if (question.courseAnchor) {
    const matched = toc?.find((h) => h.id === question.courseAnchor);
    return matched ?? { id: question.courseAnchor, text: question.notion };
  }

  if (!toc || toc.length === 0) return null;

  // Exclure la section finale "À connaître par cœur" pour viser le vrai passage explicatif
  const candidates = toc.filter((h) => !normalizeForMatch(h.text).includes('par coeur'));
  const pool = candidates.length > 0 ? candidates : toc;

  // Cas spécial Probabilités conditionnelles (Première) -> pointe pile sur la sous-partie dédiée
  if (question.chapterSlug === 'schema-bernoulli' && question.level === 'premiere') {
    const condHeading = pool.find((h) =>
      normalizeForMatch(h.text).includes('probabilites conditionnelles')
    );
    if (condHeading) return condHeading;
  }

  const queryWords = normalizeForMatch(`${question.notion} ${question.prompt}`)
    .split(' ')
    .filter((w) => w.length >= 3);

  let best = pool[0]!;
  let bestScore = -1;
  for (const h of pool) {
    const target = normalizeForMatch(h.text);
    let score = 0;
    for (const w of queryWords) {
      if (target.includes(w)) score += w.length >= 5 ? 3 : 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = h;
    }
  }
  return best;
}

function StaticTreeSvg({
  n1,
  n2,
  probs,
}: {
  n1: string;
  n2: string;
  probs: Record<TreeBranchKey, string>;
}) {
  return (
    <div className="my-3 overflow-x-auto rounded-xl border border-border-subtle bg-surface p-3">
      <svg
        viewBox="0 0 540 246"
        className="mx-auto block w-full max-w-[500px] text-ink"
        aria-label="Arbre pondéré"
      >
        <g stroke="currentColor" strokeOpacity="0.45" strokeWidth="2">
          <line x1="34" y1="123" x2="196" y2="64" />
          <line x1="34" y1="123" x2="196" y2="182" />
          <line x1="234" y1="64" x2="442" y2="32" />
          <line x1="234" y1="64" x2="442" y2="96" />
          <line x1="234" y1="182" x2="442" y2="150" />
          <line x1="234" y1="182" x2="442" y2="214" />
        </g>

        <circle cx="34" cy="123" r="5" className="fill-indigo-600 dark:fill-indigo-400" />

        {/* Nœuds niveau 1 */}
        <circle cx="215" cy="64" r="18" className="fill-canvas stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="2" />
        <text x="215" y="69" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">{n1}</text>

        <circle cx="215" cy="182" r="18" className="fill-canvas stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="2" />
        <text x="215" y="188" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor" textDecoration="overline">{n1}</text>

        {/* Nœuds niveau 2 */}
        {[
          { y: 32, bar: false },
          { y: 96, bar: true },
          { y: 150, bar: false },
          { y: 214, bar: true },
        ].map((node, i) => (
          <g key={i}>
            <circle cx="460" cy={node.y} r="16" className="fill-canvas stroke-current" strokeOpacity="0.6" strokeWidth="1.8" />
            <text
              x="460"
              y={node.y + (node.bar ? 6 : 5)}
              textAnchor="middle"
              fontSize="13"
              fontWeight="700"
              fill="currentColor"
              textDecoration={node.bar ? 'overline' : undefined}
            >
              {n2}
            </text>
          </g>
        ))}

        {/* Étiquettes probabilités */}
        {[
          { x: 86, y: 68, val: probs.a },
          { x: 86, y: 154, val: probs.notA },
          { x: 312, y: 24, val: probs.ba },
          { x: 312, y: 78, val: probs.notBA },
          { x: 312, y: 142, val: probs.bNotA },
          { x: 312, y: 196, val: probs.notBNotA },
        ].map((lbl, i) => (
          <g key={i}>
            <rect
              x={lbl.x}
              y={lbl.y}
              width="58"
              height="24"
              rx="6"
              className="fill-indigo-50 stroke-indigo-300 dark:fill-indigo-950/80 dark:stroke-indigo-700"
              strokeWidth="1.2"
            />
            <text
              x={lbl.x + 29}
              y={lbl.y + 16}
              textAnchor="middle"
              fontSize="12.5"
              fontWeight="700"
              className="fill-indigo-700 dark:fill-indigo-200"
            >
              {lbl.val}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function ContingencyTableView({
  visual,
}: {
  visual: Extract<MentalVisual, { kind: 'contingency-table' }>;
}) {
  return (
    <div className="my-3 overflow-x-auto rounded-xl border border-border-subtle bg-surface p-3">
      <table className="mx-auto w-full max-w-md border-collapse text-center text-sm">
        <thead>
          <tr className="bg-subtle/80 text-ink">
            <th className="border border-border px-3 py-2 font-semibold" />
            <th className="border border-border px-3 py-2 font-semibold">
              <MathText text={`$${visual.colLabels[0]}$`} />
            </th>
            <th className="border border-border px-3 py-2 font-semibold">
              <MathText text={`$${visual.colLabels[1]}$`} />
            </th>
            <th className="border border-border px-3 py-2 font-semibold">Total</th>
          </tr>
        </thead>
        <tbody>
          {[0, 1].map((rowIdx) => (
            <tr key={rowIdx}>
              <th className="border border-border bg-subtle/50 px-3 py-2 font-semibold text-ink">
                <MathText text={`$${visual.rowLabels[rowIdx]}$`} />
              </th>
              {[0, 1].map((colIdx) => {
                const cell = visual.cells[rowIdx]![colIdx]!;
                const isMissing = cell === '?';
                return (
                  <td
                    key={colIdx}
                    className={`border border-border px-3 py-2 font-mono ${
                      isMissing
                        ? 'bg-amber-100 text-base font-extrabold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                        : 'text-ink'
                    }`}
                  >
                    {cell}
                  </td>
                );
              })}
              <td className="border border-border bg-subtle/30 px-3 py-2 font-mono font-semibold text-ink">
                {visual.rowTotals[rowIdx]}
              </td>
            </tr>
          ))}
          <tr className="bg-subtle/40 font-semibold">
            <th className="border border-border px-3 py-2 text-ink">Total</th>
            <td className="border border-border px-3 py-2 font-mono text-ink">
              {visual.colTotals[0]}
            </td>
            <td className="border border-border px-3 py-2 font-mono text-ink">
              {visual.colTotals[1]}
            </td>
            <td className="border border-border px-3 py-2 font-mono font-bold text-ink">
              {visual.grandTotal}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function LawTableView({
  visual,
}: {
  visual: Extract<MentalVisual, { kind: 'law-table' }>;
}) {
  const isMissingCell = (raw: string) => {
    const clean = raw.replace(/\$/g, '').trim();
    return clean === '?' || clean === 'p' || clean === 'g';
  };

  return (
    <div className="my-3 overflow-x-auto rounded-xl border border-border-subtle bg-surface p-3">
      <table className="mx-auto w-full max-w-md border-collapse text-center text-sm">
        <tbody>
          <tr>
            <th className="border border-border bg-subtle/80 px-3 py-2 font-semibold text-ink whitespace-nowrap">
              <MathText text={`$${visual.valueHeader ?? 'x_i'}$`} />
            </th>
            {visual.values.map((val, idx) => {
              const missing = isMissingCell(val);
              return (
                <td
                  key={idx}
                  className={`border border-border px-3 py-2 font-medium ${
                    missing
                      ? 'bg-amber-100 text-base font-extrabold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                      : 'text-ink'
                  }`}
                >
                  <MathText text={`$${val}$`} />
                </td>
              );
            })}
          </tr>
          <tr>
            <th className="border border-border bg-subtle/50 px-3 py-2 font-semibold text-ink whitespace-nowrap">
              <MathText text={`$${visual.probHeader ?? 'P(X = x_i)'}$`} />
            </th>
            {visual.probs.map((prob, idx) => {
              const missing = isMissingCell(prob);
              return (
                <td
                  key={idx}
                  className={`border border-border px-3 py-2 font-medium ${
                    missing
                      ? 'bg-amber-100 text-base font-extrabold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                      : 'text-ink'
                  }`}
                >
                  <MathText text={`$${prob}$`} />
                </td>
              );
            })}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export function MentalQuestionCard({
  question,
  chapterTitle,
  poolSize,
  courseToc,
  onOutcome,
  onNext,
  onOpenCourse,
}: MentalQuestionCardProps) {
  const [inputValue, setInputValue] = useState('');
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [treeValues, setTreeValues] = useState<Record<TreeBranchKey, string>>({
    a: '',
    notA: '',
    ba: '',
    notBA: '',
    bNotA: '',
    notBNotA: '',
  });
  const [treeResults, setTreeResults] = useState<Partial<Record<TreeBranchKey, boolean>>>({});
  const [feedback, setFeedback] = useState<MentalFeedback>({ kind: 'idle' });
  const [showTipBefore, setShowTipBefore] = useState(false);
  const [showQuickCourse, setShowQuickCourse] = useState(false);

  const router = useRouter();
  const quickExplainer = useMemo(() => pickBestExplainer(question), [question]);
  const bestHeading = useMemo(
    () => pickBestCourseHeading(question, courseToc),
    [question, courseToc]
  );
  const courseHref = useMemo(() => {
    if (question.chapterSlug === 'premiere-maths') return '/outils/';
    if (!bestHeading) {
      return `/matiere/${question.subject}/${question.chapterSlug}/?tab=cours`;
    }
    const encoded = encodeURIComponent(bestHeading.id);
    return `/matiere/${question.subject}/${question.chapterSlug}/?tab=cours&section=${encoded}#${encoded}`;
  }, [question.subject, question.chapterSlug, bestHeading]);

  // Indice sans spoiler avant validation : ne révèle jamais le résultat numérique de la question
  const spoilerFreeHint = useMemo(() => {
    if (question.hintBefore) return question.hintBefore;
    if (quickExplainer) {
      return `**Rappel méthode :** ${quickExplainer.formulaOrNotion}. ${quickExplainer.whenToUse}`;
    }
    return `Identifie la formule clé liée à **${question.notion}** puis simplifie les valeurs de tête sans calculatrice.`;
  }, [question.hintBefore, question.notion, quickExplainer]);

  const inputRef = useRef<HTMLInputElement | null>(null);

  // Réinitialise l'état local à chaque nouvelle question
  useEffect(() => {
    setInputValue('');
    setSelectedChoice(null);
    setTreeValues({ a: '', notA: '', ba: '', notBA: '', bNotA: '', notBNotA: '' });
    setTreeResults({});
    setFeedback({ kind: 'idle' });
    setShowTipBefore(false);
    setShowQuickCourse(false);

    if (
      question.inputKind !== 'mcq' &&
      question.inputKind !== 'tree' &&
      typeof window !== 'undefined' &&
      window.innerWidth >= 768
    ) {
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [question]);

  const handleValidateInput = useCallback(() => {
    if (feedback.kind !== 'idle' || !question.evalOptions) return;
    const raw = inputValue.trim();
    if (!raw) return;

    const result = checkMathAnswer(raw, question.evalOptions);
    if (result.isCorrect) {
      setFeedback({ kind: 'correct' });
      onOutcome(true);
    } else {
      setFeedback({
        kind: 'wrong',
        detail:
          result.status === 'invalid_syntax'
            ? 'Format non reconnu (ex. 0,6 ou 3/5).'
            : undefined,
      });
      onOutcome(false);
    }
  }, [feedback.kind, question.evalOptions, inputValue, onOutcome]);

  const handleValidateTree = useCallback(() => {
    if (feedback.kind !== 'idle' || !question.treeExercise) return;
    const results: Partial<Record<TreeBranchKey, boolean>> = {};
    let allOk = true;

    for (const key of TREE_KEYS) {
      const expected = question.treeExercise.branches[key].value;
      const raw = treeValues[key].trim();
      const res = checkMathAnswer(raw, {
        mode: 'numeric',
        expectedNumeric: expected,
        tolerance: 1e-3,
      });
      results[key] = res.isCorrect;
      if (!res.isCorrect) allOk = false;
    }

    setTreeResults(results);
    setFeedback({ kind: allOk ? 'correct' : 'wrong' });
    onOutcome(allOk);
  }, [feedback.kind, question.treeExercise, treeValues, onOutcome]);

  const handleSelectMcq = useCallback(
    (idx: number) => {
      if (feedback.kind !== 'idle' || question.inputKind !== 'mcq') return;
      setSelectedChoice(idx);
      const isCorrect = idx === question.correctIndex;
      setFeedback({ kind: isCorrect ? 'correct' : 'wrong' });
      onOutcome(isCorrect);
    },
    [feedback.kind, question.inputKind, question.correctIndex, onOutcome]
  );

  // Raccourcis clavier (Entrée après correction, C pour ouvrir le cours en cas d'erreur, 1-4 pour QCM)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'SELECT' || target.tagName === 'TEXTAREA');

      if (feedback.kind !== 'idle' && e.key === 'Enter') {
        e.preventDefault();
        onNext();
        return;
      }

      if (
        feedback.kind === 'wrong' &&
        !isTyping &&
        (e.key === 'c' || e.key === 'C') &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey
      ) {
        e.preventDefault();
        if (onOpenCourse) {
          onOpenCourse(bestHeading?.id);
        } else {
          router.push(courseHref, { scroll: false });
        }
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
  }, [
    feedback.kind,
    question.inputKind,
    question.choices?.length,
    onNext,
    handleSelectMcq,
    onOpenCourse,
    bestHeading?.id,
    router,
    courseHref,
  ]);

  const subjectMeta = SUBJECTS[question.subject];
  const allTreeFilled = TREE_KEYS.every((k) => treeValues[k].trim().length > 0);

  return (
    <section
      aria-live="polite"
      className="rounded-2xl border border-border bg-surface p-4 shadow-xs sm:p-6"
    >
      {/* En-tête de la carte */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ${subjectMeta.colors.badgeClass}`}
          >
            {subjectMeta.shortLabel}
          </span>
          {question.level === 'premiere' && (
            <span className="inline-flex items-center rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/50 dark:text-amber-300">
              Première
            </span>
          )}
          <span className="text-xs font-semibold text-ink">{question.notion}</span>
        </div>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-border bg-canvas px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:bg-subtle hover:text-ink"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>Nouvelles valeurs</span>
        </button>
      </div>

      {chapterTitle && <p className="mt-1 text-[11px] text-ink-muted">{chapterTitle}</p>}

      {/* Énoncé */}
      <div className="mt-3.5 overflow-x-auto rounded-xl border border-border-subtle bg-canvas/70 p-4 text-[15px] leading-relaxed text-ink sm:p-5 sm:text-base">
        <MathText text={question.prompt} as="div" />
      </div>

      {/* Visuel optionnel (Arbre SVG ou Tableau d'effectifs) */}
      {question.visual?.kind === 'tree-static' && (
        <StaticTreeSvg
          n1={question.visual.n1}
          n2={question.visual.n2}
          probs={question.visual.probs}
        />
      )}
      {question.visual?.kind === 'contingency-table' && (
        <ContingencyTableView visual={question.visual} />
      )}
      {question.visual?.kind === 'law-table' && <LawTableView visual={question.visual} />}

      {/* Mode 1 : QCM */}
      {question.inputKind === 'mcq' && question.choices && (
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
      )}

      {/* Mode 2 : Arbre interactif 6 branches (ultra-lisible sur iPhone + schéma SVG) */}
      {question.inputKind === 'tree' && question.treeExercise && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (feedback.kind === 'idle') handleValidateTree();
            else onNext();
          }}
          className="mt-4 space-y-3"
        >
          <StaticTreeSvg
            n1={question.treeExercise.n1}
            n2={question.treeExercise.n2}
            probs={{
              a: treeValues.a || '?',
              notA: treeValues.notA || '?',
              ba: treeValues.ba || '?',
              notBA: treeValues.notBA || '?',
              bNotA: treeValues.bNotA || '?',
              notBNotA: treeValues.notBNotA || '?',
            }}
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { title: '1er nœud (somme = 1)', keys: ['a', 'notA'] as TreeBranchKey[] },
              { title: `Depuis ${question.treeExercise.n1} (somme = 1)`, keys: ['ba', 'notBA'] as TreeBranchKey[] },
              { title: `Depuis ${question.treeExercise.n1} barre (somme = 1)`, keys: ['bNotA', 'notBNotA'] as TreeBranchKey[] },
            ].map((group) => (
              <div
                key={group.title}
                className="rounded-xl border border-border-subtle bg-canvas/60 p-3"
              >
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                  {group.title}
                </p>
                <div className="space-y-2">
                  {group.keys.map((k) => {
                    const branch = question.treeExercise!.branches[k];
                    const status = treeResults[k];
                    const borderClass =
                      status === true
                        ? 'border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/30'
                        : status === false
                        ? 'border-rose-500 bg-rose-50/60 dark:bg-rose-950/30'
                        : 'border-border bg-surface';
                    return (
                      <label key={k} className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-ink">
                          <MathText text={`$${branch.label} =$`} />
                        </span>
                        <input
                          type="text"
                          inputMode="decimal"
                          autoComplete="off"
                          autoCorrect="off"
                          disabled={feedback.kind !== 'idle'}
                          value={treeValues[k]}
                          onChange={(e) =>
                            setTreeValues((prev) => ({ ...prev, [k]: e.target.value }))
                          }
                          placeholder="0,..."
                          className={`min-h-[44px] w-24 rounded-lg border px-2.5 py-1.5 text-center text-base font-semibold text-ink focus:border-indigo-500 focus:outline-none ${borderClass}`}
                        />
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end">
            {feedback.kind === 'idle' ? (
              <button
                type="submit"
                disabled={!allTreeFilled}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:opacity-40 sm:w-auto dark:bg-indigo-500 dark:hover:bg-indigo-400"
              >
                Vérifier les 6 branches
              </button>
            ) : (
              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-canvas transition-opacity hover:opacity-90 sm:w-auto"
              >
                <RefreshCw className="h-4 w-4" />
                Question suivante
              </button>
            )}
          </div>
        </form>
      )}

      {/* Mode 3 : Saisie numérique / expression */}
      {(question.inputKind === 'numeric' || question.inputKind === 'expression') && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (feedback.kind === 'idle') handleValidateInput();
            else onNext();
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
                Valider
              </button>
            ) : (
              <button
                type="submit"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-canvas transition-opacity hover:opacity-90"
              >
                <RefreshCw className="h-4 w-4" />
                Question suivante
              </button>
            )}
          </div>

          {/* Touches rapides iPhone (, / -) */}
          {feedback.kind === 'idle' && (
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-ink-muted">Touches rapides :</span>
                {[',', '/', '-'].map((sym) => (
                  <button
                    key={sym}
                    type="button"
                    onClick={() => {
                      setInputValue((v) => v + sym);
                      inputRef.current?.focus();
                    }}
                    className="flex h-9 min-w-[36px] items-center justify-center rounded-lg border border-border bg-canvas px-2.5 font-mono text-sm font-bold text-ink active:bg-subtle"
                  >
                    {sym}
                  </button>
                ))}
              </div>
              {question.inputHint && (
                <span className="text-[11px] text-ink-muted">{question.inputHint}</span>
              )}
            </div>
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
          {typeof poolSize === 'number' && (
            <span className="text-[11px] text-ink-muted">
              {poolSize} modèle{poolSize > 1 ? 's' : ''} actif{poolSize > 1 ? 's' : ''}
            </span>
          )}
        </div>
      )}

      {showTipBefore && feedback.kind === 'idle' && (
        <div className="mt-2.5 overflow-x-auto rounded-xl border border-amber-200/80 bg-amber-50/70 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-100 sm:text-sm">
          <MathText text={spoilerFreeHint} as="div" />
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

          {/* Boutons "Revoir le passage précis du cours" en cas d'erreur */}
          {feedback.kind === 'wrong' && (
            <div className="mt-3">
              <div className="flex flex-wrap items-center gap-2">
                {onOpenCourse ? (
                  <button
                    type="button"
                    onClick={() => onOpenCourse(bestHeading?.id)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-indigo-300 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-800 transition-colors hover:bg-indigo-100 dark:border-indigo-700/70 dark:bg-indigo-950/60 dark:text-indigo-200 dark:hover:bg-indigo-950/90 sm:text-sm"
                  >
                    <BookOpen className="h-4 w-4 shrink-0" />
                    <span>
                      Revoir cette notion dans le cours
                      {bestHeading ? ` (« ${bestHeading.text.replace(/\$[^$]*\$/g, '').trim().slice(0, 38)}… »)` : ''}
                    </span>
                    <kbd className="hidden rounded border border-indigo-300/80 bg-surface px-1.5 py-0.5 font-mono text-[10px] font-bold text-indigo-700 dark:border-indigo-700 dark:text-indigo-300 sm:inline">
                      C
                    </kbd>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </button>
                ) : (
                  <Link
                    href={courseHref}
                    scroll={false}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-indigo-300 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-800 transition-colors hover:bg-indigo-100 dark:border-indigo-700/70 dark:bg-indigo-950/60 dark:text-indigo-200 dark:hover:bg-indigo-950/90 sm:text-sm"
                  >
                    <BookOpen className="h-4 w-4 shrink-0" />
                    <span>
                      Revoir cette notion dans le cours
                      {bestHeading ? ` (« ${bestHeading.text.replace(/\$[^$]*\$/g, '').trim().slice(0, 38)}… »)` : ''}
                    </span>
                    <kbd className="hidden rounded border border-indigo-300/80 bg-surface px-1.5 py-0.5 font-mono text-[10px] font-bold text-indigo-700 dark:border-indigo-700 dark:text-indigo-300 sm:inline">
                      C
                    </kbd>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                )}

                {quickExplainer && (
                  <button
                    type="button"
                    onClick={() => setShowQuickCourse((v) => !v)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-2 text-xs font-medium text-ink-secondary transition-colors hover:bg-subtle hover:text-ink"
                  >
                    {showQuickCourse ? 'Masquer le mini-rappel' : 'Mini-rappel sur place'}
                  </button>
                )}
              </div>

              {showQuickCourse && quickExplainer && (
                <div className="mt-3 space-y-2 overflow-x-auto rounded-xl border border-indigo-200/90 bg-surface p-3.5 text-xs leading-relaxed text-ink-secondary shadow-2xs dark:border-indigo-800/60 sm:p-4 sm:text-sm">
                  <div className="font-semibold text-indigo-700 dark:text-indigo-300">
                    <MathText text={quickExplainer.formulaOrNotion} />
                  </div>
                  <p className="text-ink">
                    <strong className="font-semibold">En clair : </strong>
                    <MathText text={quickExplainer.inPlainFrench} />
                  </p>
                  <p>
                    <strong className="font-semibold text-ink">Quand l’utiliser : </strong>
                    <MathText text={quickExplainer.whenToUse} />
                  </p>
                  <div className="rounded-lg border border-border-subtle bg-canvas/70 p-2.5 text-ink">
                    <strong className="font-semibold">Exemple concret : </strong>
                    <MathText text={quickExplainer.realExample} />
                  </div>
                </div>
              )}
            </div>
          )}

          {question.inputKind === 'mcq' && (
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={onNext}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-canvas transition-opacity hover:opacity-90 sm:w-auto"
              >
                <RefreshCw className="h-4 w-4" />
                Question suivante
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
