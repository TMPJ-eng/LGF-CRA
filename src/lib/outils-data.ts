import outilsCatalog from '@/data/outils-catalog.json';
import { countSigFigs, formatFrenchNumber, roundToSigFigs } from '@/lib/math-eval';
import type { SubjectId } from '@/types/content';

export { countSigFigs, roundToSigFigs };

export interface SiPrefix {
  symbol: string;
  name: string;
  exponent: number;
  factorLabel: string;
}

export interface UnitTrap {
  id: string;
  title: string;
  fromUnit: string;
  toUnit: string;
  ruleSummary: string;
  formulaLatex: string;
  trap: string;
  example: string;
}

export interface SosPremiereFiche {
  id: string;
  title: string;
  subject: SubjectId;
  summary: string;
  formulasLatex: string[];
  exampleLatex: string;
  trap: string;
}

export interface PhiloRepere {
  id: string;
  number: number;
  title: string;
  pairs: Array<{ term: string; definition: string }>;
  notions: string[];
  example: string;
}

export interface HistoireTimelineEvent {
  id: string;
  dateLabel: string;
  year: number;
  themeNumber: 1 | 2 | 3 | 4;
  themeSlug: string;
  title: string;
  summary: string;
}

export const SI_PREFIXES: SiPrefix[] = outilsCatalog.siPrefixes;
export const UNIT_TRAPS: UnitTrap[] = outilsCatalog.unitTraps;
export const SOS_PREMIERE_FICHES: SosPremiereFiche[] =
  outilsCatalog.sosPremiereFiches as SosPremiereFiche[];
export const PHILO_REPERES: PhiloRepere[] = outilsCatalog.philoReperes;
export const HISTOIRE_TIMELINE: HistoireTimelineEvent[] =
  outilsCatalog.histoireTimeline as HistoireTimelineEvent[];

// --- Chiffres Significatifs Calculator & Trainer ---

export type SigFigOp = 'mul' | 'div' | 'add' | 'sub';

export interface SigFigComputationResult {
  ok: boolean;
  error?: string;
  rawValue?: number;
  targetSigFigs?: number;
  targetDecimals?: number;
  formattedDecimal?: string;
  formattedScientific?: string;
  explanation?: string;
}

const SUPERSCRIPT_ASCII: Record<string, string> = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
  '⁻': '-',
  '⁺': '+',
};

interface ExactDecimal {
  coeff: bigint; // value = coeff * 10^(-scale)
  scale: number;
}

function parseExactDecimal(raw: string): ExactDecimal | null {
  const s = raw
    .trim()
    .replace(/\\left|\\right|\\,|\\;|\\!|\\:|\\ |~/g, '')
    .replace(/\\text\{,\}/g, '.')
    .replace(/\\text\{[^}]*\}/g, '')
    .replace(/\\mathrm\{[^}]*\}/g, '')
    .replace(/\{,\}/g, '.')
    .replace(/[−–]/g, '-')
    .replace(/,/g, '.')
    .replace(/\^?([⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+)/g, (_m, sup: string) => {
      const ascii = sup
        .split('')
        .map((c) => SUPERSCRIPT_ASCII[c] ?? '')
        .join('');
      return `^${ascii}`;
    })
    .replace(/\s+/g, '');

  let mantissa = s;
  let exp = 0;

  const latexSciMatch =
    /^([+-]?(?:\d+(?:\.\d+)?|\.\d+))(?:\\times|\\cdot|\*|×|·)10\^\{?([+-]?\d+)\}?$/.exec(s);
  const eSciMatch = /^([+-]?(?:\d+(?:\.\d+)?|\.\d+))[eE]([+-]?\d+)$/.exec(s);
  const purePow10Match = /^([+-]?)10\^\{?([+-]?\d+)\}?$/.exec(s);

  if (latexSciMatch) {
    mantissa = latexSciMatch[1];
    exp = Number(latexSciMatch[2]);
  } else if (eSciMatch) {
    mantissa = eSciMatch[1];
    exp = Number(eSciMatch[2]);
  } else if (purePow10Match) {
    mantissa = `${purePow10Match[1]}1`;
    exp = Number(purePow10Match[2]);
  } else if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(s)) {
    return null;
  }

  if (!Number.isInteger(exp) || Math.abs(exp) > 100) return null;

  const isNeg = mantissa.startsWith('-');
  const unsigned = mantissa.replace(/^[+-]/, '');
  const [intPart = '0', fracPart = ''] = unsigned.split('.');
  const digits = `${intPart}${fracPart}`.replace(/^0+/, '') || '0';
  const absCoeff = BigInt(digits);
  const coeff = isNeg && absCoeff > 0n ? -absCoeff : absCoeff;
  const scale = fracPart.length - exp;
  return { coeff, scale: scale === 0 ? 0 : scale };
}

