import {
  buildShuffledMcq,
  pick,
  type MentalExerciseGenerator,
} from '@/lib/mental-math/types';

export const HUMANITIES_MENTAL_GENERATORS: MentalExerciseGenerator[] = [
  // =========================================================================
  // PHILOSOPHIE — CH. 0 : MÉTHODE
  // =========================================================================
  {
    id: 'philo-methode-subject-type',
    subject: 'philosophie',
    chapterSlug: 'methode',
    notion: 'Analyser la formulation d’un sujet',
    level: 'terminale',
    generate: (rng) => {
      const items = [
        {
          q: 'Un sujet commençant par **« Peut-on… ? »** invite d’abord à distinguer :',
          ans: 'La possibilité technique/matérielle et la légitimité morale (en fait / en droit)',
          dist: [
            'L’introduction et la conclusion uniquement',
            'Uniquement des exemples historiques',
            'La cause efficiente et la cause finale',
          ],
          tip: 'Réflexe « Peut-on ? » : demande-toi toujours **1) Est-ce possible ? (capacité)** et **2) Est-ce permis / légitime ? (droit/morale)**.',
        },
        {
          q: 'Dans une **explication de texte**, le but principal de l’introduction est de dégager :',
          ans: 'Le thème, la thèse de l’auteur, le problème et le mouvement du texte',
          dist: [
            'La biographie complète de l’auteur',
            'Une réfutation personnelle dès la 3e ligne',
            'Un plan en « Oui / Non / Peut-être »',
          ],
          tip: 'Moyen mnémotechnique d’intro d’explication : **T-T-P-M** (Thème, Thèse, Problème, Mouvement du texte).',
        },
      ];
      const item = pick(rng, items);
      const mcq = buildShuffledMcq(rng, item.ans, item.dist);
      return {
        generatorId: 'philo-methode-subject-type',
        subject: 'philosophie',
        chapterSlug: 'methode',
        notion: 'Méthodologie Bac Philo',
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
    id: 'philo-methode-plan',
    subject: 'philosophie',
    chapterSlug: 'methode',
    notion: 'Structure d’un plan progressif',
    level: 'terminale',
    generate: (rng) => {
      const items = [
        {
          q: 'Quelle erreur détruit le plus souvent une dissertation de philosophie ?',
          ans: 'Le plan catalogue « Oui / Non » qui se contredit sans approfondir le problème',
          dist: [
            'Définir les termes du sujet dans l’introduction',
            'Mobiliser un repère conceptuel',
            'Formuler une transition entre deux parties',
          ],
          tip: 'En philo, chaque partie doit **dépasser les limites** de la précédente (plan progressif), pas dire tout et son contraire.',
        },
        {
          q: 'À quoi sert un **exemple** en dissertation ?',
          ans: 'À illustrer et éclairer un argument conceptuel déjà formulé',
          dist: [
            'À remplacer totalement l’argumentation',
            'À prouver définitivement une thèse universelle',
            'À remplir la conclusion',
          ],
          tip: 'Règle d’or : **un exemple n’est jamais une preuve**, il vient toujours *après* l’idée pour la rendre concrète.',
        },
      ];
      const item = pick(rng, items);
      const mcq = buildShuffledMcq(rng, item.ans, item.dist);
      return {
        generatorId: 'philo-methode-plan',
        subject: 'philosophie',
        chapterSlug: 'methode',
        notion: 'Dissertation philosophique',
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
  // PHILOSOPHIE — CH. 1 : CONSCIENCE ET LIBERTÉ
  // =========================================================================
  {
    id: 'philo-conscience-auteur',
    subject: 'philosophie',
    chapterSlug: 'conscience-liberte',
    notion: 'Associer auteur et thèse',
    level: 'terminale',
    generate: (rng) => {
      const items = [
        {
          thesis: 'Le libre arbitre est une **illusion** : les hommes sont conscients de leurs désirs mais ignorent les causes qui les déterminent (image de la pierre qui roule).',
          ans: 'Spinoza',
          dist: ['Descartes', 'Kant', 'Bergson'],
          tip: 'Spinoza = déterminisme strict + « ignorance des causes » (lettre à Schuller / *Éthique*).',
        },
        {
          thesis: 'La conscience est **synonyme de choix** : elle s’intensifie face à une hésitation et s’endort dans l’habitude automatique.',
          ans: 'Bergson',
          dist: ['Spinoza', 'Freud', 'Marx'],
          tip: 'Bergson (*L’Énergie spirituelle*) : conscience = choix ; automatisme = baisse de conscience.',
        },
        {
          thesis: '« Le moi n’est pas maître dans sa propre maison » : l’inconscient psychique limite la transparence de la conscience.',
          ans: 'Freud',
          dist: ['Descartes', 'Kant', 'Épicure'],
          tip: 'Freud est l’un des 3 « maîtres du soupçon » (avec Marx et Nietzsche).',
        },
        {
          thesis: 'La liberté est un **postulat de la raison pratique** : « Tu dois, donc tu peux ».',
          ans: 'Kant',
          dist: ['Spinoza', 'Schopenhauer', 'Hobbes'],
          tip: 'Kant (*Critique de la raison pratique*, 1788) : sans liberté, le devoir moral n’aurait aucun sens.',
        },
      ];
      const item = pick(rng, items);
      const mcq = buildShuffledMcq(rng, item.ans, item.dist);
      return {
        generatorId: 'philo-conscience-auteur',
        subject: 'philosophie',
        chapterSlug: 'conscience-liberte',
        notion: 'Auteurs clés (Conscience & Liberté)',
        level: 'terminale',
        inputKind: 'mcq',
        prompt: `À quel philosophe rattache-t-on immédiatement cette thèse ? « ${item.thesis} »`,
        choices: mcq.choices,
        correctIndex: mcq.correctIndex,
        answerDisplay: item.ans,
        mentalTip: item.tip,
      };
    },
  },
  {
    id: 'philo-conscience-distinction',
    subject: 'philosophie',
    chapterSlug: 'conscience-liberte',
    notion: 'Distinctions conceptuelles rapides',
    level: 'terminale',
    generate: (rng) => {
      const items = [
        {
          q: 'Quelle différence distingue **conscience spontanée** et **conscience réfléchie** ?',
          ans: 'La conscience spontanée accompagne nos actes ; la conscience réfléchie fait retour sur soi pour s’examiner',
          dist: [
            'La conscience spontanée est propre aux adultes ; la réfléchie aux animaux',
            'Elles sont strictement synonymes',
            'La conscience réfléchie désigne l’inconscient freudien',
          ],
          tip: 'Spontanée = sentir/vivre sur le moment ; Réfléchie = se regarder penser (comme dans un miroir).',
        },
        {
          q: 'Chez Descartes, le **libre arbitre** repose sur :',
          ans: 'La puissance infinie de la volonté d’affirmer, de nier ou de suspendre son jugement',
          dist: [
            'L’obéissance aveugle aux passions',
            'L’absence totale de conscience',
            'Le seul hasard biologique',
          ],
          tip: 'Chez Descartes, l’entendement est fini mais la volonté (libre arbitre) est infinie.',
        },
      ];
      const item = pick(rng, items);
      const mcq = buildShuffledMcq(rng, item.ans, item.dist);
      return {
        generatorId: 'philo-conscience-distinction',
        subject: 'philosophie',
        chapterSlug: 'conscience-liberte',
        notion: 'Repères Conscience / Liberté',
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
  // PHILOSOPHIE — CH. 2 : BONHEUR
  // =========================================================================
  {
    id: 'philo-bonheur-auteur',
    subject: 'philosophie',
    chapterSlug: 'bonheur',
    notion: 'Thèses clés sur le bonheur',
    level: 'terminale',
    generate: (rng) => {
      const items = [
        {
          q: 'Pour **Kant**, le bonheur est un « idéal de l’imagination et non de la raison » parce que :',
          ans: 'Personne ne peut définir avec certitude et de manière universelle ce qui le rendra définitivement heureux',
          dist: [
            'Le bonheur est strictement interdit par la morale',
            'Le bonheur se calcule mathématiquement avec certitude',
            'Seul le plaisir immédiat compte',
          ],
          tip: 'Kant : impossible d’avoir une recette universelle du bonheur (contrairement au devoir moral, rationnel).',
        },
        {
          q: 'Pour **Schopenhauer**, la vie oscille « comme un pendule » entre :',
          ans: 'La souffrance (le manque lié au désir) et l’ennui (une fois le désir satisfait)',
          dist: [
            'Le devoir et la vertu',
            'La liberté et la loi',
            'La science et l’opinion',
          ],
          tip: 'Schopenhauer = pessimisme métaphysique : le désir est manque $\\to$ souffrance ; satisfait $\\to$ ennui.',
        },
        {
          q: 'Pour **Épicure**, la sagesse qui mène au bonheur (ataraxie) consiste à :',
          ans: 'Trier ses désirs pour privilégier les désirs naturels et nécessaires',
          dist: [
            'Satisfaire absolument tous ses désirs sans limite',
            'Refuser tout plaisir corporel',
            'Rechercher la gloire et la richesse avant tout',
          ],
          tip: 'Ne pas confondre épicurisme (sobriété, tri des désirs, absence de trouble) et excès !',
        },
      ];
      const item = pick(rng, items);
      const mcq = buildShuffledMcq(rng, item.ans, item.dist);
      return {
        generatorId: 'philo-bonheur-auteur',
        subject: 'philosophie',
        chapterSlug: 'bonheur',
        notion: 'Auteurs clés (Bonheur)',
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
    id: 'philo-bonheur-plaisir',
    subject: 'philosophie',
    chapterSlug: 'bonheur',
    notion: 'Plaisir vs Bonheur',
    level: 'terminale',
    generate: (rng) => {
      const items = [
        {
          q: 'Quelle différence conceptuelle oppose **plaisir** et **bonheur** ?',
          ans: 'Le plaisir est ponctuel et partiel ; le bonheur est un état durable de satisfaction globale',
          dist: [
            'Le bonheur est toujours corporel et le plaisir intellectuel',
            'Le plaisir dure toute la vie et le bonheur quelques secondes',
            'Il n’existe aucune différence philosophique',
          ],
          tip: 'Plaisir = instantané / fugace ; Bonheur = durable / global (plénitude).',
        },
        {
          q: 'L’étymologie du mot « bonheur » (*bonum augurium*) rappelle que le bonheur comporte souvent une part de :',
          ans: 'Hasard / chance (qui ne dépend pas entièrement de nous)',
          dist: ['Calcul scientifique exact', 'Contrainte légale', 'Souffrance obligatoire'],
          tip: '*Bonum augurium* = « bon présage » (d’où l’idée de chance, à distinguer de la sagesse maîtrisée).',
        },
      ];
      const item = pick(rng, items);
      const mcq = buildShuffledMcq(rng, item.ans, item.dist);
      return {
        generatorId: 'philo-bonheur-plaisir',
        subject: 'philosophie',
        chapterSlug: 'bonheur',
        notion: 'Distinction Plaisir / Bonheur',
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
  // HISTOIRE — CH. 1 : CRISE DE 1929
  // =========================================================================
  {
    id: 'hist-1929-dates',
    subject: 'histoire',
    chapterSlug: 'crise-1929',
    notion: 'Repères chronologiques (1929–1936)',
    level: 'terminale',
    generate: (rng) => {
      const events = [
        { label: 'le « Jeudi noir » (krach de Wall Street)', year: 1929, tip: '24 octobre 1929 : déclenchement du krach boursier à New York.' },
        { label: 'le lancement du New Deal par F. D. Roosevelt', year: 1933, tip: 'Roosevelt entre en fonction le 4 mars 1933 et lance aussitôt les « Cent Jours » du New Deal.' },
        { label: 'les accords de Matignon du Front populaire en France', year: 1936, tip: 'Juin 1936 : congés payés (2 semaines), semaine de 40 h et hausses de salaires.' },
        { label: 'le vote de la loi protectionniste Hawley-Smoot aux États-Unis', year: 1930, tip: 'Juin 1930 : forte hausse des droits de douane américains, aggravant la contraction du commerce mondial.' },
      ];
      const e = pick(rng, events);
      return {
        generatorId: 'hist-1929-dates',
        subject: 'histoire',
        chapterSlug: 'crise-1929',
        notion: 'Année repère (Crise de 1929)',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `En quelle année a lieu **${e.label}** ?`,
        inputHint: 'Année à 4 chiffres (ex. 1933)',
        evalOptions: { mode: 'numeric', expectedNumeric: e.year, tolerance: 0 },
        answerDisplay: `$${e.year}$`,
        mentalTip: e.tip,
      };
    },
  },
  {
    id: 'hist-1929-politiques',
    subject: 'histoire',
    chapterSlug: 'crise-1929',
    notion: 'Réponses politiques à la crise',
    level: 'terminale',
    generate: (rng) => {
      const items = [
        {
          q: 'Sur quelle théorie économique s’appuie le **New Deal** de Roosevelt (grands travaux, relance par la demande) ?',
          ans: 'Le keynésianisme (intervention de l’État)',
          dist: ['Le libéralisme strict (laisser-faire)', 'La collectivisation soviétique', 'L’autarcie militaire'],
          tip: 'Keynes = l’État relance la machine par la dépense publique et les grands travaux (TVA, WPA).',
        },
        {
          q: 'Quelle mesure sociale emblématique est obtenue lors des **accords de Matignon** (juin 1936) ?',
          ans: 'Deux semaines de congés payés et la semaine de 40 heures',
          dist: ['La création de la Sécurité sociale (1945)', 'Le droit de vote des femmes (1944)', 'Le salaire minimum interprofessionnel (SMIG, 1950)'],
          tip: 'Front populaire (Léon Blum, 1936) = congés payés + 40 h + conventions collectives.',
        },
      ];
      const item = pick(rng, items);
      const mcq = buildShuffledMcq(rng, item.ans, item.dist);
      return {
        generatorId: 'hist-1929-politiques',
        subject: 'histoire',
        chapterSlug: 'crise-1929',
        notion: 'Politiques face à la Grande Dépression',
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
  // HISTOIRE — CH. 2 : RÉGIMES TOTALITAIRES
  // =========================================================================
  {
    id: 'hist-total-dates',
    subject: 'histoire',
    chapterSlug: 'regimes-totalitaires',
    notion: 'Dates repères des régimes totalitaires',
    level: 'terminale',
    generate: (rng) => {
      const events = [
        { label: 'la nomination d’Hitler comme chancelier d’Allemagne', year: 1933, tip: '30 janvier 1933 : Hitler est nommé chancelier légalement par Hindenburg.' },
        { label: 'la promulgation des lois antisémites de Nuremberg', year: 1935, tip: 'Septembre 1935 : les Juifs allemands perdent leur citoyenneté.' },
        { label: 'la Nuit de Cristal en Allemagne nazie', year: 1938, tip: '9–10 novembre 1938 : pogrom orchestré contre les Juifs, synagogues et commerces.' },
        { label: 'la signature du pacte germano-soviétique', year: 1939, tip: '23 août 1939 : pacte de non-agression (avec protocole secret de partage de la Pologne), 9 jours avant la guerre.' },
        { label: 'le bombardement de Guernica pendant la guerre d’Espagne', year: 1937, tip: '26 avril 1937 : bombardement par la légion Condor (immortalisé par Picasso).' },
      ];
      const e = pick(rng, events);
      return {
        generatorId: 'hist-total-dates',
        subject: 'histoire',
        chapterSlug: 'regimes-totalitaires',
        notion: 'Chronologie des totalitarismes',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `En quelle année se déroule **${e.label}** ?`,
        inputHint: 'Année à 4 chiffres',
        evalOptions: { mode: 'numeric', expectedNumeric: e.year, tolerance: 0 },
        answerDisplay: `$${e.year}$`,
        mentalTip: e.tip,
      };
    },
  },
  {
    id: 'hist-total-concepts',
    subject: 'histoire',
    chapterSlug: 'regimes-totalitaires',
    notion: 'Caractéristiques du totalitarisme',
    level: 'terminale',
    generate: (rng) => {
      const items = [
        {
          q: 'Qu’est-ce qui distingue un **régime totalitaire** d’une simple dictature autoritaire ?',
          ans: 'La volonté de contrôler totalement la société, les esprits et de créer un « Homme nouveau »',
          dist: [
            'L’existence d’un parlement multipartite libre',
            'L’absence de propagande officielle',
            'Le respect strict de la séparation des pouvoirs',
          ],
          tip: 'Totalitarisme = parti unique + culte du chef + terreur de masse + encadrement total de la jeunesse et des esprits.',
        },
        {
          q: 'En URSS stalinienne, comment appelle-t-on le système de camps de travail forcé ?',
          ans: 'Le Goulag',
          dist: ['La Gestapo', 'Les Chemises noires', 'La Wehrmacht'],
          tip: 'URSS = Goulag + NKVD + Kolkhozes ; Allemagne nazie = Gestapo / SS ; Italie fasciste = Chemises noires.',
        },
      ];
      const item = pick(rng, items);
      const mcq = buildShuffledMcq(rng, item.ans, item.dist);
      return {
        generatorId: 'hist-total-concepts',
        subject: 'histoire',
        chapterSlug: 'regimes-totalitaires',
        notion: 'Vocabulaire des totalitarismes',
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
  // HISTOIRE — CH. 3 : SECONDE GUERRE MONDIALE
  // =========================================================================
  {
    id: 'hist-ww2-dates',
    subject: 'histoire',
    chapterSlug: 'seconde-guerre-mondiale',
    notion: 'Repères chronologiques 1939–1945',
    level: 'terminale',
    generate: (rng) => {
      const events = [
        { label: 'l’Appel du 18 juin du général de Gaulle et l’armistice de Pétain', year: 1940, tip: 'Juin 1940 : défaite française, Appel du 18 juin, puis régime de Vichy (10 juillet 1940).' },
        { label: 'l’attaque de Pearl Harbor et l’opération Barbarossa', year: 1941, tip: '1941 = mondialisation du conflit (URSS envahie en juin, États-Unis attaqués le 7 décembre).' },
        { label: 'la conférence de Wannsee et la rafle du Vel’ d’Hiv', year: 1942, tip: 'Janvier 1942 : Wannsee (organisation de la « Solution finale ») ; 16–17 juillet 1942 : Vel’ d’Hiv.' },
        { label: 'le débarquement de Normandie (Overlord) et de Provence (Dragoon)', year: 1944, tip: '6 juin 1944 (Normandie) et 15 août 1944 (Provence) $\\to$ Libération de la France.' },
        { label: 'la capitulation allemande (8 mai) et les bombes d’Hiroshima/Nagasaki (août)', year: 1945, tip: '1945 : fin de la guerre en Europe (8 mai) puis dans le Pacifique (2 septembre).' },
      ];
      const e = pick(rng, events);
      return {
        generatorId: 'hist-ww2-dates',
        subject: 'histoire',
        chapterSlug: 'seconde-guerre-mondiale',
        notion: 'Année repère (2nde Guerre mondiale)',
        level: 'terminale',
        inputKind: 'numeric',
        prompt: `En quelle année ont lieu **${e.label}** ?`,
        inputHint: 'Année à 4 chiffres (1939–1945)',
        evalOptions: { mode: 'numeric', expectedNumeric: e.year, tolerance: 0 },
        answerDisplay: `$${e.year}$`,
        mentalTip: e.tip,
      };
    },
  },
  {
    id: 'hist-ww2-tournant',
    subject: 'histoire',
    chapterSlug: 'seconde-guerre-mondiale',
    notion: 'Tournant de 1942–1943 et Résistance',
    level: 'terminale',
    generate: (rng) => {
      const items = [
        {
          q: 'Quel trio de batailles marque le **tournant de la guerre en 1942–1943** sur les trois grands fronts ?',
          ans: 'Midway (Pacifique), El-Alamein (Afrique du Nord) et Stalingrad (Front de l’Est)',
          dist: [
            'Verdun, la Somme et la Marne',
            'Dunkerque, Pearl Harbor et Berlin',
            'Guernica, Sedan et Dien Bien Phu',
          ],
          tip: 'Moyen mnémotechnique **M-E-S** (1942–43) : **M**idway, **E**l-Alamein, **S**talingrad.',
        },
        {
          q: 'Qui unifie les mouvements de Résistance intérieure en créant le **CNR** (Conseil national de la Résistance) en mai 1943 ?',
          ans: 'Jean Moulin',
          dist: ['Philippe Pétain', 'Pierre Laval', 'Léon Blum'],
          tip: 'Jean Moulin est envoyé par de Gaulle pour unifier la Résistance intérieure au sein du CNR (mai 1943).',
        },
      ];
      const item = pick(rng, items);
      const mcq = buildShuffledMcq(rng, item.ans, item.dist);
      return {
        generatorId: 'hist-ww2-tournant',
        subject: 'histoire',
        chapterSlug: 'seconde-guerre-mondiale',
        notion: 'Acteurs et batailles décisives',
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
  // GÉOGRAPHIE — CH. 1 : MERS ET OCÉANS (MONDIALISATION)
  // =========================================================================
  {
    id: 'geo-mers-detroits',
    subject: 'geographie',
    chapterSlug: 'mers-oceans-mondialisation',
    notion: 'Détroits et canaux stratégiques',
    level: 'terminale',
    generate: (rng) => {
      const items = [
        {
          q: 'Quel détroit stratégique contrôle la sortie du **golfe Persique** et une part majeure du pétrole mondial ?',
          ans: 'Le détroit d’Ormuz',
          dist: ['Le détroit de Malacca', 'Le canal de Panama', 'Le détroit de Béring'],
          tip: 'Ormuz = pétrole du golfe Persique ; Malacca = porte de l’Asie orientale ; Bab el-Mandeb + Suez = route Europe–Asie.',
        },
        {
          q: 'Quel passage relie l’**océan Indien** à la **mer de Chine méridionale** (près de Singapour) ?',
          ans: 'Le détroit de Malacca',
          dist: ['Le détroit de Gibraltar', 'Le détroit d’Ormuz', 'Le canal de Suez'],
          tip: 'Malacca (entre Malaisie et Indonésie) est le grand carrefour maritime de l’Asie orientale.',
        },
        {
          q: 'Quel canal artificiel relie la **mer Méditerranée** à la **mer Rouge** ?',
          ans: 'Le canal de Suez',
          dist: ['Le canal de Panama', 'Le détroit du Bosphore', 'Le détroit de Malacca'],
          tip: 'Suez (Égypte, ouvert en 1869) évite le contournement de l’Afrique par le cap de Bonne-Espérance.',
        },
      ];
      const item = pick(rng, items);
      const mcq = buildShuffledMcq(rng, item.ans, item.dist);
      return {
        generatorId: 'geo-mers-detroits',
        subject: 'geographie',
        chapterSlug: 'mers-oceans-mondialisation',
        notion: 'Passages stratégiques mondiaux',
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
    id: 'geo-mers-flux',
    subject: 'geographie',
    chapterSlug: 'mers-oceans-mondialisation',
    notion: 'Ordres de grandeur de la maritimisation',
    level: 'terminale',
    generate: (rng) => {
      const items = [
        {
          q: 'Quelle part des échanges numériques intercontinentaux (Internet, données) transite par les **câbles sous-marins** ?',
          ans: 'Plus de 95 % (environ 98 %)',
          dist: ['Environ 20 % (le reste par satellite)', 'Environ 50 %', 'Moins de 10 %'],
          tip: 'Piège classique : on pense aux satellites, mais **~98 % du trafic Internet intercontinental** passe sous les océans !',
        },
        {
          q: 'Quelle part du **volume** du commerce mondial de marchandises transite par voie maritime ?',
          ans: 'Environ 80 % à 90 %',
          dist: ['Environ 30 %', 'Environ 50 %', 'Moins de 25 %'],
          tip: 'La maritimisation repose sur la conteneurisation et le gigantisme naval : **~80–90 %** du volume mondial.',
        },
      ];
      const item = pick(rng, items);
      const mcq = buildShuffledMcq(rng, item.ans, item.dist);
      return {
        generatorId: 'geo-mers-flux',
        subject: 'geographie',
        chapterSlug: 'mers-oceans-mondialisation',
        notion: 'Chiffres clés de la maritimisation',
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
  // GÉOGRAPHIE — CH. 2 : APPROPRIATION ET PROTECTION DES MERS
  // =========================================================================
  {
    id: 'geo-approp-zones-milles',
    subject: 'geographie',
    chapterSlug: 'mers-oceans-appropriation',
    notion: 'Largeur des zones maritimes (Montego Bay)',
    level: 'terminale',
    generate: (rng) => {
      const zones = [
        { name: 'la mer territoriale (eaux territoriales)', miles: 12, tip: 'Mer territoriale = **12 milles nautiques** (~22 km) : souveraineté pleine de l’État côtier.' },
        { name: 'la Zone Économique Exclusive (ZEE)', miles: 200, tip: 'ZEE = jusqu’à **200 milles nautiques** (~370 km) : droits souverains sur les ressources (pêche, hydrocarbures).' },
        { name: 'l’extension maximale du plateau continental', miles: 350, tip: 'Plateau continental étendu = jusqu’à **350 milles nautiques** (exploitation du sous-sol marin uniquement).' },
      ];
      const z = pick(rng, zones);
      return {
        generatorId: 'geo-approp-zones-milles',
        subject: 'geographie',
        chapterSlug: 'mers-oceans-appropriation',
        notion: 'Convention de Montego Bay (1982)',
        level: 'terminale',
        inputKind: 'numeric',
        unit: 'milles',
        prompt: `Selon la convention de Montego Bay (1982), jusqu'à quelle distance maximale (en **milles nautiques** depuis les côtes) s'étend **${z.name}** ?`,
        inputHint: 'Entier en milles nautiques',
        evalOptions: { mode: 'numeric', expectedNumeric: z.miles, tolerance: 0 },
        answerDisplay: `$${z.miles}$ milles nautiques`,
        mentalTip: z.tip,
      };
    },
  },
  {
    id: 'geo-approp-montego-bay',
    subject: 'geographie',
    chapterSlug: 'mers-oceans-appropriation',
    notion: 'Droit de la mer et haute mer',
    level: 'terminale',
    generate: (rng) => {
      const items = [
        {
          q: 'En quelle année est signée la **Convention des Nations unies sur le droit de la mer** (Montego Bay) qui fixe les ZEE ?',
          ans: '1982',
          dist: ['1945', '1968', '2001'],
          tip: 'Montego Bay (Jamaïque) = **1982** (date incontournable en Géographie de Terminale).',
        },
        {
          q: 'Quel statut juridique s’applique à la **haute mer** (au-delà des ZEE) ?',
          ans: 'Eaux internationales régies par la liberté de navigation (n’appartient à aucun État)',
          dist: [
            'Souveraineté exclusive des pays du G7',
            'Interdiction totale de circulation commerciale',
            'Propriété exclusive de l’État le plus proche',
          ],
          tip: 'Au-delà de $200$ milles, c’est la **haute mer** : liberté de circulation et de pose de câbles, mais vulnérabilité environnementale.',
        },
      ];
      const item = pick(rng, items);
      const mcq = buildShuffledMcq(rng, item.ans, item.dist);
      return {
        generatorId: 'geo-approp-montego-bay',
        subject: 'geographie',
        chapterSlug: 'mers-oceans-appropriation',
        notion: 'Droit maritime international',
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
];
