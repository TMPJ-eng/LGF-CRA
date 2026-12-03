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
  // CH. 1 — SUITES (8 générateurs 100 % de tête)
  // =========================================================================
  {
    id: 'math-suites-arith-term',
    subject: 'mathematiques',
    chapterSlug: 'suites',
    notion: '1. Suite arithmétique : terme u_n',
    level: 'terminale',
    orderIndex: 1,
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
        notion: '1. Suite arithmétique : terme u_n',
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
    notion: '2. Suite géométrique : terme v_n',
    level: 'terminale',
    orderIndex: 2,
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
        notion: '2. Suite géométrique : terme v_n',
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
    notion: '3. Limite de q^n',
    level: 'terminale',
    orderIndex: 3,
    generate: (rng) => {
      const cases = [
        { qLatex: '0{,}85', ans: '$0$', distractors: ['$+\\infty$', '$-\\infty$', 'Pas de limite'], tip: 'Comme $-1 < 0{,}85 < 1$, la suite $(0{,}85^n)$ converge vers $0$.' },
        { qLatex: '1{,}05', ans: '$+\\infty$', distractors: ['$0$', '$1$', 'Pas de limite'], tip: 'Dès que $q > 1$ (même $1{,}05$), $q^n$ tend vers $+\\infty$.' },
        { qLatex: '-\\dfrac{2}{3}', ans: '$0$', distractors: ['Pas de limite', '$-\\infty$', '$+\\infty$'], tip: 'On a $-1 < -\\frac{2}{3} < 1$ : la suite alterne de signe mais tend vers $0$.' },
        { qLatex: '-\\dfrac{3}{2}', ans: 'Pas de limite', distractors: ['$-\\infty$', '$+\\infty$', '$0$'], tip: 'Pour $q \\le -1$, $(-\\frac{3}{2})^n$ oscille en grandissant : elle n’a pas de limite.' },
        { qLatex: '\\dfrac{5}{4}', ans: '$+\\infty$', distractors: ['$0$', '$\\dfrac{5}{4}$', 'Pas de limite'], tip: 'Comme $\\frac{5}{4} = 1{,}25 > 1$, la limite est $+\\infty$.' },
      ];
      const c = pick(rng, cases);
      const mcq = buildShuffledMcq(rng, c.ans, c.distractors);
      return {
        generatorId: 'math-suites-limit-qn',
        subject: 'mathematiques',
        chapterSlug: 'suites',
        notion: '3. Limite de q^n',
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
    notion: '4. Limite d’un quotient de polynômes',
    level: 'terminale',
    orderIndex: 4,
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
        notion: '4. Limite d’un quotient de polynômes',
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
  {
    id: 'math-suites-somme-entiers',
    subject: 'mathematiques',
    chapterSlug: 'suites',
    notion: '5. Somme des premiers entiers 1 + … + n',
    level: 'terminale',
    orderIndex: 5,
    tags: ['premiere'],
    generate: (rng) => {
      const n = pick(rng, [6, 8, 9, 10, 12, 15, 20]);
      const ans = (n * (n + 1)) / 2;
      return {
        generatorId: 'math-suites-somme-entiers',
        subject: 'mathematiques',
        chapterSlug: 'suites',
        notion: '5. Somme des premiers entiers',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Calculer de tête la somme $S = 1 + 2 + 3 + \\dots + ${n}$.`,
        inputHint: 'Entier attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 0 },
        answerDisplay: `$S = ${ans}$`,
        mentalTip: `Formule de Gauss : $S = \\dfrac{n(n+1)}{2} = \\dfrac{${n} \\times ${n + 1}}{2} = ${ans}$. Divise d'abord le facteur pair par $2$ !`,
      };
    },
  },
  {
    id: 'math-suites-gendarmes',
    subject: 'mathematiques',
    chapterSlug: 'suites',
    notion: '6. Théorème des gendarmes (sin / (-1)^n)',
    level: 'terminale',
    orderIndex: 6,
    generate: (rng) => {
      const L = randInt(rng, -5, 8);
      const k = pick(rng, [2, 3, 5]);
      const osc = pick(rng, ['(-1)^n', '\\sin(n)', '\\cos(n)']);
      return {
        generatorId: 'math-suites-gendarmes',
        subject: 'mathematiques',
        chapterSlug: 'suites',
        notion: '6. Théorème des gendarmes',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Déterminer de tête $\\lim_{n \\to +\\infty} \\left(${L} + \\dfrac{${k}\\,${osc}}{n}\\right)$ pour $n \\ge 1$.`,
        inputHint: 'Entier relatif attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: L, tolerance: 0 },
        answerDisplay: `$${L}$`,
        mentalTip: `Comme $-1 \\le ${osc} \\le 1$, le terme $\\dfrac{${k}\\,${osc}}{n}$ est encadré par $\\pm\\dfrac{${k}}{n} \\to 0$. Par les gendarmes, la limite vaut $${L}$.`,
      };
    },
  },
  {
    id: 'math-suites-convergence-monotone',
    subject: 'mathematiques',
    chapterSlug: 'suites',
    notion: '7. Théorème de convergence monotone',
    level: 'terminale',
    orderIndex: 7,
    generate: (rng) => {
      const items = [
        {
          stmt: 'croissante et majorée par $5$',
          ans: 'Elle converge vers une limite $\\ell \\le 5$',
          dist: ['Elle converge obligatoirement vers $5$', 'Elle tend vers $+\\infty$', 'On ne peut pas savoir si elle converge'],
          tip: 'Piège classique du Bac : croissante + majorée par $5$ $\\implies$ elle converge vers une limite $\\ell \\le 5$ (pas forcément égale à $5$ !).',
        },
        {
          stmt: 'décroissante et minorée par $2$',
          ans: 'Elle converge vers une limite $\\ell \\ge 2$',
          dist: ['Elle converge obligatoirement vers $2$', 'Elle tend vers $-\\infty$', 'Elle diverge'],
          tip: 'Décroissante + minorée par $2$ $\\implies$ convergence vers une limite $\\ell \\ge 2$.',
        },
        {
          stmt: 'croissante et non majorée',
          ans: 'Elle diverge vers $+\\infty$',
          dist: ['Elle converge vers $0$', 'Elle n’a pas de limite', 'Elle est bornée'],
          tip: 'Une suite croissante qui n’est majorée par aucun réel dépasse tout seuil : elle tend vers $+\\infty$.',
        },
      ];
      const item = pick(rng, items);
      const mcq = buildShuffledMcq(rng, item.ans, item.dist);
      return {
        generatorId: 'math-suites-convergence-monotone',
        subject: 'mathematiques',
        chapterSlug: 'suites',
        notion: '7. Convergence monotone',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Une suite $(u_n)$ est **${item.stmt}**. Que peut-on affirmer avec certitude ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: item.ans,
        mentalTip: item.tip,
      };
    },
  },
  {
    id: 'math-suites-variations-geom',
    subject: 'mathematiques',
    chapterSlug: 'suites',
    notion: '8. Sens de variation d’une suite',
    level: 'terminale',
    orderIndex: 8,
    generate: (rng) => {
      const a = pick(rng, [-3, -2, 2, 3, 4]);
      const q = pick(rng, [0.5, 1.5, 2]);
      const increasing = (a > 0 && q > 1) || (a < 0 && q < 1);
      const ans = increasing ? 'Strictement croissante' : 'Strictement décroissante';
      const mcq = buildShuffledMcq(rng, ans, [
        increasing ? 'Strictement décroissante' : 'Strictement croissante',
        'Constante',
        'Ni croissante ni décroissante (alternée)',
      ]);
      return {
        generatorId: 'math-suites-variations-geom',
        subject: 'mathematiques',
        chapterSlug: 'suites',
        notion: '8. Sens de variation',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Quel est le sens de variation de la suite $u_n = ${a} \\times (${formatDecFr(q)})^n$ ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: ans,
        mentalTip: `Calcule les 2 premiers termes : $u_0 = ${a}$ et $u_1 = ${formatDecFr(a * q)}$. Comme $q = ${formatDecFr(q)} > 0$, la suite est monotone : $u_1 ${increasing ? '>' : '<'} u_0 \\implies$ **${ans.toLowerCase()}**.`,
      };
    },
  },

  // =========================================================================
  // CH. 2 — GÉOMÉTRIE DANS L'ESPACE (8 générateurs 100 % de tête)
  // =========================================================================
  {
    id: 'math-espace-dot-product',
    subject: 'mathematiques',
    chapterSlug: 'geometrie-espace',
    notion: '1. Produit scalaire dans l’espace',
    level: 'terminale',
    orderIndex: 1,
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
        notion: '1. Produit scalaire en repère orthonormé',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `En repère orthonormé, calculer $\\overrightarrow{u} \\cdot \\overrightarrow{v}$ avec $\\overrightarrow{u}(${ux}; ${uy}; ${uz})$ et $\\overrightarrow{v}(${vx}; ${vy}; ${vz})$.`,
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
    notion: '2. Norme d’un vecteur (triplet pythagoricien)',
    level: 'terminale',
    orderIndex: 2,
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
      const x = a * pick(rng, [-1, 1]);
      const y = b * pick(rng, [-1, 1]);
      const z = c * pick(rng, [-1, 1]);
      return {
        generatorId: 'math-espace-norm-clean',
        subject: 'mathematiques',
        chapterSlug: 'geometrie-espace',
        notion: '2. Norme dans l’espace',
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
    notion: '3. Vecteur normal à un plan',
    level: 'terminale',
    orderIndex: 3,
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
        notion: '3. Vecteur normal d’un plan',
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
  {
    id: 'math-espace-droite-param',
    subject: 'mathematiques',
    chapterSlug: 'geometrie-espace',
    notion: '4. Vecteur directeur d’une droite paramétrique',
    level: 'terminale',
    orderIndex: 4,
    generate: (rng) => {
      const x0 = randInt(rng, -5, 5);
      const y0 = randInt(rng, -5, 5);
      const z0 = randInt(rng, -5, 5);
      const vx = pick(rng, [-3, -2, 2, 3, 4]);
      const vy = pick(rng, [-4, -2, 2, 3]);
      const vz = pick(rng, [-3, -1, 1, 2, 5]);
      const correct = `$\\overrightarrow{u}(${vx}; ${vy}; ${vz})$`;
      const mcq = buildShuffledMcq(rng, correct, [
        `$\\overrightarrow{u}(${x0}; ${y0}; ${z0})$`,
        `$\\overrightarrow{u}(${vx}; ${y0}; ${vz})$`,
        `$\\overrightarrow{u}(${-vx}; ${vy}; ${vz})$`,
      ]);
      return {
        generatorId: 'math-espace-droite-param',
        subject: 'mathematiques',
        chapterSlug: 'geometrie-espace',
        notion: '4. Droite paramétrique : vecteur directeur',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Soit la droite $d$ de représentation paramétrique $\\begin{cases} x = ${x0} ${formatSigned(vx)}t \\\\ y = ${y0} ${formatSigned(vy)}t \\\\ z = ${z0} ${formatSigned(vz)}t \\end{cases}$ ($t \\in \\mathbb{R}$). Quel est un vecteur directeur de $d$ ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: correct,
        mentalTip: `Le vecteur directeur est donné par les **coefficients devant $t$** : $(${vx}; ${vy}; ${vz})$. Les constantes $(${x0}; ${y0}; ${z0})$ sont les coordonnées d'un point de la droite.`,
      };
    },
  },
  {
    id: 'math-espace-ortho-test',
    subject: 'mathematiques',
    chapterSlug: 'geometrie-espace',
    notion: '5. Tester l’orthogonalité de deux vecteurs',
    level: 'terminale',
    orderIndex: 5,
    generate: (rng) => {
      const isOrtho = rng.next() < 0.5;
      const a = pick(rng, [2, 3, 4]);
      const b = pick(rng, [-2, 2, 3]);
      const ux = a;
      const uy = b;
      const uz = 1;
      const vx = -b;
      const vy = a;
      const vz = isOrtho ? 0 : pick(rng, [-3, -2, 2, 3]);
      const dot = ux * vx + uy * vy + uz * vz;
      return {
        generatorId: 'math-espace-ortho-test',
        subject: 'mathematiques',
        chapterSlug: 'geometrie-espace',
        notion: '5. Orthogonalité de vecteurs',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Les vecteurs $\\overrightarrow{u}(${ux}; ${uy}; ${uz})$ et $\\overrightarrow{v}(${vx}; ${vy}; ${vz})$ sont-ils orthogonaux ?`,
        choices: ['Oui, ils sont orthogonaux', 'Non, ils ne sont pas orthogonaux'],
        correctIndex: isOrtho ? 0 : 1,
        answerDisplay: isOrtho ? 'Oui ($\\overrightarrow{u}\\cdot\\overrightarrow{v} = 0$)' : `Non ($\\overrightarrow{u}\\cdot\\overrightarrow{v} = ${dot} \\neq 0$)`,
        mentalTip: `Calcule mentalement $\\overrightarrow{u}\\cdot\\overrightarrow{v} = ${ux * vx} ${formatSigned(uy * vy)} ${formatSigned(uz * vz)} = ${dot}$. Orthogonaux $\\iff$ produit scalaire nul !`,
      };
    },
  },
  {
    id: 'math-espace-point-in-plane',
    subject: 'mathematiques',
    chapterSlug: 'geometrie-espace',
    notion: '6. Appartenance d’un point à un plan',
    level: 'terminale',
    orderIndex: 6,
    generate: (rng) => {
      const a = pick(rng, [1, 2, -2, 3]);
      const b = pick(rng, [-2, 1, 2]);
      const c = pick(rng, [-1, 1, 2]);
      const x = randInt(rng, -2, 3);
      const y = randInt(rng, -2, 3);
      const z = randInt(rng, -2, 3);
      const belongs = rng.next() < 0.5;
      const val = a * x + b * y + c * z;
      const d = belongs ? -val : -val + pick(rng, [-3, -2, 2, 3]);
      const check = val + d;
      return {
        generatorId: 'math-espace-point-in-plane',
        subject: 'mathematiques',
        chapterSlug: 'geometrie-espace',
        notion: '6. Point dans un plan ?',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Le point $A(${x}; ${y}; ${z})$ appartient-il au plan $\\mathcal{P} : ${a}x ${formatSigned(b)}y ${formatSigned(c)}z ${d === 0 ? '' : formatSigned(d)} = 0$ ?`,
        choices: ['Oui, $A \\in \\mathcal{P}$', 'Non, $A \\notin \\mathcal{P}$'],
        correctIndex: belongs ? 0 : 1,
        answerDisplay: belongs ? 'Oui, $A \\in \\mathcal{P}$' : `Non (on obtient $${check} \\neq 0$)`,
        mentalTip: `Remplace $(x, y, z)$ par $(${x}, ${y}, ${z})$ : $${a}(${x}) ${formatSigned(b)}(${y}) ${formatSigned(c)}(${z}) ${d === 0 ? '' : formatSigned(d)} = ${check}$.`,
      };
    },
  },
  {
    id: 'math-espace-plans-paralleles',
    subject: 'mathematiques',
    chapterSlug: 'geometrie-espace',
    notion: '7. Plans parallèles ou sécants',
    level: 'terminale',
    orderIndex: 7,
    generate: (rng) => {
      const isParallel = rng.next() < 0.5;
      const k = pick(rng, [2, 3, -2]);
      const n1 = [pick(rng, [1, 2]), pick(rng, [-2, 3]), pick(rng, [1, -3])] as const;
      const n2 = isParallel
        ? [n1[0] * k, n1[1] * k, n1[2] * k]
        : [n1[0] * k, n1[1] * k, n1[2] * k + 1];
      return {
        generatorId: 'math-espace-plans-paralleles',
        subject: 'mathematiques',
        chapterSlug: 'geometrie-espace',
        notion: '7. Position relative de deux plans',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `On considère $\\mathcal{P}_1 : ${n1[0]}x ${formatSigned(n1[1])}y ${formatSigned(n1[2])}z + 1 = 0$ et $\\mathcal{P}_2 : ${n2[0]}x ${formatSigned(n2[1])}y ${formatSigned(n2[2])}z - 4 = 0$. Ces deux plans sont :`,
        choices: ['Parallèles', 'Sécants selon une droite'],
        correctIndex: isParallel ? 0 : 1,
        answerDisplay: isParallel ? 'Parallèles' : 'Sécants selon une droite',
        mentalTip: isParallel
          ? `Leurs vecteurs normaux $(${n1.join('; ')})$ et $(${n2.join('; ')})$ sont colinéaires ($\\overrightarrow{n_2} = ${k}\\overrightarrow{n_1}$) $\\implies$ plans **parallèles**.`
          : `Leurs vecteurs normaux $(${n1.join('; ')})$ et $(${n2.join('; ')})$ ne sont pas proportionnels $\\implies$ plans **sécants**.`,
      };
    },
  },
  {
    id: 'math-espace-milieu-coord',
    subject: 'mathematiques',
    chapterSlug: 'geometrie-espace',
    notion: '8. Coordonnées du milieu / vecteur AB',
    level: 'terminale',
    orderIndex: 8,
    generate: (rng) => {
      const ax = randInt(rng, -6, 6);
      const bx = ax + pick(rng, [-6, -4, -2, 2, 4, 6]);
      const midX = (ax + bx) / 2;
      const ay = randInt(rng, -4, 4);
      const az = randInt(rng, -4, 4);
      return {
        generatorId: 'math-espace-milieu-coord',
        subject: 'mathematiques',
        chapterSlug: 'geometrie-espace',
        notion: '8. Abscisse du milieu d’un segment',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Soient $A(${ax}; ${ay}; ${az})$ et $B(${bx}; ${ay + 2}; ${az - 2})$. Quelle est l'abscisse $x_I$ du milieu $I$ de $[AB]$ ?`,
        inputHint: 'Entier relatif attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: midX, tolerance: 0 },
        answerDisplay: `$x_I = ${midX}$`,
        mentalTip: `Le milieu est la moyenne des coordonnées : $x_I = \\dfrac{x_A + x_B}{2} = \\dfrac{${ax} + (${bx})}{2} = ${midX}$.`,
      };
    },
  },

  // =========================================================================
  // CH. 3 — COMBINATOIRE ET DÉNOMBREMENT (8 générateurs 100 % de tête)
  // =========================================================================
  {
    id: 'math-denombrement-binom',
    subject: 'mathematiques',
    chapterSlug: 'denombrement',
    notion: '1. Coefficient binomial C(n, 2)',
    level: 'terminale',
    orderIndex: 1,
    generate: (rng) => {
      const n = randInt(rng, 4, 11);
      const ans = (n * (n - 1)) / 2;
      return {
        generatorId: 'math-denombrement-binom',
        subject: 'mathematiques',
        chapterSlug: 'denombrement',
        notion: '1. Combinaisons C(n, 2)',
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
    notion: '2. Simplification de factorielles',
    level: 'terminale',
    orderIndex: 2,
    generate: (rng) => {
      const n = randInt(rng, 5, 11);
      const ans = n * (n - 1);
      return {
        generatorId: 'math-denombrement-fact-ratio',
        subject: 'mathematiques',
        chapterSlug: 'denombrement',
        notion: '2. Simplification de factorielles',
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
    notion: '3. Nombre de parties 2^n',
    level: 'terminale',
    orderIndex: 3,
    generate: (rng) => {
      const n = randInt(rng, 3, 8);
      const ans = Math.pow(2, n);
      return {
        generatorId: 'math-denombrement-subsets',
        subject: 'mathematiques',
        chapterSlug: 'denombrement',
        notion: '3. Nombre de parties 2^n',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Combien de sous-ensembles (parties) possède un ensemble $E$ à $${n}$ éléments ?`,
        inputHint: 'Entier attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 0 },
        answerDisplay: `$2^{${n}} = ${ans}$`,
        mentalTip: `Chaque élément est soit pris, soit non pris ($2$ choix) : $2^{${n}} = ${ans}$ ($2^5 = 32$, $2^6 = 64$, $2^7 = 128$, $2^8 = 256$).`,
      };
    },
  },
  {
    id: 'math-denombrement-symetrie',
    subject: 'mathematiques',
    chapterSlug: 'denombrement',
    notion: '4. Symétrie C(n, n-1) et C(n, n-2)',
    level: 'terminale',
    orderIndex: 4,
    generate: (rng) => {
      const n = randInt(rng, 5, 10);
      const useMinus2 = rng.next() < 0.5;
      const k = useMinus2 ? n - 2 : n - 1;
      const ans = useMinus2 ? (n * (n - 1)) / 2 : n;
      return {
        generatorId: 'math-denombrement-symetrie',
        subject: 'mathematiques',
        chapterSlug: 'denombrement',
        notion: '4. Symétrie du triangle de Pascal',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Calculer de tête $\\dbinom{${n}}{${k}}$ grâce à la symétrie.`,
        inputHint: 'Entier attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 0 },
        answerDisplay: `$\\dbinom{${n}}{${k}} = \\dbinom{${n}}{${n - k}} = ${ans}$`,
        mentalTip: `Par symétrie $\\dbinom{n}{k} = \\dbinom{n}{n-k}$, donc $\\dbinom{${n}}{${k}} = \\dbinom{${n}}{${n - k}} = ${ans}$.`,
      };
    },
  },
  {
    id: 'math-denombrement-pascal',
    subject: 'mathematiques',
    chapterSlug: 'denombrement',
    notion: '5. Relation de Pascal',
    level: 'terminale',
    orderIndex: 5,
    generate: (rng) => {
      const n = randInt(rng, 6, 12);
      const k = randInt(rng, 2, n - 2);
      const ans = `$\\dbinom{${n + 1}}{${k + 1}}$`;
      const mcq = buildShuffledMcq(rng, ans, [
        `$\\dbinom{${n + 1}}{${k}}$`,
        `$\\dbinom{${n}}{${k + 1}}$`,
        `$\\dbinom{${n + 2}}{${k + 1}}$`,
      ]);
      return {
        generatorId: 'math-denombrement-pascal',
        subject: 'mathematiques',
        chapterSlug: 'denombrement',
        notion: '5. Relation de Pascal',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `D'après la relation de Pascal, à quel coefficient binomial est égale la somme $\\dbinom{${n}}{${k}} + \\dbinom{${n}}{${k + 1}}$ ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: ans,
        mentalTip: `Relation de Pascal : en haut on ajoute $+1$ ($${n} \\to ${n + 1}$), en bas on garde le **plus grand** des deux ($${k + 1}$).`,
      };
    },
  },
  {
    id: 'math-denombrement-permutations',
    subject: 'mathematiques',
    chapterSlug: 'denombrement',
    notion: '6. Permutations (anagrammes) n!',
    level: 'terminale',
    orderIndex: 6,
    generate: (rng) => {
      const words = [
        { w: 'BAC', n: 3, ans: 6 },
        { w: 'MATH', n: 4, ans: 24 },
        { w: 'SUITE', n: 5, ans: 120 },
        { w: 'ESPACE', n: 5, ans: 120 }, // replaced below with distinct-letter words
      ];
      const cleanWords = [
        { w: 'BAC', n: 3, ans: 6 },
        { w: 'PLAN', n: 4, ans: 24 },
        { w: 'SUITE', n: 5, ans: 120 },
        { w: 'VECTEUR'.slice(0, 4), n: 4, ans: 24 },
        { w: 'ARBRE'.replace('R', 'L'), n: 5, ans: 120 },
      ];
      const item = pick(rng, cleanWords.slice(0, 3));
      void words;
      return {
        generatorId: 'math-denombrement-permutations',
        subject: 'mathematiques',
        chapterSlug: 'denombrement',
        notion: '6. Permutations n!',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Combien d'anagrammes (mots avec ou sans sens) peut-on former avec les $${item.n}$ lettres distinctes du mot **${item.w}** ?`,
        inputHint: 'Entier attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: item.ans, tolerance: 0 },
        answerDisplay: `$${item.n}! = ${item.ans}$`,
        mentalTip: `Le nombre de permutations de $n$ objets distincts est $n!$ : $3! = 6$, $4! = 24$, $5! = 120$.`,
      };
    },
  },
  {
    id: 'math-denombrement-kuplets',
    subject: 'mathematiques',
    chapterSlug: 'denombrement',
    notion: '7. Codes avec répétition (k-uplets n^k)',
    level: 'terminale',
    orderIndex: 7,
    generate: (rng) => {
      const choices = pick(rng, [
        { n: 2, k: 4, ans: 16, desc: 'de $4$ bits ($0$ ou $1$)' },
        { n: 3, k: 3, ans: 27, desc: 'de $3$ symboles pris parmi $\\{A, B, C\\}$ (répétitions autorisées)' },
        { n: 4, k: 3, ans: 64, desc: 'de $3$ chiffres pris parmi $\\{1, 2, 3, 4\\}$ (répétitions autorisées)' },
        { n: 5, k: 3, ans: 125, desc: 'de $3$ lettres prises parmi $5$ (répétitions autorisées)' },
        { n: 10, k: 3, ans: 1000, desc: 'd’un cadenas à $3$ molettes de $0$ à $9$' },
      ]);
      return {
        generatorId: 'math-denombrement-kuplets',
        subject: 'mathematiques',
        chapterSlug: 'denombrement',
        notion: '7. k-uplets avec répétition',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Combien de codes différents peut-on former pour un code ${choices.desc} ?`,
        inputHint: 'Entier attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: choices.ans, tolerance: 0 },
        answerDisplay: `$${choices.n}^{${choices.k}} = ${choices.ans}$`,
        mentalTip: `Ordre important + répétition autorisée $\\implies k$-uplet : $n^k = ${choices.n}^{${choices.k}} = ${choices.ans}$.`,
      };
    },
  },
  {
    id: 'math-denombrement-modele',
    subject: 'mathematiques',
    chapterSlug: 'denombrement',
    notion: '8. Choisir le bon modèle (k-uplet / arrangement / combinaison)',
    level: 'terminale',
    orderIndex: 8,
    generate: (rng) => {
      const cases = [
        {
          q: 'On choisit simultanément un **comité de $3$ délégués** parmi $20$ élèves (sans hiérarchie). Quel outil utilise-t-on ?',
          ans: 'Combinaison $\\dbinom{20}{3}$ (ordre indifférent, sans répétition)',
          dist: ['Arrangement $20 \\times 19 \\times 18$', '$3$-uplet $20^3$', 'Permutation $20!$'],
          tip: 'Simultané / sans rôle distinct $\\implies$ l’ordre ne compte pas $\\implies$ **combinaison**.',
        },
        {
          q: 'On attribue un **podium (Or, Argent, Bronze)** parmi $10$ coureurs. Quel outil utilise-t-on ?',
          ans: 'Arrangement $10 \\times 9 \\times 8$ (ordre important, sans répétition)',
          dist: ['Combinaison $\\dbinom{10}{3}$', '$3$-uplet $10^3$', 'Parties $2^{10}$'],
          tip: 'Un coureur ne peut pas gagner 2 médailles (sans répétition) et l’ordre compte $\\implies$ **arrangement**.',
        },
      ];
      const item = pick(rng, cases);
      const mcq = buildShuffledMcq(rng, item.ans, item.dist);
      return {
        generatorId: 'math-denombrement-modele',
        subject: 'mathematiques',
        chapterSlug: 'denombrement',
        notion: '8. Choix du modèle de dénombrement',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: item.q,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: item.ans,
        mentalTip: item.tip,
      };
    },
  },

  // =========================================================================
  // CH. 4 — LIMITES DE FONCTIONS ET ASYMPTOTES (8 générateurs 100 % de tête)
  // =========================================================================
  {
    id: 'math-limites-asymptote-horiz',
    subject: 'mathematiques',
    chapterSlug: 'limites-fonctions',
    notion: '1. Asymptote horizontale en +∞',
    level: 'terminale',
    orderIndex: 1,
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
        notion: '1. Limite en +∞ et asymptote horizontale',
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
    notion: '2. Croissances comparées avec exp',
    level: 'terminale',
    orderIndex: 2,
    generate: (rng) => {
      const n = randInt(rng, 2, 5);
      const items = [
        { expr: `\\lim_{x \\to +\\infty} \\dfrac{e^x}{x^{${n}}}`, ans: '$+\\infty$', distractors: ['$0$', '$1$', '$-\\infty$'], tip: `L'exponentielle l'emporte toujours sur toute puissance $x^n$ en $+\\infty$ : la limite vaut $+\\infty$.` },
        { expr: `\\lim_{x \\to +\\infty} \\dfrac{x^{${n}}}{e^x}`, ans: '$0$', distractors: ['$+\\infty$', '$1$', '$-\\infty$'], tip: `Comme $e^x$ croît beaucoup plus vite que $x^{${n}}$, le dénominateur l'emporte : la limite vaut $0$.` },
        { expr: `\\lim_{x \\to -\\infty} x^{${n}} e^x`, ans: '$0$', distractors: ['$+\\infty$', '$-\\infty$', '$1$'], tip: `En $-\\infty$, $e^x$ écrase toute puissance $x^n$ vers $0$ par croissance comparée : la limite est $0$.` },
      ];
      const item = pick(rng, items);
      const mcq = buildShuffledMcq(rng, item.ans, item.distractors);
      return {
        generatorId: 'math-limites-croissances-comparees',
        subject: 'mathematiques',
        chapterSlug: 'limites-fonctions',
        notion: '2. Croissances comparées',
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
    notion: '3. Limite en une valeur interdite',
    level: 'terminale',
    orderIndex: 3,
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
        notion: '3. Limite à droite / à gauche',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Calculer $\\lim_{\\substack{x \\to ${a} \\\\ x ${side === '+' ? '>' : '<'} ${a}}} \\dfrac{${k}}{x - ${a}}$.`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: ans,
        mentalTip: `Quand $x \\to ${a}^{${side}}$, $x - ${a} \\to 0^{${side}}$. Règle des signes : ${k > 0 ? '+' : '-'} / ${side} = ${isPlusInf ? '+' : '-'} \\implies ${ans}.`,
      };
    },
  },
  {
    id: 'math-limites-polynome',
    subject: 'mathematiques',
    chapterSlug: 'limites-fonctions',
    notion: '4. Limite d’un polynôme en ±∞',
    level: 'terminale',
    orderIndex: 4,
    generate: (rng) => {
      const a = pick(rng, [-3, -2, 2, 3]);
      const deg = pick(rng, [2, 3]);
      const atMinusInf = rng.next() < 0.5;
      const signX = atMinusInf && deg % 2 === 1 ? -1 : 1;
      const isPlus = a * signX > 0;
      const ans = isPlus ? '$+\\infty$' : '$-\\infty$';
      const mcq = buildShuffledMcq(rng, ans, [isPlus ? '$-\\infty$' : '$+\\infty$', '$0$', `$${a}$`]);
      return {
        generatorId: 'math-limites-polynome',
        subject: 'mathematiques',
        chapterSlug: 'limites-fonctions',
        notion: '4. Terme dominant d’un polynôme',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Calculer $\\lim_{x \\to ${atMinusInf ? '-\\infty' : '+\\infty'}} (${a}x^{${deg}} + 5x - 7)$.`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: ans,
        mentalTip: `Seul le terme de plus haut degré $${a}x^{${deg}}$ compte ! En $${atMinusInf ? '-\\infty' : '+\\infty'}$, $x^{${deg}} \\to ${signX > 0 ? '+\\infty' : '-\\infty'}$, multiplié par $${a}$ $\\implies$ ${ans}.`,
      };
    },
  },
  {
    id: 'math-limites-fi-check',
    subject: 'mathematiques',
    chapterSlug: 'limites-fonctions',
    notion: '5. Forme indéterminée ou déterminée ?',
    level: 'terminale',
    orderIndex: 5,
    generate: (rng) => {
      const cases = [
        { expr: '$+\\infty + (+\\infty)$', isFI: false, explain: 'Somme de deux $+\\infty$ = $+\\infty$ (ce n’est PAS une FI !).' },
        { expr: '$+\\infty - (+\\infty)$', isFI: true, explain: '« $\\infty - \\infty$ » est l’une des 4 formes indéterminées.' },
        { expr: '$0 \\times (+\\infty)$', isFI: true, explain: '« $0 \\times \\infty$ » est une forme indéterminée.' },
        { expr: '$\\dfrac{+\\infty}{0^+}$', isFI: false, explain: 'Diviser $+\\infty$ par $0^+$ donne directement $+\\infty$ (pas de FI !).' },
        { expr: '$\\dfrac{0}{0}$', isFI: true, explain: '« $0/0$ » est une forme indéterminée.' },
        { expr: '$\\dfrac{0}{+\\infty}$', isFI: false, explain: '$0$ divisé par $+\\infty$ tend directement vers $0$ (pas de FI !).' },
      ];
      const c = pick(rng, cases);
      return {
        generatorId: 'math-limites-fi-check',
        subject: 'mathematiques',
        chapterSlug: 'limites-fonctions',
        notion: '5. Reconnaître les 4 formes indéterminées',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `La forme ${c.expr} est-elle une **forme indéterminée** ?`,
        choices: ['Oui, forme indéterminée (FI)', 'Non, limite directement déterminée'],
        correctIndex: c.isFI ? 0 : 1,
        answerDisplay: c.isFI ? 'Oui (FI)' : 'Non (déterminée)',
        mentalTip: `${c.explain} Les 4 seules FI sont : $\\infty - \\infty$, $0 \\times \\infty$, $\\dfrac{\\infty}{\\infty}$ et $\\dfrac{0}{0}$.`,
      };
    },
  },
  {
    id: 'math-limites-composee-exp',
    subject: 'mathematiques',
    chapterSlug: 'limites-fonctions',
    notion: '6. Limite de fonction composée e^{u(x)}',
    level: 'terminale',
    orderIndex: 6,
    generate: (rng) => {
      const k = pick(rng, [-3, -2, 2, 3]);
      const atPlus = rng.next() < 0.5;
      const expLimPlus = (k > 0 && atPlus) || (k < 0 && !atPlus);
      const ans = expLimPlus ? '$+\\infty$' : '$0$';
      const mcq = buildShuffledMcq(rng, ans, [expLimPlus ? '$0$' : '$+\\infty$', '$-\\infty$', '$1$']);
      return {
        generatorId: 'math-limites-composee-exp',
        subject: 'mathematiques',
        chapterSlug: 'limites-fonctions',
        notion: '6. Limite composée avec exp',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Déterminer $\\lim_{x \\to ${atPlus ? '+\\infty' : '-\\infty'}} e^{${k}x + 1}$.`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: ans,
        mentalTip: `En $${atPlus ? '+\\infty' : '-\\infty'}$, l’exposant $${k}x + 1 \\to ${expLimPlus ? '+\\infty' : '-\\infty'}$. Or $\\lim_{X \\to +\\infty} e^X = +\\infty$ et $\\lim_{X \\to -\\infty} e^X = 0$.`,
      };
    },
  },
  {
    id: 'math-limites-asymptote-verticale',
    subject: 'mathematiques',
    chapterSlug: 'limites-fonctions',
    notion: '7. Identifier une asymptote verticale',
    level: 'terminale',
    orderIndex: 7,
    generate: (rng) => {
      const a = pick(rng, [-4, -3, -2, 2, 3, 5]);
      const signStr = a > 0 ? `- ${a}` : `+ ${Math.abs(a)}`;
      return {
        generatorId: 'math-limites-asymptote-verticale',
        subject: 'mathematiques',
        chapterSlug: 'limites-fonctions',
        notion: '7. Équation d’asymptote verticale',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `La courbe de $f(x) = \\dfrac{3x + 1}{x ${signStr}}$ admet une asymptote verticale d'équation $x = a$. Que vaut $a$ ?`,
        inputHint: 'Entier relatif attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: a, tolerance: 0 },
        answerDisplay: `$a = ${a}$ (asymptote verticale $x = ${a}$)`,
        mentalTip: `L’asymptote verticale se trouve à la valeur qui annule le dénominateur (sans annuler le numérateur) : $x ${signStr} = 0 \\iff x = ${a}$.`,
      };
    },
  },
  {
    id: 'math-limites-comparaison-const',
    subject: 'mathematiques',
    chapterSlug: 'limites-fonctions',
    notion: '8. Limite de C + a/x en ±∞',
    level: 'terminale',
    orderIndex: 8,
    generate: (rng) => {
      const c = randInt(rng, -7, 9);
      const a = pick(rng, [-5, -3, 2, 4, 7]);
      return {
        generatorId: 'math-limites-comparaison-const',
        subject: 'mathematiques',
        chapterSlug: 'limites-fonctions',
        notion: '8. Limite simple C + a/x',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Calculer de tête $\\lim_{x \\to +\\infty} \\left(${c} ${formatSigned(a)}\\cdot\\dfrac{1}{x^2}\\right)$.`,
        inputHint: 'Entier relatif attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: c, tolerance: 0 },
        answerDisplay: `$${c}$`,
        mentalTip: `Quand $x \\to +\\infty$, $\\dfrac{${a}}{x^2} \\to 0$, donc il ne reste que la constante $${c}$.`,
      };
    },
  },

  // =========================================================================
  // CH. 5 — PROBABILITÉS CONDITIONNELLES & LOI BINOMIALE (complément aux 13 exos)
  // =========================================================================
  {
    id: 'math-proba-cond-decimal',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: 'Probabilité conditionnelle P_A(B) (décimaux)',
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
        mentalTip: `$P_A(B) = \\dfrac{P(A \\cap B)}{P(A)} = \\dfrac{${Math.round(pInter * 100)}}{${Math.round(pA * 100)}} = ${formatFracLatex(num, den)} = ${formatDecFr(pAB_val)}$.`,
      };
    },
  },
  {
    id: 'math-proba-cond-fraction',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: 'Probabilité conditionnelle en fractions (1re)',
    level: 'premiere',
    tags: ['proba-premiere', 'premiere'],
    generate: (rng) => {
      const pairs = [
        { pAN: 3, pAD: 5, pIN: 3, pID: 10 },
        { pAN: 2, pAD: 3, pIN: 1, pID: 3 },
        { pAN: 3, pAD: 4, pIN: 3, pID: 8 },
        { pAN: 2, pAD: 5, pIN: 1, pID: 5 },
        { pAN: 4, pAD: 5, pIN: 2, pID: 5 },
        { pAN: 3, pAD: 5, pIN: 2, pID: 5 },
        { pAN: 3, pAD: 4, pIN: 1, pID: 2 },
        { pAN: 4, pAD: 5, pIN: 3, pID: 5 },
        { pAN: 5, pAD: 6, pIN: 1, pID: 3 },
        { pAN: 3, pAD: 8, pIN: 1, pID: 4 },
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
        mentalTip: `Diviser par une fraction revient à multiplier par son inverse : $${formatFracLatex(p.pIN, p.pID)} \\times ${formatFracLatex(p.pAD, p.pAN)} = ${formatFracLatex(ansN, ansD)}$.`,
      };
    },
  },
  {
    id: 'math-proba-inter-from-cond',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: 'Chemin d’arbre : P(A ∩ B) (1re)',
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
        mentalTip: `Multiplie les deux dixièmes ($${Math.round(pA * 10)} \\times ${Math.round(pAB * 10)} = ${Math.round(ans * 100)}$) puis place $2$ chiffres après la virgule : $${formatDecFr(ans)}$.`,
      };
    },
  },
  {
    id: 'math-proba-union',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: 'Réunion P(A ∪ B) (1re)',
    level: 'premiere',
    tags: ['proba-premiere', 'premiere'],
    generate: (rng) => {
      const pA = pick(rng, [0.3, 0.4, 0.45, 0.5, 0.55, 0.6]);
      const pB = pick(rng, [0.25, 0.3, 0.35, 0.4, 0.45]);
      const maxInter = Math.min(pA, pB) - 0.05;
      const pInter = pick(rng, [0.1, 0.15, 0.2, 0.25].filter((v) => v <= maxInter));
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
    id: 'math-binomial-esperance',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    notion: 'Espérance de la loi binomiale E(X) = np',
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
        mentalTip: `Pour une loi binomiale, $E(X) = n \\times p = ${n} \\times ${pStr} = ${ans}$.`,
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
      const cases = [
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
        mentalTip: `$V(X) = np(1-p) = ${c.n} \\times ${c.pStr} \\times ${formatDecFr(1 - c.p)} = ${c.varVal}$, puis $\\sigma(X) = \\sqrt{${c.varVal}} = ${c.sigma}$.`,
      };
    },
  },
];