function formatRoundedAddSub(
  exactA: ExactDecimal,
  exactB: ExactDecimal,
  op: 'add' | 'sub',
  targetDec: number
): { formattedDecimal: string; formattedScientific: string } {
  const commonScale = Math.max(exactA.scale, exactB.scale);
  const scaledA = exactA.coeff * 10n ** BigInt(commonScale - exactA.scale);
  const scaledB = exactB.coeff * 10n ** BigInt(commonScale - exactB.scale);
  const sumScaled = op === 'add' ? scaledA + scaledB : scaledA - scaledB;

  const isNeg = sumScaled < 0n;
  const absVal = isNeg ? -sumScaled : sumScaled;
  let roundedInt: bigint;

  if (commonScale > targetDec) {
    const divisor = 10n ** BigInt(commonScale - targetDec);
    let quot = absVal / divisor;
    const rem = absVal % divisor;
    if (rem * 2n >= divisor) {
      quot += 1n;
    }
    roundedInt = quot;
  } else {
    roundedInt = absVal * 10n ** BigInt(targetDec - commonScale);
  }

  const sign = isNeg && roundedInt > 0n ? '-' : '';

  if (roundedInt === 0n) {
    const zeroStr = targetDec > 0 ? `0,${'0'.repeat(targetDec)}` : '0';
    return { formattedDecimal: zeroStr, formattedScientific: zeroStr };
  }

  if (targetDec === 0) {
    const str = `${sign}${roundedInt.toString()}`;
    return { formattedDecimal: str, formattedScientific: str };
  }

  if (targetDec > 0) {
    const digits = roundedInt.toString().padStart(targetDec + 1, '0');
    const splitAt = digits.length - targetDec;
    const str = `${sign}${digits.slice(0, splitAt)},${digits.slice(splitAt)}`;
    return { formattedDecimal: str, formattedScientific: str };
  }

  // targetDec < 0: rounded to 10^(-targetDec)
  const digits = roundedInt.toString();
  const formattedDecimal = `${sign}${digits}${'0'.repeat(-targetDec)}`;
  const expSci = digits.length - 1 + -targetDec;
  const mantissa = digits.length === 1 ? digits : `${digits[0]},${digits.slice(1)}`;
  const formattedScientific =
    expSci === 0 ? `${sign}${mantissa}` : `${sign}${mantissa} × 10^${expSci}`;
  return { formattedDecimal, formattedScientific };
}

