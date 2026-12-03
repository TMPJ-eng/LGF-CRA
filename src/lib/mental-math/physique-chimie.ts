import {
  buildShuffledMcq,
  formatDecFr,
  pick,
  randInt,
  type MentalExerciseGenerator,
} from '@/lib/mental-math/types';

/**
 * CHIMIE (Ch. 1 Acides-Bases, Ch. 2 Méthodes physiques, Ch. 3 Méthodes chimiques)
 * 8 générateurs aléatoires 100 % de tête par chapitre (24 générateurs au total).
 */
export const PHYSIQUE_CHIMIE_MENTAL_GENERATORS: MentalExerciseGenerator[] = [
  // =========================================================================
  // CH. 1 — ACIDES ET BASES (8 générateurs)
  // =========================================================================
  {
    id: 'pc-ab-ph-from-h3o',
    subject: 'physique-chimie',
    chapterSlug: 'acides-bases',
    notion: '1. Calcul de pH depuis [H₃O⁺] = 10⁻ⁿ',
    level: 'terminale',
    orderIndex: 1,
    generate: (rng) => {
      const ph = randInt(rng, 2, 6);
      return {
        generatorId: 'pc-ab-ph-from-h3o',
        subject: 'physique-chimie',
        chapterSlug: 'acides-bases',
        notion: '1. Calcul de pH depuis [H₃O⁺]',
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
    notion: '2. Diagramme de prédominance (pH vs pKa)',
    level: 'terminale',
    orderIndex: 2,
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
        notion: '2. Espèce prédominante (pH vs pKa)',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Pour le couple $${c.acid} / ${c.base}$ de $\\mathrm{p}K_A = ${formatDecFr(c.pka)}$, quelle espèce prédomine à $\\mathrm{pH} = ${formatDecFr(ph)}$ ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: ans,
        mentalTip: `Si $\\mathrm{pH} < \\mathrm{p}K_A$ c'est l'**acide** ; si $\\mathrm{pH} > \\mathrm{p}K_A$ c'est la **base**.`,
      };
    },
  },
  {
    id: 'pc-ab-dilution',
    subject: 'physique-chimie',
    chapterSlug: 'acides-bases',
    notion: '3. Volume à prélever lors d’une dilution',
    level: 'premiere',
    orderIndex: 3,
    tags: ['premiere'],
    generate: (rng) => {
      const vFille = pick(rng, [50, 100, 200, 250, 500]);
      const factor = pick(rng, [5, 10, 20, 25]);
      const vMere = vFille / factor;
      return {
        generatorId: 'pc-ab-dilution',
        subject: 'physique-chimie',
        chapterSlug: 'acides-bases',
        notion: '3. Facteur de dilution (1re)',
        level: 'premiere',
        inputKind: 'numeric',
        unit: 'mL',
        prompt: `On veut préparer $V_{\\text{fille}} = ${vFille}\\,\\mathrm{mL}$ d'une solution diluée $${factor}$ fois. Quel volume $V_{\\text{mère}}$ (en $\\mathrm{mL}$) prélever ?`,
        inputHint: 'Valeur en mL',
        evalOptions: { mode: 'numeric', expectedNumeric: vMere, tolerance: 1e-3 },
        answerDisplay: `$V_{\\text{mère}} = ${vMere}\\,\\mathrm{mL}$`,
        mentalTip: `$V_{\\text{mère}} = \\dfrac{V_{\\text{fille}}}{F} = \\dfrac{${vFille}}{${factor}} = ${vMere}\\,\\mathrm{mL}$.`,
      };
    },
  },
  {
    id: 'pc-ab-dilution-ph-acide-fort',
    subject: 'physique-chimie',
    chapterSlug: 'acides-bases',
    notion: '4. Dilution par 10 d’un acide fort',
    level: 'terminale',
    orderIndex: 4,
    generate: (rng) => {
      const ph0 = randInt(rng, 1, 4);
      const pow = pick(rng, [1, 2]);
      const factor = Math.pow(10, pow);
      const ans = ph0 + pow;
      return {
        generatorId: 'pc-ab-dilution-ph-acide-fort',
        subject: 'physique-chimie',
        chapterSlug: 'acides-bases',
        notion: '4. Effet d’une dilution sur le pH',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Une solution d'acide fort a un $\\mathrm{pH} = ${ph0}$. On la dilue **$${factor}$ fois** avec de l'eau distillée. Quel est son nouveau $\\mathrm{pH}$ ?`,
        inputHint: 'Entier attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 0 },
        answerDisplay: `$\\mathrm{pH}' = ${ans}$`,
        mentalTip: `Diluer un acide fort par $10$ augmente son $\\mathrm{pH}$ de **$+1$ unité** (ici $\\div ${factor} \\implies +${pow}$, donc $${ph0} + ${pow} = ${ans}$).`,
      };
    },
  },
  {
    id: 'pc-ab-ke-ho',
    subject: 'physique-chimie',
    chapterSlug: 'acides-bases',
    notion: '5. Produit ionique de l’eau Ke = 10⁻¹⁴',
    level: 'terminale',
    orderIndex: 5,
    generate: (rng) => {
      const ph = randInt(rng, 2, 11);
      const expHO = 14 - ph;
      const ans = `$10^{-${expHO}}\\,\\mathrm{mol\\cdot L^{-1}}$`;
      const mcq = buildShuffledMcq(rng, ans, [
        `$10^{-${ph}}\\,\\mathrm{mol\\cdot L^{-1}}$`,
        `$10^{-${14 + ph}}\\,\\mathrm{mol\\cdot L^{-1}}$`,
        `$10^{-${Math.max(1, expHO - 2)}}\\,\\mathrm{mol\\cdot L^{-1}}$`,
      ]);
      return {
        generatorId: 'pc-ab-ke-ho',
        subject: 'physique-chimie',
        chapterSlug: 'acides-bases',
        notion: '5. Calcul de [HO⁻] via Ke',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `À $25\\,^\\circ\\mathrm{C}$ ($K_e = 10^{-14}$), une solution a un $\\mathrm{pH} = ${ph}$. Quelle est la concentration en ions hydroxyde $[\\mathrm{HO^-}]$ ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: ans,
        mentalTip: `$[\\mathrm{H_3O^+}]\\cdot[\\mathrm{HO^-}] = 10^{-14}$. Les exposants somment à $-14$ : $-${ph} + (-${expHO}) = -14 \\implies [\\mathrm{HO^-}] = 10^{-${expHO}}\\,\\mathrm{mol\\cdot L^{-1}}$.`,
      };
    },
  },
  {
    id: 'pc-ab-base-conjuguee',
    subject: 'physique-chimie',
    chapterSlug: 'acides-bases',
    notion: '6. Acide / Base conjuguée (Brønsted)',
    level: 'terminale',
    orderIndex: 6,
    generate: (rng) => {
      const items = [
        { q: 'Quelle est la **base conjuguée** de l’acide $\\mathrm{NH_4^+}$ ?', ans: '$\\mathrm{NH_3}$', dist: ['$\\mathrm{NH_2^-}$', '$\\mathrm{NH_5^{2+}}$', '$\\mathrm{H_3O^+}$'], tip: 'Un acide cède un proton $\\mathrm{H^+}$ : enlève $1$ H et baisse la charge de $1$ ($+1 \\to 0$) : $\\mathrm{NH_3}$.' },
        { q: 'Quel est l’**acide conjugué** de la base $\\mathrm{HCO_3^-}$ ?', ans: '$\\mathrm{H_2CO_3}$', dist: ['$\\mathrm{CO_3^{2-}}$', '$\\mathrm{H_3O^+}$', '$\\mathrm{HCO_2^-}$'], tip: 'Une base capte un proton $\\mathrm{H^+}$ : ajoute $1$ H et monte la charge de $1$ ($-1 \\to 0$) : $\\mathrm{H_2CO_3}$.' },
        { q: 'Quelle espèce est **amphotère** (à la fois acide et base) ?', ans: '$\\mathrm{H_2O}$ (couples $\\mathrm{H_3O^+/H_2O}$ et $\\mathrm{H_2O/HO^-}$)', dist: ['$\\mathrm{H_3O^+}$ uniquement', '$\\mathrm{Cl^-}$', '$\\mathrm{CH_4}$'], tip: 'L’eau $\\mathrm{H_2O}$ (et $\\mathrm{HCO_3^-}$) peut capter ou céder un proton $\\mathrm{H^+}$ : c’est un ampholyte.' },
      ];
      const item = pick(rng, items);
      const mcq = buildShuffledMcq(rng, item.ans, item.dist);
      return {
        generatorId: 'pc-ab-base-conjuguee',
        subject: 'physique-chimie',
        chapterSlug: 'acides-bases',
        notion: '6. Couples acide-base de Brønsted',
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
  {
    id: 'pc-ab-taux-avancement',
    subject: 'physique-chimie',
    chapterSlug: 'acides-bases',
    notion: '7. Taux d’avancement τ (acide fort vs faible)',
    level: 'terminale',
    orderIndex: 7,
    generate: (rng) => {
      const cExp = pick(rng, [2, 3]);
      const isStrong = rng.next() < 0.5;
      const ph = isStrong ? cExp : cExp + 1;
      const tau = isStrong ? 1 : 0.1;
      return {
        generatorId: 'pc-ab-taux-avancement',
        subject: 'physique-chimie',
        chapterSlug: 'acides-bases',
        notion: '7. Taux d’avancement final τ',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Une solution d'acide $\\mathrm{AH}$ de concentration $C = 10^{-${cExp}}\\,\\mathrm{mol\\cdot L^{-1}}$ a un $\\mathrm{pH} = ${ph}$. Calculer de tête son taux d'avancement final $\\tau = \\dfrac{[\\mathrm{H_3O^+}]_f}{C}$.`,
        inputHint: 'Décimal (ex. 1 ou 0,1)',
        evalOptions: { mode: 'numeric', expectedNumeric: tau, tolerance: 1e-3 },
        answerDisplay: `$\\tau = ${formatDecFr(tau)}$ (${isStrong ? 'acide fort' : 'acide faible'})`,
        mentalTip: `$[\\mathrm{H_3O^+}]_f = 10^{-${ph}}$ donc $\\tau = \\dfrac{10^{-${ph}}}{10^{-${cExp}}} = 10^{${cExp - ph}} = ${formatDecFr(tau)}$.`,
      };
    },
  },
  {
    id: 'pc-ab-ph-eq-pka',
    subject: 'physique-chimie',
    chapterSlug: 'acides-bases',
    notion: '8. Cas particulier [A⁻] = [AH] ⇒ pH = pKa',
    level: 'terminale',
    orderIndex: 8,
    generate: (rng) => {
      const pka = pick(rng, [3.8, 4.8, 6.4, 9.2]);
      return {
        generatorId: 'pc-ab-ph-eq-pka',
        subject: 'physique-chimie',
        chapterSlug: 'acides-bases',
        notion: '8. Demi-équivalence : pH = pKa',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Pour un couple acide-base de $\\mathrm{p}K_A = ${formatDecFr(pka)}$, on prépare une solution où $[\\mathrm{A^-}] = [\\mathrm{AH}]$. Que vaut son $\\mathrm{pH}$ ?`,
        inputHint: 'Décimal (ex. 4,8)',
        evalOptions: { mode: 'numeric', expectedNumeric: pka, tolerance: 1e-3 },
        answerDisplay: `$\\mathrm{pH} = ${formatDecFr(pka)}$`,
        mentalTip: `Relation d'Henderson : $\\mathrm{pH} = \\mathrm{p}K_A + \\log\\left(\\dfrac{[\\mathrm{A^-}]}{[\\mathrm{AH}]}\\right)$. Comme le rapport vaut $1$ et $\\log(1) = 0$, on a $\\mathrm{pH} = \\mathrm{p}K_A = ${formatDecFr(pka)}$.`,
      };
    },
  },

  // =========================================================================
  // CH. 2 — MÉTHODES PHYSIQUES D'ANALYSE (8 générateurs)
  // =========================================================================
  {
    id: 'pc-phys-beer-lambert',
    subject: 'physique-chimie',
    chapterSlug: 'methodes-physiques-analyse',
    notion: '1. Loi de Beer-Lambert A = k·C',
    level: 'terminale',
    orderIndex: 1,
    generate: (rng) => {
      const k = pick(rng, [20, 40, 50, 100, 200]);
      const cMmol = pick(rng, [2, 3, 4, 5, 6]);
      const absVal = Number(((k * cMmol) / 1000).toFixed(3));
      return {
        generatorId: 'pc-phys-beer-lambert',
        subject: 'physique-chimie',
        chapterSlug: 'methodes-physiques-analyse',
        notion: '1. Beer-Lambert A = k·C',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `La droite d'étalonnage donne $A = ${k}\\,C$ (avec $C$ en $\\mathrm{mol\\cdot L^{-1}}$). Calculer de tête l'absorbance $A$ pour $C = ${cMmol}\\,\\mathrm{mmol\\cdot L^{-1}}$.`,
        inputHint: 'Décimal sans unité',
        evalOptions: { mode: 'numeric', expectedNumeric: absVal, tolerance: 1e-4 },
        answerDisplay: `$A = ${formatDecFr(absVal)}$`,
        mentalTip: `$${cMmol}\\,\\mathrm{mmol\\cdot L^{-1}} = ${cMmol}\\times 10^{-3}\\,\\mathrm{mol\\cdot L^{-1}}$. Calcule $${k}\\times ${cMmol} = ${k * cMmol}$ puis décale de $3$ rangs : $${formatDecFr(absVal)}$.`,
      };
    },
  },
  {
    id: 'pc-phys-ir-band',
    subject: 'physique-chimie',
    chapterSlug: 'methodes-physiques-analyse',
    notion: '2. Spectroscopie infrarouge (IR)',
    level: 'terminale',
    orderIndex: 2,
    generate: (rng) => {
      const cases = [
        { desc: 'une bande **large et forte** entre $3200$ et $3600\\,\\mathrm{cm^{-1}}$', ans: 'Liaison $\\mathrm{O-H}$ liée (alcool)', dist: ['Liaison $\\mathrm{C=O}$ (carbonyle)', 'Liaison $\\mathrm{C-H}$ (alcane)', 'Liaison $\\mathrm{C=C}$ (alcène)'], tip: 'Bande large vers $3300\\,\\mathrm{cm^{-1}}$ = liaison $\\mathrm{O-H}$ liée.' },
        { desc: 'une bande **fine et très intense** vers $1700\\,\\mathrm{cm^{-1}}$', ans: 'Liaison $\\mathrm{C=O}$ (carbonyle)', dist: ['Liaison $\\mathrm{O-H}$ liée (alcool)', 'Liaison $\\mathrm{N-H}$ (amine)', 'Liaison $\\mathrm{C-C}$ simple'], tip: 'Pic fin et profond vers $1700\\,\\mathrm{cm^{-1}}$ = liaison $\\mathrm{C=O}$.' },
        { desc: 'une bande **très large** entre $2500$ et $3300\\,\\mathrm{cm^{-1}}$ + un pic à $1710\\,\\mathrm{cm^{-1}}$', ans: 'Acide carboxylique ($\\mathrm{-COOH}$)', dist: ['Alcool simple', 'Cétone', 'Ester'], tip: 'Le duo $\\mathrm{O-H}$ très large + $\\mathrm{C=O}$ vers $1710\\,\\mathrm{cm^{-1}}$ identifie $\\mathrm{-COOH}$.' },
      ];
      const item = pick(rng, cases);
      const mcq = buildShuffledMcq(rng, item.ans, item.dist);
      return {
        generatorId: 'pc-phys-ir-band',
        subject: 'physique-chimie',
        chapterSlug: 'methodes-physiques-analyse',
        notion: '2. Lecture rapide de spectre IR',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Un spectre IR présente ${item.desc}. Quel groupe ou quelle liaison identifie-t-on ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: item.ans,
        mentalTip: item.tip,
      };
    },
  },
  {
    id: 'pc-phys-couleur-complementaire',
    subject: 'physique-chimie',
    chapterSlug: 'methodes-physiques-analyse',
    notion: '3. Couleur absorbée vs couleur perçue',
    level: 'terminale',
    orderIndex: 3,
    generate: (rng) => {
      const pairs = [
        { absorbed: 'le rouge-orange (vers $620\\,\\mathrm{nm}$)', perceived: 'Bleu-cyan', dist: ['Rouge', 'Jaune', 'Vert'], tip: 'La couleur perçue est la couleur **complémentaire** (opposée sur le cercle chromatique) : opposé du rouge-orange = **bleu-cyan**.' },
        { absorbed: 'le bleu-violet (vers $450\\,\\mathrm{nm}$)', perceived: 'Jaune-orange', dist: ['Bleu', 'Violet', 'Cyan'], tip: 'Opposé du bleu-violet sur le cercle chromatique = **jaune-orange**.' },
        { absorbed: 'le vert (vers $530\\,\\mathrm{nm}$)', perceived: 'Magenta (rouge-violet)', dist: ['Vert', 'Cyan', 'Jaune'], tip: 'Opposé du vert sur le cercle chromatique = **magenta** (ex. permanganate de potassium).' },
      ];
      const item = pick(rng, pairs);
      const mcq = buildShuffledMcq(rng, item.perceived, item.dist);
      return {
        generatorId: 'pc-phys-couleur-complementaire',
        subject: 'physique-chimie',
        chapterSlug: 'methodes-physiques-analyse',
        notion: '3. Cercle chromatique (UV-visible)',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Une solution colorée absorbe principalement ${item.absorbed}. Quelle est sa couleur perçue ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: item.perceived,
        mentalTip: item.tip,
      };
    },
  },
  {
    id: 'pc-phys-beer-prop',
    subject: 'physique-chimie',
    chapterSlug: 'methodes-physiques-analyse',
    notion: '4. Proportionnalité Beer-Lambert (dilution)',
    level: 'terminale',
    orderIndex: 4,
    generate: (rng) => {
      const A0 = pick(rng, [0.4, 0.6, 0.8, 1.0, 1.2]);
      const factor = pick(rng, [2, 4, 5]);
      const ans = Number((A0 / factor).toFixed(3));
      return {
        generatorId: 'pc-phys-beer-prop',
        subject: 'physique-chimie',
        chapterSlug: 'methodes-physiques-analyse',
        notion: '4. Effet d’une dilution sur l’absorbance',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `Une solution a une absorbance $A_0 = ${formatDecFr(A0)}$. On la dilue **$${factor}$ fois** (même cuve, même $\\lambda$). Quelle est sa nouvelle absorbance $A_1$ ?`,
        inputHint: 'Décimal attendu',
        evalOptions: { mode: 'numeric', expectedNumeric: ans, tolerance: 1e-4 },
        answerDisplay: `$A_1 = ${formatDecFr(ans)}$`,
        mentalTip: `$A$ est proportionnelle à $C$ : diviser $C$ par $${factor}$ divise $A$ par $${factor}$ ($\\dfrac{${formatDecFr(A0)}}{${factor}} = ${formatDecFr(ans)}$).`,
      };
    },
  },
  {
    id: 'pc-phys-kohlrausch',
    subject: 'physique-chimie',
    chapterSlug: 'methodes-physiques-analyse',
    notion: '5. Loi de Kohlrausch (conductivité σ)',
    level: 'terminale',
    orderIndex: 5,
    generate: (rng) => {
      const l1 = pick(rng, [5, 7, 8]);
      const l2 = pick(rng, [5, 8, 12]);
      const c = pick(rng, [2, 4, 5, 10]); // mol/m^3
      const sigma = (l1 + l2) * c; // mS/m
      return {
        generatorId: 'pc-phys-kohlrausch',
        subject: 'physique-chimie',
        chapterSlug: 'methodes-physiques-analyse',
        notion: '5. Calcul de σ par Kohlrausch',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'mS/m',
        prompt: `Une solution de sel $\\mathrm{M^+ + X^-}$ de concentration $C = ${c}\\,\\mathrm{mol\\cdot m^{-3}}$ a des conductivités molaires ioniques $\\lambda_{\\mathrm{M^+}} = ${l1}$ et $\\lambda_{\\mathrm{X^-}} = ${l2}\\,\\mathrm{mS\\cdot m^2\\cdot mol^{-1}}$. Calculer $\\sigma$ (en $\\mathrm{mS\\cdot m^{-1}}$).`,
        inputHint: 'Entier en mS/m',
        evalOptions: { mode: 'numeric', expectedNumeric: sigma, tolerance: 0 },
        answerDisplay: `$\\sigma = ${sigma}\\,\\mathrm{mS\\cdot m^{-1}}$`,
        mentalTip: `Factorise par $C$ : $\\sigma = (\\lambda_1 + \\lambda_2)\\cdot C = (${l1} + ${l2}) \\times ${c} = ${l1 + l2} \\times ${c} = ${sigma}\\,\\mathrm{mS\\cdot m^{-1}}$.`,
      };
    },
  },
  {
    id: 'pc-phys-gaz-parfaits-vm',
    subject: 'physique-chimie',
    chapterSlug: 'methodes-physiques-analyse',
    notion: '6. Volume molaire des gaz n = V / V_m',
    level: 'terminale',
    orderIndex: 6,
    generate: (rng) => {
      const Vm = 24; // L/mol
      const n = pick(rng, [0.5, 2, 3, 0.25, 0.1]);
      const V = Number((n * Vm).toFixed(2));
      return {
        generatorId: 'pc-phys-gaz-parfaits-vm',
        subject: 'physique-chimie',
        chapterSlug: 'methodes-physiques-analyse',
        notion: '6. Quantité de matière d’un gaz',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'mol',
        prompt: `Dans des conditions où le volume molaire vaut $V_m = 24\\,\\mathrm{L\\cdot mol^{-1}}$, quelle quantité de matière $n$ (en $\\mathrm{mol}$) correspond à un volume de gaz $V = ${formatDecFr(V)}\\,\\mathrm{L}$ ?`,
        inputHint: 'Décimal ou fraction en mol',
        evalOptions: { mode: 'numeric', expectedNumeric: n, tolerance: 1e-4 },
        answerDisplay: `$n = ${formatDecFr(n)}\\,\\mathrm{mol}$`,
        mentalTip: `$n = \\dfrac{V}{V_m} = \\dfrac{${formatDecFr(V)}}{24} = ${formatDecFr(n)}\\,\\mathrm{mol}$.`,
      };
    },
  },
  {
    id: 'pc-phys-conductance',
    subject: 'physique-chimie',
    chapterSlug: 'methodes-physiques-analyse',
    notion: '7. Conductance G = I / U',
    level: 'terminale',
    orderIndex: 7,
    generate: (rng) => {
      const U = pick(rng, [2, 4, 5, 10]);
      const G = pick(rng, [2, 3, 4, 5, 8]); // mS
      const I = U * G; // mA
      return {
        generatorId: 'pc-phys-conductance',
        subject: 'physique-chimie',
        chapterSlug: 'methodes-physiques-analyse',
        notion: '7. Conductance G = I / U',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'mS',
        prompt: `Une cellule conductimétrique soumise à une tension $U = ${U}\\,\\mathrm{V}$ est traversée par un courant $I = ${I}\\,\\mathrm{mA}$. Calculer sa conductance $G$ en $\\mathrm{mS}$.`,
        inputHint: 'Entier en mS',
        evalOptions: { mode: 'numeric', expectedNumeric: G, tolerance: 0 },
        answerDisplay: `$G = ${G}\\,\\mathrm{mS}$`,
        mentalTip: `$G = \\dfrac{I}{U}$ : des $\\mathrm{mA}$ divisés par des $\\mathrm{V}$ donnent directement des $\\mathrm{mS}$ ! Donc $G = \\dfrac{${I}}{${U}} = ${G}\\,\\mathrm{mS}$.`,
      };
    },
  },
  {
    id: 'pc-phys-lambda-max',
    subject: 'physique-chimie',
    chapterSlug: 'methodes-physiques-analyse',
    notion: '8. Choix de λ pour un dosage spectrophotométrique',
    level: 'terminale',
    orderIndex: 8,
    generate: (rng) => {
      const mcq = buildShuffledMcq(
        rng,
        'À la longueur d’onde $\\lambda_{\\max}$ du maximum d’absorption pour maximiser la sensibilité',
        [
          'À la longueur d’onde où l’absorbance est nulle',
          'Toujours à $500\\,\\mathrm{nm}$ quelle que soit la solution',
          'En infrarouge ($3000\\,\\mathrm{cm^{-1}}$)',
        ]
      );
      return {
        generatorId: 'pc-phys-lambda-max',
        subject: 'physique-chimie',
        chapterSlug: 'methodes-physiques-analyse',
        notion: '8. Réglage du spectrophotomètre',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Pour un dosage par étalonnage spectrophotométrique, sur quelle longueur d'onde règle-t-on le spectrophotomètre ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: 'À $\\lambda_{\\max}$ (maximum d’absorption)',
        mentalTip: `Se placer au pic d’absorption $\\lambda_{\\max}$ maximise la pente $k$ de Beer-Lambert, donc la précision de la mesure.`,
      };
    },
  },

  // =========================================================================
  // CH. 3 — MÉTHODES CHIMIQUES D'ANALYSE : TITRAGES (8 générateurs)
  // =========================================================================
  {
    id: 'pc-chim-titrage-equiv',
    subject: 'physique-chimie',
    chapterSlug: 'methodes-chimiques-analyse',
    notion: '1. Équivalence stœchiométrie 1:1',
    level: 'terminale',
    orderIndex: 1,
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
        notion: '1. Titrage direct (1:1) : C_A V_A = C_B V_E',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'mol/L',
        prompt: `Titrage $1:1$ : on titre $V_A = ${vA}\\,\\mathrm{mL}$ d'acide par $C_B = ${formatDecFr(cB)}\\,\\mathrm{mol\\cdot L^{-1}}$. L'équivalence est à $V_E = ${formatDecFr(vE)}\\,\\mathrm{mL}$. Calculer $C_A$.`,
        inputHint: 'Décimal en mol/L',
        evalOptions: { mode: 'numeric', expectedNumeric: cA, tolerance: 1e-4 },
        answerDisplay: `$C_A = ${formatDecFr(cA)}\\,\\mathrm{mol\\cdot L^{-1}}$`,
        mentalTip: `Les $\\mathrm{mL}$ se simplifient : $C_A = ${formatDecFr(cB)} \\times \\dfrac{${formatDecFr(vE)}}{${vA}} = ${formatDecFr(cB)} \\times ${formatDecFr(factor)} = ${formatDecFr(cA)}\\,\\mathrm{mol\\cdot L^{-1}}$.`,
      };
    },
  },
  {
    id: 'pc-chim-indicateur',
    subject: 'physique-chimie',
    chapterSlug: 'methodes-chimiques-analyse',
    notion: '2. Choix de l’indicateur coloré',
    level: 'terminale',
    orderIndex: 2,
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
        notion: '2. Zone de virage et pH_E',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Un titrage pH-métrique a $\\mathrm{pH}_E = ${formatDecFr(c.phE)}$. Quel indicateur coloré convient ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: c.ans,
        mentalTip: `Il faut que $\\mathrm{pH}_E = ${formatDecFr(c.phE)}$ appartienne à la **zone de virage** de l’indicateur.`,
      };
    },
  },
  {
    id: 'pc-chim-titrage-1-2',
    subject: 'physique-chimie',
    chapterSlug: 'methodes-chimiques-analyse',
    notion: '3. Équivalence stœchiométrie 1:2 (diacide)',
    level: 'terminale',
    orderIndex: 3,
    generate: (rng) => {
      const vA = pick(rng, [10, 20]);
      const vE = pick(rng, [20, 40]);
      const cB = pick(rng, [0.1, 0.2]);
      // H2A + 2 HO- -> A2- + 2 H2O => n(H2A) = n(HO-)/2 => cA = cB*vE / (2*vA)
      const cA = Number(((cB * vE) / (2 * vA)).toFixed(4));
      return {
        generatorId: 'pc-chim-titrage-1-2',
        subject: 'physique-chimie',
        chapterSlug: 'methodes-chimiques-analyse',
        notion: '3. Stœchiométrie 1:2 à l’équivalence',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'mol/L',
        prompt: `Réaction support : $\\mathrm{H_2A + 2\\,HO^- \\to A^{2-} + 2\\,H_2O}$. On titre $V_A = ${vA}\\,\\mathrm{mL}$ de diacide par $C_B = ${formatDecFr(cB)}\\,\\mathrm{mol\\cdot L^{-1}}$ ; l'équivalence est à $V_E = ${vE}\\,\\mathrm{mL}$. Calculer $C_A$.`,
        inputHint: 'Décimal en mol/L',
        evalOptions: { mode: 'numeric', expectedNumeric: cA, tolerance: 1e-4 },
        answerDisplay: `$C_A = ${formatDecFr(cA)}\\,\\mathrm{mol\\cdot L^{-1}}$`,
        mentalTip: `À l'équivalence, $\\dfrac{n(\\mathrm{H_2A})}{1} = \\dfrac{n(\\mathrm{HO^-})}{2} \\implies C_A = \\dfrac{C_B V_E}{2 V_A} = \\dfrac{${formatDecFr(cB)} \\times ${vE}}{${2 * vA}} = ${formatDecFr(cA)}\\,\\mathrm{mol\\cdot L^{-1}}$.`,
      };
    },
  },
  {
    id: 'pc-chim-reaction-support',
    subject: 'physique-chimie',
    chapterSlug: 'methodes-chimiques-analyse',
    notion: '4. Critères d’une réaction de titrage',
    level: 'terminale',
    orderIndex: 4,
    generate: (rng) => {
      const mcq = buildShuffledMcq(rng, 'Rapide, totale et unique (spécifique)', [
        'Lente, équilibrée et endothermique',
        'Rapide, partielle et catalysée',
        'Totale, lente et exothermique',
      ]);
      return {
        generatorId: 'pc-chim-reaction-support',
        subject: 'physique-chimie',
        chapterSlug: 'methodes-chimiques-analyse',
        notion: '4. Qualités d’une réaction support',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Quelles sont les **3 qualités indispensables** d'une réaction support de titrage direct ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: 'Rapide, totale et unique',
        mentalTip: `Moyen mnémotechnique **R-T-U** : **R**apide, **T**otale, **U**nique (pas de réaction parasite).`,
      };
    },
  },
  {
    id: 'pc-chim-concentration-massique',
    subject: 'physique-chimie',
    chapterSlug: 'methodes-chimiques-analyse',
    notion: '5. Concentration massique Cm = C · M',
    level: 'premiere',
    orderIndex: 5,
    tags: ['premiere'],
    generate: (rng) => {
      const M = pick(rng, [40, 50, 60, 100, 180]);
      const C = pick(rng, [0.1, 0.2, 0.5, 0.05]);
      const Cm = Number((C * M).toFixed(2));
      return {
        generatorId: 'pc-chim-concentration-massique',
        subject: 'physique-chimie',
        chapterSlug: 'methodes-chimiques-analyse',
        notion: '5. Passer de C à Cm (1re)',
        level: 'premiere',
        inputKind: 'numeric',
        unit: 'g/L',
        prompt: `Une solution a une concentration molaire $C = ${formatDecFr(C)}\\,\\mathrm{mol\\cdot L^{-1}}$ pour une espèce de masse molaire $M = ${M}\\,\\mathrm{g\\cdot mol^{-1}}$. Calculer sa concentration massique $C_m$ (en $\\mathrm{g\\cdot L^{-1}}$).`,
        inputHint: 'Valeur en g/L',
        evalOptions: { mode: 'numeric', expectedNumeric: Cm, tolerance: 1e-3 },
        answerDisplay: `$C_m = ${formatDecFr(Cm)}\\,\\mathrm{g\\cdot L^{-1}}$`,
        mentalTip: `Analyse dimensionnelle : $(\\mathrm{mol\\cdot L^{-1}}) \\times (\\mathrm{g\\cdot mol^{-1}}) = \\mathrm{g\\cdot L^{-1}}$. Donc $C_m = C \\times M = ${formatDecFr(C)} \\times ${M} = ${formatDecFr(Cm)}\\,\\mathrm{g\\cdot L^{-1}}$.`,
      };
    },
  },
  {
    id: 'pc-chim-zscore',
    subject: 'physique-chimie',
    chapterSlug: 'methodes-chimiques-analyse',
    notion: '6. Validation par z-score (|x - xref| / u)',
    level: 'terminale',
    orderIndex: 6,
    generate: (rng) => {
      const xRef = 10.0;
      const u = 0.2;
      const z = pick(rng, [1, 1.5, 2.5, 3]);
      const xMes = Number((xRef + z * u).toFixed(2));
      const isValid = z <= 2;
      return {
        generatorId: 'pc-chim-zscore',
        subject: 'physique-chimie',
        chapterSlug: 'methodes-chimiques-analyse',
        notion: '6. Critère du z-score (z ≤ 2)',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `On mesure $x_{\\text{mes}} = ${formatDecFr(xMes)}$ avec une incertitude-type $u = ${formatDecFr(u)}$ pour une valeur de référence $x_{\\text{réf}} = ${formatDecFr(xRef)}$. La mesure est-elle compatible ($z \\le 2$) ?`,
        choices: ['Oui, compatible ($z \\le 2$)', 'Non, incompatible ($z > 2$)'],
        correctIndex: isValid ? 0 : 1,
        answerDisplay: isValid ? `Oui ($z = ${formatDecFr(z)} \\le 2$)` : `Non ($z = ${formatDecFr(z)} > 2$)`,
        mentalTip: `$z = \\dfrac{|${formatDecFr(xMes)} - ${formatDecFr(xRef)}|}{${formatDecFr(u)}} = \\dfrac{${formatDecFr(xMes - xRef)}}{${formatDecFr(u)}} = ${formatDecFr(z)}$. Compatible $\\iff z \\le 2$.`,
      };
    },
  },
  {
    id: 'pc-chim-conductimetrie-pente',
    subject: 'physique-chimie',
    chapterSlug: 'methodes-chimiques-analyse',
    notion: '7. Rupture de pente en conductimétrie',
    level: 'terminale',
    orderIndex: 7,
    generate: (rng) => {
      const mcq = buildShuffledMcq(
        rng,
        'À l’intersection des deux demi-droites (rupture de pente)',
        [
          'Au maximum absolu de la courbe $\\sigma(V)$',
          'Lorsque la conductivité s’annule ($\\sigma = 0$)',
          'Par la méthode des tangentes parallèles',
        ]
      );
      return {
        generatorId: 'pc-chim-conductimetrie-pente',
        subject: 'physique-chimie',
        chapterSlug: 'methodes-chimiques-analyse',
        notion: '7. Repérage de V_E par conductimétrie',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `Comment repère-t-on graphiquement le volume équivalent $V_E$ sur une courbe de titrage conductimétrique $\\sigma = f(V)$ ?`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: 'À l’intersection des deux demi-droites (rupture de pente)',
        mentalTip: `En conductimétrie, les ions consommés avant $V_E$ et ceux qui s’accumulent après $V_E$ n’ont pas la même $\\lambda$ $\\implies$ deux demi-droites sécantes en $V_E$.`,
      };
    },
  },
  {
    id: 'pc-chim-quantite-n-cv',
    subject: 'physique-chimie',
    chapterSlug: 'methodes-chimiques-analyse',
    notion: '8. Quantité de matière n = C · V (mL → mmol)',
    level: 'premiere',
    orderIndex: 8,
    tags: ['premiere'],
    generate: (rng) => {
      const C = pick(rng, [0.1, 0.2, 0.5, 0.05]);
      const Vml = pick(rng, [10, 20, 40, 50, 100]);
      const nMmol = Number((C * Vml).toFixed(2));
      return {
        generatorId: 'pc-chim-quantite-n-cv',
        subject: 'physique-chimie',
        chapterSlug: 'methodes-chimiques-analyse',
        notion: '8. Calcul mental n = C · V en mmol',
        level: 'premiere',
        inputKind: 'numeric',
        unit: 'mmol',
        prompt: `Calculer la quantité de matière $n$ (en **$\\mathrm{mmol}$**) contenue dans $V = ${Vml}\\,\\mathrm{mL}$ d'une solution de concentration $C = ${formatDecFr(C)}\\,\\mathrm{mol\\cdot L^{-1}}$.`,
        inputHint: 'Valeur en mmol',
        evalOptions: { mode: 'numeric', expectedNumeric: nMmol, tolerance: 1e-3 },
        answerDisplay: `$n = ${formatDecFr(nMmol)}\\,\\mathrm{mmol}$`,
        mentalTip: `Astuce rapide : $(\\mathrm{mol\\cdot L^{-1}}) \\times (\\mathrm{mL})$ donne directement des **$\\mathrm{mmol}$** ! Donc $n = ${formatDecFr(C)} \\times ${Vml} = ${formatDecFr(nMmol)}\\,\\mathrm{mmol}$.`,
      };
    },
  },
];
