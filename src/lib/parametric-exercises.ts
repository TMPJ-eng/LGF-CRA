import type { Exercise, SubjectId } from '@/types/content';

export interface ParametricExerciseTemplate {
  id: string;
  subject: SubjectId;
  chapterSlug: string;
  chapterTitle: string;
  generate: (seed?: number) => Exercise;
}

function makeRng(seed?: number): () => number {
  let s = (seed ?? Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function pick<T>(rng: () => number, arr: readonly T[]): T {
  return arr[Math.floor(rng() * arr.length)];
}

function roundTo(n: number, decimals: number): number {
  const f = Math.pow(10, decimals);
  return Math.round(n * f) / f;
}

function fmtFr(n: number, decimals = 2): string {
  return roundTo(n, decimals).toString().replace('.', '{,}');
}

// 1. MATHS — Suites arithmético-géométriques (6 questions complètes)
function generateSuitesDS(seed?: number): Exercise {
  const rng = makeRng(seed);
  const a = pick(rng, [0.7, 0.75, 0.8, 0.85, 0.9]);
  const ell = pick(rng, [400, 500, 600, 800, 1000]);
  const b = Math.round(ell * (1 - a));
  const delta0 = pick(rng, [100, 150, 200, 250, 300]);
  const u0 = ell - delta0;
  const u1 = roundTo(a * u0 + b, 2);
  const u2 = roundTo(a * u1 + b, 2);
  const target = ell - Math.round(delta0 * 0.25);
  const nSeuil = Math.ceil(Math.log((ell - target) / delta0) / Math.log(a));
  const s2 = roundTo(u0 + u1 + u2, 2);
  const aFr = String(a).replace('.', '{,}');
  const tag = Math.floor(rng() * 9000 + 1000);

  return {
    id: `param-suites-${tag}`,
    title: `DS Variable #${tag} — Suite arithmético-géométrique complète (u₀ = ${u0}, a = ${a})`,
    notion: 'Suites : récurrence, convergence monotone, géométrique, seuil, somme',
    difficulty: 'bac',
    estimatedMinutes: 50,
    isAnnale: false,
    reflexeCle:
      'Pour toute suite $u_{n+1} = a u_n + b$ : calculer $u_1, u_2$, prouver la monotonie et le majorant par récurrence, résoudre le point fixe $\\ell = a\\ell + b$, poser $v_n = u_n - \\ell$ (géométrique de raison $a$), puis trouver le seuil avec $\\ln$.',
    context: `Un parc naturel compte $u_0 = ${u0}$ arbres remarquables en 2024. Chaque année, une proportion de $${Math.round((1 - a) * 100)}\\,\\%$ disparaît naturellement, et on replante $${b}$ nouveaux arbres.\nOn modélise l'effectif l'année $2024 + n$ par : $u_0 = ${u0}$ et $u_{n+1} = ${aFr} u_n + ${b}$.`,
    parts: [
      {
        id: 'p1',
        label: 'Question 1 — Calcul des premiers termes',
        prompt: 'Calculer $u_1$ puis $u_2$. Saisir la valeur exacte de $u_2$.',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(u2),
        expectedNumeric: u2,
        tolerance: 0.05,
        keyboardPreset: 'numeric',
        hints: [
          `Calcule d'abord $u_1 = ${aFr} \\times ${u0} + ${b} = ${fmtFr(u1)}$.`,
          `Puis $u_2 = ${aFr} \\times ${fmtFr(u1)} + ${b}$.`,
        ],
        solutionSteps: [
          { title: 'Calcul de $u_1$', content: `$u_1 = ${aFr} \\times ${u0} + ${b} = ${fmtFr(u1)}$.` },
          { title: 'Calcul de $u_2$', content: `$u_2 = ${aFr} \\times ${fmtFr(u1)} + ${b} = ${fmtFr(u2)}$.` },
        ],
        expectedDisplay: `$u_1 = ${fmtFr(u1)}$ et $u_2 = ${fmtFr(u2)}$`,
      },
      {
        id: 'p2',
        label: 'Question 2 — Récurrence : encadrement et croissance',
        prompt: `Démontrer par récurrence sur feuille que pour tout $n \\in \\mathbb{N}$, $${u0} \\le u_n \\le u_{n+1} \\le ${ell}$.`,
        inputMode: 'self-eval',
        hints: [
          `Initialisation ($n=0$) : $${u0} \\le ${u0} \\le ${fmtFr(u1)} \\le ${ell}$.`,
          `Hérédité : multiplie par $${aFr} > 0$ puis ajoute $${b}$ (remarque que $${aFr}\\times ${ell} + ${b} = ${ell}$).`,
        ],
        solutionSteps: [
          {
            title: 'Initialisation et hérédité',
            content: `$P(0)$ est vraie. Si $${u0} \\le u_k \\le u_{k+1} \\le ${ell}$, alors $${fmtFr(u1)} \\le u_{k+1} \\le u_{k+2} \\le ${ell}$, donc $P(k+1)$ est vraie.`,
          },
        ],
        expectedDisplay: `Suite croissante et majorée par $${ell}$.`,
      },
      {
        id: 'p3',
        label: 'Question 3 — Convergence et limite $\\ell$',
        prompt: 'Justifier la convergence de $(u_n)$ et déterminer sa limite $\\ell$.',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(ell),
        expectedNumeric: ell,
        keyboardPreset: 'numeric',
        hints: [`Résous l'équation du point fixe $\\ell = ${aFr}\\ell + ${b}$.`],
        solutionSteps: [
          {
            title: 'Point fixe',
            content: `Croissante et majorée, $(u_n)$ converge vers $\\ell$ vérifiant $(1 - ${aFr})\\ell = ${b} \\iff \\ell = ${ell}$.`,
          },
        ],
        expectedDisplay: `$\\ell = ${ell}$`,
      },
      {
        id: 'p4',
        label: 'Question 4 — Suite auxiliaire géométrique',
        prompt: `On pose $v_n = u_n - ${ell}$. Démontrer sur feuille que $(v_n)$ est géométrique de raison $${aFr}$, puis exprimer $u_n$ en fonction de $n$.`,
        inputMode: 'mathlive',
        evalMode: 'symbolic',
        expectedLatex: `${ell} - ${delta0} \\times ${a}^n`,
        symbolicVariables: ['n'],
        keyboardPreset: 'maths',
        hints: [`$v_0 = u_0 - ${ell} = -${delta0}$, donc $v_n = -${delta0} \\times ${aFr}^n$.`],
        solutionSteps: [
          {
            title: 'Forme explicite',
            content: `$v_{n+1} = ${aFr} u_n + ${b} - ${ell} = ${aFr}(u_n - ${ell}) = ${aFr} v_n$. Donc $u_n = ${ell} - ${delta0} \\times ${aFr}^n$.`,
          },
        ],
        expectedDisplay: `$u_n = ${ell} - ${delta0} \\times ${aFr}^n$`,
      },
      {
        id: 'p5',
        label: 'Question 5 — Recherche de seuil',
        prompt: `À partir de quel entier $n$ a-t-on $u_n \\ge ${target}$ ?`,
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(nSeuil),
        expectedNumeric: nSeuil,
        keyboardPreset: 'numeric',
        hints: [
          `Résous $${ell} - ${delta0}\\times ${aFr}^n \\ge ${target} \\iff ${aFr}^n \\le \\dfrac{${ell - target}}{${delta0}}$.`,
          `Applique $\\ln$ en inversant l'inégalité car $\\ln(${aFr}) < 0$.`,
        ],
        solutionSteps: [
          {
            title: 'Résolution par $\\ln$',
            content: `$n \\ge \\dfrac{\\ln(${fmtFr((ell - target) / delta0, 3)})}{\\ln(${aFr})} \\approx ${fmtFr(Math.log((ell - target) / delta0) / Math.log(a), 2)}$, donc $n = ${nSeuil}$.`,
          },
        ],
        expectedDisplay: `$n = ${nSeuil}$`,
      },
      {
        id: 'p6',
        label: 'Question 6 — Somme des termes $S_2$',
        prompt: 'Écrire sur feuille l’expression générale de $S_n = \\sum_{k=0}^n u_k$, puis calculer $S_2 = u_0 + u_1 + u_2$.',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(s2),
        expectedNumeric: s2,
        tolerance: 0.1,
        keyboardPreset: 'numeric',
        hints: [`Additionne $u_0 = ${u0}$, $u_1 = ${fmtFr(u1)}$ et $u_2 = ${fmtFr(u2)}$.`],
        solutionSteps: [
          {
            title: 'Somme $S_2$',
            content: `$S_n = ${ell}(n+1) - ${delta0}\\dfrac{1 - ${aFr}^{n+1}}{1 - ${aFr}}$ et $S_2 = ${u0} + ${fmtFr(u1)} + ${fmtFr(u2)} = ${fmtFr(s2)}$.`,
          },
        ],
        expectedDisplay: `$S_2 = ${fmtFr(s2)}$`,
      },
    ],
  };
}

// 2. MATHS — Géométrie dans l'espace (6 questions complètes)
function generateGeoDS(seed?: number): Exercise {
  const rng = makeRng(seed);
  // Pythagorean triples for clean normal norm
  const [a, b, c, norm] = pick(rng, [
    [2, -1, 2, 3],
    [1, 2, -2, 3],
    [2, 2, 1, 3],
    [2, -3, 6, 7],
    [6, 2, -3, 7],
  ] as const);
  const xA = pick(rng, [1, 2, -1]);
  const yA = pick(rng, [0, 1, 2]);
  const zA = pick(rng, [1, -1, 2]);
  const d = -(a * xA + b * yA + c * zA);
  const k = pick(rng, [1, 2, -1, -2]);
  // M = A + k * n so H = A and dist = |k| * norm !
  const xM = xA + k * a;
  const yM = yA + k * b;
  const zM = zA + k * c;
  const dist = Math.abs(k) * norm;
  const tH = -k;
  const tag = Math.floor(rng() * 9000 + 1000);

  return {
    id: `param-geo-${tag}`,
    title: `DS Variable #${tag} — Plan, droite orthogonale, projeté H et distance dans l'espace`,
    notion: 'Géométrie dans l’espace : plan, normal, paramétrique, projeté, distance',
    difficulty: 'bac',
    estimatedMinutes: 45,
    isAnnale: false,
    reflexeCle:
      'Lire le vecteur normal $\\vec{n}(a;b;c)$ dans $ax+by+cz+d=0$, paramétrer la droite orthogonale passant par $M$, injecter dans le plan pour trouver $t_H$, puis vérifier $MH$ par la formule de distance.',
    context: `Dans un repère orthonormé $(O; \\vec{i}, \\vec{j}, \\vec{k})$, on considère le point $A(${xA} ; ${yA} ; ${zA})$, le vecteur $\\vec{n}(${a} ; ${b} ; ${c})$ et le point $M(${xM} ; ${yM} ; ${zM})$. Soit $\\mathcal{P}$ le plan passant par $A$ de vecteur normal $\\vec{n}$.`,
    parts: [
      {
        id: 'p1',
        label: 'Question 1 — Norme du vecteur normal',
        prompt: 'Calculer la norme $\\|\\vec{n}\\|$.',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(norm),
        expectedNumeric: norm,
        keyboardPreset: 'numeric',
        hints: [`$\\|\\vec{n}\\| = \\sqrt{(${a})^2 + (${b})^2 + (${c})^2}$.`],
        solutionSteps: [
          {
            title: 'Calcul de la norme',
            content: `$\\|\\vec{n}\\| = \\sqrt{${a * a} + ${b * b} + ${c * c}} = \\sqrt{${norm * norm}} = ${norm}$.`,
          },
        ],
        expectedDisplay: `$\\|\\vec{n}\\| = ${norm}$`,
      },
      {
        id: 'p2',
        label: 'Question 2 — Équation cartésienne du plan $\\mathcal{P}$',
        prompt: `Le plan $\\mathcal{P}$ admet une équation de la forme $${a}x + (${b})y + (${c})z + d = 0$. Calculer $d$.`,
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(d),
        expectedNumeric: d,
        keyboardPreset: 'numeric',
        hints: [`Remplace $(x,y,z)$ par les coordonnées de $A(${xA};${yA};${zA})$.`],
        solutionSteps: [
          {
            title: 'Calcul de $d$',
            content: `$d = -(${a}\\times(${xA}) + (${b})\\times(${yA}) + (${c})\\times(${zA})) = ${d}$.`,
          },
        ],
        expectedDisplay: `$d = ${d}$`,
      },
      {
        id: 'p3',
        label: 'Question 3 — Représentation paramétrique de $(MH)$',
        prompt: 'Écrire sur feuille une représentation paramétrique de la droite $(\\Delta)$ passant par $M$ et orthogonale au plan $\\mathcal{P}$ (vecteur directeur $\\vec{n}$).',
        inputMode: 'self-eval',
        hints: [`$x = ${xM} + (${a})t$, $y = ${yM} + (${b})t$, $z = ${zM} + (${c})t$.`],
        solutionSteps: [
          {
            title: 'Système paramétrique',
            content: `$(\\Delta) : \\begin{cases} x = ${xM} + (${a})t \\\\ y = ${yM} + (${b})t \\\\ z = ${zM} + (${c})t \\end{cases} (t \\in \\mathbb{R})$.`,
          },
        ],
        expectedDisplay: `$x = ${xM} + (${a})t,\\ y = ${yM} + (${b})t,\\ z = ${zM} + (${c})t$`,
      },
      {
        id: 'p4',
        label: 'Question 4 — Paramètre $t_H$ du projeté orthogonal $H$',
        prompt: 'En substituant le système paramétrique de $(\\Delta)$ dans l’équation de $\\mathcal{P}$, trouver la valeur exacte de $t_H$.',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(tH),
        expectedNumeric: tH,
        keyboardPreset: 'numeric',
        hints: [`Tu obtiens $${norm * norm} t_H + ${k * norm * norm} = 0$.`],
        solutionSteps: [
          {
            title: 'Substitution et résolution',
            content: `$${norm * norm} t_H + ${k * norm * norm} = 0 \\iff t_H = ${tH}$, donc $H(${xA} ; ${yA} ; ${zA}) = A$.`,
          },
        ],
        expectedDisplay: `$t_H = ${tH}$ (soit $H(${xA};${yA};${zA})$).`,
      },
      {
        id: 'p5',
        label: 'Question 5 — Distance du point $M$ au plan $\\mathcal{P}$',
        prompt: 'Calculer la distance $d(M, \\mathcal{P}) = MH$.',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(dist),
        expectedNumeric: dist,
        keyboardPreset: 'numeric',
        hints: [`$MH = |t_H| \\cdot \\|\\vec{n}\\| = |${tH}| \\times ${norm}$.`],
        solutionSteps: [
          {
            title: 'Calcul de $d(M,\\mathcal{P})$',
            content: `$d(M,\\mathcal{P}) = \\dfrac{|${k * norm * norm}|}{${norm}} = ${dist}$.`,
          },
        ],
        expectedDisplay: `$d(M, \\mathcal{P}) = ${dist}$`,
      },
      {
        id: 'p6',
        label: 'Question 6 — Volume d’un tétraèdre de hauteur $MH$',
        prompt: `On place un triangle de base dans $\\mathcal{P}$ d'aire $\\mathcal{B} = 6$. Calculer le volume $V$ du tétraèdre de sommet $M$ et de base ce triangle.`,
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(2 * dist),
        expectedNumeric: 2 * dist,
        keyboardPreset: 'numeric',
        hints: [`$V = \\dfrac{1}{3} \\times \\mathcal{B} \\times MH = \\dfrac{1}{3} \\times 6 \\times ${dist}$.`],
        solutionSteps: [
          {
            title: 'Volume',
            content: `$V = \\dfrac{1}{3} \\times 6 \\times ${dist} = ${2 * dist}$.`,
          },
        ],
        expectedDisplay: `$V = ${2 * dist}$`,
      },
    ],
  };
}

// 3. MATHS — Limites & Étude de fonction exponentielle (6 questions complètes)
function generateLimitesDS(seed?: number): Exercise {
  const rng = makeRng(seed);
  const a = pick(rng, [2, 3, 4]);
  const b = pick(rng, [1, 2, 3]);
  const c = pick(rng, [1, 2, 3, 4]);
  const xZero = roundTo(b / a, 4);
  const xMax = roundTo((a + b) / a, 4);
  const fPrime0 = a + b;
  const tag = Math.floor(rng() * 9000 + 1000);

  return {
    id: `param-lim-${tag}`,
    title: `DS Variable #${tag} — Étude complète de f(x) = (${a}x - ${b})e⁻ˣ + ${c}`,
    notion: 'Limites, croissances comparées, asymptote, dérivée, tangente et TVI',
    difficulty: 'bac',
    estimatedMinutes: 50,
    isAnnale: false,
    reflexeCle:
      'Toujours dérouler : limites aux bornes (croissance comparée en $+\\infty$), asymptote $y = c$, signe de $f(x) - c$, dérivée factorisée par $\\mathrm{e}^{-x} > 0$, maximum et TVI.',
    context: `Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = (${a}x - ${b})\\mathrm{e}^{-x} + ${c}$.`,
    parts: [
      {
        id: 'p1',
        label: 'Question 1 — Limite en $-\\infty$',
        prompt: 'Déterminer sur feuille $\\lim_{x \\to -\\infty} f(x)$.',
        inputMode: 'self-eval',
        hints: [`${a}x - ${b} \\to -\\infty$ et $\\mathrm{e}^{-x} \\to +\\infty$.`],
        solutionSteps: [
          { title: 'Produit de limites', content: `$\\lim_{x\\to -\\infty} f(x) = -\\infty$.` },
        ],
        expectedDisplay: '$-\\infty$',
      },
      {
        id: 'p2',
        label: 'Question 2 — Limite en $+\\infty$ et asymptote',
        prompt: 'Calculer $\\lim_{x \\to +\\infty} f(x)$ par croissance comparée.',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(c),
        expectedNumeric: c,
        keyboardPreset: 'numeric',
        hints: [`$f(x) = ${a}\\dfrac{x}{\\mathrm{e}^x} - \\dfrac{${b}}{\\mathrm{e}^x} + ${c}$.`],
        solutionSteps: [
          {
            title: 'Croissance comparée',
            content: `$\\lim_{x\\to+\\infty}\\frac{x}{\\mathrm{e}^x} = 0$, donc $\\lim_{x\\to+\\infty} f(x) = ${c}$ (asymptote horizontale $y = ${c}$).`,
          },
        ],
        expectedDisplay: `$${c}$ (asymptote $y = ${c}$).`,
      },
      {
        id: 'p3',
        label: 'Question 3 — Position par rapport à l’asymptote',
        prompt: `À partir de quelle abscisse exacte $x_0$ a-t-on $f(x) > ${c}$ ?`,
        inputMode: 'mathlive',
        evalMode: 'exact-fraction',
        expectedLatex: `\\frac{${b}}{${a}}`,
        expectedNumeric: xZero,
        tolerance: 0.005,
        keyboardPreset: 'maths',
        hints: [`$f(x) - ${c} = (${a}x - ${b})\\mathrm{e}^{-x} > 0 \\iff ${a}x - ${b} > 0$.`],
        solutionSteps: [
          { title: 'Signe de $f(x) - c$', content: `$${a}x - ${b} > 0 \\iff x > \\dfrac{${b}}{${a}}$.` },
        ],
        expectedDisplay: `$x_0 = \\dfrac{${b}}{${a}}$`,
      },
      {
        id: 'p4',
        label: 'Question 4 — Dérivée $f\'(x)$',
        prompt: `Démontrer sur feuille que $f'(x) = (${a + b} - ${a}x)\\mathrm{e}^{-x}$.`,
        inputMode: 'self-eval',
        hints: [`$(uv)' = ${a}\\mathrm{e}^{-x} + (${a}x - ${b})(-\\mathrm{e}^{-x})$.`],
        solutionSteps: [
          {
            title: 'Dérivation',
            content: `$f'(x) = (${a} - ${a}x + ${b})\\mathrm{e}^{-x} = (${a + b} - ${a}x)\\mathrm{e}^{-x}$.`,
          },
        ],
        expectedDisplay: `$f'(x) = (${a + b} - ${a}x)\\mathrm{e}^{-x}$`,
      },
      {
        id: 'p5',
        label: 'Question 5 — Abscisse du maximum',
        prompt: 'Pour quelle abscisse exacte $x_M$ la fonction $f$ atteint-elle son maximum sur $\\mathbb{R}$ ?',
        inputMode: 'mathlive',
        evalMode: 'exact-fraction',
        expectedLatex: `\\frac{${a + b}}{${a}}`,
        expectedNumeric: xMax,
        tolerance: 0.005,
        keyboardPreset: 'maths',
        hints: [`Résous $${a + b} - ${a}x = 0$.`],
        solutionSteps: [
          { title: 'Annulation de $f\'$', content: `$f'(x) = 0 \\iff x_M = \\dfrac{${a + b}}{${a}}$.` },
        ],
        expectedDisplay: `$x_M = \\dfrac{${a + b}}{${a}}$`,
      },
      {
        id: 'p6',
        label: 'Question 6 — Coefficient directeur de la tangente en $0$',
        prompt: 'Calculer le coefficient directeur $f\'(0)$ de la tangente à $\\mathcal{C}_f$ au point d’abscisse $0$.',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(fPrime0),
        expectedNumeric: fPrime0,
        keyboardPreset: 'numeric',
        hints: [`Remplace $x = 0$ dans $f'(x) = (${a + b} - ${a}x)\\mathrm{e}^{-x}$.`],
        solutionSteps: [
          { title: 'Calcul de $f\'(0)$', content: `$f'(0) = ${a + b}\\mathrm{e}^0 = ${fPrime0}$.` },
        ],
        expectedDisplay: `$f'(0) = ${fPrime0}$`,
      },
    ],
  };
}

// 4. MATHS — Probabilités & Loi binomiale (6 questions complètes)
function generateProbaDS(seed?: number): Exercise {
  const rng = makeRng(seed);
  const pA = pick(rng, [0.3, 0.4, 0.5, 0.6]);
  const pBA = pick(rng, [0.8, 0.85, 0.9]);
  const pBNotA = pick(rng, [0.2, 0.3, 0.4]);
  const pInter = roundTo(pA * pBA, 4);
  const pB = roundTo(pA * pBA + (1 - pA) * pBNotA, 4);
  const pAB = roundTo(pInter / pB, 3);
  const n = pick(rng, [10, 20, 25]);
  const esp = roundTo(n * pB, 2);
  const sigma = roundTo(Math.sqrt(n * pB * (1 - pB)), 2);
  const nSeuil = Math.ceil(Math.log(0.01) / Math.log(1 - pB));
  const tag = Math.floor(rng() * 9000 + 1000);

  return {
    id: `param-proba-${tag}`,
    title: `DS Variable #${tag} — Arbre pondéré, probabilités totales, Bayes et loi binomiale`,
    notion: 'Probabilités conditionnelles et loi binomiale B(n, p)',
    difficulty: 'bac',
    estimatedMinutes: 50,
    isAnnale: false,
    reflexeCle:
      'Partie A : arbre pondéré + formule des probabilités totales + Bayes. Partie B : 4 critères de la loi binomiale + $E(X)=np$ + $\\sigma(X)=\\sqrt{np(1-p)}$ + seuil avec $\\ln$.',
    context: `Dans une grande population, $${Math.round(pA * 100)}\\,\\%$ des individus possèdent la caractéristique $A$. Parmi eux, $${Math.round(pBA * 100)}\\,\\%$ vérifient l'événement $B$. Parmi les individus ne possédant pas $A$, $${Math.round(pBNotA * 100)}\\,\\%$ vérifient $B$.`,
    parts: [
      {
        id: 'p1',
        label: 'Question 1 — Probabilité $P(A \\cap B)$',
        prompt: 'Construire l’arbre pondéré sur feuille puis calculer $P(A \\cap B)$.',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(pInter),
        expectedNumeric: pInter,
        tolerance: 0.002,
        keyboardPreset: 'proba',
        hints: [`$P(A \\cap B) = ${fmtFr(pA)} \\times ${fmtFr(pBA)}$.`],
        solutionSteps: [
          { title: 'Produit des branches', content: `$P(A \\cap B) = ${fmtFr(pA)} \\times ${fmtFr(pBA)} = ${fmtFr(pInter, 3)}$.` },
        ],
        expectedDisplay: `$P(A \\cap B) = ${fmtFr(pInter, 3)}$`,
      },
      {
        id: 'p2',
        label: 'Question 2 — Probabilité totale $P(B)$',
        prompt: 'Calculer $P(B)$ par la formule des probabilités totales.',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(pB),
        expectedNumeric: pB,
        tolerance: 0.002,
        keyboardPreset: 'proba',
        hints: [`$P(B) = ${fmtFr(pInter, 3)} + ${fmtFr(1 - pA)} \\times ${fmtFr(pBNotA)}$.`],
        solutionSteps: [
          { title: 'Probabilités totales', content: `$P(B) = ${fmtFr(pInter, 3)} + ${fmtFr((1 - pA) * pBNotA, 3)} = ${fmtFr(pB, 3)}$.` },
        ],
        expectedDisplay: `$P(B) = ${fmtFr(pB, 3)}$`,
      },
      {
        id: 'p3',
        label: 'Question 3 — Probabilité conditionnelle $P_B(A)$',
        prompt: 'Calculer $P_B(A)$ arrondi à $10^{-3}$ près.',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(pAB),
        expectedNumeric: pAB,
        tolerance: 0.003,
        keyboardPreset: 'proba',
        hints: [`$P_B(A) = \\dfrac{P(A \\cap B)}{P(B)}$.`],
        solutionSteps: [
          { title: 'Bayes', content: `$P_B(A) = \\dfrac{${fmtFr(pInter, 3)}}{${fmtFr(pB, 3)}} \\approx ${fmtFr(pAB, 3)}$.` },
        ],
        expectedDisplay: `$P_B(A) \\approx ${fmtFr(pAB, 3)}$`,
      },
      {
        id: 'p4',
        label: 'Question 4 — Espérance de la loi binomiale',
        prompt: `On prélève $n = ${n}$ individus indépendamment et on note $X$ le nombre d'individus vérifiant $B$. Justifier $X \\sim \\mathcal{B}(${n} ; ${fmtFr(pB, 3)})$ sur feuille et calculer $E(X)$.`,
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(esp),
        expectedNumeric: esp,
        tolerance: 0.05,
        keyboardPreset: 'proba',
        hints: [`$E(X) = n \\times p = ${n} \\times ${fmtFr(pB, 3)}$.`],
        solutionSteps: [
          { title: 'Espérance', content: `$E(X) = ${n} \\times ${fmtFr(pB, 3)} = ${fmtFr(esp, 2)}$.` },
        ],
        expectedDisplay: `$E(X) = ${fmtFr(esp, 2)}$`,
      },
      {
        id: 'p5',
        label: 'Question 5 — Écart-type $\\sigma(X)$',
        prompt: 'Calculer l’écart-type $\\sigma(X)$ arrondi à $10^{-2}$ près.',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(sigma),
        expectedNumeric: sigma,
        tolerance: 0.04,
        keyboardPreset: 'proba',
        hints: [`$\\sigma(X) = \\sqrt{n p (1-p)}$.`],
        solutionSteps: [
          { title: 'Écart-type', content: `$\\sigma(X) = \\sqrt{${n} \\times ${fmtFr(pB, 3)} \\times ${fmtFr(1 - pB, 3)}} \\approx ${fmtFr(sigma, 2)}$.` },
        ],
        expectedDisplay: `$\\sigma(X) \\approx ${fmtFr(sigma, 2)}$`,
      },
      {
        id: 'p6',
        label: 'Question 6 — Seuil sur $P(X \\ge 1) \\ge 0{,}99$',
        prompt: 'Pour une taille d’échantillon $k$ quelconque, quel est le plus petit entier $k$ tel que $P(X \\ge 1) \\ge 0{,}99$ ?',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(nSeuil),
        expectedNumeric: nSeuil,
        keyboardPreset: 'numeric',
        hints: [`$1 - (1 - p)^k \\ge 0{,}99 \\iff k \\ge \\dfrac{\\ln(0{,}01)}{\\ln(1 - p)}$.`],
        solutionSteps: [
          {
            title: 'Seuil par $\\ln$',
            content: `$k \\ge \\dfrac{\\ln(0{,}01)}{\\ln(${fmtFr(1 - pB, 3)})} \\approx ${fmtFr(Math.log(0.01) / Math.log(1 - pB), 2)} \\implies k = ${nSeuil}$.`,
          },
        ],
        expectedDisplay: `$k = ${nSeuil}$`,
      },
    ],
  };
}

// 5. PC — Titrage complet paramétré (6 questions)
function generateTitrageDS(seed?: number): Exercise {
  const rng = makeRng(seed);
  const F = pick(rng, [10, 20, 25]);
  const vA = pick(rng, [10, 20]);
  const cB = pick(rng, [0.05, 0.1]);
  const vE = pick(rng, [11.2, 12.6, 14.4, 16.0, 17.5]);
  const c1 = roundTo((cB * vE) / vA, 4);
  const c0 = roundTo(F * c1, 3);
  const M = 60.0; // acide éthanoïque
  const cm = roundTo(c0 * M, 1);
  const nFiole = roundTo(c1 * 100, 2); // mmol dans 100 mL
  const tag = Math.floor(rng() * 9000 + 1000);

  return {
    id: `param-titrage-${tag}`,
    title: `DS Variable #${tag} — Titrage complet d’un vinaigre (F = ${F}, V_E = ${vE} mL)`,
    notion: 'Titrage acido-basique, dilution, équivalence et degré d’acidité',
    difficulty: 'bac',
    estimatedMinutes: 45,
    isAnnale: false,
    reflexeCle:
      'Écrire la réaction support ($1:1$), appliquer $c_1 V_A = c_B V_E$, multiplier par le facteur de dilution $F$, puis calculer $C_m = c_0 M$.',
    context: `On dilue $F = ${F}$ fois un vinaigre commercial (acide éthanoïque $\\mathrm{CH_3COOH}$, $M = 60{,}0\\ \\mathrm{g\\cdot mol^{-1}}$) dans une fiole jaugée de $100{,}0\\ \\mathrm{mL}$ (solution $S_1$). On prélève $V_A = ${vA}{,}0\\ \\mathrm{mL}$ de $S_1$ que l'on titre par de la soude ($c_B = ${fmtFr(cB, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$). On repère $V_E = ${fmtFr(vE, 1)}\\ \\mathrm{mL}$ et $\\mathrm{pH}_E = 8{,}6$.`,
    parts: [
      {
        id: 'p1',
        label: 'Question 1 — Réaction support et verrerie',
        prompt: 'Écrire sur feuille l’équation support du titrage et citer les deux instruments de verrerie de précision utilisés.',
        inputMode: 'self-eval',
        hints: ['Pipette jaugée pour $V_A$, burette graduée pour la soude.'],
        solutionSteps: [
          {
            title: 'Équation & verrerie',
            content: `$\\mathrm{CH_3COOH} + \\mathrm{HO^-} \\to \\mathrm{CH_3COO^-} + \\mathrm{H_2O}$ (rapide, totale, unique). Verrerie : pipette jaugée + burette graduée.`,
          },
        ],
        expectedDisplay: '$\\mathrm{CH_3COOH} + \\mathrm{HO^-} \\to \\mathrm{CH_3COO^-} + \\mathrm{H_2O}$',
      },
      {
        id: 'p2',
        label: 'Question 2 — Volume $V_0$ prélevé pour la dilution',
        prompt: `Quel volume $V_0$ de vinaigre commercial a-t-on prélevé pour préparer $100{,}0\\ \\mathrm{mL}$ de $S_1$ ($F = ${F}$) ?`,
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(100 / F),
        expectedNumeric: 100 / F,
        tolerance: 0.1,
        unit: 'mL',
        keyboardPreset: 'physique',
        hints: [`$V_0 = 100{,}0 / ${F}$.`],
        solutionSteps: [
          { title: 'Dilution', content: `$V_0 = \\dfrac{100{,}0}{${F}} = ${fmtFr(100 / F, 1)}\\ \\mathrm{mL}$.` },
        ],
        expectedDisplay: `$V_0 = ${fmtFr(100 / F, 1)}\\ \\mathrm{mL}$`,
      },
      {
        id: 'p3',
        label: 'Question 3 — Concentration $c_1$ de $S_1$',
        prompt: 'Calculer la concentration $c_1$ en $\\mathrm{mol\\cdot L^{-1}}$ (arrondie à $10^{-3}$ près).',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(c1),
        expectedNumeric: c1,
        tolerance: 0.002,
        unit: 'mol/L',
        keyboardPreset: 'physique',
        hints: [`$c_1 = \\dfrac{c_B V_E}{V_A} = \\dfrac{${fmtFr(cB, 2)} \\times ${fmtFr(vE, 1)}}{${vA}{,}0}$.`],
        solutionSteps: [
          { title: 'Équivalence', content: `$c_1 = ${fmtFr(c1, 4)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        ],
        expectedDisplay: `$c_1 = ${fmtFr(c1, 4)}\\ \\mathrm{mol\\cdot L^{-1}}$`,
      },
      {
        id: 'p4',
        label: 'Question 4 — Quantité de matière dans la fiole de $100\\ \\mathrm{mL}$',
        prompt: 'Calculer la quantité de matière $n_{\\text{fiole}}$ d’acide dans les $100{,}0\\ \\mathrm{mL}$ de $S_1$, en $\\mathrm{mmol}$.',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(nFiole),
        expectedNumeric: nFiole,
        tolerance: 0.1,
        unit: 'mmol',
        keyboardPreset: 'physique',
        hints: ['$n = c_1 \\times 0{,}100\\ \\mathrm{L}$ converti en $\\mathrm{mmol}$ ($\\times 1000$).'],
        solutionSteps: [
          { title: 'Quantité de matière', content: `$n_{\\text{fiole}} = ${fmtFr(nFiole, 2)}\\ \\mathrm{mmol}$.` },
        ],
        expectedDisplay: `$n_{\\text{fiole}} = ${fmtFr(nFiole, 2)}\\ \\mathrm{mmol}$`,
      },
      {
        id: 'p5',
        label: 'Question 5 — Concentration commerciale $c_0$ et massique $C_m$',
        prompt: 'En déduire $c_0 = F \\cdot c_1$, puis la concentration massique $C_m$ du vinaigre en $\\mathrm{g\\cdot L^{-1}}$ (arrondie à $0{,}1$ près).',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(cm),
        expectedNumeric: cm,
        tolerance: 0.4,
        unit: 'g/L',
        keyboardPreset: 'physique',
        hints: [`$c_0 = ${F} \\times c_1 = ${fmtFr(c0, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$, puis $C_m = c_0 \\times 60{,}0$.`],
        solutionSteps: [
          { title: 'Concentration massique', content: `$c_0 = ${fmtFr(c0, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$, d'où $C_m = ${fmtFr(cm, 1)}\\ \\mathrm{g\\cdot L^{-1}}$.` },
        ],
        expectedDisplay: `$C_m = ${fmtFr(cm, 1)}\\ \\mathrm{g\\cdot L^{-1}}$`,
      },
      {
        id: 'p6',
        label: 'Question 6 — Indicateur coloré adapté',
        prompt: 'Sachant que $\\mathrm{pH}_E = 8{,}6$, quel indicateur coloré choisir pour un titrage colorimétrique ?',
        inputMode: 'mcq',
        choices: [
          'Phénolphtaléine (zone de virage $8{,}2\\text{–}10{,}0$)',
          'Hélianthine (zone de virage $3{,}1\\text{–}4{,}4$)',
          'Bleu de bromothymol (zone de virage $6{,}0\\text{–}7{,}6$)',
          'Rouge de méthyle (zone de virage $4{,}2\\text{–}6{,}2$)',
        ],
        correctIndex: 0,
        hints: ['La zone de virage doit encadrer $8{,}6$.'],
        solutionSteps: [
          { title: 'Zone de virage', content: '$8{,}2 < 8{,}6 < 10{,}0$ : la phénolphtaléine est adaptée.' },
        ],
        expectedDisplay: 'Phénolphtaléine ($8{,}2\\text{–}10{,}0$).',
      },
    ],
  };
}

// 6. PC — Satellite Newton & Kepler paramétré (6 questions)
function generateNewtonDS(seed?: number): Exercise {
  const rng = makeRng(seed);
  const hKm = pick(rng, [400, 800, 1200, 2000, 20200, 35800]);
  const rT = 6378;
  const rKm = rT + hKm;
  const rM = rKm * 1000;
  const GM = 6.67e-11 * 5.97e24;
  const vMs = Math.sqrt(GM / rM);
  const vKms = roundTo(vMs / 1000, 2);
  const tSec = (2 * Math.PI * rM) / vMs;
  const tMin = roundTo(tSec / 60, 1);
  const aN = roundTo((vMs * vMs) / rM, 2);
  const tag = Math.floor(rng() * 9000 + 1000);

  return {
    id: `param-newton-${tag}`,
    title: `DS Variable #${tag} — Satellite terrestre à h = ${hKm} km (Frenet, Newton, Kepler)`,
    notion: 'Deuxième loi de Newton, Frenet, vitesse orbitale et période',
    difficulty: 'bac',
    estimatedMinutes: 45,
    isAnnale: false,
    reflexeCle: 'Toujours convertir $r = R_T + h$ en mètres !',
    context: `Un satellite artificiel décrit une orbite circulaire autour de la Terre à l'altitude $h = ${hKm}\\ \\mathrm{km}$.\nDonnées : $R_T = 6\\,378\\ \\mathrm{km}$, $M_T = 5{,}97 \\times 10^{24}\\ \\mathrm{kg}$, $G = 6{,}67 \\times 10^{-11}\\ \\mathrm{SI}$.`,
    parts: [
      {
        id: 'p1',
        label: 'Question 1 — Rayon orbital $r$',
        prompt: 'Calculer le rayon orbital $r = R_T + h$ en $\\mathrm{km}$.',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(rKm),
        expectedNumeric: rKm,
        unit: 'km',
        keyboardPreset: 'physique',
        hints: [`$r = 6\\,378 + ${hKm}$.`],
        solutionSteps: [
          { title: 'Rayon orbital', content: `$r = 6\\,378 + ${hKm} = ${rKm}\\ \\mathrm{km}$.` },
        ],
        expectedDisplay: `$r = ${rKm}\\ \\mathrm{km}$`,
      },
      {
        id: 'p2',
        label: 'Question 2 — Mouvement uniforme dans Frenet',
        prompt: 'Démontrer sur feuille par la 2e loi de Newton dans le repère de Frenet que $v = \\sqrt{\\dfrac{G M_T}{r}}$ est constante.',
        inputMode: 'self-eval',
        hints: ['Projette $\\vec{a} = G\\frac{M_T}{r^2}\\vec{u}_N$ sur $\\vec{u}_T$ puis sur $\\vec{u}_N$.'],
        solutionSteps: [
          { title: 'Projections', content: '$a_T = \\frac{\\mathrm{d}v}{\\mathrm{d}t} = 0 \\implies v = \\text{cte}$ ; $a_N = \\frac{v^2}{r} = G\\frac{M_T}{r^2} \\implies v = \\sqrt{\\frac{GM_T}{r}}$.' },
        ],
        expectedDisplay: '$v = \\sqrt{\\dfrac{GM_T}{r}}$',
      },
      {
        id: 'p3',
        label: 'Question 3 — Vitesse orbitale $v$',
        prompt: 'Calculer la vitesse $v$ du satellite en $\\mathrm{km\\cdot s^{-1}}$ (arrondie à $0{,}05$ près).',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(vKms),
        expectedNumeric: vKms,
        tolerance: 0.08,
        unit: 'km/s',
        keyboardPreset: 'physique',
        hints: [`Convertis $r = ${rKm} \\times 10^3\\ \\mathrm{m}$ dans $v = \\sqrt{GM_T / r}$.`],
        solutionSteps: [
          { title: 'Calcul de $v$', content: `$v \\approx ${fmtFr(vKms, 2)}\\ \\mathrm{km\\cdot s^{-1}}$.` },
        ],
        expectedDisplay: `$v \\approx ${fmtFr(vKms, 2)}\\ \\mathrm{km\\cdot s^{-1}}$`,
      },
      {
        id: 'p4',
        label: 'Question 4 — Accélération centripète $a_N$',
        prompt: 'Calculer la norme de l’accélération $a_N = \\dfrac{v^2}{r}$ en $\\mathrm{m\\cdot s^{-2}}$ (arrondie à $0{,}05$ près).',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(aN),
        expectedNumeric: aN,
        tolerance: 0.08,
        unit: 'm/s²',
        keyboardPreset: 'physique',
        hints: ['Utilise $v$ en $\\mathrm{m\\cdot s^{-1}}$ et $r$ en $\\mathrm{m}$ (ou $G M_T / r^2$).'],
        solutionSteps: [
          { title: 'Calcul de $a_N$', content: `$a_N = \\dfrac{v^2}{r} \\approx ${fmtFr(aN, 2)}\\ \\mathrm{m\\cdot s^{-2}}$.` },
        ],
        expectedDisplay: `$a_N \\approx ${fmtFr(aN, 2)}\\ \\mathrm{m\\cdot s^{-2}}$`,
      },
      {
        id: 'p5',
        label: 'Question 5 — Période de révolution $T$',
        prompt: 'Calculer la période de révolution $T = \\dfrac{2\\pi r}{v}$ en **minutes** (arrondie à $1\\ \\mathrm{min}$ près).',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(tMin),
        expectedNumeric: tMin,
        tolerance: 2,
        unit: 'min',
        keyboardPreset: 'physique',
        hints: ['Calcule $T$ en secondes puis divise par $60$.'],
        solutionSteps: [
          { title: 'Calcul de $T$', content: `$T = \\dfrac{2\\pi r}{v} \\approx ${fmtFr(tMin, 1)}\\ \\mathrm{min}$.` },
        ],
        expectedDisplay: `$T \\approx ${fmtFr(tMin, 1)}\\ \\mathrm{min}$`,
      },
      {
        id: 'p6',
        label: 'Question 6 — Caractère géostationnaire',
        prompt: 'Ce satellite peut-il être géostationnaire ?',
        inputMode: 'mcq',
        choices: [
          'Oui, à condition d’être dans le plan équatorial et de tourner dans le sens de la Terre',
          'Non, car sa période ne vaut pas $23\\ \\mathrm{h}\\ 56\\ \\mathrm{min}$ ($h \\ne 35\\,800\\ \\mathrm{km}$)',
        ],
        correctIndex: hKm === 35800 ? 0 : 1,
        hints: ['Un satellite géostationnaire se trouve obligatoirement à $h \\approx 35\\,800\\ \\mathrm{km}$.'],
        solutionSteps: [
          {
            title: 'Condition géostationnaire',
            content:
              hKm === 35800
                ? 'À $h = 35\\,800\\ \\mathrm{km}$, $T \\approx 1436\\ \\mathrm{min} \\approx 23\\ \\mathrm{h}\\ 56\\ \\mathrm{min}$ : oui si orbite équatoriale prograde.'
                : `À $h = ${hKm}\\ \\mathrm{km} \\ne 35\\,800\\ \\mathrm{km}$, $T \\ne 23\\ \\mathrm{h}\\ 56\\ \\mathrm{min}$ : non.`,
          },
        ],
        expectedDisplay: hKm === 35800 ? 'Oui (si orbite équatoriale).' : 'Non ($h \\ne 35\\,800\\ \\mathrm{km}$).',
      },
    ],
  };
}

// 7. PC — Champ uniforme parabolique paramétré (6 questions)
function generateChampUniformeDS(seed?: number): Exercise {
  const rng = makeRng(seed);
  const v0 = pick(rng, [10, 12, 15, 18, 20]);
  const alpha = pick(rng, [30, 40, 45, 50, 60]);
  const z0 = pick(rng, [1.5, 2.0, 2.5]);
  const g = 9.81;
  const rad = (alpha * Math.PI) / 180;
  const vx = roundTo(v0 * Math.cos(rad), 2);
  const vz0 = v0 * Math.sin(rad);
  const tS = roundTo(vz0 / g, 2);
  const zS = roundTo(-0.5 * g * tS * tS + vz0 * tS + z0, 2);
  const xObs = roundTo(vx * tS * 1.4, 1);
  const tObs = xObs / (v0 * Math.cos(rad));
  const zObs = roundTo(-0.5 * g * tObs * tObs + vz0 * tObs + z0, 2);
  const vSol = roundTo(Math.sqrt(v0 * v0 + 2 * g * z0), 2);
  const tag = Math.floor(rng() * 9000 + 1000);

  return {
    id: `param-cu-${tag}`,
    title: `DS Variable #${tag} — Projectile dans un champ de pesanteur (v₀ = ${v0} m/s, α = ${alpha}°)`,
    notion: 'Champ uniforme : PFD, équations horaires, sommet, obstacle, énergie mécanique',
    difficulty: 'bac',
    estimatedMinutes: 45,
    isAnnale: false,
    reflexeCle: 'PFD $\\implies \\vec{a}=\\vec{g} \\implies$ primitives pour $\\vec{v}(t)$ et $\\overrightarrow{OM}(t)$.',
    context: `On lance une balle depuis $(0 ; z_0 = ${fmtFr(z0, 1)}\\ \\mathrm{m})$ avec une vitesse $v_0 = ${v0}{,}0\\ \\mathrm{m\\cdot s^{-1}}$ faisant un angle $\\alpha = ${alpha}^\\circ$ avec l'horizontale ($g = 9{,}81\\ \\mathrm{m\\cdot s^{-2}}$, frottements négligés).`,
    parts: [
      {
        id: 'p1',
        label: 'Question 1 — PFD et équations horaires',
        prompt: 'Établir sur feuille $\\vec{a} = \\vec{g}$ puis les équations horaires $x(t)$ et $z(t)$.',
        inputMode: 'self-eval',
        hints: ['$x(t) = (v_0\\cos\\alpha)t$ et $z(t) = -\\frac{1}{2}gt^2 + (v_0\\sin\\alpha)t + z_0$.'],
        solutionSteps: [
          { title: 'Double intégration', content: '$x(t) = (v_0\\cos\\alpha)t$ et $z(t) = -\\frac{1}{2}gt^2 + (v_0\\sin\\alpha)t + z_0$.' },
        ],
        expectedDisplay: '$x(t) = (v_0\\cos\\alpha)t$, $z(t) = -\\frac{1}{2}gt^2 + (v_0\\sin\\alpha)t + z_0$',
      },
      {
        id: 'p2',
        label: 'Question 2 — Composante horizontale $v_x$',
        prompt: 'Calculer la vitesse horizontale constante $v_x$ en $\\mathrm{m\\cdot s^{-1}}$ (arrondie à $0{,}01$ près).',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(vx),
        expectedNumeric: vx,
        tolerance: 0.08,
        unit: 'm/s',
        keyboardPreset: 'physique',
        hints: [`$v_x = ${v0} \\cos(${alpha}^\\circ)$.`],
        solutionSteps: [{ title: 'Calcul de $v_x$', content: `$v_x = ${fmtFr(vx, 2)}\\ \\mathrm{m\\cdot s^{-1}}$.` }],
        expectedDisplay: `$v_x \\approx ${fmtFr(vx, 2)}\\ \\mathrm{m\\cdot s^{-1}}$`,
      },
      {
        id: 'p3',
        label: 'Question 3 — Instant du sommet $t_S$',
        prompt: 'Calculer l’instant $t_S$ auquel la balle atteint son sommet (en secondes, arrondi à $0{,}01\\ \\mathrm{s}$ près).',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(tS),
        expectedNumeric: tS,
        tolerance: 0.04,
        unit: 's',
        keyboardPreset: 'physique',
        hints: [`$t_S = \\dfrac{v_0\\sin\\alpha}{g}$.`],
        solutionSteps: [{ title: 'Sommet $v_z=0$', content: `$t_S = \\dfrac{${v0}\\sin(${alpha}^\\circ)}{9{,}81} \\approx ${fmtFr(tS, 2)}\\ \\mathrm{s}$.` }],
        expectedDisplay: `$t_S \\approx ${fmtFr(tS, 2)}\\ \\mathrm{s}$`,
      },
      {
        id: 'p4',
        label: 'Question 4 — Altitude maximale (flèche $z_S$)',
        prompt: 'Calculer l’altitude maximale $z_S$ en mètres (arrondie à $0{,}05\\ \\mathrm{m}$ près).',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(zS),
        expectedNumeric: zS,
        tolerance: 0.1,
        unit: 'm',
        keyboardPreset: 'physique',
        hints: ['Calcule $z(t_S)$.'],
        solutionSteps: [{ title: 'Flèche', content: `$z_S = z(${fmtFr(tS, 2)}) \\approx ${fmtFr(zS, 2)}\\ \\mathrm{m}$.` }],
        expectedDisplay: `$z_S \\approx ${fmtFr(zS, 2)}\\ \\mathrm{m}$`,
      },
      {
        id: 'p5',
        label: 'Question 5 — Altitude à $x = ' + xObs + '\\ \\mathrm{m}$',
        prompt: `Calculer l'altitude $z$ de la balle lorsqu'elle passe à l'abscisse $x = ${fmtFr(xObs, 1)}\\ \\mathrm{m}$ (en mètres, arrondie à $0{,}05\\ \\mathrm{m}$ près).`,
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(zObs),
        expectedNumeric: zObs,
        tolerance: 0.15,
        unit: 'm',
        keyboardPreset: 'physique',
        hints: [`Calcule $t = x / v_x$ puis $z(t)$.`],
        solutionSteps: [{ title: 'Calcul de $z(x)$', content: `$t \\approx ${fmtFr(tObs, 2)}\\ \\mathrm{s} \\implies z \\approx ${fmtFr(zObs, 2)}\\ \\mathrm{m}$.` }],
        expectedDisplay: `$z \\approx ${fmtFr(zObs, 2)}\\ \\mathrm{m}$`,
      },
      {
        id: 'p6',
        label: 'Question 6 — Vitesse à l’impact au sol ($z = 0$)',
        prompt: 'Par conservation de l’énergie mécanique, calculer la vitesse $v_{\\text{sol}}$ à l’impact au sol (en $\\mathrm{m\\cdot s^{-1}}$, arrondie à $0{,}05$ près).',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(vSol),
        expectedNumeric: vSol,
        tolerance: 0.1,
        unit: 'm/s',
        keyboardPreset: 'physique',
        hints: ['$v_{\\text{sol}} = \\sqrt{v_0^2 + 2 g z_0}$.'],
        solutionSteps: [{ title: 'Énergie mécanique', content: `$v_{\\text{sol}} = \\sqrt{${v0}^2 + 2 \\times 9{,}81 \\times ${fmtFr(z0, 1)}} \\approx ${fmtFr(vSol, 2)}\\ \\mathrm{m\\cdot s^{-1}}$.` }],
        expectedDisplay: `$v_{\\text{sol}} \\approx ${fmtFr(vSol, 2)}\\ \\mathrm{m\\cdot s^{-1}}$`,
      },
    ],
  };
}

// 8. PC — Diffraction & Interférences paramétré (6 questions)
function generateDiffractionDS(seed?: number): Exercise {
  const rng = makeRng(seed);
  const lambdaNm = pick(rng, [532, 633, 650]);
  const D = pick(rng, [1.5, 2.0, 2.5]);
  const aUm = pick(rng, [40, 50, 80, 100]);
  const bMm = pick(rng, [0.25, 0.4, 0.5]);
  const nFranges = pick(rng, [7, 9, 11]);
  const lMm = roundTo(((2 * lambdaNm * 1e-9 * D) / (aUm * 1e-6)) * 1000, 1);
  const iMm = roundTo(((lambdaNm * 1e-9 * D) / (bMm * 1e-3)) * 1000, 2);
  const dTotalMm = roundTo(iMm * (nFranges - 1), 1);
  const tag = Math.floor(rng() * 9000 + 1000);

  return {
    id: `param-dif-${tag}`,
    title: `DS Variable #${tag} — Laser λ = ${lambdaNm} nm : diffraction (a = ${aUm} μm) et fentes d’Young`,
    notion: 'Diffraction et interférences lumineuses',
    difficulty: 'bac',
    estimatedMinutes: 45,
    isAnnale: false,
    reflexeCle: 'Tout convertir en mètres ! Attention : $L = 2\\lambda D/a$ (facteur 2), $i = \\lambda D/b$ (pas de facteur 2), et $N$ franges $\\implies N-1$ interfranges.',
    context: `Un laser de longueur d'onde $\\lambda = ${lambdaNm}\\ \\mathrm{nm}$ éclaire successivement un fil de diamètre $a = ${aUm}\\ \\mu\\mathrm{m}$ puis deux fentes d'Young espacées de $b = ${fmtFr(bMm, 2)}\\ \\mathrm{mm}$. L'écran est à $D = ${fmtFr(D, 1)}\\ \\mathrm{m}$.`,
    parts: [
      {
        id: 'p1',
        label: 'Question 1 — Largeur $L$ de la tache centrale de diffraction',
        prompt: 'Calculer la largeur $L = \\dfrac{2\\lambda D}{a}$ de la tache centrale en $\\mathrm{mm}$ (arrondie à $0{,}1\\ \\mathrm{mm}$ près).',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(lMm),
        expectedNumeric: lMm,
        tolerance: 0.3,
        unit: 'mm',
        keyboardPreset: 'physique',
        hints: [`$L = \\dfrac{2 \\times ${lambdaNm}\\times 10^{-9} \\times ${fmtFr(D, 1)}}{${aUm}\\times 10^{-6}}$.`],
        solutionSteps: [{ title: 'Calcul de $L$', content: `$L \\approx ${fmtFr(lMm, 1)}\\ \\mathrm{mm}$.` }],
        expectedDisplay: `$L \\approx ${fmtFr(lMm, 1)}\\ \\mathrm{mm}$`,
      },
      {
        id: 'p2',
        label: 'Question 2 — Écart angulaire $\\theta$',
        prompt: 'Rédiger sur feuille la démonstration de $L = \\dfrac{2\\lambda D}{a}$ à partir de $\\theta = \\dfrac{\\lambda}{a}$ et $\\tan\\theta \\approx \\theta$.',
        inputMode: 'self-eval',
        hints: ['Dans le triangle rectangle formé par la demi-tache centrale $L/2$ et $D$, $\\tan\\theta = \\frac{L}{2D}$.'],
        solutionSteps: [{ title: 'Petits angles', content: '$\\theta = \\frac{\\lambda}{a} = \\frac{L}{2D} \\implies L = \\frac{2\\lambda D}{a}$.' }],
        expectedDisplay: '$L = \\dfrac{2\\lambda D}{a}$',
      },
      {
        id: 'p3',
        label: 'Question 3 — Interfrange $i$ des fentes d’Young',
        prompt: 'Calculer l’interfrange $i = \\dfrac{\\lambda D}{b}$ en $\\mathrm{mm}$ (arrondi à $0{,}02\\ \\mathrm{mm}$ près).',
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(iMm),
        expectedNumeric: iMm,
        tolerance: 0.05,
        unit: 'mm',
        keyboardPreset: 'physique',
        hints: [`$i = \\dfrac{${lambdaNm}\\times 10^{-9} \\times ${fmtFr(D, 1)}}{${fmtFr(bMm, 2)}\\times 10^{-3}}$.`],
        solutionSteps: [{ title: 'Calcul de $i$', content: `$i \\approx ${fmtFr(iMm, 2)}\\ \\mathrm{mm}$.` }],
        expectedDisplay: `$i \\approx ${fmtFr(iMm, 2)}\\ \\mathrm{mm}$`,
      },
      {
        id: 'p4',
        label: 'Question 4 — Distance entre ' + nFranges + ' franges brillantes',
        prompt: `Quelle distance $d$ (en $\\mathrm{mm}$, arrondie à $0{,}1\\ \\mathrm{mm}$ près) sépare les centres de **${nFranges} franges brillantes consécutives** ?`,
        inputMode: 'mathlive',
        evalMode: 'numeric',
        expectedLatex: String(dTotalMm),
        expectedNumeric: dTotalMm,
        tolerance: 0.3,
        unit: 'mm',
        keyboardPreset: 'physique',
        hints: [`Entre $${nFranges}$ franges brillantes, il y a $${nFranges - 1}$ interfranges !`],
        solutionSteps: [
          { title: 'Comptage', content: `$d = ${nFranges - 1} \\times ${fmtFr(iMm, 2)} \\approx ${fmtFr(dTotalMm, 1)}\\ \\mathrm{mm}$.` },
        ],
        expectedDisplay: `$d \\approx ${fmtFr(dTotalMm, 1)}\\ \\mathrm{mm}$`,
      },
      {
        id: 'p5',
        label: 'Question 5 — Différence de marche',
        prompt: 'Que vaut la différence de marche $\\delta$ au centre de la 3e frange sombre à partir du centre ?',
        inputMode: 'mcq',
        choices: [
          '$\\delta = 2{,}5\\,\\lambda$ (interférences destructives)',
          '$\\delta = 3\\,\\lambda$',
          '$\\delta = 0$',
          '$\\delta = 1{,}0\\,\\lambda$',
        ],
        correctIndex: 0,
        hints: ['Franges sombres : $0{,}5\\lambda$ (1re), $1{,}5\\lambda$ (2e), $2{,}5\\lambda$ (3e).'],
        solutionSteps: [{ title: 'Frange sombre', content: '$\\delta = (2 + \\frac{1}{2})\\lambda = 2{,}5\\,\\lambda$.' }],
        expectedDisplay: '$\\delta = 2{,}5\\,\\lambda$',
      },
      {
        id: 'p6',
        label: 'Question 6 — Influence de $b$ sur $i$',
        prompt: 'Si on rapproche les deux fentes ($b$ diminue), comment évolue l’interfrange $i$ ?',
        inputMode: 'mcq',
        choices: [
          '$i$ augmente (les franges s’écartent)',
          '$i$ diminue (les franges se resserrent)',
          '$i$ ne change pas',
          'Les franges disparaissent',
        ],
        correctIndex: 0,
        hints: ['$i = \\lambda D / b$ est inversement proportionnel à $b$.'],
        solutionSteps: [{ title: 'Proportionnalité inverse', content: 'Si $b$ diminue, $i = \\lambda D/b$ augmente.' }],
        expectedDisplay: '$i$ augmente.',
      },
    ],
  };
}

export const PARAMETRIC_TEMPLATES: readonly ParametricExerciseTemplate[] = [
  {
    id: 'param-suites',
    subject: 'mathematiques',
    chapterSlug: 'suites',
    chapterTitle: 'Suites : récurrence, limites et comparaison',
    generate: generateSuitesDS,
  },
  {
    id: 'param-geo',
    subject: 'mathematiques',
    chapterSlug: 'geometrie-espace',
    chapterTitle: "Géométrie dans l'espace : vecteurs, droites et plans",
    generate: generateGeoDS,
  },
  {
    id: 'param-lim',
    subject: 'mathematiques',
    chapterSlug: 'limites-fonctions',
    chapterTitle: 'Limites de fonctions et asymptotes',
    generate: generateLimitesDS,
  },
  {
    id: 'param-proba',
    subject: 'mathematiques',
    chapterSlug: 'schema-bernoulli',
    chapterTitle: 'Schéma de Bernoulli et loi binomiale',
    generate: generateProbaDS,
  },
  {
    id: 'param-titrage',
    subject: 'physique-chimie',
    chapterSlug: 'methodes-chimiques-analyse',
    chapterTitle: "Méthodes chimiques d'analyse : titrages directs",
    generate: generateTitrageDS,
  },
  {
    id: 'param-newton',
    subject: 'physique-chimie',
    chapterSlug: 'newton',
    chapterTitle: 'Mouvement et deuxième loi de Newton',
    generate: generateNewtonDS,
  },
  {
    id: 'param-cu',
    subject: 'physique-chimie',
    chapterSlug: 'champ-uniforme',
    chapterTitle: 'Mouvement dans un champ uniforme',
    generate: generateChampUniformeDS,
  },
  {
    id: 'param-dif',
    subject: 'physique-chimie',
    chapterSlug: 'diffraction-interferences',
    chapterTitle: 'Diffraction et interférences lumineuses',
    generate: generateDiffractionDS,
  },
];

export function generateParametricExercisesForSubject(
  subject: SubjectId,
  allowedSlugs: string[],
  count: number
): Array<{ exercise: Exercise; chapterSlug: string; chapterTitle: string }> {
  const candidates = PARAMETRIC_TEMPLATES.filter(
    (t) => t.subject === subject && (allowedSlugs.length === 0 || allowedSlugs.includes(t.chapterSlug))
  );
  if (candidates.length === 0) return [];

  const shuffled = [...candidates];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  const out: Array<{ exercise: Exercise; chapterSlug: string; chapterTitle: string }> = [];
  for (let i = 0; i < count; i += 1) {
    const tpl = shuffled[i % shuffled.length];
    out.push({
      exercise: tpl.generate(),
      chapterSlug: tpl.chapterSlug,
      chapterTitle: tpl.chapterTitle,
    });
  }
  return out;
}