export function computeSigFigOperation(
  rawA: string,
  rawB: string,
  op: SigFigOp
): SigFigComputationResult {
  const analysisA = countSigFigs(rawA);
  const analysisB = countSigFigs(rawB);

  if (
    analysisA.normalizedNumber === null ||
    analysisB.normalizedNumber === null ||
    analysisA.sigFigs === null ||
    analysisB.sigFigs === null
  ) {
    return {
      ok: false,
      error: 'Veuillez saisir deux nombres décimaux ou en notation scientifique valides.',
    };
  }

  const a = analysisA.normalizedNumber;
  const b = analysisB.normalizedNumber;

  if (op === 'div' && b === 0) {
    return { ok: false, error: 'Division par zéro impossible.' };
  }

  let rawValue: number;
  if (op === 'mul') rawValue = a * b;
  else if (op === 'div') rawValue = a / b;
  else if (op === 'add') rawValue = a + b;
  else rawValue = a - b;

  if (op === 'mul' || op === 'div') {
    const targetCs = Math.min(analysisA.sigFigs, analysisB.sigFigs);
    const rounded = roundToSigFigs(rawValue, targetCs);
    const opSymbol = op === 'mul' ? '×' : '÷';
    return {
      ok: true,
      rawValue,
      targetSigFigs: targetCs,
      formattedDecimal: rounded.decimalStr,
      formattedScientific: rounded.scientificStr,
      explanation: `Règle ${opSymbol} : on conserve le plus petit nombre de chiffres significatifs des données : min(${analysisA.sigFigs} CS, ${analysisB.sigFigs} CS) = ${targetCs} CS.`,
    };
  }

  // Addition / Subtraction: fewest decimal places (accounting for scientific exponent)
  const decA = analysisA.decimals ?? 0;
  const decB = analysisB.decimals ?? 0;
  const targetDec = Math.min(decA, decB);

  const exactA = parseExactDecimal(rawA);
  const exactB = parseExactDecimal(rawB);
  let formattedDecimal: string;
  let formattedScientific: string;

  if (exactA && exactB) {
    const formatted = formatRoundedAddSub(exactA, exactB, op, targetDec);
    formattedDecimal = formatted.formattedDecimal;
    formattedScientific = formatted.formattedScientific;
  } else {
    const factor = Math.pow(10, targetDec);
    const sign = rawValue < 0 ? -1 : 1;
    const roundedVal = sign * (Math.round(Math.abs(rawValue) * factor) / factor);
    formattedDecimal = formatFrenchNumber(
      targetDec >= 0 ? roundedVal.toFixed(targetDec) : String(roundedVal)
    );
    formattedScientific = formattedDecimal;
  }

  const opSymbol = op === 'add' ? '+' : '−';
  const precisionDetail =
    targetDec >= 0
      ? `${targetDec} décimale${targetDec > 1 ? 's' : ''}`
      : `${targetDec} (arrondi à 10^${-targetDec} près)`;

  return {
    ok: true,
    rawValue,
    targetDecimals: targetDec,
    formattedDecimal,
    formattedScientific,
    explanation: `Règle ${opSymbol} : on conserve la plus faible précision décimale : min(${decA} déc., ${decB} déc.) = ${precisionDetail}.`,
  };
}

export interface SigFigDrill {
  id: string;
  kind: 'count' | 'operation';
  prompt: string;
  expectedAnswer: string;
  explanation: string;
}

export const SIG_FIG_DRILLS: SigFigDrill[] = [
  {
    id: 'drill-count-1',
    kind: 'count',
    prompt: 'Combien de chiffres significatifs contient la mesure 0,0450 g ?',
    expectedAnswer: '3',
    explanation:
      'Les zéros à gauche (0,0) ne comptent jamais ; le zéro final après la virgule (450) est significatif -> 3 CS (4, 5, 0).',
  },
  {
    id: 'drill-count-2',
    kind: 'count',
    prompt: 'Combien de chiffres significatifs contient 3,02 × 10⁻⁴ mol ?',
    expectedAnswer: '3',
    explanation:
      'Dans a × 10ⁿ, seuls les chiffres de la mantisse 3,02 comptent -> 3 CS.',
  },
  {
    id: 'drill-op-1',
    kind: 'operation',
    prompt: 'Calculer 12,4 × 0,032 avec le bon nombre de chiffres significatifs.',
    expectedAnswer: '0,40',
    explanation:
      '12,4 (3 CS) × 0,032 (2 CS) = 0,3968 -> arrondi à 2 CS = 0,40.',
  },
  {
    id: 'drill-op-2',
    kind: 'operation',
    prompt: 'Calculer 15,24 + 2,3 avec la précision adaptée.',
    expectedAnswer: '17,5',
    explanation:
      'Addition : 15,24 (2 déc.) + 2,3 (1 déc.) = 17,54 -> on garde 1 décimale = 17,5.',
  },
  {
    id: 'drill-op-3',
    kind: 'operation',
    prompt: 'Calculer (6,02 × 10²³) × 0,050 avec le bon nombre de CS.',
    expectedAnswer: '3,0e22',
    explanation:
      '6,02 (3 CS) × 0,050 (2 CS) = 3,01 × 10²² -> arrondi à 2 CS = 3,0 × 10²².',
  },
];

// --- SI Prefixes & Unit Trap Converters ---

