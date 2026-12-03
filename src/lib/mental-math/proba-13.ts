import {
  buildShuffledMcq,
  formatDecFr,
  formatDecPlain,
  formatFracLatex,
  pick,
  randInt,
  shuffleWithRng,
  simplifyFraction,
  type MentalExerciseGenerator,
} from '@/lib/mental-math/types';

/**
 * Les 13 exercices aléatoires de Probabilités Conditionnelles (Première / Terminale),
 * adaptés à 100 % pour le CALCUL MENTAL SANS CALCULATRICE (nombres propres, fractions exactes).
 */
export const PROBA_13_MENTAL_GENERATORS: MentalExerciseGenerator[] = [
  // #1 — Formule de Bayes (filtre anti-spam / test médical) — 100% DE TÊTE
  {
    id: 'proba13-01-bayes',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: '1. Formule de Bayes (filtre anti-spam)',
    level: 'premiere',
    orderIndex: 1,
    tags: ['proba-premiere', 'proba-13', 'premiere'],
    generate: (rng) => {
      // Triplets calibrés pour que P(I ∩ F) et P(F) se simplifient de tête sans calculatrice !
      const cases = [
        { pI: 0.2, pFI: 0.9, pFNotI: 0.15, pInter: 0.18, pF: 0.3, ansN: 3, ansD: 5 }, // 18/30 = 3/5 = 0.6
        { pI: 0.2, pFI: 0.8, pFNotI: 0.05, pInter: 0.16, pF: 0.2, ansN: 4, ansD: 5 }, // 16/20 = 4/5 = 0.8
        { pI: 0.1, pFI: 0.9, pFNotI: 0.1, pInter: 0.09, pF: 0.18, ansN: 1, ansD: 2 }, // 9/18 = 1/2 = 0.5
        { pI: 0.25, pFI: 0.8, pFNotI: 0.2, pInter: 0.2, pF: 0.35, ansN: 4, ansD: 7 }, // 20/35 = 4/7
        { pI: 0.5, pFI: 0.8, pFNotI: 0.2, pInter: 0.4, pF: 0.5, ansN: 4, ansD: 5 }, // 40/50 = 4/5 = 0.8
        { pI: 0.4, pFI: 0.75, pFNotI: 0.1, pInter: 0.3, pF: 0.36, ansN: 5, ansD: 6 }, // 30/36 = 5/6
        { pI: 0.2, pFI: 0.6, pFNotI: 0.1, pInter: 0.12, pF: 0.2, ansN: 3, ansD: 5 }, // 12/20 = 3/5 = 0.6
      ];
      const c = pick(rng, cases);
      const pNotI = Number((1 - c.pI).toFixed(2));
      const ansVal = c.ansN / c.ansD;
      const isExactDec = c.ansD === 2 || c.ansD === 5 || c.ansD === 4;
      const ansDisp = isExactDec
        ? `$${formatFracLatex(c.ansN, c.ansD)} = ${formatDecFr(ansVal)}$`
        : `$${formatFracLatex(c.ansN, c.ansD)}$`;
      return {
        generatorId: 'proba13-01-bayes',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: '1. Formule de Bayes (de tête)',
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `Dans une messagerie, **${Math.round(c.pI * 100)} %** des courriels sont indésirables ($I$). Un filtre classe en indésirable ($F$) **${Math.round(c.pFI * 100)} %** des courriels indésirables et, par erreur, **${Math.round(c.pFNotI * 100)} %** des autres courriels. Calculer de tête **$P_F(I)$**.`,
        inputHint: 'Fraction (ex. 3/5) ou décimal (ex. 0,6)',
        evalOptions: {
          mode: 'numeric',
          expectedNumeric: ansVal,
          expectedLatex: `\\frac{${c.ansN}}{${c.ansD}}`,
          tolerance: 1e-3,
        },
        answerDisplay: `$P_F(I) = $ ${ansDisp}`,
        mentalTip: `1) $P(I \\cap F) = ${formatDecFr(c.pI)} \\times ${formatDecFr(c.pFI)} = ${formatDecFr(c.pInter)}$. 2) $P(\\overline{I} \\cap F) = ${formatDecFr(pNotI)} \\times ${formatDecFr(c.pFNotI)} = ${formatDecFr(Number((pNotI * c.pFNotI).toFixed(2)))}$. 3) $P(F) = ${formatDecFr(c.pF)}$. Donc $P_F(I) = \\dfrac{${formatDecFr(c.pInter)}}{${formatDecFr(c.pF)}} = ${formatFracLatex(c.ansN, c.ansD)}$.`,
      };
    },
  },

  // #2 — Jeu des portes (expérience à 2 étapes, fraction exacte)
  {
    id: 'proba13-02-portes',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: '2. Jeu des portes (2 étapes)',
    level: 'premiere',
    orderIndex: 2,
    tags: ['proba-premiere', 'proba-13', 'premiere'],
    generate: (rng) => {
      const totalDoors = pick(rng, [4, 5, 6]);
      const directWin = randInt(rng, 1, totalDoors - 2);
      const coinDoors = randInt(rng, 1, totalDoors - directWin - 1);
      const directLose = totalDoors - directWin - coinDoors;
      const rawN = 2 * directWin + coinDoors;
      const rawD = 2 * totalDoors;
      const [ansN, ansD] = simplifyFraction(rawN, rawD);
      return {
        generatorId: 'proba13-02-portes',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: '2. Jeu des portes (fraction exacte)',
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `Un jeu comporte **${totalDoors} portes** indiscernables. Un joueur en choisit une au hasard :
• **${directWin}** porte${directWin > 1 ? 's' : ''} fait gagner immédiatement ;
• **${coinDoors}** porte${coinDoors > 1 ? 's' : ''} mène à un lancer de pièce équilibrée (on gagne sur « Pile ») ;
• **${directLose}** porte${directLose > 1 ? 's' : ''} fait perdre immédiatement.
Quelle est la probabilité de **gagner** à ce jeu ?`,
        inputHint: 'Fraction (ex. 3/8) ou décimal',
        evalOptions: {
          mode: 'numeric',
          expectedNumeric: ansN / ansD,
          expectedLatex: `\\frac{${ansN}}{${ansD}}`,
          tolerance: 1e-4,
        },
        answerDisplay: `$P(\\text{Gagner}) = ${formatFracLatex(ansN, ansD)}$`,
        mentalTip: `Additionne les deux chemins gagnants : $\\dfrac{${directWin}}{${totalDoors}} + \\dfrac{${coinDoors}}{${totalDoors}} \\times \\dfrac{1}{2} = \\dfrac{${2 * directWin} + ${coinDoors}}{${rawD}} = ${formatFracLatex(ansN, ansD)}$.`,
      };
    },
  },

  // #3 — Lecture directe d'arbre pondéré (SVG)
  {
    id: 'proba13-03-lecture-arbre',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: '3. Lecture directe d’arbre pondéré',
    level: 'premiere',
    orderIndex: 3,
    tags: ['proba-premiere', 'proba-13', 'premiere'],
    generate: (rng) => {
      const den1 = pick(rng, [3, 4, 5]);
      const num1 = randInt(rng, 1, den1 - 1);
      const den2 = pick(rng, [3, 4, 5, 6]);
      const num2 = randInt(rng, 1, den2 - 1);
      const den3 = pick(rng, [3, 4, 5]);
      const num3 = randInt(rng, 1, den3 - 1);

      const probs = {
        a: `${num1}/${den1}`,
        notA: `${den1 - num1}/${den1}`,
        ba: `${num2}/${den2}`,
        notBA: `${den2 - num2}/${den2}`,
        bNotA: `${num3}/${den3}`,
        notBNotA: `${den3 - num3}/${den3}`,
      };

      const variants = [
        { expr: 'P_A(B)', n: num2, d: den2, branchDesc: 'de $A$ vers $B$' },
        { expr: 'P_A(\\overline{B})', n: den2 - num2, d: den2, branchDesc: 'de $A$ vers $\\overline{B}$' },
        { expr: 'P_{\\overline{A}}(B)', n: num3, d: den3, branchDesc: 'de $\\overline{A}$ vers $B$' },
        { expr: 'P_{\\overline{A}}(\\overline{B})', n: den3 - num3, d: den3, branchDesc: 'de $\\overline{A}$ vers $\\overline{B}$' },
      ];
      const target = pick(rng, variants);
      const [cN, cD] = simplifyFraction(target.n, target.d);
      const [pN, pD] = simplifyFraction(num1 * target.n, den1 * target.d);
      const correct = `$${formatFracLatex(cN, cD)}$`;
      const mcq = buildShuffledMcq(rng, correct, [
        `$${formatFracLatex(pN, pD)}$`,
        `$${formatFracLatex(target.d - target.n, target.d)}$`,
        `$${formatFracLatex(num1, den1)}$`,
      ]);

      return {
        generatorId: 'proba13-03-lecture-arbre',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: '3. Lecture directe d’arbre pondéré',
        level: 'premiere',
        inputKind: 'mcq',
        prompt: `Par lecture directe sur l'arbre pondéré ci-dessous, quelle est la valeur de **$${target.expr}$** ?`,
        visual: {
          kind: 'tree-static',
          n1: 'A',
          n2: 'B',
          probs,
        },
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: `$${target.expr} = ${formatFracLatex(cN, cD)}$`,
        mentalTip: `Ne multiplie pas les branches ! Une probabilité conditionnelle se lit **directement sur la seconde branche** (${target.branchDesc}) : $${formatFracLatex(cN, cD)}$.`,
      };
    },
  },

  // #4 — Probabilités totales (production / machines A et B) — 100% DE TÊTE
  {
    id: 'proba13-04-probas-totales-1',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: '4. Probabilités totales (machines A/B)',
    level: 'premiere',
    orderIndex: 4,
    tags: ['proba-premiere', 'proba-13', 'premiere'],
    generate: (rng) => {
      const pA = pick(rng, [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]);
      const pB = Number((1 - pA).toFixed(2));
      const pDA = pick(rng, [0.02, 0.04, 0.05, 0.1]);
      const pDB = pick(rng, [0.02, 0.05, 0.1].filter((x) => x !== pDA));
      const part1 = Number((pA * pDA).toFixed(4));
      const part2 = Number((pB * pDB).toFixed(4));
      const ans = Number((part1 + part2).toFixed(4));
      return {
        generatorId: 'proba13-04-probas-totales-1',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: '4. Probabilités totales (production)',
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `Une usine utilise deux machines $A$ et $B$. La machine $A$ assure **${Math.round(pA * 100)} %** de la production et $B$ le reste. On constate **${Math.round(pDA * 100)} %** de pièces défectueuses ($D$) sur $A$, contre **${Math.round(pDB * 100)} %** sur $B$. Calculer de tête **$P(D)$**.`,
        inputHint: 'Décimal attendu (ex. 0,06)',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 1e-4 },
        answerDisplay: `$P(D) = ${formatDecFr(ans)}$ (soit $${formatDecFr(ans * 100)}\\,\\%$)`,
        mentalTip: `Calcule sur $1000$ pièces ou en décimaux : $${formatDecFr(pA)} \\times ${formatDecFr(pDA)} + ${formatDecFr(pB)} \\times ${formatDecFr(pDB)} = ${formatDecFr(part1)} + ${formatDecFr(part2)} = ${formatDecFr(ans)}$.`,
      };
    },
  },

  // #5 — Tableau d'indépendance (case manquante ?)
  {
    id: 'proba13-05-tableau-indep',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: '5. Tableau d’indépendance (case ?)',
    level: 'premiere',
    orderIndex: 5,
    tags: ['proba-premiere', 'proba-13', 'premiere'],
    generate: (rng) => {
      const mult = pick(rng, [1, 2, 3, 4, 5]);
      const pA = pick(rng, [2, 3, 4, 5, 6]); // sur 10
      const pB = pick(rng, [2, 4, 5, 6, 8]); // sur 10
      const T = mult * 100;
      const nAB = (pA * pB * T) / 100;
      const nANotB = (pA * (10 - pB) * T) / 100;
      const nNotAB = ((10 - pA) * pB * T) / 100;
      const nNotANotB = ((10 - pA) * (10 - pB) * T) / 100;
      return {
        generatorId: 'proba13-05-tableau-indep',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: '5. Tableau d’indépendance',
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `Dans ce tableau d'effectifs, quelle valeur doit remplacer **?** pour que les évènements $A$ et $B$ soient **indépendants** ?`,
        visual: {
          kind: 'contingency-table',
          rowLabels: ['A', '\\overline{A}'],
          colLabels: ['B', '\\overline{B}'],
          cells: [
            [String(nAB), String(nANotB)],
            [String(nNotAB), '?'],
          ],
          rowTotals: [String(nAB + nANotB), String(nNotAB + nNotANotB)],
          colTotals: [String(nAB + nNotAB), String(nANotB + nNotANotB)],
          grandTotal: String(T),
        },
        inputHint: 'Entier attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: nNotANotB, tolerance: 0 },
        answerDisplay: `$${nNotANotB}$`,
        mentalTip: `Il suffit de soustraire sur la ligne $\\overline{A}$ : $${nNotAB + nNotANotB} - ${nNotAB} = ${nNotANotB}$ (et on vérifie que les lignes sont bien proportionnelles : $\\dfrac{${nAB}}{${nAB + nANotB}} = \\dfrac{${nNotAB}}{${nNotAB + nNotANotB}} = ${formatDecFr(pB / 10)}$).`,
      };
    },
  },

  // #6 — Indépendance par lecture d'arbre (SVG)
  {
    id: 'proba13-06-indep-arbre',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: '6. Indépendance sur arbre (Oui / Non)',
    level: 'premiere',
    orderIndex: 6,
    tags: ['proba-premiere', 'proba-13', 'premiere'],
    generate: (rng) => {
      const isIndep = rng.next() < 0.5;
      const pA = pick(rng, [0.2, 0.3, 0.35, 0.4, 0.6, 0.7]);
      const pBA = pick(rng, [0.2, 0.25, 0.3, 0.4, 0.6, 0.75]);
      const pBNotA = isIndep
        ? pBA
        : pick(rng, [0.15, 0.2, 0.35, 0.5, 0.65, 0.8].filter((x) => x !== pBA));
      const ans = isIndep ? 'Oui, ils sont indépendants' : 'Non, ils ne sont pas indépendants';
      return {
        generatorId: 'proba13-06-indep-arbre',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: '6. Indépendance sur arbre',
        level: 'premiere',
        inputKind: 'mcq',
        prompt: `À partir de l'arbre pondéré ci-dessous, les évènements $A$ et $B$ sont-ils **indépendants** ?`,
        visual: {
          kind: 'tree-static',
          n1: 'A',
          n2: 'B',
          probs: {
            a: formatDecPlain(pA, 2),
            notA: formatDecPlain(1 - pA, 2),
            ba: formatDecPlain(pBA, 2),
            notBA: formatDecPlain(1 - pBA, 2),
            bNotA: formatDecPlain(pBNotA, 2),
            notBNotA: formatDecPlain(1 - pBNotA, 2),
          },
        },
        choices: ['Oui, ils sont indépendants', 'Non, ils ne sont pas indépendants'],
        correctIndex: isIndep ? 0 : 1,
        answerDisplay: ans,
        mentalTip: `Réflexe éclair sur arbre : compare $P_A(B) = ${formatDecFr(pBA)}$ et $P_{\\overline{A}}(B) = ${formatDecFr(pBNotA)}$. Ils sont ${isIndep ? 'égaux $\\implies$ **indépendants**' : 'différents $\\implies$ **dépendants**'}.`,
      };
    },
  },

  // #7 — Indépendance par calcul (Oui / Non)
  {
    id: 'proba13-07-indep-calcul',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: '7. Indépendance par calcul',
    level: 'premiere',
    orderIndex: 7,
    tags: ['proba-premiere', 'proba-13', 'premiere'],
    generate: (rng) => {
      const isIndep = rng.next() < 0.5;
      const pA = pick(rng, [0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8]);
      const pB = pick(rng, [0.2, 0.3, 0.4, 0.5, 0.6, 0.7]);
      const prod = Number((pA * pB).toFixed(3));
      const deltas = [0.04, 0.05, 0.08, -0.04].filter(
        (d) => prod + d > 0.02 && prod + d < Math.min(pA, pB)
      );
      const pInter = isIndep ? prod : Number((prod + pick(rng, deltas.length ? deltas : [0.05])).toFixed(3));
      return {
        generatorId: 'proba13-07-indep-calcul',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: '7. Indépendance par calcul',
        level: 'premiere',
        inputKind: 'mcq',
        prompt: `On donne $P(A) = ${formatDecFr(pA)}$, $P(B) = ${formatDecFr(pB)}$ et $P(A \\cap B) = ${formatDecFr(pInter)}$. Les évènements $A$ et $B$ sont-ils **indépendants** ?`,
        choices: ['Oui, ils sont indépendants', 'Non, ils ne sont pas indépendants'],
        correctIndex: isIndep ? 0 : 1,
        answerDisplay: isIndep ? 'Oui' : 'Non',
        mentalTip: `Calcule $P(A) \\times P(B) = ${formatDecFr(pA)} \\times ${formatDecFr(pB)} = ${formatDecFr(prod)}$ et compare à $P(A \\cap B) = ${formatDecFr(pInter)}$.`,
      };
    },
  },

  // #8 — Probabilité conditionnelle sur tableau d'effectifs
  {
    id: 'proba13-08-cond-tableau',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: '8. Probabilité conditionnelle sur tableau',
    level: 'premiere',
    orderIndex: 8,
    tags: ['proba-premiere', 'proba-13', 'premiere'],
    generate: (rng) => {
      const totNotL = pick(rng, [50, 100, 200]);
      const ans = pick(rng, [0.2, 0.24, 0.3, 0.36, 0.4, 0.45, 0.54, 0.6, 0.68, 0.76, 0.8]);
      const nFNotL = Math.round(totNotL * ans);
      const nNotFNotL = totNotL - nFNotL;
      const totL = pick(rng, [100, 150, 200]);
      const nFL = Math.round(totL * pick(rng, [0.3, 0.4, 0.5, 0.6]));
      const nNotFL = totL - nFL;
      const grandTot = totL + totNotL;

      return {
        generatorId: 'proba13-08-cond-tableau',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: '8. Probabilité conditionnelle (tableau)',
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `À l'aide du tableau d'effectifs ci-dessous, calculer de tête **$P_{\\overline{L}}(F)$**.`,
        visual: {
          kind: 'contingency-table',
          rowLabels: ['L', '\\overline{L}'],
          colLabels: ['F', '\\overline{F}'],
          cells: [
            [String(nFL), String(nNotFL)],
            [String(nFNotL), String(nNotFNotL)],
          ],
          rowTotals: [String(totL), String(totNotL)],
          colTotals: [String(nFL + nFNotL), String(nNotFL + nNotFNotL)],
          grandTotal: String(grandTot),
        },
        inputHint: 'Décimal (ex. 0,68) ou fraction',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 1e-4 },
        answerDisplay: `$P_{\\overline{L}}(F) = \\dfrac{${nFNotL}}{${totNotL}} = ${formatDecFr(ans)}$`,
        mentalTip: `Ne divise PAS par le total général (${grandTot}) ! Restreins-toi à la ligne $\\overline{L}$ : $\\dfrac{${nFNotL}}{${totNotL}} = ${formatDecFr(ans)}$ (${totNotL === 50 ? 'multiplie par 2 pour passer sur 100' : totNotL === 200 ? 'divise par 2 pour passer sur 100' : 'directement sur 100'}).`,
      };
    },
  },

  // #9 — Incompatibles vs Indépendants
  {
    id: 'proba13-09-incomp-vs-indep',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: '9. Incompatibles vs Indépendants',
    level: 'premiere',
    orderIndex: 9,
    tags: ['proba-premiere', 'proba-13', 'premiere'],
    generate: (rng) => {
      const pA = pick(rng, [0.2, 0.25, 0.3, 0.4, 0.5]);
      const pB = pick(rng, [0.2, 0.3, 0.4, 0.5]);
      const mode = pick(rng, ['indep', 'incomp', 'neither'] as const);
      const prod = Number((pA * pB).toFixed(3));
      const pInter = mode === 'indep' ? prod : mode === 'incomp' ? 0 : Number((prod + 0.05).toFixed(3));

      const rawChoices = [
        { text: 'Ils sont indépendants et incompatibles.', ok: false },
        { text: 'Ils sont indépendants, mais pas incompatibles.', ok: mode === 'indep' },
        { text: 'Ils sont incompatibles, mais pas indépendants.', ok: mode === 'incomp' },
        { text: 'Ils ne sont ni incompatibles, ni indépendants.', ok: mode === 'neither' },
      ];
      const shuffled = shuffleWithRng(rng, rawChoices);
      const correctIdx = shuffled.findIndex((x) => x.ok);
      return {
        generatorId: 'proba13-09-incomp-vs-indep',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: '9. Incompatibles vs Indépendants',
        level: 'premiere',
        inputKind: 'mcq',
        prompt: `On donne $P(A) = ${formatDecFr(pA)}$, $P(B) = ${formatDecFr(pB)}$ et $P(A \\cap B) = ${formatDecFr(pInter)}$. Quelle affirmation est exacte ?`,
        choices: shuffled.map((x) => x.text),
        correctIndex: correctIdx,
        answerDisplay: shuffled[correctIdx]!.text,
        mentalTip: `Incompatibles $\\iff P(A \\cap B) = 0$. Indépendants $\\iff P(A \\cap B) = P(A)\\times P(B) = ${formatDecFr(prod)}$. (Deux évènements de probabilités non nulles ne peuvent jamais être les deux à la fois !)`,
      };
    },
  },

  // #10 — Arbre pondéré interactif complet (6 branches à compléter de tête)
  {
    id: 'proba13-10-arbre-complet',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: '10. Compléter l’arbre pondéré (6 branches)',
    level: 'premiere',
    orderIndex: 10,
    tags: ['proba-premiere', 'proba-13', 'premiere'],
    generate: (rng) => {
      const scenarios = [
        {
          n1: 'A',
          n2: 'B',
          makeText: (a: number, ba: number, bna: number) =>
            `On donne $P(A) = ${formatDecFr(a)}$, $P_A(B) = ${formatDecFr(ba)}$ et $P_{\\overline{A}}(B) = ${formatDecFr(bna)}$. Compléter de tête les **6 branches** de l'arbre pondéré.`,
        },
        {
          n1: 'C',
          n2: 'T',
          makeText: (a: number, ba: number, bna: number) =>
            `Dans une population, **${Math.round(a * 100)} %** des individus sont contaminés ($C$). Un test est positif ($T$) pour **${Math.round(ba * 100)} %** des personnes contaminées et pour **${Math.round(bna * 100)} %** des personnes saines. Compléter les **6 branches** de l'arbre.`,
        },
      ];
      const sc = pick(rng, scenarios);
      const pA = pick(rng, [0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.6, 0.7]);
      const pNotA = Number((1 - pA).toFixed(2));
      const pBA = pick(rng, [0.2, 0.3, 0.4, 0.65, 0.75, 0.8, 0.9]);
      const pNotBA = Number((1 - pBA).toFixed(2));
      const pBNotA = pick(rng, [0.05, 0.1, 0.15, 0.2, 0.3, 0.4]);
      const pNotBNotA = Number((1 - pBNotA).toFixed(2));

      return {
        generatorId: 'proba13-10-arbre-complet',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: '10. Arbre pondéré interactif (6 branches)',
        level: 'premiere',
        inputKind: 'tree',
        prompt: sc.makeText(pA, pBA, pBNotA),
        treeExercise: {
          n1: sc.n1,
          n2: sc.n2,
          branches: {
            a: { value: pA, label: `P(${sc.n1})` },
            notA: { value: pNotA, label: `P(\\overline{${sc.n1}})` },
            ba: { value: pBA, label: `P_{${sc.n1}}(${sc.n2})` },
            notBA: { value: pNotBA, label: `P_{${sc.n1}}(\\overline{${sc.n2}})` },
            bNotA: { value: pBNotA, label: `P_{\\overline{${sc.n1}}}(${sc.n2})` },
            notBNotA: { value: pNotBNotA, label: `P_{\\overline{${sc.n1}}}(\\overline{${sc.n2}})` },
          },
        },
        answerDisplay: `$P(${sc.n1})=${formatDecFr(pA)}$, $P(\\overline{${sc.n1}})=${formatDecFr(pNotA)}$, $P_{${sc.n1}}(${sc.n2})=${formatDecFr(pBA)}$, $P_{${sc.n1}}(\\overline{${sc.n2}})=${formatDecFr(pNotBA)}$, $P_{\\overline{${sc.n1}}}(${sc.n2})=${formatDecFr(pBNotA)}$, $P_{\\overline{${sc.n1}}}(\\overline{${sc.n2}})=${formatDecFr(pNotBNotA)}$`,
        mentalTip: `La somme des deux branches issues d'un même nœud vaut toujours $1$ : complète chaque paire au complément à $1$ (ex. $1 - ${formatDecFr(pA)} = ${formatDecFr(pNotA)}$).`,
      };
    },
  },

  // #11 — Retrouver P(A) ou P(B) sachant indépendance
  {
    id: 'proba13-11-retrouver-pA-indep',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: '11. Retrouver P(A) ou P(B) (indépendants)',
    level: 'premiere',
    orderIndex: 11,
    tags: ['proba-premiere', 'proba-13', 'premiere'],
    generate: (rng) => {
      const askA = rng.next() < 0.5;
      const pKnown = pick(rng, [0.2, 0.25, 0.3, 0.4, 0.5, 0.6]);
      const pUnknown = pick(rng, [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]);
      const pInter = Number((pKnown * pUnknown).toFixed(3));
      const knownName = askA ? 'B' : 'A';
      const targetName = askA ? 'A' : 'B';
      return {
        generatorId: 'proba13-11-retrouver-pA-indep',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: `11. Retrouver P(${targetName}) par indépendance`,
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `$A$ et $B$ sont deux évènements **indépendants** tels que $P(${knownName}) = ${formatDecFr(pKnown)}$ et $P(A \\cap B) = ${formatDecFr(pInter)}$. Calculer de tête **$P(${targetName})$**.`,
        inputHint: 'Décimal ou fraction',
        evalOptions: { mode: 'numeric', expectedNumeric: pUnknown, tolerance: 1e-4 },
        answerDisplay: `$P(${targetName}) = ${formatDecFr(pUnknown)}$`,
        mentalTip: `Par indépendance, $P(${targetName}) = \\dfrac{P(A \\cap B)}{P(${knownName})} = \\dfrac{${formatDecFr(pInter)}}{${formatDecFr(pKnown)}} = \\dfrac{${Math.round(pInter * 100)}}{${Math.round(pKnown * 100)}} = ${formatDecFr(pUnknown)}$.`,
      };
    },
  },

  // #12 — Calculer P(A ∩ B) avec événements indépendants
  {
    id: 'proba13-12-inter-indep',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: '12. Calculer P(A ∩ B) (indépendants)',
    level: 'premiere',
    orderIndex: 12,
    tags: ['proba-premiere', 'proba-13', 'premiere'],
    generate: (rng) => {
      const pA = pick(rng, [0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8]);
      const pB = pick(rng, [0.2, 0.25, 0.3, 0.4, 0.5, 0.6]);
      const ans = Number((pA * pB).toFixed(3));
      return {
        generatorId: 'proba13-12-inter-indep',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: '12. Intersection P(A ∩ B) (indépendants)',
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `$A$ et $B$ sont deux évènements **indépendants** tels que $P(A) = ${formatDecFr(pA)}$ et $P(B) = ${formatDecFr(pB)}$. Calculer de tête **$P(A \\cap B)$**.`,
        inputHint: 'Décimal (ex. 0,12) ou fraction',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 1e-4 },
        answerDisplay: `$P(A \\cap B) = ${formatDecFr(ans)}$`,
        mentalTip: `Pour deux évènements indépendants, on multiplie directement : $P(A \\cap B) = ${formatDecFr(pA)} \\times ${formatDecFr(pB)} = ${formatDecFr(ans)}$.`,
      };
    },
  },

  // #13 — Probabilités totales (2) — Fournisseurs 1 & 2 (100% DE TÊTE)
  {
    id: 'proba13-13-probas-totales-2',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: '13. Probabilités totales (fournisseurs)',
    level: 'premiere',
    orderIndex: 13,
    tags: ['proba-premiere', 'proba-13', 'premiere'],
    generate: (rng) => {
      const pF1 = pick(rng, [0.2, 0.3, 0.4, 0.6, 0.7, 0.8]);
      const pF2 = Number((1 - pF1).toFixed(2));
      const pTF1 = pick(rng, [0.05, 0.1, 0.2, 0.3]);
      const pTF2 = pick(rng, [0.05, 0.1, 0.2, 0.25].filter((x) => x !== pTF1));
      const part1 = Number((pF1 * pTF1).toFixed(4));
      const part2 = Number((pF2 * pTF2).toFixed(4));
      const ans = Number((part1 + part2).toFixed(4));
      return {
        generatorId: 'proba13-13-probas-totales-2',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: '13. Probabilités totales (pourcentages)',
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `Un lot provient à **${Math.round(pF1 * 100)} %** du fournisseur 1 et pour le reste du fournisseur 2. Le taux de pièces présentant un défaut $T$ est de **${Math.round(pTF1 * 100)} %** chez le fournisseur 1 et de **${Math.round(pTF2 * 100)} %** chez le fournisseur 2. Calculer de tête **$P(T)$**.`,
        inputHint: 'Décimal (ex. 0,14)',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 1e-4 },
        answerDisplay: `$P(T) = ${formatDecFr(ans)}$ (soit $${formatDecFr(ans * 100)}\\,\\%$)`,
        mentalTip: `$P(T) = ${formatDecFr(pF1)} \\times ${formatDecFr(pTF1)} + ${formatDecFr(pF2)} \\times ${formatDecFr(pTF2)} = ${formatDecFr(part1)} + ${formatDecFr(part2)} = ${formatDecFr(ans)}$.`,
      };
    },
  },
];
