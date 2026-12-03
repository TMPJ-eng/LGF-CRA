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
  // =========================================================================
  // VARIABLES ALÉATOIRES DE PREMIÈRE (4 générateurs 100 % de tête)
  // =========================================================================
  {
    id: 'prem-va-loi-case-manquante',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: 'Loi de probabilité : retrouver p (1re)',
    level: 'premiere',
    tags: ['proba-premiere', 'va-premiere', 'premiere'],
    courseAnchor: 'variables-aléatoires-discrètes-première--loi-espérance-jeu-équitable-et-variance',
    generate: (rng) => {
      const anchor = 'variables-aléatoires-discrètes-première--loi-espérance-jeu-équitable-et-variance';
      const useFraction = rng.next() < 0.45;
      if (useFraction) {
        const cases = [
          { probs: ['\\dfrac{1}{4}', 'p', '\\dfrac{1}{2}'], num: 1, den: 4, sumStr: '\\dfrac{1}{4} + \\dfrac{1}{2} = \\dfrac{3}{4}' },
          { probs: ['\\dfrac{1}{6}', '\\dfrac{1}{3}', 'p'], num: 1, den: 2, sumStr: '\\dfrac{1}{6} + \\dfrac{2}{6} = \\dfrac{3}{6} = \\dfrac{1}{2}' },
          { probs: ['\\dfrac{1}{5}', '\\dfrac{2}{5}', 'p'], num: 2, den: 5, sumStr: '\\dfrac{1}{5} + \\dfrac{2}{5} = \\dfrac{3}{5}' },
          { probs: ['\\dfrac{1}{8}', 'p', '\\dfrac{5}{8}'], num: 1, den: 4, sumStr: '\\dfrac{1}{8} + \\dfrac{5}{8} = \\dfrac{6}{8} = \\dfrac{3}{4}' },
          { probs: ['\\dfrac{1}{3}', '\\dfrac{1}{6}', 'p', '\\dfrac{1}{6}'], num: 1, den: 3, sumStr: '\\dfrac{2}{6} + \\dfrac{1}{6} + \\dfrac{1}{6} = \\dfrac{4}{6} = \\dfrac{2}{3}' },
        ];
        const c = pick(rng, cases);
        const values = c.probs.length === 4 ? ['-1', '0', '2', '5'] : ['0', '2', '5'];
        const ansVal = c.num / c.den;
        return {
          generatorId: 'prem-va-loi-case-manquante',
          subject: 'mathematiques',
          chapterSlug: 'schema-bernoulli',
          notion: 'Loi de probabilité : case manquante (1re)',
          level: 'premiere',
          inputKind: 'numeric',
          prompt: `On donne la loi de probabilité d'une variable aléatoire $X$. Calculer de tête la probabilité manquante **$p$**.`,
          visual: {
            kind: 'law-table',
            values,
            probs: c.probs,
          },
          inputHint: 'Fraction (ex. 1/4) ou décimal',
          evalOptions: {
            mode: 'numeric',
            expectedNumeric: ansVal,
            expectedLatex: `\\frac{${c.num}}{${c.den}}`,
            tolerance: 1e-4,
          },
          answerDisplay: `$p = ${formatFracLatex(c.num, c.den)}$`,
          hintBefore: `Dans toute loi de probabilité, la somme des probabilités vaut toujours $1$ : $\\sum P(X = x_i) = 1$. Additionne les fractions connues (au même dénominateur) puis calcule $1 - \\text{somme}$.`,
          mentalTip: `La somme des probabilités d'une loi vaut toujours $1$ : on additionne les autres cases (${c.sumStr}), puis $p = 1 - \\text{somme} = ${formatFracLatex(c.num, c.den)}$.`,
          courseAnchor: anchor,
        };
      }

      const decCases = [
        { p1: 0.2, p2: 0.35, p3: 0.15, missing: 0.3 },
        { p1: 0.15, p2: 0.25, p3: 0.4, missing: 0.2 },
        { p1: 0.3, p2: 0.1, p3: 0.25, missing: 0.35 },
        { p1: 0.45, p2: 0.2, p3: 0.1, missing: 0.25 },
        { p1: 0.12, p2: 0.38, p3: 0.3, missing: 0.2 },
      ];
      const d = pick(rng, decCases);
      const pos = randInt(rng, 0, 3);
      const known = [formatDecFr(d.p1), formatDecFr(d.p2), formatDecFr(d.p3)];
      known.splice(pos, 0, 'p');
      const sumKnown = Number((1 - d.missing).toFixed(2));
      return {
        generatorId: 'prem-va-loi-case-manquante',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: 'Loi de probabilité : case manquante (1re)',
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `Le tableau ci-dessous définit la loi de probabilité d'une variable aléatoire $X$. Calculer de tête la probabilité manquante **$p$**.`,
        visual: {
          kind: 'law-table',
          values: ['-2', '0', '3', '6'],
          probs: known,
        },
        inputHint: 'Décimal attendu (ex. 0,25)',
        evalOptions: { mode: 'numeric', expectedNumeric: d.missing, tolerance: 1e-4 },
        answerDisplay: `$p = ${formatDecFr(d.missing)}$`,
        hintBefore: `La somme des probabilités d'une loi vaut toujours $1$ : $\\sum P(X = x_i) = 1$. Additionne les 3 probabilités connues puis prends le complément à $1$.`,
        mentalTip: `La somme des probabilités vaut toujours $1$ : les autres cases totalisent $${formatDecFr(d.p1)} + ${formatDecFr(d.p2)} + ${formatDecFr(d.p3)} = ${formatDecFr(sumKnown)}$, donc $p = 1 - ${formatDecFr(sumKnown)} = ${formatDecFr(d.missing)}$.`,
        courseAnchor: anchor,
      };
    },
  },
  {
    id: 'prem-va-esperance',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: 'Espérance E(X) d’une variable aléatoire (1re)',
    level: 'premiere',
    tags: ['proba-premiere', 'va-premiere', 'premiere'],
    courseAnchor: 'variables-aléatoires-discrètes-première--loi-espérance-jeu-équitable-et-variance',
    generate: (rng) => {
      const anchor = 'variables-aléatoires-discrètes-première--loi-espérance-jeu-équitable-et-variance';
      const probTriples: Array<[number, number, number]> = [
        [0.5, 0.3, 0.2],
        [0.4, 0.4, 0.2],
        [0.5, 0.25, 0.25],
        [0.6, 0.2, 0.2],
        [0.2, 0.5, 0.3],
      ];
      const [p1, p2, p3] = pick(rng, probTriples);
      // Intervalles disjoints garantissant strictement x1 < x2 < x3 (zéro doublon)
      const x1 = pick(rng, [-4, -2, 0]);
      const x2 = pick(rng, [2, 4]);
      const x3 = pick(rng, [6, 8, 10]);
      const t1 = Number((x1 * p1).toFixed(2));
      const t2 = Number((x2 * p2).toFixed(2));
      const t3 = Number((x3 * p3).toFixed(2));
      const esp = Number((t1 + t2 + t3).toFixed(2));
      return {
        generatorId: 'prem-va-esperance',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: 'Espérance E(X) = Σ x_i p_i (1re)',
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `Calculer de tête l'espérance **$E(X)$** de la variable aléatoire $X$ dont la loi est donnée ci-dessous.`,
        visual: {
          kind: 'law-table',
          values: [String(x1), String(x2), String(x3)],
          probs: [formatDecFr(p1), formatDecFr(p2), formatDecFr(p3)],
        },
        inputHint: 'Entier ou décimal exact (ex. 2,4)',
        evalOptions: { mode: 'numeric', expectedNumeric: esp, tolerance: 1e-4 },
        answerDisplay: `$E(X) = ${formatDecFr(esp)}$`,
        hintBefore: `Utilise la formule de l'espérance : $E(X) = \\sum x_i \\, P(X = x_i)$. Multiplie chaque valeur $x_i$ par sa probabilité $p_i$, puis additionne les 3 produits.`,
        mentalTip: `Multiplie chaque colonne puis additionne : $E(X) = (${x1})\\times ${formatDecFr(p1)} + ${x2}\\times ${formatDecFr(p2)} + ${x3}\\times ${formatDecFr(p3)} = ${formatDecFr(t1)} + ${formatDecFr(t2)} + ${formatDecFr(t3)} = ${formatDecFr(esp)}$.`,
        courseAnchor: anchor,
      };
    },
  },
  {
    id: 'prem-va-jeu-equitable',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: 'Jeu équitable : E(X) = 0 (1re)',
    level: 'premiere',
    tags: ['proba-premiere', 'va-premiere', 'premiere'],
    courseAnchor: 'variables-aléatoires-discrètes-première--loi-espérance-jeu-équitable-et-variance',
    generate: (rng) => {
      const anchor = 'variables-aléatoires-discrètes-première--loi-espérance-jeu-équitable-et-variance';
      const findMissingGain = rng.next() < 0.55;
      if (findMissingGain) {
        const setups = [
          { x1: -4, p1: 0.5, x2: 0, p2: 0.25, p3: 0.25, g: 8 },
          { x1: -3, p1: 0.5, x2: 1, p2: 0.3, p3: 0.2, g: 6 },
          { x1: -5, p1: 0.4, x2: 0, p2: 0.4, p3: 0.2, g: 10 },
          { x1: -2, p1: 0.6, x2: 1, p2: 0.2, p3: 0.2, g: 5 },
          { x1: -6, p1: 0.5, x2: 2, p2: 0.25, p3: 0.25, g: 10 },
          { x1: -4, p1: 0.6, x2: 2, p2: 0.2, p3: 0.2, g: 10 },
        ];
        const s = pick(rng, setups);
        const knownPart = Number((s.x1 * s.p1 + s.x2 * s.p2).toFixed(2));
        return {
          generatorId: 'prem-va-jeu-equitable',
          subject: 'mathematiques',
          chapterSlug: 'schema-bernoulli',
          notion: 'Jeu équitable : trouver le gain g (1re)',
          level: 'premiere',
          inputKind: 'numeric',
          unit: '€',
          prompt: `Un jeu a pour gain algébrique $X$ (en €). Quelle valeur doit prendre le gain manquant **$g$** pour que le jeu soit **équitable** ($E(X) = 0$) ?`,
          visual: {
            kind: 'law-table',
            values: [String(s.x1), String(s.x2), 'g'],
            probs: [formatDecFr(s.p1), formatDecFr(s.p2), formatDecFr(s.p3)],
          },
          inputHint: 'Entier en €',
          evalOptions: { mode: 'numeric', expectedNumeric: s.g, tolerance: 0 },
          answerDisplay: `$g = ${s.g}\\,\\text{€}$`,
          hintBefore: `Un jeu est équitable lorsque $E(X) = 0$. Écris $x_1 p_1 + x_2 p_2 + g \\cdot p_3 = 0$ puis isole $g$.`,
          mentalTip: `Un jeu est équitable $\\iff E(X) = 0$. Les deux premières colonnes donnent $${formatDecFr(knownPart)}$, donc $${formatDecFr(s.p3)}\\,g = ${formatDecFr(-knownPart)} \\implies g = \\dfrac{${formatDecFr(-knownPart)}}{${formatDecFr(s.p3)}} = ${s.g}\\,\\text{€}$.`,
          courseAnchor: anchor,
        };
      }

      const isFair = rng.next() < 0.5;
      const fairSetups = [
        { vals: ['-2', '0', '4'], probs: [0.5, 0.25, 0.25], esp: 0 },
        { vals: ['-3', '1', '6'], probs: [0.5, 0.3, 0.2], esp: 0 },
        { vals: ['-4', '2', '6'], probs: [0.5, 0.25, 0.25], esp: 0 },
      ];
      const unfairSetups = [
        { vals: ['-2', '0', '3'], probs: [0.5, 0.25, 0.25], esp: -0.25 },
        { vals: ['-3', '2', '6'], probs: [0.5, 0.3, 0.2], esp: 0.3 },
        { vals: ['-5', '1', '6'], probs: [0.5, 0.25, 0.25], esp: -0.75 },
      ];
      const chosen = isFair ? pick(rng, fairSetups) : pick(rng, unfairSetups);
      return {
        generatorId: 'prem-va-jeu-equitable',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: 'Jeu équitable : E(X) = 0 ? (1re)',
        level: 'premiere',
        inputKind: 'mcq',
        prompt: `Le gain algébrique $X$ (en €) d'un jeu suit la loi ci-dessous. Ce jeu est-il **équitable** ?`,
        visual: {
          kind: 'law-table',
          values: chosen.vals,
          probs: chosen.probs.map((p) => formatDecFr(p)),
        },
        choices: [
          'Oui, le jeu est équitable ($E(X) = 0$)',
          'Non, le jeu n’est pas équitable ($E(X) \\neq 0$)',
        ],
        correctIndex: isFair ? 0 : 1,
        answerDisplay: isFair
          ? 'Oui ($E(X) = 0$)'
          : `Non ($E(X) = ${formatDecFr(chosen.esp)}\\,\\text{€} \\neq 0$)`,
        hintBefore: `Un jeu est équitable si et seulement si son espérance est nulle : $E(X) = \\sum x_i p_i = 0$.`,
        mentalTip: `Calcule $E(X) = \\sum x_i p_i = ${formatDecFr(chosen.esp)}$. Un jeu est équitable si et seulement si $E(X) = 0$.`,
        courseAnchor: anchor,
      };
    },
  },
  {
    id: 'prem-va-variance-ecart-type',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: 'Variance V(X) et écart-type σ(X) (1re)',
    level: 'premiere',
    tags: ['proba-premiere', 'va-premiere', 'premiere'],
    courseAnchor: 'variables-aléatoires-discrètes-première--loi-espérance-jeu-équitable-et-variance',
    generate: (rng) => {
      const anchor = 'variables-aléatoires-discrètes-première--loi-espérance-jeu-équitable-et-variance';
      const cases = [
        { vals: ['-2', '2'], probs: [0.5, 0.5], esp: 0, v: 4, sigma: 2 },
        { vals: ['-3', '3'], probs: [0.5, 0.5], esp: 0, v: 9, sigma: 3 },
        { vals: ['1', '5'], probs: [0.5, 0.5], esp: 3, v: 4, sigma: 2 },
        { vals: ['2', '8'], probs: [0.5, 0.5], esp: 5, v: 9, sigma: 3 },
        { vals: ['0', '8'], probs: [0.5, 0.5], esp: 4, v: 16, sigma: 4 },
        { vals: ['0', '2', '4'], probs: [0.25, 0.5, 0.25], esp: 2, v: 2, sigma: null },
        { vals: ['-2', '0', '2'], probs: [0.25, 0.5, 0.25], esp: 0, v: 2, sigma: null },
        { vals: ['0', '5', '10'], probs: [0.2, 0.6, 0.2], esp: 5, v: 10, sigma: null },
      ];
      const askSigma = rng.next() < 0.55;
      const pool = askSigma ? cases.filter((c) => c.sigma !== null) : cases;
      const c = pick(rng, pool);
      const ans = askSigma ? c.sigma! : c.v;
      return {
        generatorId: 'prem-va-variance-ecart-type',
        subject: 'mathematiques',
        chapterSlug: 'schema-bernoulli',
        notion: askSigma ? 'Écart-type σ(X) de tête (1re)' : 'Variance V(X) de tête (1re)',
        level: 'premiere',
        inputKind: 'numeric',
        prompt: `La variable aléatoire $X$ suit la loi ci-dessous (on vérifie vite que $E(X) = ${c.esp}$). Calculer de tête ${askSigma ? "l'**écart-type $\\sigma(X)$**" : 'la **variance $V(X)$**'}.`,
        visual: {
          kind: 'law-table',
          values: c.vals,
          probs: c.probs.map((p) => formatDecFr(p)),
        },
        inputHint: 'Entier positif attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 0 },
        answerDisplay: askSigma
          ? `$\\sigma(X) = \\sqrt{${c.v}} = ${c.sigma}$`
          : `$V(X) = ${c.v}$`,
        hintBefore: askSigma
          ? `Calcule d'abord la variance $V(X) = \\sum p_i (x_i - E(X))^2$ autour de $E(X) = ${c.esp}$, puis prends la racine carrée : $\\sigma(X) = \\sqrt{V(X)}$.`
          : `Utilise la formule centrée : $V(X) = \\sum p_i (x_i - E(X))^2$ autour de $E(X) = ${c.esp}$ (ou $E(X^2) - E(X)^2$).`,
        mentalTip: askSigma
          ? `1) Écarts à $E(X) = ${c.esp}$ : chaque valeur est à distance $|x_i - ${c.esp}| = ${c.sigma}$, donc $(x_i - E(X))^2 = ${c.v}$. 2) Ainsi $V(X) = ${c.v}$ et $\\sigma(X) = \\sqrt{${c.v}} = ${c.sigma}$.`
          : `Utilise $V(X) = \\sum p_i (x_i - E(X))^2$ autour de $E(X) = ${c.esp}$ : les écarts au carré pondérés donnent directement $V(X) = ${c.v}$.`,
        courseAnchor: anchor,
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