export function convertSiPrefix(value: number, fromExp: number, toExp: number): number {
  return value * Math.pow(10, fromExp - toExp);
}

export function convertTrapUnit(
  trapId: string,
  value: number,
  direction: 'forward' | 'reverse'
): number {
  switch (trapId) {
    case 'vitesse-kmh-ms':
      return direction === 'forward' ? value / 3.6 : value * 3.6;
    case 'volume-l-m3':
      return direction === 'forward' ? value * 1e-3 : value * 1000;
    case 'energie-ev-j':
      return direction === 'forward' ? value * 1.602e-19 : value / 1.602e-19;
    case 'temperature-c-k':
      return direction === 'forward' ? value + 273.15 : value - 273.15;
    default:
      return value;
  }
}

// --- Bac General Coefficients Simulator (2026 & 2027) ---

export type BacSessionYear = 2026 | 2027;

export interface BacSubjectCoeff {
  id: string;
  label: string;
  category: 'terminal' | 'controle_continu';
  coeff: number;
  detail: string;
}

export const BAC_COEFFICIENTS_2026: BacSubjectCoeff[] = [
  { id: 'spe1', label: 'Spécialité 1 (Terminale)', category: 'terminal', coeff: 16, detail: 'Épreuve terminale' },
  { id: 'spe2', label: 'Spécialité 2 (Terminale)', category: 'terminal', coeff: 16, detail: 'Épreuve terminale' },
  { id: 'philo', label: 'Philosophie', category: 'terminal', coeff: 8, detail: 'Épreuve terminale' },
  { id: 'grand_oral', label: 'Grand Oral', category: 'terminal', coeff: 10, detail: 'Épreuve terminale' },
  { id: 'francais_ecrit', label: 'Français — Écrit', category: 'terminal', coeff: 5, detail: 'Épreuve anticipée 1re' },
  { id: 'francais_oral', label: 'Français — Oral', category: 'terminal', coeff: 5, detail: 'Épreuve anticipée 1re' },
  { id: 'spe_abandonnee', label: 'Spécialité abandonnée en 1re', category: 'controle_continu', coeff: 8, detail: 'Moyenne 1re' },
  { id: 'histoire_geo', label: 'Histoire-Géographie', category: 'controle_continu', coeff: 6, detail: '3 (1re) + 3 (Tle)' },
  { id: 'lva', label: 'Langue Vivante A (LVA)', category: 'controle_continu', coeff: 6, detail: '3 (1re) + 3 (Tle)' },
  { id: 'lvb', label: 'Langue Vivante B (LVB)', category: 'controle_continu', coeff: 6, detail: '3 (1re) + 3 (Tle)' },
  { id: 'ens_sci', label: 'Enseignement scientifique', category: 'controle_continu', coeff: 6, detail: '3 (1re) + 3 (Tle)' },
  { id: 'eps', label: 'EPS', category: 'controle_continu', coeff: 6, detail: 'CCF Terminale' },
  { id: 'emc', label: 'EMC', category: 'controle_continu', coeff: 2, detail: '1 (1re) + 1 (Tle)' },
];

