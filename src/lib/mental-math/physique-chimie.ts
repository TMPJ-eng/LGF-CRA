import {
  buildShuffledMcq,
  formatDecFr,
  pick,
  randInt,
  type MentalExerciseGenerator,
} from '@/lib/mental-math/types';

export const PHYSIQUE_CHIMIE_MENTAL_GENERATORS: MentalExerciseGenerator[] = [
  // =========================================================================
  // CH. 1 — ACIDES ET BASES
  // =========================================================================
  {
    id: 'pc-ab-ph-from-h3o',
    subject: 'physique-chimie',
    chapterSlug: 'acides-bases',
    notion: 'Calcul de pH à partir de [H₃O⁺]',
    level: 'terminale',
    generate: (rng) => {
      const ph = randInt(rng, 2, 6);
      return {
        generatorId: 'pc-ab-ph-from-h3o',
        subject: 'physique-chimie',
        chapterSlug: 'acides-bases',
        notion: 'Relation pH = -log([H₃O⁺]/c°)',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Une solution aqueuse a une concentration $[\\mathrm{H_3O^+}] = 1{,}0 \\times 10^{-${ph}}\\,\\mathrm{mol\\cdot L^{-1}}$. Calculer de tête son $\\mathrm{pH}$.`,
        inputHint: 'Entier attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: ph, tolerance: 0 },
        answerDisplay: `$\\mathrm{pH} = ${ph}$`,
        mentalTip: `Pour $[\\mathrm{H_3O^+}] = 10^{-n}\\,\\mathrm{mol\\cdot L^{-1}}$, on a immédiatement $\\mathrm{pH} = -\\log(10^{-n}) = n = ${ph}$.`,
      };
    },
  },
  {
    id: 'pc-ab-predominance',
    subject: 'physique-chimie',
    chapterSlug: 'acides-bases',
    notion: 'Diagramme de prédominance (pH vs pKa)',
    level: 'terminale',
    generate: (rng) => {
      const couples = [
        { acid: '\\mathrm{CH_3COOH}', base: '\\mathrm{CH_3COO^-}', pka: 4.8 },
        { acid: '\\mathrm{NH_4^+}', base: '\\mathrm{NH_3}', pka: 9.2 },
        { acid: '\\mathrm{HCOOH}', base: '\\mathrm{HCOO^-}', pka: 3.8 },
        { acid: '\\mathrm{H_2CO_3}', base: '\\mathrm{HCO_3^-}', pka: 6.4 },
      ];
      const c = pick(rng, couples);
      const isBaseDom = rng.next() < 0.5;
      const ph = isBaseDom
        ? Number((c.pka + pick(rng, [1.2, 2.0, 2.5])).toFixed(1))
        : Number((c.pka - pick(rng, [1.2, 2.0, 2.5])).toFixed(1));
      const ans = isBaseDom ? `La base $${c.base}$` : `L'acide $${c.acid}$`;
      const mcq = buildShuffledMcq(rng, ans, [
        isBaseDom ? `L'acide $${c.acid}$` : `La base $${c.base}$`,
        'Aucune des deux (concentrations égales)',
        'Uniquement les ions $\\mathrm{H_3O^+}$',
      ]);
      return {
        generatorId: 'pc-ab-predominance',
        subject: 'physique-chimie',
        chapterSlug: 'acides-bases',
        notion: 'Espèce prédominante',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Pour le couple $${c.acid} / ${c.base}$ de $\\mathrm{p}K_A = ${formatDecFr(c.pka)}$, quelle espèce prédomine dans une solution de $\\mathrm{pH} = ${formatDecFr(ph)}$ ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: ans,
        mentalTip: `Compare $\\mathrm{pH} = ${formatDecFr(ph)}$ et $\\mathrm{p}K_A = ${formatDecFr(c.pka)}$ : si $\\mathrm{pH} < \\mathrm{p}K_A$ c'est l'**acide** (côté acide du pH) ; si $\\mathrm{pH} > \\mathrm{p}K_A$ c'est la **base**.`,
      };
    },
  },
  {
    id: 'pc-ab-dilution',
    subject: 'physique-chimie',
    chapterSlug: 'acides-bases',
    notion: 'Facteur de dilution (Première / Terminale)',
    level: 'premiere',
    tags: ['premiere'],
    generate: (rng) => {
      const vFille = pick(rng, [50, 100, 200, 250, 500]);
      const factor = pick(rng, [5, 10, 20, 25]);
      const vMere = vFille / factor;
      return {
        generatorId: 'pc-ab-dilution',
        subject: 'physique-chimie',
        chapterSlug: 'acides-bases',
        notion: 'Volume à prélever lors d’une dilution (1re)',
        level: 'premiere',
        inputKind: 'numeric',
        unit: 'mL',
        prompt: `On veut préparer $V_{\\text{fille}} = ${vFille}\\,\\mathrm{mL}$ d'une solution diluée $${factor}$ fois. Quel volume $V_{\\text{mère}}$ (en $\\mathrm{mL}$) faut-il prélever ?`,
        inputHint: 'Valeur en mL',
        evalOptions: { mode: 'numeric', expectedNumeric: vMere, tolerance: 1e-3 },
        answerDisplay: `$V_{\\text{mère}} = ${vMere}\\,\\mathrm{mL}$`,
        mentalTip: `Facteur de dilution $F = \\dfrac{V_{\\text{fille}}}{V_{\\text{mère}}} \\implies V_{\\text{mère}} = \\dfrac{${vFille}}{${factor}} = ${vMere}\\,\\mathrm{mL}$.`,
      };
    },
  },

  // =========================================================================
  // CH. 2 — MÉTHODES PHYSIQUES D'ANALYSE
  // =========================================================================
  {
    id: 'pc-phys-beer-lambert',
    subject: 'physique-chimie',
    chapterSlug: 'methodes-physiques-analyse',
    notion: 'Loi de Beer-Lambert (proportionnalité)',
    level: 'terminale',
    generate: (rng) => {
      const k = pick(rng, [20, 40, 50, 100, 200]);
      const cMmol = pick(rng, [2, 3, 4, 5, 6]); // mmol/L -> c = cMmol * 10^-3
      const absVal = Number(((k * cMmol) / 1000).toFixed(3));
      return {
        generatorId: 'pc-phys-beer-lambert',
        subject: 'physique-chimie',
        chapterSlug: 'methodes-physiques-analyse',
        notion: 'Beer-Lambert A = k·C',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `La droite d'étalonnage donne $A = ${k}\\,C$ (avec $C$ en $\\mathrm{mol\\cdot L^{-1}}$). Calculer de tête l'absorbance $A$ pour $C = ${cMmol}\\,\\mathrm{mmol\\cdot L^{-1}}$.`,
        inputHint: 'Nombre décimal sans unité',
        evalOptions: { mode: 'numeric', expectedNumeric: absVal, tolerance: 1e-4 },
        answerDisplay: `$A = ${formatDecFr(absVal)}$`,
        mentalTip: `Convertis d'abord $${cMmol}\\,\\mathrm{mmol\\cdot L^{-1}} = ${cMmol} \\times 10^{-3}\\,\\mathrm{mol\\cdot L^{-1}}$, puis calcule $${k} \\times ${cMmol} = ${k * cMmol}$ et décale la virgule de $3$ rangs : $${formatDecFr(absVal)}$.`,
      };
    },
  },
  {
    id: 'pc-phys-ir-band',
    subject: 'physique-chimie',
    chapterSlug: 'methodes-physiques-analyse',
    notion: 'Spectroscopie infrarouge (IR)',
    level: 'terminale',
    generate: (rng) => {
      const cases = [
        {
          desc: 'une bande **large et forte** entre $3200$ et $3600\\,\\mathrm{cm^{-1}}$',
          ans: 'Liaison $\\mathrm{O-H}$ liée (alcool)',
          dist: ['Liaison $\\mathrm{C=O}$ (carbonyle)', 'Liaison $\\mathrm{C-H}$ (alcane)', 'Liaison $\\mathrm{C=C}$ (alcène)'],
          tip: 'Une bande large autour de $3300\\,\\mathrm{cm^{-1}}$ est la signature classique des liaisons $\\mathrm{O-H}$ avec liaisons hydrogène.',
        },
        {
          desc: 'une bande **fine et très intense** vers $1700\\,\\mathrm{cm^{-1}}$',
          ans: 'Liaison $\\mathrm{C=O}$ (aldéhyde, cétone, acide ou ester)',
          dist: ['Liaison $\\mathrm{O-H}$ liée (alcool)', 'Liaison $\\mathrm{N-H}$ (amine)', 'Liaison $\\mathrm{C-C}$ simple'],
          tip: 'Un pic fin et profond vers $1700\\,\\mathrm{cm^{-1}}$ signe presque à coup sûr un groupe carbonyle $\\mathrm{C=O}$.',
        },
        {
          desc: 'une bande **très large** entre $2500$ et $3300\\,\\mathrm{cm^{-1}}$ associée à un pic à $1710\\,\\mathrm{cm^{-1}}$',
          ans: 'Acide carboxylique ($\\mathrm{-COOH}$)',
          dist: ['Alcool simple', 'Cétone', 'Ester'],
          tip: 'Le duo « $\\mathrm{O-H}$ très large descendant vers $2500\\,\\mathrm{cm^{-1}}$ + $\\mathrm{C=O}$ vers $1710\\,\\mathrm{cm^{-1}}$ » identifie un acide carboxylique.',
        },
      ];
      const item = pick(rng, cases);
      const mcq = buildShuffledMcq(rng, item.ans, item.dist);
      return {
        generatorId: 'pc-phys-ir-band',
        subject: 'physique-chimie',
        chapterSlug: 'methodes-physiques-analyse',
        notion: 'Lecture rapide de spectre IR',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Un spectre infrarouge présente ${item.desc}. Quel groupe ou quelle liaison identifie-t-on immédiatement ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: item.ans,
        mentalTip: item.tip,
      };
    },
  },

  // =========================================================================
  // CH. 3 — MÉTHODES CHIMIQUES D'ANALYSE (TITRAGES)
  // =========================================================================
  {
    id: 'pc-chim-titrage-equiv',
    subject: 'physique-chimie',
    chapterSlug: 'methodes-chimiques-analyse',
    notion: 'Relation à l’équivalence (1:1)',
    level: 'terminale',
    generate: (rng) => {
      const vA = pick(rng, [10, 20, 25]);
      const factor = pick(rng, [0.5, 0.6, 0.8, 1.2, 1.5, 2]);
      const vE = Number((vA * factor).toFixed(1));
      const cB = pick(rng, [0.1, 0.2, 0.05]);
      const cA = Number(((cB * vE) / vA).toFixed(4));
      return {
        generatorId: 'pc-chim-titrage-equiv',
        subject: 'physique-chimie',
        chapterSlug: 'methodes-chimiques-analyse',
        notion: 'Titrage direct : C_A V_A = C_B V_E',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'mol/L',
        prompt: `Lors d'un titrage de stœchiométrie $1:1$, on titre $V_A = ${vA}\\,\\mathrm{mL}$ d'acide par une base de concentration $C_B = ${formatDecFr(cB)}\\,\\mathrm{mol\\cdot L^{-1}}$. L'équivalence est atteinte à $V_E = ${formatDecFr(vE)}\\,\\mathrm{mL}$. Calculer $C_A$.`,
        inputHint: 'Valeur en mol/L (ex. 0,15)',
        evalOptions: { mode: 'numeric', expectedNumeric: cA, tolerance: 1e-4 },
        answerDisplay: `$C_A = ${formatDecFr(cA)}\\,\\mathrm{mol\\cdot L^{-1}}$`,
        mentalTip: `Inutile de convertir en litres (les $\\mathrm{mL}$ se simplifient) : $C_A = C_B \\times \\dfrac{V_E}{V_A} = ${formatDecFr(cB)} \\times \\dfrac{${formatDecFr(vE)}}{${vA}} = ${formatDecFr(cB)} \\times ${formatDecFr(factor)} = ${formatDecFr(cA)}\\,\\mathrm{mol\\cdot L^{-1}}$.`,
      };
    },
  },
  {
    id: 'pc-chim-indicateur',
    subject: 'physique-chimie',
    chapterSlug: 'methodes-chimiques-analyse',
    notion: 'Choix de l’indicateur coloré',
    level: 'terminale',
    generate: (rng) => {
      const cases = [
        { phE: 8.6, ans: 'Phénolphtaléine ($8{,}2 - 10{,}0$)', dist: ['Hélianthine ($3{,}1 - 4{,}4$)', 'Bleu de bromothymol ($6{,}0 - 7{,}6$)', 'Rouge de méthyle ($4{,}2 - 6{,}2$)'] },
        { phE: 7.0, ans: 'Bleu de bromothymol ($6{,}0 - 7{,}6$)', dist: ['Phénolphtaléine ($8{,}2 - 10{,}0$)', 'Hélianthine ($3{,}1 - 4{,}4$)', 'Bleu de thymol ($1{,}2 - 2{,}8$)'] },
        { phE: 3.9, ans: 'Hélianthine ($3{,}1 - 4{,}4$)', dist: ['Bleu de bromothymol ($6{,}0 - 7{,}6$)', 'Phénolphtaléine ($8{,}2 - 10{,}0$)', 'Rouge de crésol ($7{,}2 - 8{,}8$)'] },
      ];
      const c = pick(rng, cases);
      const mcq = buildShuffledMcq(rng, c.ans, c.dist);
      return {
        generatorId: 'pc-chim-indicateur',
        subject: 'physique-chimie',
        chapterSlug: 'methodes-chimiques-analyse',
        notion: 'Zone de virage et pH_E',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Un titrage pH-métrique possède un $\\mathrm{pH}$ à l'équivalence $\\mathrm{pH}_E = ${formatDecFr(c.phE)}$. Quel indicateur coloré convient ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: c.ans,
        mentalTip: `Un indicateur coloré convient si et seulement si $\\mathrm{pH}_E$ appartient à sa **zone de virage**. Vérifie simplement l'encadrement de $${formatDecFr(c.phE)}$ !`,
      };
    },
  },

  // =========================================================================
  // CH. 11 — MOUVEMENT ET 2E LOI DE NEWTON
  // =========================================================================
  {
    id: 'pc-newton-pfd',
    subject: 'physique-chimie',
    chapterSlug: 'newton',
    notion: '2e loi de Newton (a = F/m)',
    level: 'terminale',
    generate: (rng) => {
      const m = pick(rng, [2, 4, 5, 10, 20, 50]);
      const a = pick(rng, [2, 3, 4, 5, 6, 8]);
      const F = m * a;
      return {
        generatorId: 'pc-newton-pfd',
        subject: 'physique-chimie',
        chapterSlug: 'newton',
        notion: 'Deuxième loi de Newton',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'm/s²',
        prompt: `Un solide de masse $m = ${m}\\,\\mathrm{kg}$ est soumis à une résultante des forces de norme $\\Sigma F = ${F}\\,\\mathrm{N}$. Calculer de tête la norme de son accélération $a$.`,
        inputHint: 'Valeur en m/s²',
        evalOptions: { mode: 'numeric', expectedNumeric: a, tolerance: 0 },
        answerDisplay: `$a = ${a}\\,\\mathrm{m\\cdot s^{-2}}$`,
        mentalTip: `D'après la 2e loi de Newton $\\sum \\overrightarrow{F} = m\\overrightarrow{a}$, donc $a = \\dfrac{\\Sigma F}{m} = \\dfrac{${F}}{${m}} = ${a}\\,\\mathrm{m\\cdot s^{-2}}$.`,
      };
    },
  },
  {
    id: 'pc-newton-frenet',
    subject: 'physique-chimie',
    chapterSlug: 'newton',
    notion: 'Accélération normale de Frenet a_N = v²/R',
    level: 'terminale',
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
        notion: 'Repère de Frenet',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'm/s²',
        prompt: `Un mobile décrit un cercle de rayon $R = ${R}\\,\\mathrm{m}$ à vitesse constante $v = ${v}\\,\\mathrm{m\\cdot s^{-1}}$. Calculer la norme de son accélération normale $a_N$.`,
        inputHint: 'Valeur en m/s²',
        evalOptions: { mode: 'numeric', expectedNumeric: aN, tolerance: 0 },
        answerDisplay: `$a_N = ${aN}\\,\\mathrm{m\\cdot s^{-2}}$`,
        mentalTip: `Formule de Frenet : $a_N = \\dfrac{v^2}{R} = \\dfrac{${v}^2}{${R}} = \\dfrac{${v * v}}{${R}} = ${aN}\\,\\mathrm{m\\cdot s^{-2}}$.`,
      };
    },
  },
  {
    id: 'pc-newton-kepler-scale',
    subject: 'physique-chimie',
    chapterSlug: 'newton',
    notion: '3e loi de Kepler (proportionnalité T²/a³)',
    level: 'terminale',
    generate: (rng) => {
      const cases = [
        { kR: 4, kT: 8, tip: 'Si $R$ est multiplié par $4$, $R^3$ est multiplié par $4^3 = 64$, donc $T = \\sqrt{64} = 8$ fois plus grand !' },
        { kR: 9, kT: 27, tip: 'Si $R$ est multiplié par $9$, $R^3$ est multiplié par $9^3 = 729$, donc $T$ est multiplié par $9^{3/2} = (\\sqrt{9})^3 = 3^3 = 27$.' },
      ];
      const c = pick(rng, cases);
      return {
        generatorId: 'pc-newton-kepler-scale',
        subject: 'physique-chimie',
        chapterSlug: 'newton',
        notion: '3e loi de Kepler',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Deux satellites orbitent autour de la même planète. Le rayon orbital du satellite 2 est $${c.kR}$ fois plus grand que celui du satellite 1 ($R_2 = ${c.kR}\\,R_1$). Par quel facteur la période de révolution $T_2 / T_1$ est-elle multipliée ?`,
        inputHint: 'Entier attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: c.kT, tolerance: 0 },
        answerDisplay: `Facteur $${c.kT}$ ($T_2 = ${c.kT}\\,T_1$)`,
        mentalTip: c.tip,
      };
    },
  },

  // =========================================================================
  // CH. 12 — MOUVEMENT DANS UN CHAMP UNIFORME
  // =========================================================================
  {
    id: 'pc-champ-condensateur-E',
    subject: 'physique-chimie',
    chapterSlug: 'champ-uniforme',
    notion: 'Champ électrostatique E = U/d',
    level: 'terminale',
    generate: (rng) => {
      const dCm = pick(rng, [2, 4, 5, 10]); // cm
      const E = pick(rng, [500, 1000, 2000, 4000, 5000]); // V/m
      const U = Math.round((E * dCm) / 100);
      return {
        generatorId: 'pc-champ-condensateur-E',
        subject: 'physique-chimie',
        chapterSlug: 'champ-uniforme',
        notion: 'Condensateur plan : E = U / d',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'V/m',
        prompt: `Entre deux armatures planes distantes de $d = ${dCm}\\,\\mathrm{cm}$, on applique une tension $U = ${U}\\,\\mathrm{V}$. Calculer la norme du champ électrique $E$ (en $\\mathrm{V\\cdot m^{-1}}$).`,
        inputHint: 'Entier en V/m',
        evalOptions: { mode: 'numeric', expectedNumeric: E, tolerance: 0 },
        answerDisplay: `$E = ${E}\\,\\mathrm{V\\cdot m^{-1}}$`,
        mentalTip: `Convertis $d = ${dCm}\\,\\mathrm{cm} = ${dCm} \\times 10^{-2}\\,\\mathrm{m}$ : diviser par $10^{-2}$ revient à multiplier par $100$ ! Donc $E = \\dfrac{${U} \\times 100}{${dCm}} = ${E}\\,\\mathrm{V\\cdot m^{-1}}$.`,
      };
    },
  },
  {
    id: 'pc-champ-chute-libre',
    subject: 'physique-chimie',
    chapterSlug: 'champ-uniforme',
    notion: 'Chute libre sans vitesse initiale',
    level: 'terminale',
    generate: (rng) => {
      const t = pick(rng, [2, 3, 4, 5]);
      const h = 5 * t * t; // 1/2 * 10 * t^2
      return {
        generatorId: 'pc-champ-chute-libre',
        subject: 'physique-chimie',
        chapterSlug: 'champ-uniforme',
        notion: 'Équation horaire z(t) en chute libre',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'm',
        prompt: `Un objet est lâché sans vitesse initiale dans le champ de pesanteur uniforme ($g \\approx 10\\,\\mathrm{m\\cdot s^{-2}}$, frottements négligés). Quelle distance $h$ (en $\\mathrm{m}$) parcourt-il en $t = ${t}\\,\\mathrm{s}$ ?`,
        inputHint: 'Entier en mètres',
        evalOptions: { mode: 'numeric', expectedNumeric: h, tolerance: 0 },
        answerDisplay: `$h = ${h}\\,\\mathrm{m}$`,
        mentalTip: `Avec $g \\approx 10$, la formule $h = \\dfrac{1}{2}gt^2$ se retient de tête : $h = 5t^2 = 5 \\times ${t}^2 = 5 \\times ${t * t} = ${h}\\,\\mathrm{m}$.`,
      };
    },
  },

  // =========================================================================
  // CH. 17 — SONS, INTENSITÉ SONORE ET EFFET DOPPLER
  // =========================================================================
  {
    id: 'pc-son-decibels-sources',
    subject: 'physique-chimie',
    chapterSlug: 'sons-doppler',
    notion: 'Règle des décibels (+3 dB / +10 dB)',
    level: 'terminale',
    generate: (rng) => {
      const L0 = pick(rng, [50, 60, 65, 70, 75, 80]);
      const mult = pick(rng, [
        { n: 2, add: 3, explain: 'Multiplier $I$ par $2$ ajoute toujours $+3\\,\\mathrm{dB}$.' },
        { n: 4, add: 6, explain: '$4 = 2 \\times 2$, donc on ajoute $+3 + 3 = +6\\,\\mathrm{dB}$.' },
        { n: 10, add: 10, explain: 'Multiplier $I$ par $10$ ajoute toujours $+10\\,\\mathrm{dB}$.' },
        { n: 20, add: 13, explain: '$20 = 10 \\times 2$, donc on ajoute $+10 + 3 = +13\\,\\mathrm{dB}$.' },
        { n: 100, add: 20, explain: '$100 = 10^2$, donc on ajoute $+20\\,\\mathrm{dB}$.' },
      ]);
      const ans = L0 + mult.add;
      return {
        generatorId: 'pc-son-decibels-sources',
        subject: 'physique-chimie',
        chapterSlug: 'sons-doppler',
        notion: 'Addition de niveaux sonores (dB)',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'dB',
        prompt: `Une source sonore produit un niveau d'intensité $L_1 = ${L0}\\,\\mathrm{dB}$. Quel niveau sonore $L$ (en $\\mathrm{dB}$) produisent $${mult.n}$ sources identiques fonctionnant ensemble ?`,
        inputHint: 'Entier en dB',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 0 },
        answerDisplay: `$L = ${ans}\\,\\mathrm{dB}$`,
        mentalTip: `${mult.explain} Ainsi $L = ${L0} + ${mult.add} = ${ans}\\,\\mathrm{dB}$ (on n'additionne jamais les $\\mathrm{dB}$, on additionne les intensités $I$ !).`,
      };
    },
  },
  {
    id: 'pc-son-attenuation-geom',
    subject: 'physique-chimie',
    chapterSlug: 'sons-doppler',
    notion: 'Atténuation géométrique (-6 dB)',
    level: 'terminale',
    generate: (rng) => {
      const L0 = pick(rng, [70, 76, 80, 84, 90]);
      const factor = pick(rng, [
        { k: 2, sub: 6, explain: 'Doubler la distance divise $I$ par $2^2 = 4$, soit $-6\\,\\mathrm{dB}$.' },
        { k: 4, sub: 12, explain: 'Quadrupler la distance = doubler $2$ fois $\\implies -6 - 6 = -12\\,\\mathrm{dB}$.' },
        { k: 10, sub: 20, explain: 'Multiplier $d$ par $10$ divise $I$ par $10^2 = 100$, soit $-20\\,\\mathrm{dB}$.' },
      ]);
      const ans = L0 - factor.sub;
      return {
        generatorId: 'pc-son-attenuation-geom',
        subject: 'physique-chimie',
        chapterSlug: 'sons-doppler',
        notion: 'Atténuation géométrique',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'dB',
        prompt: `À une distance $d$ d'une source ponctuelle, on mesure $L = ${L0}\\,\\mathrm{dB}$. En supposant uniquement une atténuation géométrique, quel niveau sonore mesure-t-on à la distance $${factor.k}\\,d$ ?`,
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
    notion: 'Sens de l’effet Doppler',
    level: 'terminale',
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
        notion: 'Effet Doppler (approche vs éloignement)',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Une ambulance émet un son de fréquence $f_E = ${fE}\\,\\mathrm{Hz}$ et **${approaching ? "s'approche" : "s'éloigne"}** d'un observateur immobile. Comment est perçu le son ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: ans,
        mentalTip: approaching
          ? `En **approche**, les fronts d'onde sont comprimés ($\\lambda_R < \\lambda_E$), donc la fréquence augmente ($f_R > f_E$) : son plus **aigu**.`
          : `En **éloignement**, les fronts d'onde s'étirent ($\\lambda_R > \\lambda_E$), donc la fréquence diminue ($f_R < f_E$) : son plus **grave**.`,
      };
    },
  },

  // =========================================================================
  // CH. 18 — DIFFRACTION ET INTERFÉRENCES
  // =========================================================================
  {
    id: 'pc-diff-largeur-tache',
    subject: 'physique-chimie',
    chapterSlug: 'diffraction-interferences',
    notion: 'Largeur de la tache centrale L = 2λD/a',
    level: 'terminale',
    generate: (rng) => {
      const L0 = pick(rng, [12, 16, 20, 24, 30]);
      const actions = [
        {
          change: 'on **divise par $2$** la largeur $a$ de la fente',
          ans: L0 * 2,
          tip: `$L = \\dfrac{2\\lambda D}{a}$ est inversement proportionnelle à $a$ : diviser $a$ par $2$ **double** $L$ ($2 \\times ${L0} = ${L0 * 2}\\,\\mathrm{mm}$).`,
        },
        {
          change: 'on **double** la distance fente-écran $D$',
          ans: L0 * 2,
          tip: `$L = \\dfrac{2\\lambda D}{a}$ est proportionnelle à $D$ : doubler $D$ **double** $L$ ($2 \\times ${L0} = ${L0 * 2}\\,\\mathrm{mm}$).`,
        },
        {
          change: 'on **double** la largeur $a$ de la fente',
          ans: L0 / 2,
          tip: `Plus la fente est large, moins ça diffracte : doubler $a$ **divise $L$ par $2$** ($${L0}/2 = ${L0 / 2}\\,\\mathrm{mm}$).`,
        },
      ];
      const act = pick(rng, actions);
      return {
        generatorId: 'pc-diff-largeur-tache',
        subject: 'physique-chimie',
        chapterSlug: 'diffraction-interferences',
        notion: 'Diffraction : dépendance en a et D',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'mm',
        prompt: `La tache centrale de diffraction a une largeur $L = ${L0}\\,\\mathrm{mm}$. Si ${act.change} (tout le reste étant inchangé), que vaut la nouvelle largeur $L'$ (en $\\mathrm{mm}$) ?`,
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
    notion: 'Interférences constructives vs destructives',
    level: 'terminale',
    generate: (rng) => {
      const isConstructive = rng.next() < 0.5;
      const k = randInt(rng, 1, 5);
      const ratioStr = isConstructive ? `${k}` : `${k}{,}5`;
      const ans = isConstructive ? 'Constructives (frange brillante)' : 'Destructives (frange sombre)';
      const mcq = buildShuffledMcq(rng, ans, [
        isConstructive ? 'Destructives (frange sombre)' : 'Constructives (frange brillante)',
        'Incohérentes (pas de franges)',
        'Impossible à déterminer sans connaître $D$',
      ]);
      return {
        generatorId: 'pc-diff-interferences-ordre',
        subject: 'physique-chimie',
        chapterSlug: 'diffraction-interferences',
        notion: 'Différence de marche δ',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `En un point $M$ d'un écran, deux ondes lumineuses cohérentes présentent une différence de marche $\\delta = ${ratioStr}\\,\\lambda$. Les interférences en $M$ sont :`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: ans,
        mentalTip: isConstructive
          ? `Le rapport $\\delta / \\lambda = ${k}$ est un **entier** : les ondes arrivent en phase $\\implies$ interférences **constructives**.`
          : `Le rapport $\\delta / \\lambda = ${ratioStr}$ est un **demi-entier** ($k + 0{,}5$) : les ondes arrivent en opposition de phase $\\implies$ interférences **destructives**.`,
      };
    },
  },
];
