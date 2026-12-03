import {
  buildShuffledMcq,
  formatDecFr,
  pick,
  randInt,
  type MentalExerciseGenerator,
} from '@/lib/mental-math/types';

/**
 * PHYSIQUE : Mécanique (Ch. 11 Newton, Ch. 12 Champ uniforme) & Ondes (Ch. 17 Sons/Doppler, Ch. 18 Diffraction/Interférences)
 * 8 générateurs aléatoires 100 % de tête par chapitre (32 générateurs au total).
 */
export const PHYSIQUE_MECA_ONDES_GENERATORS: MentalExerciseGenerator[] = [
  // =========================================================================
  // CH. 11 — MOUVEMENT ET 2E LOI DE NEWTON (8 générateurs)
  // =========================================================================
  {
    id: 'pc-newton-pfd',
    subject: 'physique-chimie',
    chapterSlug: 'newton',
    notion: '1. 2e loi de Newton (a = ΣF / m)',
    level: 'terminale',
    orderIndex: 1,
    generate: (rng) => {
      const m = pick(rng, [2, 4, 5, 10, 20, 50]);
      const a = pick(rng, [2, 3, 4, 5, 6, 8]);
      const F = m * a;
      return {
        generatorId: 'pc-newton-pfd',
        subject: 'physique-chimie',
        chapterSlug: 'newton',
        notion: '1. Deuxième loi de Newton (a = ΣF/m)',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'm/s²',
        prompt: `Un solide de masse $m = ${m}\\,\\mathrm{kg}$ subit une résultante $\\Sigma F = ${F}\\,\\mathrm{N}$. Calculer la norme de son accélération $a$.`,
        inputHint: 'Entier en m/s²',
        evalOptions: { mode: 'numeric', expectedNumeric: a, tolerance: 0 },
        answerDisplay: `$a = ${a}\\,\\mathrm{m\\cdot s^{-2}}$`,
        mentalTip: `$a = \\dfrac{\\Sigma F}{m} = \\dfrac{${F}}{${m}} = ${a}\\,\\mathrm{m\\cdot s^{-2}}$.`,
      };
    },
  },
  {
    id: 'pc-newton-frenet',
    subject: 'physique-chimie',
    chapterSlug: 'newton',
    notion: '2. Accélération normale de Frenet a_N = v²/R',
    level: 'terminale',
    orderIndex: 2,
    generate: (rng) => {
      const pairs: Array<[number, number, number]> = [
        [10, 20, 5],
        [10, 25, 4],
        [10, 50, 2],
        [20, 50, 8],
        [20, 100, 4],
        [30, 90, 10],
        [12, 36, 4],
      ];
      const [v, R, aN] = pick(rng, pairs);
      return {
        generatorId: 'pc-newton-frenet',
        subject: 'physique-chimie',
        chapterSlug: 'newton',
        notion: '2. Repère de Frenet : a_N = v²/R',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'm/s²',
        prompt: `Un mobile parcourt un cercle de rayon $R = ${R}\\,\\mathrm{m}$ à vitesse constante $v = ${v}\\,\\mathrm{m\\cdot s^{-1}}$. Calculer $a_N$.`,
        inputHint: 'Entier en m/s²',
        evalOptions: { mode: 'numeric', expectedNumeric: aN, tolerance: 0 },
        answerDisplay: `$a_N = ${aN}\\,\\mathrm{m\\cdot s^{-2}}$`,
        mentalTip: `$a_N = \\dfrac{v^2}{R} = \\dfrac{${v * v}}{${R}} = ${aN}\\,\\mathrm{m\\cdot s^{-2}}$.`,
      };
    },
  },
  {
    id: 'pc-newton-kepler-scale',
    subject: 'physique-chimie',
    chapterSlug: 'newton',
    notion: '3. 3e loi de Kepler (T² / a³ = cte)',
    level: 'terminale',
    orderIndex: 3,
    generate: (rng) => {
      const cases = [
        { kR: 4, kT: 8, tip: 'Si $R$ est multiplié par $4$, $R^3$ est multiplié par $64$, donc $T = \\sqrt{64} = 8$ fois plus grand !' },
        { kR: 9, kT: 27, tip: 'Si $R$ est multiplié par $9$, $T$ est multiplié par $(\\sqrt{9})^3 = 3^3 = 27$.' },
      ];
      const c = pick(rng, cases);
      return {
        generatorId: 'pc-newton-kepler-scale',
        subject: 'physique-chimie',
        chapterSlug: 'newton',
        notion: '3. 3e loi de Kepler',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Deux satellites orbitent autour de la même planète avec $R_2 = ${c.kR}\\,R_1$. Par quel facteur $T_2 / T_1$ la période est-elle multipliée ?`,
        inputHint: 'Entier attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: c.kT, tolerance: 0 },
        answerDisplay: `Facteur $${c.kT}$ ($T_2 = ${c.kT}\\,T_1$)`,
        mentalTip: c.tip,
      };
    },
  },
  {
    id: 'pc-newton-plan-incline',
    subject: 'physique-chimie',
    chapterSlug: 'newton',
    notion: '4. Plan incliné à 30° (Px = mg sin 30°)',
    level: 'terminale',
    orderIndex: 4,
    generate: (rng) => {
      const m = pick(rng, [2, 4, 6, 8, 10]);
      const px = (m * 10) / 2; // g=10, sin(30°)=0.5
      return {
        generatorId: 'pc-newton-plan-incline',
        subject: 'physique-chimie',
        chapterSlug: 'newton',
        notion: '4. Projection du poids sur plan incliné',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'N',
        prompt: `Un skieur de masse $m = ${m}\\,\\mathrm{kg}$ glisse sur une pente inclinée d'un angle $\\alpha = 30^\\circ$ ($g \\approx 10\\,\\mathrm{m\\cdot s^{-2}}$, $\\sin 30^\\circ = 0{,}5$). Calculer la composante tangentielle du poids $P_x = m g \\sin\\alpha$.`,
        inputHint: 'Entier en N',
        evalOptions: { mode: 'numeric', expectedNumeric: px, tolerance: 0 },
        answerDisplay: `$P_x = ${px}\\,\\mathrm{N}$`,
        mentalTip: `$P = mg = ${m * 10}\\,\\mathrm{N}$, et $\\sin 30^\\circ = \\dfrac{1}{2}$ donc $P_x = \\dfrac{${m * 10}}{2} = ${px}\\,\\mathrm{N}$.`,
      };
    },
  },
  {
    id: 'pc-newton-nature-mvt',
    subject: 'physique-chimie',
    chapterSlug: 'newton',
    notion: '5. Mouvement accéléré / décéléré (a·v)',
    level: 'terminale',
    orderIndex: 5,
    generate: (rng) => {
      const cases = [
        { sign: '$\\overrightarrow{a} \\cdot \\overrightarrow{v} > 0$', ans: 'Accéléré (la vitesse augmente)', dist: ['Décéléré (ralenti)', 'Uniforme (vitesse constante)', 'Immobile'], tip: 'Si $\\overrightarrow{a}$ et $\\overrightarrow{v}$ pointent dans le même sens ($\\overrightarrow{a}\\cdot\\overrightarrow{v} > 0$), la norme de la vitesse augmente.' },
        { sign: '$\\overrightarrow{a} \\cdot \\overrightarrow{v} < 0$', ans: 'Décéléré (la vitesse diminue)', dist: ['Accéléré', 'Uniforme', 'Circulaire uniforme'], tip: 'Si $\\overrightarrow{a}$ s’oppose à $\\overrightarrow{v}$ ($\\overrightarrow{a}\\cdot\\overrightarrow{v} < 0$), le mobile freine.' },
        { sign: '$\\overrightarrow{a} \\perp \\overrightarrow{v}$ (donc $\\overrightarrow{a} \\cdot \\overrightarrow{v} = 0$)', ans: 'Uniforme (norme de vitesse constante)', dist: ['Rectiligne accéléré', 'Décéléré', 'Nécessairement immobile'], tip: 'Si $a_T = 0$ ($\\overrightarrow{a} \\perp \\overrightarrow{v}$), $dv/dt = 0$ : mouvement uniforme (ex. satellite circulaire).' },
      ];
      const item = pick(rng, cases);
      const mcq = buildShuffledMcq(rng, item.ans, item.dist);
      return {
        generatorId: 'pc-newton-nature-mvt',
        subject: 'physique-chimie',
        chapterSlug: 'newton',
        notion: '5. Nature du mouvement via a·v',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `À un instant donné, on a ${item.sign}. Le mouvement est alors :`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: item.ans,
        mentalTip: item.tip,
      };
    },
  },
  {
    id: 'pc-newton-cinematique-deriv',
    subject: 'physique-chimie',
    chapterSlug: 'newton',
    notion: '6. Dériver x(t) pour obtenir v_x(t)',
    level: 'terminale',
    orderIndex: 6,
    generate: (rng) => {
      const a = pick(rng, [2, 3, 4, 5]);
      const b = pick(rng, [2, 4, 6]);
      const t = pick(rng, [2, 3]);
      // x(t) = a t^2 + b t => v(t) = 2a t + b
      const v = 2 * a * t + b;
      return {
        generatorId: 'pc-newton-cinematique-deriv',
        subject: 'physique-chimie',
        chapterSlug: 'newton',
        notion: '6. Vitesse instantanée v_x = dx/dt',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'm/s',
        prompt: `La position d'un mobile suit $x(t) = ${a}t^2 + ${b}t$ (en $\\mathrm{m}$). Calculer de tête sa vitesse $v_x(t)$ à $t = ${t}\\,\\mathrm{s}$.`,
        inputHint: 'Entier en m/s',
        evalOptions: { mode: 'numeric', expectedNumeric: v, tolerance: 0 },
        answerDisplay: `$v_x(${t}) = ${v}\\,\\mathrm{m\\cdot s^{-1}}$`,
        mentalTip: `Dérive d'abord : $v_x(t) = x'(t) = ${2 * a}t + ${b}$, puis remplace $t = ${t}$ : $${2 * a} \\times ${t} + ${b} = ${v}\\,\\mathrm{m\\cdot s^{-1}}$.`,
      };
    },
  },
  {
    id: 'pc-newton-principe-inertie',
    subject: 'physique-chimie',
    chapterSlug: 'newton',
    notion: '7. 1re loi de Newton (principe d’inertie)',
    level: 'premiere',
    orderIndex: 7,
    tags: ['premiere'],
    generate: (rng) => {
      const mcq = buildShuffledMcq(
        rng,
        'Immobile ou en mouvement rectiligne uniforme ($\\overrightarrow{v} = \\overrightarrow{\\text{cte}}$)',
        [
          'Obligatoirement immobile',
          'En mouvement circulaire uniforme',
          'En mouvement rectiligne uniformément accéléré',
        ]
      );
      return {
        generatorId: 'pc-newton-principe-inertie',
        subject: 'physique-chimie',
        chapterSlug: 'newton',
        notion: '7. Principe d’inertie (1re loi)',
        level: 'premiere',
        inputKind: 'mcq',
        prompt: `Dans un référentiel galiléen, si les forces qui s'exercent sur un système se compensent ($\\sum \\overrightarrow{F} = \\overrightarrow{0}$), le système est :`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: 'Immobile ou en mouvement rectiligne uniforme',
        mentalTip: `1re loi de Newton : $\\sum\\overrightarrow{F} = \\overrightarrow{0} \\iff \\overrightarrow{a} = \\overrightarrow{0} \\iff \\overrightarrow{v} = \\overrightarrow{\\text{cte}}$ (repos ou MRU).`,
      };
    },
  },
  {
    id: 'pc-newton-satellite-centripete',
    subject: 'physique-chimie',
    chapterSlug: 'newton',
    notion: '8. Direction de l’accélération d’un satellite',
    level: 'terminale',
    orderIndex: 8,
    generate: (rng) => {
      const mcq = buildShuffledMcq(
        rng,
        'Radiale et dirigée vers le centre de la planète (centripète)',
        [
          'Tangente à la trajectoire dans le sens du mouvement',
          'Radiale et dirigée vers l’extérieur de l’orbite',
          'Nulle car la vitesse est constante en norme',
        ]
      );
      return {
        generatorId: 'pc-newton-satellite-centripete',
        subject: 'physique-chimie',
        chapterSlug: 'newton',
        notion: '8. Accélération en orbite circulaire',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Pour un satellite en mouvement circulaire uniforme autour de la Terre, quelle est la direction du vecteur accélération $\\overrightarrow{a}$ ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: 'Centripète (dirigée vers le centre de la Terre)',
        mentalTip: `La seule force est la gravitation (attractive vers le centre) : d'après la 2e loi de Newton, $\\overrightarrow{a}$ a la même direction et le même sens $\\implies$ **centripète** ($a_T = 0$, $a_N = v^2/R$).`,
      };
    },
  },

  // =========================================================================
  // CH. 12 — MOUVEMENT DANS UN CHAMP UNIFORME (8 générateurs)
  // =========================================================================
  {
    id: 'pc-champ-condensateur-E',
    subject: 'physique-chimie',
    chapterSlug: 'champ-uniforme',
    notion: '1. Champ électrostatique E = U / d',
    level: 'terminale',
    orderIndex: 1,
    generate: (rng) => {
      const dCm = pick(rng, [2, 4, 5, 10]);
      const E = pick(rng, [500, 1000, 2000, 4000, 5000]);
      const U = Math.round((E * dCm) / 100);
      return {
        generatorId: 'pc-champ-condensateur-E',
        subject: 'physique-chimie',
        chapterSlug: 'champ-uniforme',
        notion: '1. Condensateur plan : E = U / d',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'V/m',
        prompt: `Entre deux armatures planes distantes de $d = ${dCm}\\,\\mathrm{cm}$, on applique $U = ${U}\\,\\mathrm{V}$. Calculer $E$ (en $\\mathrm{V\\cdot m^{-1}}$).`,
        inputHint: 'Entier en V/m',
        evalOptions: { mode: 'numeric', expectedNumeric: E, tolerance: 0 },
        answerDisplay: `$E = ${E}\\,\\mathrm{V\\cdot m^{-1}}$`,
        mentalTip: `Convertis $d$ en mètres ($${dCm}\\times 10^{-2}\\,\\mathrm{m}$) : $E = \\dfrac{${U} \\times 100}{${dCm}} = ${E}\\,\\mathrm{V\\cdot m^{-1}}$.`,
      };
    },
  },
  {
    id: 'pc-champ-chute-libre',
    subject: 'physique-chimie',
    chapterSlug: 'champ-uniforme',
    notion: '2. Distance de chute libre h = ½gt²',
    level: 'terminale',
    orderIndex: 2,
    generate: (rng) => {
      const t = pick(rng, [2, 3, 4, 5]);
      const h = 5 * t * t;
      return {
        generatorId: 'pc-champ-chute-libre',
        subject: 'physique-chimie',
        chapterSlug: 'champ-uniforme',
        notion: '2. Chute libre : h = ½gt²',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'm',
        prompt: `Un objet est lâché sans vitesse initiale ($g \\approx 10\\,\\mathrm{m\\cdot s^{-2}}$, frottements négligés). Quelle distance $h$ (en $\\mathrm{m}$) parcourt-il en $t = ${t}\\,\\mathrm{s}$ ?`,
        inputHint: 'Entier en m',
        evalOptions: { mode: 'numeric', expectedNumeric: h, tolerance: 0 },
        answerDisplay: `$h = ${h}\\,\\mathrm{m}$`,
        mentalTip: `Avec $g \\approx 10$, retiens $h = 5t^2 = 5 \\times ${t * t} = ${h}\\,\\mathrm{m}$.`,
      };
    },
  },
  {
    id: 'pc-champ-vitesse-chute',
    subject: 'physique-chimie',
    chapterSlug: 'champ-uniforme',
    notion: '3. Vitesse en chute libre v = gt',
    level: 'terminale',
    orderIndex: 3,
    generate: (rng) => {
      const t = pick(rng, [2, 3, 4, 5, 6]);
      const v = 10 * t;
      return {
        generatorId: 'pc-champ-vitesse-chute',
        subject: 'physique-chimie',
        chapterSlug: 'champ-uniforme',
        notion: '3. Vitesse après t secondes de chute',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'm/s',
        prompt: `Un objet est lâché sans vitesse initiale ($g \\approx 10\\,\\mathrm{m\\cdot s^{-2}}$). Quelle est sa vitesse $v$ au bout de $t = ${t}\\,\\mathrm{s}$ ?`,
        inputHint: 'Entier en m/s',
        evalOptions: { mode: 'numeric', expectedNumeric: v, tolerance: 0 },
        answerDisplay: `$v = ${v}\\,\\mathrm{m\\cdot s^{-1}}$`,
        mentalTip: `Chaque seconde de chute libre ajoute $+10\\,\\mathrm{m\\cdot s^{-1}}$ : $v = g t = 10 \\times ${t} = ${v}\\,\\mathrm{m\\cdot s^{-1}}$.`,
      };
    },
  },
  {
    id: 'pc-champ-sommet-parabole',
    subject: 'physique-chimie',
    chapterSlug: 'champ-uniforme',
    notion: '4. Temps d’arrivée au sommet t_S = v_0z / g',
    level: 'terminale',
    orderIndex: 4,
    generate: (rng) => {
      const tS = pick(rng, [1, 2, 3, 4]);
      const v0z = tS * 10;
      return {
        generatorId: 'pc-champ-sommet-parabole',
        subject: 'physique-chimie',
        chapterSlug: 'champ-uniforme',
        notion: '4. Sommet de trajectoire (v_z = 0)',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 's',
        prompt: `Un projectile est lancé vers le haut avec une composante verticale $v_{0z} = ${v0z}\\,\\mathrm{m\\cdot s^{-1}}$ ($g \\approx 10\\,\\mathrm{m\\cdot s^{-2}}$). Au bout de quel temps $t_S$ atteint-il le sommet ?`,
        inputHint: 'Entier en s',
        evalOptions: { mode: 'numeric', expectedNumeric: tS, tolerance: 0 },
        answerDisplay: `$t_S = ${tS}\\,\\mathrm{s}$`,
        mentalTip: `Au sommet, la vitesse verticale s'annule : $v_z(t_S) = -g t_S + v_{0z} = 0 \\implies t_S = \\dfrac{v_{0z}}{g} = \\dfrac{${v0z}}{10} = ${tS}\\,\\mathrm{s}$.`,
      };
    },
  },
  {
    id: 'pc-champ-sens-force-elec',
    subject: 'physique-chimie',
    chapterSlug: 'champ-uniforme',
    notion: '5. Sens de la force électrostatique F = qE',
    level: 'terminale',
    orderIndex: 5,
    generate: (rng) => {
      const isElectron = rng.next() < 0.5;
      const ans = isElectron
        ? 'Sens opposé à $\\overrightarrow{E}$ (vers l’armature positive $+$)'
        : 'Même sens que $\\overrightarrow{E}$ (vers l’armature négative $-$)';
      const mcq = buildShuffledMcq(rng, ans, [
        isElectron
          ? 'Même sens que $\\overrightarrow{E}$ (vers l’armature négative $-$)'
          : 'Sens opposé à $\\overrightarrow{E}$ (vers l’armature positive $+$)',
        'Perpendiculaire à $\\overrightarrow{E}$',
        'Force nulle car le champ est uniforme',
      ]);
      return {
        generatorId: 'pc-champ-sens-force-elec',
        subject: 'physique-chimie',
        chapterSlug: 'champ-uniforme',
        notion: '5. Direction de F = qE',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Un **${isElectron ? 'électron ($q = -e < 0$)' : 'proton ($q = +e > 0$)'}** entre dans un champ électrique uniforme $\\overrightarrow{E}$. Quel est le sens de la force électrostatique $\\overrightarrow{F}_e = q\\overrightarrow{E}$ ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: ans,
        mentalTip: `$\\overrightarrow{E}$ pointe toujours de $+$ vers $-$. Pour $q < 0$ (électron), $\\overrightarrow{F}_e$ est de sens opposé à $\\overrightarrow{E}$ (attiré par $+$).`,
      };
    },
  },
  {
    id: 'pc-champ-energie-cinetique',
    subject: 'physique-chimie',
    chapterSlug: 'champ-uniforme',
    notion: '6. Énergie cinétique Ec = ½mv²',
    level: 'premiere',
    orderIndex: 6,
    tags: ['premiere'],
    generate: (rng) => {
      const m = pick(rng, [2, 4, 6, 10]);
      const v = pick(rng, [3, 4, 5, 10]);
      const Ec = (m * v * v) / 2;
      return {
        generatorId: 'pc-champ-energie-cinetique',
        subject: 'physique-chimie',
        chapterSlug: 'champ-uniforme',
        notion: '6. Calcul mental de Ec = ½mv² (1re)',
        level: 'premiere',
        inputKind: 'numeric',
        unit: 'J',
        prompt: `Calculer l'énergie cinétique $E_c$ (en $\\mathrm{J}$) d'un solide de masse $m = ${m}\\,\\mathrm{kg}$ animé d'une vitesse $v = ${v}\\,\\mathrm{m\\cdot s^{-1}}$.`,
        inputHint: 'Entier en joules',
        evalOptions: { mode: 'numeric', expectedNumeric: Ec, tolerance: 0 },
        answerDisplay: `$E_c = ${Ec}\\,\\mathrm{J}$`,
        mentalTip: `Divise $m$ par $2$ d'abord ($${m}/2 = ${m / 2}$), puis multiplie par $v^2 = ${v * v}$ : $${m / 2} \\times ${v * v} = ${Ec}\\,\\mathrm{J}$.`,
      };
    },
  },
  {
    id: 'pc-champ-conservation-em',
    subject: 'physique-chimie',
    chapterSlug: 'champ-uniforme',
    notion: '7. Vitesse par conservation d’Em : v = √(2gh)',
    level: 'terminale',
    orderIndex: 7,
    generate: (rng) => {
      const pairs: Array<[number, number]> = [
        [5, 10], // sqrt(2*10*5)=10
        [20, 20], // sqrt(400)=20
        [45, 30], // sqrt(900)=30
        [80, 40], // sqrt(1600)=40
      ];
      const [h, v] = pick(rng, pairs);
      return {
        generatorId: 'pc-champ-conservation-em',
        subject: 'physique-chimie',
        chapterSlug: 'champ-uniforme',
        notion: '7. Conservation de l’énergie mécanique',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'm/s',
        prompt: `Un solide est lâché sans vitesse initiale d'une hauteur $h = ${h}\\,\\mathrm{m}$ sans frottements ($g \\approx 10\\,\\mathrm{m\\cdot s^{-2}}$). Quelle est sa vitesse $v$ au sol ?`,
        inputHint: 'Entier en m/s',
        evalOptions: { mode: 'numeric', expectedNumeric: v, tolerance: 0 },
        answerDisplay: `$v = ${v}\\,\\mathrm{m\\cdot s^{-1}}$`,
        mentalTip: `$\\dfrac{1}{2}mv^2 = mgh \\implies v = \\sqrt{2gh} = \\sqrt{20 \\times ${h}} = \\sqrt{${20 * h}} = ${v}\\,\\mathrm{m\\cdot s^{-1}}$ (indépendant de $m$ !).`,
      };
    },
  },
  {
    id: 'pc-champ-axe-horizontal',
    subject: 'physique-chimie',
    chapterSlug: 'champ-uniforme',
    notion: '8. Mouvement horizontal x(t) d’un projectile',
    level: 'terminale',
    orderIndex: 8,
    generate: (rng) => {
      const v0x = pick(rng, [5, 8, 10, 12, 15]);
      const t = pick(rng, [2, 3, 4]);
      const x = v0x * t;
      return {
        generatorId: 'pc-champ-axe-horizontal',
        subject: 'physique-chimie',
        chapterSlug: 'champ-uniforme',
        notion: '8. Portée horizontale x(t) = v_0x · t',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'm',
        prompt: `Un projectile lancé depuis l'origine a une vitesse horizontale $v_{0x} = ${v0x}\\,\\mathrm{m\\cdot s^{-1}}$ (frottements négligés). Quelle distance horizontale $x$ a-t-il parcourue après $t = ${t}\\,\\mathrm{s}$ de vol ?`,
        inputHint: 'Entier en m',
        evalOptions: { mode: 'numeric', expectedNumeric: x, tolerance: 0 },
        answerDisplay: `$x = ${x}\\,\\mathrm{m}$`,
        mentalTip: `Sur l'axe horizontal, $a_x = 0$ donc le mouvement est uniforme : $x(t) = v_{0x} \\times t = ${v0x} \\times ${t} = ${x}\\,\\mathrm{m}$.`,
      };
    },
  },

  // =========================================================================
  // CH. 17 — SONS, INTENSITÉ SONORE ET EFFET DOPPLER (8 générateurs)
  // =========================================================================
  {
    id: 'pc-son-decibels-sources',
    subject: 'physique-chimie',
    chapterSlug: 'sons-doppler',
    notion: '1. Règle des décibels (+3 dB / +10 dB)',
    level: 'terminale',
    orderIndex: 1,
    generate: (rng) => {
      const L0 = pick(rng, [50, 60, 65, 70, 75, 80]);
      const mult = pick(rng, [
        { n: 2, add: 3, explain: 'Multiplier $I$ par $2$ ajoute $+3\\,\\mathrm{dB}$.' },
        { n: 4, add: 6, explain: '$4 = 2\\times 2 \\implies +3 + 3 = +6\\,\\mathrm{dB}$.' },
        { n: 10, add: 10, explain: 'Multiplier $I$ par $10$ ajoute $+10\\,\\mathrm{dB}$.' },
        { n: 20, add: 13, explain: '$20 = 10\\times 2 \\implies +10 + 3 = +13\\,\\mathrm{dB}$.' },
        { n: 100, add: 20, explain: '$100 = 10^2 \\implies +20\\,\\mathrm{dB}$.' },
      ]);
      const ans = L0 + mult.add;
      return {
        generatorId: 'pc-son-decibels-sources',
        subject: 'physique-chimie',
        chapterSlug: 'sons-doppler',
        notion: '1. Addition de niveaux sonores (dB)',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'dB',
        prompt: `Une source produit $L_1 = ${L0}\\,\\mathrm{dB}$. Quel niveau sonore $L$ produisent **$${mult.n}$ sources identiques** ensemble ?`,
        inputHint: 'Entier en dB',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 0 },
        answerDisplay: `$L = ${ans}\\,\\mathrm{dB}$`,
        mentalTip: `${mult.explain} Donc $L = ${L0} + ${mult.add} = ${ans}\\,\\mathrm{dB}$.`,
      };
    },
  },
  {
    id: 'pc-son-attenuation-geom',
    subject: 'physique-chimie',
    chapterSlug: 'sons-doppler',
    notion: '2. Atténuation géométrique (-6 dB)',
    level: 'terminale',
    orderIndex: 2,
    generate: (rng) => {
      const L0 = pick(rng, [70, 76, 80, 84, 90]);
      const factor = pick(rng, [
        { k: 2, sub: 6, explain: 'Doubler la distance divise $I$ par $4$, soit $-6\\,\\mathrm{dB}$.' },
        { k: 4, sub: 12, explain: 'Quadrupler la distance = doubler $2$ fois $\\implies -12\\,\\mathrm{dB}$.' },
        { k: 10, sub: 20, explain: 'Multiplier $d$ par $10$ divise $I$ par $100$, soit $-20\\,\\mathrm{dB}$.' },
      ]);
      const ans = L0 - factor.sub;
      return {
        generatorId: 'pc-son-attenuation-geom',
        subject: 'physique-chimie',
        chapterSlug: 'sons-doppler',
        notion: '2. Atténuation géométrique',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'dB',
        prompt: `À une distance $d$, on mesure $L = ${L0}\\,\\mathrm{dB}$. Par atténuation géométrique seule, quel niveau mesure-t-on à la distance **$${factor.k}\\,d$** ?`,
        inputHint: 'Entier en dB',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 0 },
        answerDisplay: `$L' = ${ans}\\,\\mathrm{dB}$`,
        mentalTip: `${factor.explain} Donc $L' = ${L0} - ${factor.sub} = ${ans}\\,\\mathrm{dB}$.`,
      };
    },
  },
  {
    id: 'pc-son-doppler-sens',
    subject: 'physique-chimie',
    chapterSlug: 'sons-doppler',
    notion: '3. Sens de l’effet Doppler',
    level: 'terminale',
    orderIndex: 3,
    generate: (rng) => {
      const fE = pick(rng, [400, 500, 800, 1000]);
      const approaching = rng.next() < 0.5;
      const ans = approaching
        ? `Plus aigu ($f_R > ${fE}\\,\\mathrm{Hz}$)`
        : `Plus grave ($f_R < ${fE}\\,\\mathrm{Hz}$)`;
      const mcq = buildShuffledMcq(rng, ans, [
        approaching
          ? `Plus grave ($f_R < ${fE}\\,\\mathrm{Hz}$)`
          : `Plus aigu ($f_R > ${fE}\\,\\mathrm{Hz}$)`,
        `Identique ($f_R = ${fE}\\,\\mathrm{Hz}$)`,
        `La célérité du son change, pas la fréquence`,
      ]);
      return {
        generatorId: 'pc-son-doppler-sens',
        subject: 'physique-chimie',
        chapterSlug: 'sons-doppler',
        notion: '3. Effet Doppler (approche vs éloignement)',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Une ambulance émet $f_E = ${fE}\\,\\mathrm{Hz}$ et **${approaching ? "s'approche" : "s'éloigne"}** d'un observateur immobile. Comment est perçu le son ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: ans,
        mentalTip: approaching
          ? `En **approche**, les fronts d'onde se compriment ($\\lambda_R < \\lambda_E$) $\\implies$ fréquence plus grande ($f_R > f_E$) : son plus **aigu**.`
          : `En **éloignement**, les fronts d'onde s'étirent ($\\lambda_R > \\lambda_E$) $\\implies$ fréquence plus petite ($f_R < f_E$) : son plus **grave**.`,
      };
    },
  },
  {
    id: 'pc-son-niveau-depuis-I',
    subject: 'physique-chimie',
    chapterSlug: 'sons-doppler',
    notion: '4. Niveau sonore L = 10 log(I / I₀)',
    level: 'terminale',
    orderIndex: 4,
    generate: (rng) => {
      const expI = randInt(rng, 2, 9); // I = 10^-expI W/m^2
      const L = (12 - expI) * 10;
      return {
        generatorId: 'pc-son-niveau-depuis-I',
        subject: 'physique-chimie',
        chapterSlug: 'sons-doppler',
        notion: '4. Calcul mental de L depuis I = 10⁻ᵏ',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'dB',
        prompt: `On mesure une intensité sonore $I = 10^{-${expI}}\\,\\mathrm{W\\cdot m^{-2}}$ (avec $I_0 = 10^{-12}\\,\\mathrm{W\\cdot m^{-2}}$). Calculer de tête le niveau sonore $L$ (en $\\mathrm{dB}$).`,
        inputHint: 'Entier en dB',
        evalOptions: { mode: 'numeric', expectedNumeric: L, tolerance: 0 },
        answerDisplay: `$L = ${L}\\,\\mathrm{dB}$`,
        mentalTip: `$\\dfrac{I}{I_0} = \\dfrac{10^{-${expI}}}{10^{-12}} = 10^{${12 - expI}}$, donc $L = 10 \\times ${12 - expI} = ${L}\\,\\mathrm{dB}$.`,
      };
    },
  },
  {
    id: 'pc-son-attenuation-absorption',
    subject: 'physique-chimie',
    chapterSlug: 'sons-doppler',
    notion: '5. Atténuation par absorption A = L₁ - L₂',
    level: 'terminale',
    orderIndex: 5,
    generate: (rng) => {
      const L1 = pick(rng, [85, 90, 95, 100]);
      const A = pick(rng, [18, 25, 30, 35]);
      const L2 = L1 - A;
      return {
        generatorId: 'pc-son-attenuation-absorption',
        subject: 'physique-chimie',
        chapterSlug: 'sons-doppler',
        notion: '5. Atténuation par une paroi / casque',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'dB',
        prompt: `Un son de niveau $L_1 = ${L1}\\,\\mathrm{dB}$ traverse une paroi d'atténuation $A = ${A}\\,\\mathrm{dB}$. Quel niveau sonore $L_2$ perçoit-on derrière la paroi ?`,
        inputHint: 'Entier en dB',
        evalOptions: { mode: 'numeric', expectedNumeric: L2, tolerance: 0 },
        answerDisplay: `$L_2 = ${L2}\\,\\mathrm{dB}$`,
        mentalTip: `Par définition $A = L_1 - L_2 \\implies L_2 = ${L1} - ${A} = ${L2}\\,\\mathrm{dB}$.`,
      };
    },
  },
  {
    id: 'pc-son-longueur-onde',
    subject: 'physique-chimie',
    chapterSlug: 'sons-doppler',
    notion: '6. Longueur d’onde λ = c / f',
    level: 'premiere',
    orderIndex: 6,
    tags: ['premiere'],
    generate: (rng) => {
      const pairs: Array<[number, number]> = [
        [170, 2],
        [340, 1],
        [680, 0.5],
        [85, 4],
        [34, 10],
      ];
      const [f, lambda] = pick(rng, pairs);
      return {
        generatorId: 'pc-son-longueur-onde',
        subject: 'physique-chimie',
        chapterSlug: 'sons-doppler',
        notion: '6. Relation λ = c / f (son dans l’air)',
        level: 'premiere',
        inputKind: 'numeric',
        unit: 'm',
        prompt: `Dans l'air ($c = 340\\,\\mathrm{m\\cdot s^{-1}}$), quelle est la longueur d'onde $\\lambda$ (en $\\mathrm{m}$) d'un son de fréquence $f = ${f}\\,\\mathrm{Hz}$ ?`,
        inputHint: 'Nombre en mètres',
        evalOptions: { mode: 'numeric', expectedNumeric: lambda, tolerance: 1e-3 },
        answerDisplay: `$\\lambda = ${formatDecFr(lambda)}\\,\\mathrm{m}$`,
        mentalTip: `$\\lambda = \\dfrac{c}{f} = \\dfrac{340}{${f}} = ${formatDecFr(lambda)}\\,\\mathrm{m}$.`,
      };
    },
  },
  {
    id: 'pc-son-intensite-puissance',
    subject: 'physique-chimie',
    chapterSlug: 'sons-doppler',
    notion: '7. Intensité sonore I = P / S',
    level: 'terminale',
    orderIndex: 7,
    generate: (rng) => {
      const S = pick(rng, [2, 4, 5, 10]);
      const I = pick(rng, [2, 3, 4, 5]); // mW/m²
      const P = S * I; // mW
      return {
        generatorId: 'pc-son-intensite-puissance',
        subject: 'physique-chimie',
        chapterSlug: 'sons-doppler',
        notion: '7. Intensité I = P / S',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'mW/m²',
        prompt: `Une onde sonore de puissance $P = ${P}\\,\\mathrm{mW}$ se répartit uniformément sur une surface $S = ${S}\\,\\mathrm{m^2}$. Calculer l'intensité sonore $I$ (en $\\mathrm{mW\\cdot m^{-2}}$).`,
        inputHint: 'Entier en mW/m²',
        evalOptions: { mode: 'numeric', expectedNumeric: I, tolerance: 0 },
        answerDisplay: `$I = ${I}\\,\\mathrm{mW\\cdot m^{-2}}$`,
        mentalTip: `$I = \\dfrac{P}{S} = \\dfrac{${P}}{${S}} = ${I}\\,\\mathrm{mW\\cdot m^{-2}}$.`,
      };
    },
  },
  {
    id: 'pc-son-redshift',
    subject: 'physique-chimie',
    chapterSlug: 'sons-doppler',
    notion: '8. Décalage Doppler en astronomie (redshift)',
    level: 'terminale',
    orderIndex: 8,
    generate: (rng) => {
      const isRedshift = rng.next() < 0.5;
      const ans = isRedshift
        ? 'Elle s’éloigne de la Terre (redshift)'
        : 'Elle s’approche de la Terre (blueshift)';
      const mcq = buildShuffledMcq(rng, ans, [
        isRedshift
          ? 'Elle s’approche de la Terre (blueshift)'
          : 'Elle s’éloigne de la Terre (redshift)',
        'Elle est immobile par rapport à la Terre',
        'Sa température est nulle',
      ]);
      return {
        generatorId: 'pc-son-redshift',
        subject: 'physique-chimie',
        chapterSlug: 'sons-doppler',
        notion: '8. Effet Doppler-Fizeau (étoiles)',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Les raies spectrales d'une galaxie sont décalées vers **${isRedshift ? 'le rouge ($\\lambda_{\\text{reçue}} > \\lambda_0$)' : 'le bleu ($\\lambda_{\\text{reçue}} < \\lambda_0$)'}**. Que peut-on en conclure ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: ans,
        mentalTip: `Rouge = grande longueur d'onde (fronts étirés) $\\implies$ **éloignement** ; Bleu = petite $\\lambda$ (fronts comprimés) $\\implies$ **approche**.`,
      };
    },
  },

  // =========================================================================
  // CH. 18 — DIFFRACTION ET INTERFÉRENCES (8 générateurs)
  // =========================================================================
  {
    id: 'pc-diff-largeur-tache',
    subject: 'physique-chimie',
    chapterSlug: 'diffraction-interferences',
    notion: '1. Largeur de la tache centrale L = 2λD/a',
    level: 'terminale',
    orderIndex: 1,
    generate: (rng) => {
      const L0 = pick(rng, [12, 16, 20, 24, 30]);
      const actions = [
        { change: 'on **divise par $2$** la largeur $a$ de la fente', ans: L0 * 2, tip: `$L = \\dfrac{2\\lambda D}{a}$ : diviser $a$ par $2$ **double** $L$ ($${L0 * 2}\\,\\mathrm{mm}$).` },
        { change: 'on **double** la distance fente-écran $D$', ans: L0 * 2, tip: `$L$ est proportionnelle à $D$ : doubler $D$ **double** $L$ ($${L0 * 2}\\,\\mathrm{mm}$).` },
        { change: 'on **double** la largeur $a$ de la fente', ans: L0 / 2, tip: `Doubler $a$ **divise $L$ par $2$** ($${L0 / 2}\\,\\mathrm{mm}$).` },
      ];
      const act = pick(rng, actions);
      return {
        generatorId: 'pc-diff-largeur-tache',
        subject: 'physique-chimie',
        chapterSlug: 'diffraction-interferences',
        notion: '1. Diffraction : dépendance en a et D',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'mm',
        prompt: `La tache centrale de diffraction a une largeur $L = ${L0}\\,\\mathrm{mm}$. Si ${act.change}, que vaut la nouvelle largeur $L'$ ?`,
        inputHint: 'Entier en mm',
        evalOptions: { mode: 'numeric', expectedNumeric: act.ans, tolerance: 0 },
        answerDisplay: `$L' = ${act.ans}\\,\\mathrm{mm}$`,
        mentalTip: act.tip,
      };
    },
  },
  {
    id: 'pc-diff-interferences-ordre',
    subject: 'physique-chimie',
    chapterSlug: 'diffraction-interferences',
    notion: '2. Interférences constructives vs destructives',
    level: 'terminale',
    orderIndex: 2,
    generate: (rng) => {
      const isConstructive = rng.next() < 0.5;
      const k = randInt(rng, 1, 5);
      const ratioStr = isConstructive ? `${k}` : `${k}{,}5`;
      const ans = isConstructive ? 'Constructives (frange brillante)' : 'Destructives (frange sombre)';
      const mcq = buildShuffledMcq(rng, ans, [
        isConstructive ? 'Destructives (frange sombre)' : 'Constructives (frange brillante)',
        'Incohérentes (pas de franges)',
        'Impossible à déterminer sans $D$',
      ]);
      return {
        generatorId: 'pc-diff-interferences-ordre',
        subject: 'physique-chimie',
        chapterSlug: 'diffraction-interferences',
        notion: '2. Différence de marche δ',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `En un point $M$, deux ondes cohérentes ont une différence de marche $\\delta = ${ratioStr}\\,\\lambda$. Les interférences en $M$ sont :`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: ans,
        mentalTip: isConstructive
          ? `$\\delta / \\lambda = ${k}$ est un **entier** $\\implies$ ondes en phase $\\implies$ **constructives**.`
          : `$\\delta / \\lambda = ${ratioStr}$ est un **demi-entier** $\\implies$ opposition de phase $\\implies$ **destructives**.`,
      };
    },
  },
  {
    id: 'pc-diff-ecart-angulaire',
    subject: 'physique-chimie',
    chapterSlug: 'diffraction-interferences',
    notion: '3. Écart angulaire θ = λ / a (en mrad)',
    level: 'terminale',
    orderIndex: 3,
    generate: (rng) => {
      const pairs: Array<{ lamNm: number; aUm: number; thetaMrad: number }> = [
        { lamNm: 600, aUm: 100, thetaMrad: 6 },
        { lamNm: 500, aUm: 100, thetaMrad: 5 },
        { lamNm: 600, aUm: 200, thetaMrad: 3 },
        { lamNm: 400, aUm: 50, thetaMrad: 8 },
        { lamNm: 600, aUm: 150, thetaMrad: 4 },
      ];
      const p = pick(rng, pairs);
      return {
        generatorId: 'pc-diff-ecart-angulaire',
        subject: 'physique-chimie',
        chapterSlug: 'diffraction-interferences',
        notion: '3. Calcul mental de θ = λ / a',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'mrad',
        prompt: `Un laser de longueur d'onde $\\lambda = ${p.lamNm}\\,\\mathrm{nm}$ éclaire une fente de largeur $a = ${p.aUm}\\,\\mu\\mathrm{m}$. Calculer l'écart angulaire $\\theta$ en **$\\mathrm{mrad}$** ($10^{-3}\\,\\mathrm{rad}$).`,
        inputHint: 'Entier en mrad',
        evalOptions: { mode: 'numeric', expectedNumeric: p.thetaMrad, tolerance: 0 },
        answerDisplay: `$\\theta = ${p.thetaMrad}\\,\\mathrm{mrad}$`,
        mentalTip: `Astuce d'unités : $\\dfrac{\\mathrm{nm}}{\\mu\\mathrm{m}} = \\dfrac{10^{-9}}{10^{-6}} = 10^{-3}\\,\\mathrm{rad} = \\mathbf{mrad}$ ! Il suffit donc de diviser $${p.lamNm} / ${p.aUm} = ${p.thetaMrad}\\,\\mathrm{mrad}$.`,
      };
    },
  },
  {
    id: 'pc-diff-interfrange-calc',
    subject: 'physique-chimie',
    chapterSlug: 'diffraction-interferences',
    notion: '4. Interfrange i = λD / b (en mm)',
    level: 'terminale',
    orderIndex: 4,
    generate: (rng) => {
      const pairs: Array<{ lamNm: number; D: number; bMm: number; iMm: number }> = [
        { lamNm: 600, D: 2, bMm: 0.4, iMm: 3 },
        { lamNm: 500, D: 2, bMm: 0.5, iMm: 2 },
        { lamNm: 600, D: 3, bMm: 0.9, iMm: 2 },
        { lamNm: 600, D: 1, bMm: 0.3, iMm: 2 },
        { lamNm: 500, D: 4, bMm: 0.5, iMm: 4 },
      ];
      const p = pick(rng, pairs);
      return {
        generatorId: 'pc-diff-interfrange-calc',
        subject: 'physique-chimie',
        chapterSlug: 'diffraction-interferences',
        notion: '4. Fentes d’Young : i = λD / b',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'mm',
        prompt: `Fentes d'Young : $\\lambda = ${p.lamNm}\\,\\mathrm{nm}$, $D = ${p.D}\\,\\mathrm{m}$ et $b = ${formatDecFr(p.bMm)}\\,\\mathrm{mm}$. Calculer de tête l'interfrange $i$ (en $\\mathrm{mm}$).`,
        inputHint: 'Entier en mm',
        evalOptions: { mode: 'numeric', expectedNumeric: p.iMm, tolerance: 0 },
        answerDisplay: `$i = ${p.iMm}\\,\\mathrm{mm}$`,
        mentalTip: `$i = \\dfrac{\\lambda D}{b} = \\dfrac{${p.lamNm}\\times 10^{-9} \\times ${p.D}}{${formatDecFr(p.bMm)}\\times 10^{-3}} = \\dfrac{${p.lamNm * p.D}\\times 10^{-6}}{${formatDecFr(p.bMm)}} = ${p.iMm}\\times 10^{-3}\\,\\mathrm{m} = ${p.iMm}\\,\\mathrm{mm}$.`,
      };
    },
  },
  {
    id: 'pc-diff-interfrange-prop',
    subject: 'physique-chimie',
    chapterSlug: 'diffraction-interferences',
    notion: '5. Variation de l’interfrange i',
    level: 'terminale',
    orderIndex: 5,
    generate: (rng) => {
      const i0 = pick(rng, [2, 3, 4, 6]);
      const actions = [
        { desc: 'on **double** l’écartement $b$ entre les deux fentes', ans: i0 / 2, tip: `$i = \\dfrac{\\lambda D}{b}$ : doubler $b$ **divise $i$ par $2$** ($${i0 / 2}\\,\\mathrm{mm}$).` },
        { desc: 'on **double** la distance fentes-écran $D$', ans: i0 * 2, tip: `$i$ est proportionnel à $D$ : doubler $D$ **double $i$** ($${i0 * 2}\\,\\mathrm{mm}$).` },
      ];
      const act = pick(rng, actions);
      return {
        generatorId: 'pc-diff-interfrange-prop',
        subject: 'physique-chimie',
        chapterSlug: 'diffraction-interferences',
        notion: '5. Proportionnalité de l’interfrange',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'mm',
        prompt: `On observe des franges d'interfrange $i = ${i0}\\,\\mathrm{mm}$. Si ${act.desc}, que vaut le nouvel interfrange $i'$ ?`,
        inputHint: 'Nombre en mm',
        evalOptions: { mode: 'numeric', expectedNumeric: act.ans, tolerance: 1e-3 },
        answerDisplay: `$i' = ${formatDecFr(act.ans)}\\,\\mathrm{mm}$`,
        mentalTip: act.tip,
      };
    },
  },
  {
    id: 'pc-diff-couleur-rouge-bleu',
    subject: 'physique-chimie',
    chapterSlug: 'diffraction-interferences',
    notion: '6. Comparaison rouge vs bleu en diffraction',
    level: 'terminale',
    orderIndex: 6,
    generate: (rng) => {
      const mcq = buildShuffledMcq(
        rng,
        'La tache centrale s’élargit car $\\lambda_{\\text{rouge}} > \\lambda_{\\text{bleu}}$',
        [
          'La tache centrale rétrécit car le rouge est moins énergétique',
          'La largeur ne change pas (elle ne dépend que de $a$)',
          'La figure de diffraction disparaît',
        ]
      );
      return {
        generatorId: 'pc-diff-couleur-rouge-bleu',
        subject: 'physique-chimie',
        chapterSlug: 'diffraction-interferences',
        notion: '6. Influence de λ (bleu → rouge)',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `On remplace un laser **bleu** ($450\\,\\mathrm{nm}$) par un laser **rouge** ($650\\,\\mathrm{nm}$) devant la même fente. Comment évolue la tache centrale de diffraction ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: 'Elle s’élargit ($\\lambda_{\\text{rouge}} > \\lambda_{\\text{bleu}}$)',
        mentalTip: `$L = \\dfrac{2\\lambda D}{a}$ est proportionnelle à $\\lambda$ : plus $\\lambda$ est grand (rouge), plus la diffraction est étalée !`,
      };
    },
  },
  {
    id: 'pc-diff-coherence',
    subject: 'physique-chimie',
    chapterSlug: 'diffraction-interferences',
    notion: '7. Conditions de cohérence (interférences)',
    level: 'terminale',
    orderIndex: 7,
    generate: (rng) => {
      const mcq = buildShuffledMcq(
        rng,
        'Même fréquence (ou $\\lambda$) et déphasage constant au cours du temps',
        [
          'Même amplitude uniquement',
          'Deux lampes de bureau indépendantes suffisent',
          'Longueurs d’onde différentes pour créer des couleurs',
        ]
      );
      return {
        generatorId: 'pc-diff-coherence',
        subject: 'physique-chimie',
        chapterSlug: 'diffraction-interferences',
        notion: '7. Sources cohérentes',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `À quelle condition deux sources lumineuses sont-elles **cohérentes** (permettant d'observer des interférences stables) ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: 'Même fréquence et déphasage constant',
        mentalTip: `Deux sources cohérentes ont **même fréquence** et un **déphasage constant** (en pratique, issues d'un même laser divisé par deux fentes).`,
      };
    },
  },
  {
    id: 'pc-diff-mesure-k-interfranges',
    subject: 'physique-chimie',
    chapterSlug: 'diffraction-interferences',
    notion: '8. Mesurer l’interfrange sur N franges',
    level: 'terminale',
    orderIndex: 8,
    generate: (rng) => {
      const N = pick(rng, [5, 10]);
      const iVal = pick(rng, [1.5, 2, 2.5, 3, 4]);
      const dist = Number((N * iVal).toFixed(1));
      return {
        generatorId: 'pc-diff-mesure-k-interfranges',
        subject: 'physique-chimie',
        chapterSlug: 'diffraction-interferences',
        notion: '8. Précision : mesurer N interfranges',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'mm',
        prompt: `Sur un écran, la distance entre la $1\\text{re}$ frange brillante et la $${N + 1}\\text{e}$ frange brillante vaut $${formatDecFr(dist)}\\,\\mathrm{mm}$ (soit $${N}$ interfranges). Combien vaut $1$ interfrange $i$ ?`,
        inputHint: 'Nombre en mm',
        evalOptions: { mode: 'numeric', expectedNumeric: iVal, tolerance: 1e-3 },
        answerDisplay: `$i = ${formatDecFr(iVal)}\\,\\mathrm{mm}$`,
        mentalTip: `Divise la distance totale par le nombre d'intervalles ($${N}$) : $i = \\dfrac{${formatDecFr(dist)}}{${N}} = ${formatDecFr(iVal)}\\,\\mathrm{mm}$.`,
      };
    },
  },
];