export const BAC_COEFFICIENTS_2027: BacSubjectCoeff[] = [
  { id: 'spe1', label: 'Spécialité 1 (Terminale)', category: 'terminal', coeff: 16, detail: 'Épreuve terminale' },
  { id: 'spe2', label: 'Spécialité 2 (Terminale)', category: 'terminal', coeff: 16, detail: 'Épreuve terminale' },
  { id: 'philo', label: 'Philosophie', category: 'terminal', coeff: 8, detail: 'Épreuve terminale' },
  { id: 'grand_oral', label: 'Grand Oral', category: 'terminal', coeff: 8, detail: 'Épreuve terminale (réforme 2027)' },
  { id: 'francais_ecrit', label: 'Français — Écrit', category: 'terminal', coeff: 5, detail: 'Épreuve anticipée 1re' },
  { id: 'francais_oral', label: 'Français — Oral', category: 'terminal', coeff: 5, detail: 'Épreuve anticipée 1re' },
  { id: 'maths_anticipe', label: 'Mathématiques (anticipé 1re)', category: 'terminal', coeff: 2, detail: 'Épreuve anticipée 1re (dès 2027)' },
  { id: 'spe_abandonnee', label: 'Spécialité abandonnée en 1re', category: 'controle_continu', coeff: 8, detail: 'Moyenne 1re' },
  { id: 'histoire_geo', label: 'Histoire-Géographie', category: 'controle_continu', coeff: 6, detail: '3 (1re) + 3 (Tle)' },
  { id: 'lva', label: 'Langue Vivante A (LVA)', category: 'controle_continu', coeff: 6, detail: '3 (1re) + 3 (Tle)' },
  { id: 'lvb', label: 'Langue Vivante B (LVB)', category: 'controle_continu', coeff: 6, detail: '3 (1re) + 3 (Tle)' },
  { id: 'ens_sci', label: 'Enseignement scientifique', category: 'controle_continu', coeff: 6, detail: '3 (1re) + 3 (Tle)' },
  { id: 'eps', label: 'EPS', category: 'controle_continu', coeff: 6, detail: 'CCF Terminale' },
  { id: 'emc', label: 'EMC', category: 'controle_continu', coeff: 2, detail: '1 (1re) + 1 (Tle)' },
];

export interface BacOptionInput {
  label: string;
  coeff: 2 | 4;
  grade: number;
}

export interface BacSimulationResult {
  totalPoints: number;
  maxPoints: number;
  totalCoeffs: number;
  average20: number;
  status: 'Admis' | 'Rattrapage' | 'Ajourné';
  mention:
    | 'Félicitations du jury'
    | 'Très Bien'
    | 'Bien'
    | 'Assez Bien'
    | 'Sans mention'
    | 'Non admis';
}

export function getBacCoefficients(session: BacSessionYear): BacSubjectCoeff[] {
  return session === 2027 ? BAC_COEFFICIENTS_2027 : BAC_COEFFICIENTS_2026;
}

export function computeBacSimulation(
  session: BacSessionYear,
  grades: Record<string, number>,
  options: BacOptionInput[] = []
): BacSimulationResult {
  const grid = getBacCoefficients(session);
  let totalPoints = 0;
  let totalCoeffs = 0;

  for (const row of grid) {
    const rawGrade = grades[row.id];
    const safeGrade =
      typeof rawGrade === 'number' && Number.isFinite(rawGrade)
        ? Math.min(20, Math.max(0, rawGrade))
        : 10;
    totalPoints += safeGrade * row.coeff;
    totalCoeffs += row.coeff;
  }

  for (const opt of options) {
    const safeGrade =
      typeof opt.grade === 'number' && Number.isFinite(opt.grade)
        ? Math.min(20, Math.max(0, opt.grade))
        : 10;
    totalPoints += safeGrade * opt.coeff;
    totalCoeffs += opt.coeff;
  }

  const maxPoints = totalCoeffs * 20;
  const rawAverage = totalCoeffs > 0 ? totalPoints / totalCoeffs : 0;
  const cleanAverage = Math.round(rawAverage * 1e12) / 1e12;

  let status: BacSimulationResult['status'];
  if (cleanAverage >= 10) status = 'Admis';
  else if (cleanAverage >= 8) status = 'Rattrapage';
  else status = 'Ajourné';

  let mention: BacSimulationResult['mention'];
  if (cleanAverage >= 18) mention = 'Félicitations du jury';
  else if (cleanAverage >= 16) mention = 'Très Bien';
  else if (cleanAverage >= 14) mention = 'Bien';
  else if (cleanAverage >= 12) mention = 'Assez Bien';
  else if (cleanAverage >= 10) mention = 'Sans mention';
  else mention = 'Non admis';

  // Ensure displayed average20 never rounds up across an admission/mention threshold
  let displayedAverage = Math.round(cleanAverage * 100) / 100;
  for (const threshold of [8, 10, 12, 14, 16, 18]) {
    if (cleanAverage < threshold && displayedAverage >= threshold) {
      displayedAverage = Math.floor(cleanAverage * 100) / 100;
      break;
    }
  }

  return {
    totalPoints: Math.round(totalPoints * 100) / 100,
    maxPoints,
    totalCoeffs,
    average20: displayedAverage,
    status,
    mention,
  };
}
