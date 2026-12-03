import type { MathEvalOptions } from '@/lib/math-eval';
import type { SubjectId } from '@/types/content';

export type MentalInputKind = 'numeric' | 'expression' | 'mcq' | 'tree';

export type MentalLevel = 'terminale' | 'premiere';

export type TreeBranchKey = 'a' | 'notA' | 'ba' | 'notBA' | 'bNotA' | 'notBNotA';

export interface TreeBranchExpected {
  value: number;
  label: string;
}

export type MentalVisual =
  | {
      kind: 'tree-static';
      n1: string;
      n2: string;
      probs: Record<TreeBranchKey, string>;
    }
  | {
      kind: 'contingency-table';
      rowLabels: [string, string];
      colLabels: [string, string];
      cells: [[string, string], [string, string]];
      rowTotals: [string, string];
      colTotals: [string, string];
      grandTotal: string;
    }
  | {
      kind: 'law-table';
      values: string[];
      probs: string[];
      valueHeader?: string;
      probHeader?: string;
    };

export interface MentalQuestion {
  /** Identifiant du générateur ayant produit cette question */
  generatorId: string;
  subject: SubjectId;
  /** Slug du chapitre dans content/<subject>/<chapterSlug>, ou slug virtuel (ex. premiere-maths) */
  chapterSlug: string;
  /** Sous-thème affiché en badge (ex. "Probabilités conditionnelles (1re)") */
  notion: string;
  level: MentalLevel;
  inputKind: MentalInputKind;
  /** Énoncé court (Markdown + KaTeX) */
  prompt: string;
  /** Visuel optionnel (arbre pondéré SVG ou tableau d'effectifs) */
  visual?: MentalVisual;
  /** Pour inputKind === 'tree' : arbre interactif à 6 branches */
  treeExercise?: {
    n1: string;
    n2: string;
    branches: Record<TreeBranchKey, TreeBranchExpected>;
  };
  /** Sous-indication facultative (ex. "Donner une fraction simplifiée ou un décimal") */
  inputHint?: string;
  /** Unité attendue affichée à côté du champ (ex. "dB", "km") */
  unit?: string;
  /** Pour inputKind === 'mcq' */
  choices?: string[];
  correctIndex?: number;
  /** Pour inputKind === 'numeric' | 'expression' */
  evalOptions?: MathEvalOptions;
  /** Réponse canonique affichée dans la correction (Markdown + KaTeX) */
  answerDisplay: string;
  /** Indice / formule affiché AVANT validation (ne révèle jamais le résultat numérique) */
  hintBefore?: string;
  /** Astuce de calcul mental complète (affichée APRÈS validation) */
  mentalTip: string;
  /** Ancre exacte dans la TOC du cours du chapitre (ex. "variables-aleatoires-discretes-...") */
  courseAnchor?: string;
}

export interface MentalRng {
  /** Flottant pseudo-aléatoire dans [0, 1[ */
  next: () => number;
}

export interface MentalExerciseGenerator {
  id: string;
  subject: SubjectId;
  chapterSlug: string;
  notion: string;
  level: MentalLevel;
  /** Numéro optionnel (1..13) pour les séries numérotées */
  orderIndex?: number;
  /** Tag thématique optionnel pour les filtres rapides (ex. 'proba-premiere', 'va-premiere', 'premiere') */
  tags?: string[];
  /** Ancre exacte optionnelle dans la TOC du cours du chapitre */
  courseAnchor?: string;
  generate: (rng: MentalRng) => MentalQuestion;
}

export function createSeededRng(seed: number): MentalRng {
  let state = seed >>> 0 || 0x6d2b79f5;
  return {
    next: () => {
      state = (state + 0x6d2b79f5) >>> 0;
      let t = Math.imul(state ^ (state >>> 15), 1 | state);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
  };
}

export function createRandomRng(): MentalRng {
  return { next: () => Math.random() };
}

export function randInt(rng: MentalRng, min: number, max: number): number {
  return Math.floor(rng.next() * (max - min + 1)) + min;
}

export function pick<T>(rng: MentalRng, items: readonly T[]): T {
  return items[Math.floor(rng.next() * items.length)]!;
}

export function shuffleWithRng<T>(rng: MentalRng, items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng.next() * (i + 1));
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
  return arr;
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function simplifyFraction(num: number, den: number): [number, number] {
  if (den === 0) return [num, 1];
  const sign = den < 0 ? -1 : 1;
  const n = Math.round(num) * sign;
  const d = Math.abs(Math.round(den));
  const g = gcd(n, d);
  return [n / g, d / g];
}

export function formatFracLatex(num: number, den: number): string {
  const [n, d] = simplifyFraction(num, den);
  if (d === 1) return `${n}`;
  if (n < 0) return `-\\dfrac{${Math.abs(n)}}{${d}}`;
  return `\\dfrac{${n}}{${d}}`;
}

export function formatSigned(n: number): string {
  return n >= 0 ? `+ ${n}` : `- ${Math.abs(n)}`;
}

export function formatDecFr(n: number, maxDecimals = 4): string {
  const rounded = Number(n.toFixed(maxDecimals));
  return String(rounded).replace('.', '{,}');
}

export function formatDecPlain(n: number, maxDecimals = 4): string {
  const rounded = Number(n.toFixed(maxDecimals));
  return String(rounded).replace('.', ',');
}

/** Construit un QCM dont les choix sont mélangés aléatoirement tout en conservant le bon index */
export function buildShuffledMcq(
  rng: MentalRng,
  correctChoice: string,
  distractors: readonly string[]
): { choices: string[]; correctIndex: number } {
  const uniqueDistractors = distractors.filter((d) => d !== correctChoice).slice(0, 3);
  const tagged = [
    { text: correctChoice, isCorrect: true },
    ...uniqueDistractors.map((text) => ({ text, isCorrect: false })),
  ];
  const shuffled = shuffleWithRng(rng, tagged);
  return {
    choices: shuffled.map((item) => item.text),
    correctIndex: shuffled.findIndex((item) => item.isCorrect),
  };
}
