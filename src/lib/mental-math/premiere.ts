import {
  buildShuffledMcq,
  formatDecFr,
  formatFracLatex,
  formatSigned,
  pick,
  randInt,
  simplifyFraction,
  type MentalExerciseGenerator,
} from '@/lib/mental-math/types';

/**
 * Générateurs "Rappels de Première" (Maths 1re) :
 * - Probabilités conditionnelles complémentaires (Bayes mental, intersection via réunion)
 * - Dérivées usuelles
 * - Second degré (discriminant Δ, racines, signe)
 * - Trigonométrie (valeurs remarquables)
 * - Fonction exponentielle (règles algébriques)
 * - Produit scalaire dans le plan
 */
export const PREMIERE_MENTAL_GENERATORS: MentalExerciseGenerator[] = [
  {
    id: 'prem-proba-inter-from-union',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: 'Retrouver P(A ∩ B) depuis P(A ∪ B) (Première)',
    level: 'premiere',
    tags: ['proba-premiere', 'premiere'],
    generate: (rng) => {
      const pA = pick(rng, [0.4, 0.5, 0.6, 0.65, 0.7]);
      const pB = pick(rng, [0.3, 0.4, 0.45, 0.5, 0.55]);
      const pInter = pick(rng, [0.1, 0.15, 0.2, 0.25]);
      const pUnion = Number((pA + pB - pInter).toFixed(2));
      return {
        generatorId: 'prem-proba-inter-from-union',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: 'Isoler P(A ∩ B) via P(A ∪ B) (1re)',
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `On donne $P(A) = ${formatDecFr(pA)}$, $P(B) = ${formatDecFr(pB)}$ et $P(A \\cup B) = ${formatDecFr(pUnion)}$. Calculer $P(A \\cap B)$.`,
        inputHint: 'Décimal attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: pInter, tolerance: 1e-4 },
        answerDisplay: `$P(A \\cap B) = ${formatDecFr(pInter)}$`,
        mentalTip: `On retourne la formule de la réunion : $P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = ${formatDecFr(pA)} + ${formatDecFr(pB)} - ${formatDecFr(pUnion)} = ${formatDecFr(pInter)}$.`,
      };
    },
  },
  {
    id: 'prem-proba-bayes-mental',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: 'Inverser le conditionnement P_B(A) (Première)',
    level: 'premiere',
    tags: ['proba-premiere', 'premiere'],
    generate: (rng) => {
      // P(A), P_A(B), P(B) choisis pour que P_B(A) = P(A)*P_A(B)/P(B) soit propre !
      const cases = [
        { pA: 0.4, pAB: 0.5, pB: 0.4, ansN: 1, ansD: 2 }, // 0.20 / 0.40 = 0.5
        { pA: 0.6, pAB: 0.5, pB: 0.5, ansN: 3, ansD: 5 }, // 0.30 / 0.50 = 0.6
        { pA: 0.5, pAB: 0.6, pB: 0.4, ansN: 3, ansD: 4 }, // 0.30 / 0.40 = 0.75
        { pA: 0.3, pAB: 0.4, pB: 0.2, ansN: 3, ansD: 5 }, // 0.12 / 0.20 = 0.6
        { pA: 0.2, pAB: 0.5, pB: 0.25, ansN: 2, ansD: 5 }, // 0.10 / 0.25 = 0.4
        { pA: 0.4, pAB: 0.6, pB: 0.3, ansN: 4, ansD: 5 }, // 0.24 / 0.30 = 0.8
        { pA: 0.5, pAB: 0.4, pB: 0.8, ansN: 1, ansD: 4 }, // 0.20 / 0.80 = 0.25
      ];
      const c = pick(rng, cases);
      const pInter = Number((c.pA * c.pAB).toFixed(2));
      const ansVal = c.ansN / c.ansD;
      return {
        generatorId: 'prem-proba-bayes-mental',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: 'Calculer P_B(A) (inverser la condition) (1re)',
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `On connaît $P(A) = ${formatDecFr(c.pA)}$, $P_A(B) = ${formatDecFr(c.pAB)}$ et $P(B) = ${formatDecFr(c.pB)}$. Calculer de tête $P_B(A)$.`,
        inputHint: 'Décimal ou fraction (ex. 0,6 ou 3/5)',
        evalOptions: { mode: 'numeric', expectedNumeric: ansVal, tolerance: 1e-4 },
        answerDisplay: `$P_B(A) = ${formatFracLatex(c.ansN, c.ansD)} = ${formatDecFr(ansVal)}$`,
        mentalTip: `1) Calcule $P(A \\cap B) = P(A) \\times P_A(B) = ${formatDecFr(pInter)}$. 2) Divise par $P(B) = ${formatDecFr(c.pB)}$ : $P_B(A) = \\dfrac{${formatDecFr(pInter)}}{${formatDecFr(c.pB)}} = ${formatFracLatex(c.ansN, c.ansD)} = ${formatDecFr(ansVal)}$.`,
      };
    },
  },
  {
    id: 'prem-derivee-polynome',
    subject: 'mathematiques',
    chapterSlug: 'premiere-maths',
    notion: 'Dérivée d’un polynôme (Première)',
    level: 'premiere',
    tags: ['premiere'],
    generate: (rng) => {
      const a = pick(rng, [-4, -3, -2, 2, 3, 4, 5]);
      const n = pick(rng, [2, 3, 4]);
      const b = pick(rng, [-6, -4, -3, -2, 2, 3, 4, 6]);
      const c = randInt(rng, -9, 9);
      const da = a * n;
      const dn = n - 1;
      const powTerm = dn === 1 ? `${da}x` : `${da}x^${dn}`;
      const expectedLatex = `${powTerm}${b >= 0 ? `+${b}` : `${b}`}`;
      return {
        generatorId: 'prem-derivee-polynome',
        subject: 'mathematiques',
        chapterSlug: 'premiere-maths',
        notion: 'Dérivation usuelle (1re)',
        level: 'premiere',
        inputKind: 'expression',
        prompt: `Dériver de tête la fonction $f(x) = ${a}x^{${n}} ${formatSigned(b)}x ${c === 0 ? '' : formatSigned(c)}$.`,
        inputHint: 'Expression en x (ex. 6x^2 - 4)',
        evalOptions: {
          mode: 'symbolic',
          expectedLatex,
          symbolicVariables: ['x'],
        },
        answerDisplay: `$f'(x) = ${powTerm} ${formatSigned(b)}$`,
        mentalTip: `On applique $(x^n)' = n x^{n-1}$ : $(${a}x^{${n}})' = ${da}x^{${dn}}$, $(${b}x)' = ${b}$, et la constante disparaît.`,
      };
    },
  },
  {
    id: 'prem-second-degre-delta',
    subject: 'mathematiques',
    chapterSlug: 'premiere-maths',
    notion: 'Discriminant Δ du second degré (Première)',
    level: 'premiere',
    tags: ['premiere'],
    generate: (rng) => {
      const a = pick(rng, [1, 2, 3, -1, -2]);
      const b = pick(rng, [-6, -5, -4, -3, 3, 4, 5, 6]);
      const c = pick(rng, [-4, -3, -2, 2, 3, 4]);
      const delta = b * b - 4 * a * c;
      const aTerm = a === 1 ? 'x^2' : a === -1 ? '-x^2' : `${a}x^2`;
      return {
        generatorId: 'prem-second-degre-delta',
        subject: 'mathematiques',
        chapterSlug: 'premiere-maths',
        notion: 'Second degré : discriminant Δ (1re)',
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `Calculer de tête le discriminant $\\Delta$ de l'équation $${aTerm} ${formatSigned(b)}x ${formatSigned(c)} = 0$.`,
        inputHint: 'Entier relatif attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: delta, tolerance: 0 },
        answerDisplay: `$\\Delta = ${delta}$`,
        mentalTip: `$\\Delta = b^2 - 4ac = (${b})^2 - 4 \\times (${a}) \\times (${c}) = ${b * b} ${formatSigned(-4 * a * c)} = ${delta}$. Attention au signe de $-4ac$ !`,
      };
    },
  },
  {
    id: 'prem-trigo-remarquable',
    subject: 'mathematiques',
    chapterSlug: 'premiere-maths',
    notion: 'Valeurs remarquables trigonométriques (Première)',
    level: 'premiere',
    tags: ['premiere'],
    generate: (rng) => {
      const items = [
        { q: '\\cos\\left(\\dfrac{\\pi}{3}\\right)', ans: '$\\dfrac{1}{2}$', dist: ['$\\dfrac{\\sqrt{3}}{2}$', '$\\dfrac{\\sqrt{2}}{2}$', '$0$'], tip: 'À $\\frac{\\pi}{3}$ ($60^\\circ$), le cosinus est le « petit » côté : $\\frac{1}{2}$ (et le sinus vaut $\\frac{\\sqrt{3}}{2}$).' },
        { q: '\\sin\\left(\\dfrac{\\pi}{6}\\right)', ans: '$\\dfrac{1}{2}$', dist: ['$\\dfrac{\\sqrt{3}}{2}$', '$\\dfrac{\\sqrt{2}}{2}$', '$1$'], tip: 'À $\\frac{\\pi}{6}$ ($30^\\circ$), le sinus est le « petit » côté : $\\frac{1}{2}$.' },
        { q: '\\cos\\left(\\dfrac{\\pi}{4}\\right)', ans: '$\\dfrac{\\sqrt{2}}{2}$', dist: ['$\\dfrac{1}{2}$', '$\\dfrac{\\sqrt{3}}{2}$', '$1$'], tip: 'À $\\frac{\\pi}{4}$ ($45^\\circ$), cosinus et sinus sont égaux à $\\frac{\\sqrt{2}}{2}$.' },
        { q: '\\sin\\left(\\dfrac{\\pi}{3}\\right)', ans: '$\\dfrac{\\sqrt{3}}{2}$', dist: ['$\\dfrac{1}{2}$', '$\\dfrac{\\sqrt{2}}{2}$', '$1$'], tip: 'À $\\frac{\\pi}{3}$ ($60^\\circ$), le sinus est le « grand » côté : $\\frac{\\sqrt{3}}{2}$.' },
        { q: '\\cos\\left(\\dfrac{\\pi}{6}\\right)', ans: '$\\dfrac{\\sqrt{3}}{2}$', dist: ['$\\dfrac{1}{2}$', '$\\dfrac{\\sqrt{2}}{2}$', '$0$'], tip: 'À $\\frac{\\pi}{6}$ ($30^\\circ$), le cosinus est proche de $1$ : $\\frac{\\sqrt{3}}{2}$.' },
        { q: '\\cos(\\pi)', ans: '$-1$', dist: ['$1$', '$0$', '$-\\dfrac{1}{2}$'], tip: 'Sur le cercle trigonométrique, $\\pi$ correspond au point le plus à gauche $(-1 ; 0)$, donc $\\cos(\\pi) = -1$.' },
        { q: '\\sin\\left(-\\dfrac{\\pi}{2}\\right)', ans: '$-1$', dist: ['$1$', '$0$', '$-\\dfrac{1}{2}$'], tip: 'L’angle $-\\frac{\\pi}{2}$ pointe tout en bas $(0 ; -1)$, donc $\\sin(-\\frac{\\pi}{2}) = -1$.' },
      ];
      const item = pick(rng, items);
      const mcq = buildShuffledMcq(rng, item.ans, item.dist);
      return {
        generatorId: 'prem-trigo-remarquable',
        subject: 'mathematiques',
        chapterSlug: 'premiere-maths',
        notion: 'Cercle trigonométrique (1re)',
        level: 'premiere',
        inputKind: 'mcq',
        prompt: `Donner la valeur exacte de $${item.q}$.`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: item.ans,
        mentalTip: item.tip,
      };
    },
  },
  {
    id: 'prem-exp-simplification',
    subject: 'mathematiques',
    chapterSlug: 'premiere-maths',
    notion: 'Propriétés algébriques de l’exponentielle (Première)',
    level: 'premiere',
    tags: ['premiere'],
    generate: (rng) => {
      const a = randInt(rng, 2, 7);
      const b = randInt(rng, 2, 6);
      const c = randInt(rng, 1, 5);
      const expAns = a + b - c;
      const correct = `$e^{${expAns}}$`;
      const mcq = buildShuffledMcq(rng, correct, [
        `$e^{${a * b - c}}$`,
        `$e^{${a + b + c}}$`,
        `$e^{${a - b - c}}$`,
      ]);
      return {
        generatorId: 'prem-exp-simplification',
        subject: 'mathematiques',
        chapterSlug: 'premiere-maths',
        notion: 'Exponentielle : règles de puissances (1re)',
        level: 'premiere',
        inputKind: 'mcq',
        prompt: `Simplifier de tête sous la forme $e^k$ : $\\dfrac{e^{${a}} \\times e^{${b}}}{e^{${c}}}$.`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: correct,
        mentalTip: `On additionne les exposants au numérateur et on soustrait celui du dénominateur : $${a} + ${b} - ${c} = ${expAns}$, donc $e^{${expAns}}$.`,
      };
    },
  },
  {
    id: 'prem-produit-scalaire-plan',
    subject: 'mathematiques',
    chapterSlug: 'premiere-maths',
    notion: 'Produit scalaire dans le plan (Première)',
    level: 'premiere',
    tags: ['premiere'],
    generate: (rng) => {
      const u = pick(rng, [2, 4, 6, 8]);
      const v = pick(rng, [3, 5, 6]);
      const angle = pick(rng, [
        { label: '\\dfrac{\\pi}{3}', cos: 0.5, cosStr: '\\dfrac{1}{2}' },
        { label: '\\dfrac{\\pi}{2}', cos: 0, cosStr: '0' },
        { label: '\\pi', cos: -1, cosStr: '-1' },
      ]);
      const ans = Math.round(u * v * angle.cos);
      return {
        generatorId: 'prem-produit-scalaire-plan',
        subject: 'mathematiques',
        chapterSlug: 'premiere-maths',
        notion: 'Produit scalaire u·v = ||u||·||v||·cos(θ) (1re)',
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `Calculer $\\overrightarrow{u} \\cdot \\overrightarrow{v}$ sachant que $\\|\\overrightarrow{u}\\| = ${u}$, $\\|\\overrightarrow{v}\\| = ${v}$ et $(\\overrightarrow{u}, \\overrightarrow{v}) = ${angle.label}$.`,
        inputHint: 'Entier relatif attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 0 },
        answerDisplay: `$\\overrightarrow{u} \\cdot \\overrightarrow{v} = ${ans}$`,
        mentalTip: `$\\overrightarrow{u} \\cdot \\overrightarrow{v} = ${u} \\times ${v} \\times \\cos\\left(${angle.label}\\right) = ${u * v} \\times (${angle.cosStr}) = ${ans}$.`,
      };
    },
  },
  {
    id: 'prem-second-degre-somme-produit',
    subject: 'mathematiques',
    chapterSlug: 'premiere-maths',
    notion: 'Racines évidentes par somme/produit (Première)',
    level: 'premiere',
    tags: ['premiere'],
    generate: (rng) => {
      const r1 = pick(rng, [-4, -3, -2, 2, 3, 4]);
      const r2 = pick(rng, [-5, -1, 1, 2, 5].filter((v) => v !== r1));
      const b = -(r1 + r2);
      const c = r1 * r2;
      const [n, d] = simplifyFraction(r1 + r2, 1);
      const sum = n / d;
      return {
        generatorId: 'prem-second-degre-somme-produit',
        subject: 'mathematiques',
        chapterSlug: 'premiere-maths',
        notion: 'Somme des racines (-b/a) (1re)',
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `L'équation $x^2 ${b === 0 ? '' : `${formatSigned(b)}x`} ${formatSigned(c)} = 0$ admet deux racines réelles $x_1$ et $x_2$. Que vaut leur somme $x_1 + x_2$ ?`,
        inputHint: 'Entier relatif attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: sum, tolerance: 0 },
        answerDisplay: `$x_1 + x_2 = ${sum}$ (racines $${r1}$ et $${r2}$)`,
        mentalTip: `Inutile de calculer $\\Delta$ ! La somme des racines vaut toujours $S = -\\dfrac{b}{a} = -(${b}) = ${sum}$.`,
      };
    },
  },
];
