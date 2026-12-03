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

export const MATHS_MENTAL_GENERATORS: MentalExerciseGenerator[] = [
  // =========================================================================
  // CH. 1 — SUITES (Terminale)
  // =========================================================================
  {
    id: 'math-suites-arith-term',
    subject: 'mathematiques',
    chapterSlug: 'suites',
    notion: 'Suite arithmétique (terme de rang n)',
    level: 'terminale',
    tags: ['premiere'],
    generate: (rng) => {
      const u0 = randInt(rng, -9, 12);
      const r = pick(rng, [-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]);
      const n = randInt(rng, 4, 12);
      const ans = u0 + n * r;
      return {
        generatorId: 'math-suites-arith-term',
        subject: 'mathematiques',
        chapterSlug: 'suites',
        notion: 'Suite arithmétique',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Soit $(u_n)$ une suite arithmétique de premier terme $u_0 = ${u0}$ et de raison $r = ${r}$. Calculer de tête $u_{${n}}$.`,
        inputHint: 'Entier relatif attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 0 },
        answerDisplay: `$u_{${n}} = ${ans}$`,
        mentalTip: `Formule directe : $u_n = u_0 + n \\times r = ${u0} + ${n} \\times (${r}) = ${u0} ${formatSigned(n * r)} = ${ans}$.`,
      };
    },
  },
  {
    id: 'math-suites-geom-term',
    subject: 'mathematiques',
    chapterSlug: 'suites',
    notion: 'Suite géométrique (terme de rang n)',
    level: 'terminale',
    tags: ['premiere'],
    generate: (rng) => {
      const u0 = pick(rng, [2, 3, 4, 5, -2, -3]);
      const q = pick(rng, [2, 3, -2]);
      const n = q === 3 ? randInt(rng, 2, 4) : randInt(rng, 3, 5);
      const ans = u0 * Math.pow(q, n);
      return {
        generatorId: 'math-suites-geom-term',
        subject: 'mathematiques',
        chapterSlug: 'suites',
        notion: 'Suite géométrique',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Soit $(v_n)$ une suite géométrique telle que $v_0 = ${u0}$ et de raison $q = ${q}$. Calculer $v_{${n}}$.`,
        inputHint: 'Entier relatif attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 0 },
        answerDisplay: `$v_{${n}} = ${ans}$`,
        mentalTip: `On utilise $v_n = v_0 \\times q^n$ : calcule d'abord $(${q})^{${n}} = ${Math.pow(q, n)}$, puis multiplie par $${u0}$ pour obtenir $${ans}$.`,
      };
    },
  },
  {
    id: 'math-suites-limit-qn',
    subject: 'mathematiques',
    chapterSlug: 'suites',
    notion: 'Limite de q^n',
    level: 'terminale',
    generate: (rng) => {
      const cases = [
        {
          qLatex: '0{,}85',
          ans: '$0$',
          distractors: ['$+\\infty$', '$-\\infty$', 'Pas de limite'],
          tip: 'Comme $-1 < 0{,}85 < 1$, la suite $(0{,}85^n)$ converge vers $0$.',
        },
        {
          qLatex: '1{,}05',
          ans: '$+\\infty$',
          distractors: ['$0$', '$1$', 'Pas de limite'],
          tip: 'Dès que $q > 1$ (même $1{,}05$), $q^n$ tend vers $+\\infty$.',
        },
        {
          qLatex: '-\\dfrac{2}{3}',
          ans: '$0$',
          distractors: ['Pas de limite', '$-\\infty$', '$+\\infty$'],
          tip: 'On a $-1 < -\\frac{2}{3} < 1$ : la suite alterne de signe mais son module tend vers $0$, donc la limite est $0$.',
        },
        {
          qLatex: '-\\dfrac{3}{2}',
          ans: 'Pas de limite',
          distractors: ['$-\\infty$', '$+\\infty$', '$0$'],
          tip: 'Pour $q \\le -1$, $(-\\frac{3}{2})^n$ oscille entre des valeurs positives et négatives de plus en plus grandes : elle n\'a pas de limite.',
        },
        {
          qLatex: '\\dfrac{5}{4}',
          ans: '$+\\infty$',
          distractors: ['$0$', '$\\dfrac{5}{4}$', 'Pas de limite'],
          tip: 'Comme $\\frac{5}{4} = 1{,}25 > 1$, la limite est $+\\infty$.',
        },
      ];
      const c = pick(rng, cases);
      const mcq = buildShuffledMcq(rng, c.ans, c.distractors);
      return {
        generatorId: 'math-suites-limit-qn',
        subject: 'mathematiques',
        chapterSlug: 'suites',
        notion: 'Limite de suite géométrique',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Quelle est la limite quand $n \\to +\\infty$ de la suite $u_n = \\left(${c.qLatex}\\right)^n$ ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: c.ans,
        mentalTip: c.tip,
      };
    },
  },
  {
    id: 'math-suites-limit-rational',
    subject: 'mathematiques',
    chapterSlug: 'suites',
    notion: 'Limite d’un quotient de polynômes',
    level: 'terminale',
    generate: (rng) => {
      const b = pick(rng, [2, 3, 4, 5]);
      const k = pick(rng, [2, 3, 4, 5, -2, -3]);
      const a = b * k;
      const c1 = randInt(rng, -7, 9);
      const c2 = randInt(rng, 1, 8);
      return {
        generatorId: 'math-suites-limit-rational',
        subject: 'mathematiques',
        chapterSlug: 'suites',
        notion: 'Limite de suite rationnelle',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Déterminer $\\lim_{n \\to +\\infty} \\dfrac{${a}n^2 ${formatSigned(c1)}n + 1}{${b}n^2 + ${c2}}$.`,
        inputHint: 'Entier relatif attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: k, tolerance: 0 },
        answerDisplay: `$${k}$`,
        mentalTip: `Ne garde que les termes de plus haut degré : $\\dfrac{${a}n^2}{${b}n^2} = \\dfrac{${a}}{${b}} = ${k}$.`,
      };
    },
  },

  // =========================================================================
  // CH. 2 — GÉOMÉTRIE DANS L'ESPACE (Terminale)
  // =========================================================================
  {
    id: 'math-espace-dot-product',
    subject: 'mathematiques',
    chapterSlug: 'geometrie-espace',
    notion: 'Produit scalaire dans l’espace',
    level: 'terminale',
    generate: (rng) => {
      const coords = [-4, -3, -2, 2, 3, 4, 5];
      const ux = pick(rng, coords);
      const uy = pick(rng, coords);
      const uz = pick(rng, [-3, -2, 0, 2, 3]);
      const vx = pick(rng, coords);
      const vy = pick(rng, coords);
      const vz = pick(rng, [-3, -2, 2, 3]);
      const dot = ux * vx + uy * vy + uz * vz;
      return {
        generatorId: 'math-espace-dot-product',
        subject: 'mathematiques',
        chapterSlug: 'geometrie-espace',
        notion: 'Produit scalaire en repère orthonormé',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Dans un repère orthonormé, calculer $\\overrightarrow{u} \\cdot \\overrightarrow{v}$ avec $\\overrightarrow{u}(${ux}; ${uy}; ${uz})$ et $\\overrightarrow{v}(${vx}; ${vy}; ${vz})$.`,
        inputHint: 'Entier relatif attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: dot, tolerance: 0 },
        answerDisplay: `$\\overrightarrow{u} \\cdot \\overrightarrow{v} = ${dot}$`,
        mentalTip: `Multiplie coordonnée par coordonnée puis additionne : $(${ux}\\times ${vx}) + (${uy}\\times ${vy}) + (${uz}\\times ${vz}) = ${ux * vx} ${formatSigned(uy * vy)} ${formatSigned(uz * vz)} = ${dot}$.`,
      };
    },
  },
  {
    id: 'math-espace-norm-clean',
    subject: 'mathematiques',
    chapterSlug: 'geometrie-espace',
    notion: 'Norme d’un vecteur (triplet pythagoricien)',
    level: 'terminale',
    generate: (rng) => {
      const triples: Array<[number, number, number, number]> = [
        [1, 2, 2, 3],
        [2, 3, 6, 7],
        [1, 4, 8, 9],
        [2, 6, 3, 7],
        [4, 4, 7, 9],
        [2, 4, 4, 6],
        [3, 4, 0, 5],
        [0, 6, 8, 10],
      ];
      const [a, b, c, norm] = pick(rng, triples);
      const sx = pick(rng, [-1, 1]);
      const sy = pick(rng, [-1, 1]);
      const sz = pick(rng, [-1, 1]);
      const x = a * sx;
      const y = b * sy;
      const z = c * sz;
      return {
        generatorId: 'math-espace-norm-clean',
        subject: 'mathematiques',
        chapterSlug: 'geometrie-espace',
        notion: 'Norme dans l’espace',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Calculer la norme $\\|\\overrightarrow{u}\\|$ du vecteur $\\overrightarrow{u}(${x}; ${y}; ${z})$ en repère orthonormé.`,
        inputHint: 'Entier positif attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: norm, tolerance: 0 },
        answerDisplay: `$\\|\\overrightarrow{u}\\| = ${norm}$`,
        mentalTip: `Les signes disparaissent au carré : $\\sqrt{${a * a} + ${b * b} + ${c * c}} = \\sqrt{${norm * norm}} = ${norm}$.`,
      };
    },
  },
  {
    id: 'math-espace-normal-plane',
    subject: 'mathematiques',
    chapterSlug: 'geometrie-espace',
    notion: 'Vecteur normal à un plan',
    level: 'terminale',
    generate: (rng) => {
      const a = pick(rng, [-3, -2, 2, 3, 4]);
      const b = pick(rng, [-4, -2, 2, 3, 5]);
      const c = pick(rng, [-5, -3, -1, 1, 3, 4]);
      const d = randInt(rng, -9, 9);
      const eq = `${a}x ${formatSigned(b)}y ${formatSigned(c)}z ${d === 0 ? '' : formatSigned(d)} = 0`;
      const correct = `$\\overrightarrow{n}(${a}; ${b}; ${c})$`;
      const mcq = buildShuffledMcq(rng, correct, [
        `$\\overrightarrow{n}(${a}; ${-b}; ${c})$`,
        `$\\overrightarrow{n}(${b}; ${a}; ${c})$`,
        `$\\overrightarrow{n}(${a}; ${b}; ${d === c ? c + 1 : d})$`,
      ]);
      return {
        generatorId: 'math-espace-normal-plane',
        subject: 'mathematiques',
        chapterSlug: 'geometrie-espace',
        notion: 'Équation cartésienne de plan',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Quel vecteur est un vecteur normal au plan $\\mathcal{P}$ d'équation $${eq}$ ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: correct,
        mentalTip: `Lis directement les coefficients devant $x$, $y$ et $z$ dans $ax + by + cz + d = 0$ : ici $(${a}; ${b}; ${c})$. La constante $d$ n'intervient pas.`,
      };
    },
  },

  // =========================================================================
  // CH. 3 — COMBINATOIRE ET DÉNOMBREMENT (Terminale)
  // =========================================================================
  {
    id: 'math-denombrement-binom',
    subject: 'mathematiques',
    chapterSlug: 'denombrement',
    notion: 'Coefficient binomial C(n, 2)',
    level: 'terminale',
    generate: (rng) => {
      const n = randInt(rng, 4, 11);
      const ans = (n * (n - 1)) / 2;
      return {
        generatorId: 'math-denombrement-binom',
        subject: 'mathematiques',
        chapterSlug: 'denombrement',
        notion: 'Combinaisons',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Calculer de tête le coefficient binomial $\\dbinom{${n}}{2}$.`,
        inputHint: 'Entier attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 0 },
        answerDisplay: `$\\dbinom{${n}}{2} = ${ans}$`,
        mentalTip: `Formule éclair : $\\dbinom{n}{2} = \\dfrac{n(n-1)}{2} = \\dfrac{${n} \\times ${n - 1}}{2} = ${ans}$. Divise d'abord le nombre pair par $2$ !`,
      };
    },
  },
  {
    id: 'math-denombrement-fact-ratio',
    subject: 'mathematiques',
    chapterSlug: 'denombrement',
    notion: 'Simplification de factorielles',
    level: 'terminale',
    generate: (rng) => {
      const n = randInt(rng, 5, 11);
      const ans = n * (n - 1);
      return {
        generatorId: 'math-denombrement-fact-ratio',
        subject: 'mathematiques',
        chapterSlug: 'denombrement',
        notion: 'Factorielles et arrangements',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Simplifier et calculer de tête : $\\dfrac{${n}!}{${n - 2}!}$.`,
        inputHint: 'Entier attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 0 },
        answerDisplay: `$${ans}$`,
        mentalTip: `Ne calcule jamais $${n}!$ : simplifie directement par $${n - 2}!$, il ne reste que $${n} \\times ${n - 1} = ${ans}$.`,
      };
    },
  },
  {
    id: 'math-denombrement-subsets',
    subject: 'mathematiques',
    chapterSlug: 'denombrement',
    notion: 'Nombre de parties 2^n',
    level: 'terminale',
    generate: (rng) => {
      const n = randInt(rng, 3, 8);
      const ans = Math.pow(2, n);
      return {
        generatorId: 'math-denombrement-subsets',
        subject: 'mathematiques',
        chapterSlug: 'denombrement',
        notion: 'Parties d’un ensemble',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Combien de sous-ensembles (parties) possède un ensemble $E$ à $${n}$ éléments ?`,
        inputHint: 'Entier attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 0 },
        answerDisplay: `$2^{${n}} = ${ans}$`,
        mentalTip: `Chaque élément est soit pris, soit non pris ($2$ choix) : $2^{${n}} = ${ans}$ (repère utile : $2^5 = 32$, $2^6 = 64$, $2^7 = 128$, $2^8 = 256$).`,
      };
    },
  },

  // =========================================================================
  // CH. 4 — LIMITES DE FONCTIONS ET ASYMPTOTES (Terminale)
  // =========================================================================
  {
    id: 'math-limites-asymptote-horiz',
    subject: 'mathematiques',
    chapterSlug: 'limites-fonctions',
    notion: 'Asymptote horizontale en +∞',
    level: 'terminale',
    generate: (rng) => {
      const b = pick(rng, [2, 3, 4]);
      const k = pick(rng, [-4, -3, -2, 2, 3, 4, 5]);
      const a = b * k;
      const c = randInt(rng, 1, 9);
      const d = randInt(rng, -5, 5);
      return {
        generatorId: 'math-limites-asymptote-horiz',
        subject: 'mathematiques',
        chapterSlug: 'limites-fonctions',
        notion: 'Limite en +∞ et asymptote horizontale',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Soit $f(x) = \\dfrac{${a}x + ${c}}{${b}x ${d === 0 ? '+ 1' : formatSigned(d)}}$. Calculer $\\lim_{x \\to +\\infty} f(x)$.`,
        inputHint: 'Entier relatif attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: k, tolerance: 0 },
        answerDisplay: `$${k}$ (asymptote horizontale $y = ${k}$)`,
        mentalTip: `En $+\\infty$, on ne garde que le rapport des termes dominants : $\\dfrac{${a}x}{${b}x} = ${k}$.`,
      };
    },
  },
  {
    id: 'math-limites-croissances-comparees',
    subject: 'mathematiques',
    chapterSlug: 'limites-fonctions',
    notion: 'Croissances comparées avec exp',
    level: 'terminale',
    generate: (rng) => {
      const n = randInt(rng, 2, 5);
      const items = [
        {
          expr: `\\lim_{x \\to +\\infty} \\dfrac{e^x}{x^{${n}}}`,
          ans: '$+\\infty$',
          distractors: ['$0$', '$1$', '$-\\infty$'],
          tip: `L'exponentielle l'emporte toujours sur toute puissance $x^n$ en $+\\infty$ : la limite vaut $+\\infty$.`,
        },
        {
          expr: `\\lim_{x \\to +\\infty} \\dfrac{x^{${n}}}{e^x}`,
          ans: '$0$',
          distractors: ['$+\\infty$', '$1$', '$-\\infty$'],
          tip: `Comme $e^x$ croît beaucoup plus vite que $x^{${n}}$, le dénominateur l'emporte : la limite vaut $0$.`,
        },
        {
          expr: `\\lim_{x \\to -\\infty} x^{${n}} e^x`,
          ans: '$0$',
          distractors: ['$+\\infty$', '$-\\infty$', '$1$'],
          tip: `En $-\\infty$, $e^x$ écrase toute puissance $x^n$ vers $0$ par croissance comparée : la limite est $0$.`,
        },
      ];
      const item = pick(rng, items);
      const mcq = buildShuffledMcq(rng, item.ans, item.distractors);
      return {
        generatorId: 'math-limites-croissances-comparees',
        subject: 'mathematiques',
        chapterSlug: 'limites-fonctions',
        notion: 'Croissances comparées',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Déterminer de tête : $${item.expr}$.`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: item.ans,
        mentalTip: item.tip,
      };
    },
  },
  {
    id: 'math-limites-vertical-sign',
    subject: 'mathematiques',
    chapterSlug: 'limites-fonctions',
    notion: 'Limite en une valeur interdite',
    level: 'terminale',
    generate: (rng) => {
      const a = randInt(rng, 2, 7);
      const k = pick(rng, [-5, -3, -2, 2, 3, 5]);
      const side = pick(rng, ['+', '-'] as const);
      const denomPositive = side === '+';
      const isPlusInf = (k > 0 && denomPositive) || (k < 0 && !denomPositive);
      const ans = isPlusInf ? '$+\\infty$' : '$-\\infty$';
      const mcq = buildShuffledMcq(rng, ans, [
        isPlusInf ? '$-\\infty$' : '$+\\infty$',
        '$0$',
        `$${k}$`,
      ]);
      return {
        generatorId: 'math-limites-vertical-sign',
        subject: 'mathematiques',
        chapterSlug: 'limites-fonctions',
        notion: 'Limite à droite / à gauche',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Calculer $\\lim_{\\substack{x \\to ${a} \\\\ x ${side === '+' ? '>' : '<'} ${a}}} \\dfrac{${k}}{x - ${a}}$.`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: ans,
        mentalTip: `Quand $x \\to ${a}^{${side}}$, $x - ${a} \\to 0^{${side}}$. Le numérateur vaut $${k}$ (${k > 0 ? 'positif' : 'négatif'}), règle des signes : ${k > 0 ? '+' : '-'} / ${side} = ${isPlusInf ? '+' : '-'} \\implies ${ans}.`,
      };
    },
  },

  // =========================================================================
  // CH. 5 — PROBABILITÉS CONDITIONNELLES (PREMIÈRE) & LOI BINOMIALE (TERMINALE)
  // =========================================================================
  {
    id: 'math-proba-cond-decimal',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: 'Probabilité conditionnelle P_A(B) (Première)',
    level: 'premiere',
    tags: ['proba-premiere', 'premiere'],
    generate: (rng) => {
      const pA = pick(rng, [0.2, 0.25, 0.4, 0.5, 0.6, 0.8]);
      const pAB_val = pick(rng, [0.2, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8]);
      const pInter = Number((pA * pAB_val).toFixed(3));
      const [num, den] = simplifyFraction(Math.round(pAB_val * 100), 100);
      return {
        generatorId: 'math-proba-cond-decimal',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: 'Probabilité conditionnelle P_A(B) (1re)',
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `On donne $P(A) = ${formatDecFr(pA)}$ et $P(A \\cap B) = ${formatDecFr(pInter)}$. Calculer de tête $P_A(B)$.`,
        inputHint: 'Décimal (ex. 0,6) ou fraction (ex. 3/5)',
        evalOptions: { mode: 'numeric', expectedNumeric: pAB_val, tolerance: 1e-4 },
        answerDisplay: `$P_A(B) = ${formatDecFr(pAB_val)} = ${formatFracLatex(num, den)}$`,
        mentalTip: `$P_A(B) = \\dfrac{P(A \\cap B)}{P(A)} = \\dfrac{${formatDecFr(pInter)}}{${formatDecFr(pA)}}$. Multiplie haut et bas par $100$ : $\\dfrac{${Math.round(pInter * 100)}}{${Math.round(pA * 100)}} = ${formatFracLatex(num, den)} = ${formatDecFr(pAB_val)}$.`,
      };
    },
  },
  {
    id: 'math-proba-cond-fraction',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: 'Probabilité conditionnelle avec fractions (Première)',
    level: 'premiere',
    tags: ['proba-premiere', 'premiere'],
    generate: (rng) => {
      const pairs: Array<{
        pAN: number;
        pAD: number;
        pIN: number;
        pID: number;
      }> = [
        { pAN: 3, pAD: 5, pIN: 3, pID: 10 }, // 1/2
        { pAN: 2, pAD: 3, pIN: 1, pID: 3 }, // 1/2
        { pAN: 3, pAD: 4, pIN: 3, pID: 8 }, // 1/2
        { pAN: 2, pAD: 5, pIN: 1, pID: 5 }, // 1/2
        { pAN: 4, pAD: 5, pIN: 2, pID: 5 }, // 1/2
        { pAN: 3, pAD: 5, pIN: 2, pID: 5 }, // 2/3
        { pAN: 3, pAD: 4, pIN: 1, pID: 2 }, // 2/3
        { pAN: 4, pAD: 5, pIN: 3, pID: 5 }, // 3/4
        { pAN: 5, pAD: 6, pIN: 1, pID: 3 }, // 2/5
        { pAN: 3, pAD: 8, pIN: 1, pID: 4 }, // 2/3
        { pAN: 2, pAD: 3, pIN: 1, pID: 6 }, // 1/4
        { pAN: 5, pAD: 8, pIN: 1, pID: 4 }, // 2/5
      ];
      const p = pick(rng, pairs);
      const [ansN, ansD] = simplifyFraction(p.pIN * p.pAD, p.pID * p.pAN);
      return {
        generatorId: 'math-proba-cond-fraction',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: 'Calcul de P_A(B) en fractions (1re)',
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `Sachant que $P(A) = ${formatFracLatex(p.pAN, p.pAD)}$ et $P(A \\cap B) = ${formatFracLatex(p.pIN, p.pID)}$, calculer $P_A(B)$.`,
        inputHint: 'Fraction (ex. 2/3) ou décimal',
        evalOptions: {
          mode: 'numeric',
          expectedNumeric: ansN / ansD,
          expectedLatex: `\\frac{${ansN}}{${ansD}}`,
          tolerance: 1e-4,
        },
        answerDisplay: `$P_A(B) = ${formatFracLatex(ansN, ansD)}$`,
        mentalTip: `Diviser par une fraction revient à multiplier par son inverse : $P_A(B) = ${formatFracLatex(p.pIN, p.pID)} \\times ${formatFracLatex(p.pAD, p.pAN)} = ${formatFracLatex(ansN, ansD)}$.`,
      };
    },
  },
  {
    id: 'math-proba-inter-from-cond',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: 'Intersection P(A ∩ B) (Première)',
    level: 'premiere',
    tags: ['proba-premiere', 'premiere'],
    generate: (rng) => {
      const pA = pick(rng, [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]);
      const pAB = pick(rng, [0.2, 0.3, 0.4, 0.5, 0.6, 0.8]);
      const ans = Number((pA * pAB).toFixed(3));
      return {
        generatorId: 'math-proba-inter-from-cond',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: 'Chemin dans un arbre : P(A ∩ B) (1re)',
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `On sait que $P(A) = ${formatDecFr(pA)}$ et $P_A(B) = ${formatDecFr(pAB)}$. Calculer $P(A \\cap B)$.`,
        inputHint: 'Décimal attendu (ex. 0,18)',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 1e-4 },
        answerDisplay: `$P(A \\cap B) = ${formatDecFr(ans)}$`,
        mentalTip: `Multiplie les deux dixièmes entre eux ($${Math.round(pA * 10)} \\times ${Math.round(pAB * 10)} = ${Math.round(ans * 100)}$) puis place $2$ chiffres après la virgule : $${formatDecFr(ans)}$.`,
      };
    },
  },
  {
    id: 'math-proba-reverse-pA',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: 'Retrouver P(A) depuis P_A(B) et P(A ∩ B) (Première)',
    level: 'premiere',
    tags: ['proba-premiere', 'premiere'],
    generate: (rng) => {
      const pA = pick(rng, [0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8]);
      const pAB = pick(rng, [0.2, 0.4, 0.5, 0.6, 0.8]);
      const pInter = Number((pA * pAB).toFixed(3));
      return {
        generatorId: 'math-proba-reverse-pA',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: 'Isoler P(A) dans P_A(B) (1re)',
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `On donne $P(A \\cap B) = ${formatDecFr(pInter)}$ et $P_A(B) = ${formatDecFr(pAB)}$. Calculer $P(A)$.`,
        inputHint: 'Décimal ou fraction',
        evalOptions: { mode: 'numeric', expectedNumeric: pA, tolerance: 1e-4 },
        answerDisplay: `$P(A) = ${formatDecFr(pA)}$`,
        mentalTip: `Comme $P(A \\cap B) = P(A) \\times P_A(B)$, on isole $P(A) = \\dfrac{P(A \\cap B)}{P_A(B)} = \\dfrac{${Math.round(pInter * 100)}}{${Math.round(pAB * 100)}} = ${formatDecFr(pA)}$.`,
      };
    },
  },
  {
    id: 'math-proba-union',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: 'Réunion P(A ∪ B) (Première)',
    level: 'premiere',
    tags: ['proba-premiere', 'premiere'],
    generate: (rng) => {
      const pA = pick(rng, [0.3, 0.4, 0.45, 0.5, 0.55, 0.6]);
      const pB = pick(rng, [0.25, 0.3, 0.35, 0.4, 0.45]);
      const maxInter = Math.min(pA, pB) - 0.05;
      const pInter = pick(
        rng,
        [0.1, 0.15, 0.2, 0.25].filter((v) => v <= maxInter)
      );
      const ans = Number((pA + pB - pInter).toFixed(2));
      return {
        generatorId: 'math-proba-union',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: 'Formule de la réunion P(A ∪ B) (1re)',
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `On donne $P(A) = ${formatDecFr(pA)}$, $P(B) = ${formatDecFr(pB)}$ et $P(A \\cap B) = ${formatDecFr(pInter)}$. Calculer $P(A \\cup B)$.`,
        inputHint: 'Décimal attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 1e-4 },
        answerDisplay: `$P(A \\cup B) = ${formatDecFr(ans)}$`,
        mentalTip: `$P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = ${formatDecFr(pA)} + ${formatDecFr(pB)} - ${formatDecFr(pInter)} = ${formatDecFr(ans)}$.`,
      };
    },
  },
  {
    id: 'math-proba-totales',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: 'Probabilités totales P(B) (Première)',
    level: 'premiere',
    tags: ['proba-premiere', 'premiere'],
    generate: (rng) => {
      const pA = pick(rng, [0.2, 0.3, 0.4, 0.5, 0.6, 0.7]);
      const pNotA = Number((1 - pA).toFixed(2));
      const pBGivenA = pick(rng, [0.2, 0.3, 0.5, 0.6, 0.8]);
      const pBGivenNotA = pick(rng, [0.1, 0.2, 0.4, 0.5]);
      const part1 = Number((pA * pBGivenA).toFixed(2));
      const part2 = Number((pNotA * pBGivenNotA).toFixed(2));
      const pB = Number((part1 + part2).toFixed(2));
      return {
        generatorId: 'math-proba-totales',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: 'Formule des probabilités totales (1re)',
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `On donne $P(A) = ${formatDecFr(pA)}$, $P_A(B) = ${formatDecFr(pBGivenA)}$ et $P_{\\overline{A}}(B) = ${formatDecFr(pBGivenNotA)}$. Calculer $P(B)$.`,
        inputHint: 'Décimal attendu (ex. 0,42)',
        evalOptions: { mode: 'numeric', expectedNumeric: pB, tolerance: 1e-4 },
        answerDisplay: `$P(B) = ${formatDecFr(pB)}$`,
        mentalTip: `Calcule d'abord $P(\\overline{A}) = 1 - ${formatDecFr(pA)} = ${formatDecFr(pNotA)}$. Puis somme les deux chemins : $${formatDecFr(pA)}\\times ${formatDecFr(pBGivenA)} + ${formatDecFr(pNotA)}\\times ${formatDecFr(pBGivenNotA)} = ${formatDecFr(part1)} + ${formatDecFr(part2)} = ${formatDecFr(pB)}$.`,
      };
    },
  },
  {
    id: 'math-proba-complement-cond',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: 'Complémentaire conditionnel P_A(B̄) (Première)',
    level: 'premiere',
    tags: ['proba-premiere', 'premiere'],
    generate: (rng) => {
      const pAB = pick(rng, [0.15, 0.22, 0.35, 0.42, 0.65, 0.72, 0.84]);
      const ans = Number((1 - pAB).toFixed(2));
      return {
        generatorId: 'math-proba-complement-cond',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: 'Règle du nœud : P_A(B̄) (1re)',
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `Sachant que $P_A(B) = ${formatDecFr(pAB)}$, combien vaut $P_A(\\overline{B})$ ?`,
        inputHint: 'Décimal attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 1e-4 },
        answerDisplay: `$P_A(\\overline{B}) = ${formatDecFr(ans)}$`,
        mentalTip: `Les branches issues d'un même nœud ($A$) somment toujours à $1$ : $P_A(\\overline{B}) = 1 - ${formatDecFr(pAB)} = ${formatDecFr(ans)}$. (Complément à $100$ centièmes !)`,
      };
    },
  },
  {
    id: 'math-proba-independance',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: 'Test d’indépendance de tête (Première)',
    level: 'premiere',
    tags: ['proba-premiere', 'premiere'],
    generate: (rng) => {
      const pA = pick(rng, [0.2, 0.3, 0.4, 0.5, 0.6, 0.8]);
      const pB = pick(rng, [0.2, 0.3, 0.4, 0.5, 0.6, 0.7]);
      const prod = Number((pA * pB).toFixed(2));
      const isIndep = rng.next() < 0.5;
      const pInter = isIndep ? prod : Number((prod + pick(rng, [0.05, 0.1, -0.05])).toFixed(2));
      const safeInter = pInter > 0 && pInter < Math.min(pA, pB) ? pInter : Number((prod + 0.06).toFixed(2));
      const actualIndep = Math.abs(safeInter - prod) < 1e-9;
      const ans = actualIndep ? 'Oui, ils sont indépendants' : 'Non, ils ne sont pas indépendants';
      const mcq = buildShuffledMcq(rng, ans, [
        actualIndep ? 'Non, ils ne sont pas indépendants' : 'Oui, ils sont indépendants',
        'Ils sont incompatibles',
        'On ne peut pas savoir sans $P(A \\cup B)$',
      ]);
      return {
        generatorId: 'math-proba-independance',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: 'Indépendance de deux événements (1re)',
        level: 'premiere',
        inputKind: 'mcq',
        prompt: `On donne $P(A) = ${formatDecFr(pA)}$, $P(B) = ${formatDecFr(pB)}$ et $P(A \\cap B) = ${formatDecFr(safeInter)}$. Les événements $A$ et $B$ sont-ils indépendants ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: ans,
        mentalTip: `Calcule mentalement $P(A) \\times P(B) = ${formatDecFr(pA)} \\times ${formatDecFr(pB)} = ${formatDecFr(prod)}$ et compare à $P(A \\cap B) = ${formatDecFr(safeInter)}$.`,
      };
    },
  },
  {
    id: 'math-binomial-esperance',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: 'Espérance de la loi binomiale B(n, p)',
    level: 'terminale',
    generate: (rng) => {
      const pairs: Array<[number, number, string]> = [
        [20, 0.25, '0{,}25'],
        [40, 0.15, '0{,}15'],
        [50, 0.2, '0{,}2'],
        [60, 0.3, '0{,}3'],
        [80, 0.25, '0{,}25'],
        [100, 0.35, '0{,}35'],
        [30, 0.4, '0{,}4'],
        [45, 0.2, '0{,}2'],
      ];
      const [n, p, pStr] = pick(rng, pairs);
      const ans = Number((n * p).toFixed(2));
      return {
        generatorId: 'math-binomial-esperance',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: 'Espérance E(X) = np',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Soit $X \\sim \\mathcal{B}(${n} ; ${pStr})$. Calculer de tête l'espérance $E(X)$.`,
        inputHint: 'Entier attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 0 },
        answerDisplay: `$E(X) = ${ans}$`,
        mentalTip: `Pour une loi binomiale, $E(X) = n \\times p = ${n} \\times ${pStr} = ${ans}$ (astuce : $\\times 0{,}25 = \\div 4$, $\\times 0{,}2 = \\div 5$).`,
      };
    },
  },
  {
    id: 'math-binomial-sigma',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: 'Écart-type σ(X) de la loi binomiale',
    level: 'terminale',
    generate: (rng) => {
      // Choisis pour que np(1-p) soit un carré parfait !
      const cases: Array<{ n: number; pStr: string; p: number; varVal: number; sigma: number }> = [
        { n: 16, pStr: '0{,}5', p: 0.5, varVal: 4, sigma: 2 },
        { n: 36, pStr: '0{,}5', p: 0.5, varVal: 9, sigma: 3 },
        { n: 64, pStr: '0{,}5', p: 0.5, varVal: 16, sigma: 4 },
        { n: 100, pStr: '0{,}5', p: 0.5, varVal: 25, sigma: 5 },
        { n: 25, pStr: '0{,}2', p: 0.2, varVal: 4, sigma: 2 },
        { n: 100, pStr: '0{,}2', p: 0.2, varVal: 16, sigma: 4 },
        { n: 100, pStr: '0{,}1', p: 0.1, varVal: 9, sigma: 3 },
      ];
      const c = pick(rng, cases);
      return {
        generatorId: 'math-binomial-sigma',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: 'Écart-type σ(X) = √(np(1-p))',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Soit $X \\sim \\mathcal{B}(${c.n} ; ${c.pStr})$. Calculer de tête l'écart-type $\\sigma(X)$.`,
        inputHint: 'Entier attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: c.sigma, tolerance: 0 },
        answerDisplay: `$\\sigma(X) = ${c.sigma}$`,
        mentalTip: `Calcule la variance $V(X) = np(1-p) = ${c.n} \\times ${c.pStr} \\times ${formatDecFr(1 - c.p)} = ${c.varVal}$, puis prends la racine : $\\sqrt{${c.varVal}} = ${c.sigma}$.`,
      };
    },
  },
];
