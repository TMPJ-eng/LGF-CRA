import type { SimpleExplainersBySlug } from '@/lib/simple-explainers';

export const SIMPLE_EXPLAINERS_HUMANITIES: SimpleExplainersBySlug = {
  // ── PHILOSOPHIE ────────────────────────────────────────────────────────────
  methode: [
    {
      id: 'philo-methode-exp-1',
      formulaOrNotion: 'Problématiser un sujet (Thèse ↔ Antithèse → Tension)',
      visual: 'balance',
      inPlainFrench:
        'Problématiser, ce n’est pas répondre « oui » ou « non » : c’est mettre au jour le paradoxe caché dans la question. Comme deux forces qui tirent en sens inverse sur une même corde, on montre pourquoi deux réponses raisonnables s’opposent avant de chercher à les dépasser.',
      whenToUse:
        'Dès l’introduction d’une dissertation (ou pour dégager l’enjeu d’une explication de texte) afin de transformer une question banale en véritable problème philosophique.',
      realExample:
        'Sur le sujet « L’État doit-il limiter notre liberté ? », la tension saute aux yeux : d’un côté, les lois restreignent ce que je peux faire ; de l’autre, sans lois pour protéger chacun, la loi du plus fort détruit la liberté de tous.',
    },
    {
      id: 'philo-methode-exp-2',
      formulaOrNotion: 'Distinction conceptuelle (Définir pour éviter le hors-sujet)',
      visual: 'prism',
      inPlainFrench:
        'Un même mot du langage courant cache souvent plusieurs sens très différents. Comme un prisme qui décompose la lumière blanche en plusieurs couleurs, la distinction conceptuelle sépare deux notions proches pour faire apparaître des nuances décisives et relancer la réflexion.',
      whenToUse:
        'À chaque transition entre deux parties de dissertation ou pour analyser un terme clé d’un texte philosophique (légal / légitime, croire / savoir, désir / besoin).',
      realExample:
        'Distinguer « légal » (conforme à la loi écrite d’un État) et « légitime » (conforme à la justice morale) permet de comprendre pourquoi une loi peut être parfaitement légale tout en étant injuste, comme les lois ségrégationnistes aux États-Unis ou les lois de Nuremberg en 1935.',
    },
  ],

  'conscience-liberte': [
    {
      id: 'philo-cl-exp-1',
      formulaOrNotion: 'Libre arbitre (Descartes) vs Déterminisme (Spinoza)',
      visual: 'balance',
      inPlainFrench:
        'Pour Descartes, nous possédons un libre arbitre : la capacité de choisir par nous-mêmes, sans y être contraints. Spinoza renverse l’idée : nous nous croyons libres uniquement parce que nous connaissons nos désirs tout en ignorant les causes (biologiques, sociales, passées) qui les produisent.',
      whenToUse:
        'Dès qu’un sujet de dissertation ou un texte porte sur la liberté, la responsabilité morale, le choix ou le poids du passé et de l’inconscient.',
      realExample:
        'Spinoza imagine une pierre lancée en l’air qui deviendrait soudain consciente de son mouvement : elle croirait voler par pure volonté, alors qu’elle obéit à la main qui l’a jetée. À l’inverse, devant un tribunal, on juge un accusé responsable en supposant qu’il pouvait agir autrement.',
    },
    {
      id: 'philo-cl-exp-2',
      formulaOrNotion: 'Conscience immédiate vs Conscience réfléchie (et Inconscient)',
      visual: 'prism',
      inPlainFrench:
        'La conscience immédiate, c’est simplement ressentir ce qui se passe en soi (j’ai froid, je suis en colère). La conscience réfléchie, c’est prendre du recul comme devant un miroir pour s’examiner soi-même ; mais Freud montre qu’une large part de notre psychisme reste cachée sous la surface (l’inconscient).',
      whenToUse:
        'Pour répondre aux sujets sur la connaissance de soi (« Suis-je le mieux placé pour me connaître ? »), l’identité personnelle ou la maîtrise de ses actes.',
      realExample:
        'Lorsque vous vous emportez lors d’une dispute, vous agissez dans la conscience immédiate ; une heure plus tard, vous réalisez que vous avez réagi de façon excessive (conscience réfléchie). Un lapsus — prononcer un mot pour un autre — révèle selon Freud une pensée inconsciente qui échappe à ce contrôle.',
    },
  ],

  bonheur: [
    {
      id: 'philo-bonheur-exp-1',
      formulaOrNotion: 'Plaisir éphémère vs Bonheur durable (Épicure, Aristote)',
      visual: 'curve',
      inPlainFrench:
        'Le plaisir est un pic intense mais bref, qui laisse vite place au manque, comme un sucre rapide. Le bonheur est un état stable et durable de plénitude : Épicure le cherche dans la sérénité sans trouble (ataraxie) en triant ses désirs, et Aristote dans une vie accomplie guidée par la raison.',
      whenToUse:
        'Sur tout sujet opposant désir, plaisir, bonheur, consommation ou sens de l’existence (« Faut-il satisfaire tous ses désirs pour être heureux ? »).',
      realExample:
        'Dans sa Lettre à Ménécée, Épicure distingue les désirs naturels et nécessaires (manger à sa faim, avoir des amis), faciles à satisfaire, des désirs vains (richesse infinie, célébrité), semblables au tonneau percé des Danaïdes : plus on le remplit, plus il se vide.',
    },
    {
      id: 'philo-bonheur-exp-2',
      formulaOrNotion: 'Bonheur (idéal de l’imagination) vs Devoir moral (Kant)',
      visual: 'decision',
      inPlainFrench:
        'Dans la Critique de la raison pratique (1788), Kant montre que le bonheur est flou : chacun l’imagine différemment, et ce qui nous comble aujourd’hui peut nous décevoir demain. Le devoir moral, lui, est clair et universel : il ne commande pas d’être heureux, mais d’être digne d’être heureux en agissant par respect pour la loi morale.',
      whenToUse:
        'Dès qu’un sujet confronte la recherche du bonheur personnel à la morale, à la justice ou au devoir envers autrui (« Peut-on être heureux sans être juste ? »).',
      realExample:
        'Rendre un portefeuille rempli de billets trouvé dans la rue ne maximise pas votre plaisir immédiat, mais obéit à l’impératif catégorique de Kant : vous pouvez vouloir sans contradiction que cette règle (« restituer ce qui appartient à autrui ») devienne une loi universelle.',
    },
  ],

  // ── HISTOIRE ───────────────────────────────────────────────────────────────
  'crise-1929': [
    {
      id: 'hist-1929-exp-1',
      formulaOrNotion: 'Effet domino de la crise (Bourse → Banques → Usines → Monde)',
      visual: 'timeline',
      inPlainFrench:
        'Le krach de Wall Street en octobre 1929 (Jeudi noir le 24 octobre) n’est que le premier domino. Les spéculateurs ruinés ne remboursent plus leurs prêts, les banques font faillite et coupent le crédit aux entreprises, qui licencient en masse ; comme les États-Unis rapatrient leurs capitaux, la crise contamine l’Europe puis le reste du monde.',
      whenToUse:
        'Pour expliquer comment un krach financier localisé à New York s’est transformé en Grande Dépression mondiale (chômage de masse, effondrement du commerce, déstabilisation politique).',
      realExample:
        'En 1931, la faillite de la banque autrichienne Creditanstalt déclenche une panique bancaire en Allemagne ; en 1932, les États-Unis comptent environ 12 millions de chômeurs (près d’un quart de la population active) et l’Allemagne 6 millions.',
    },
    {
      id: 'hist-1929-exp-2',
      formulaOrNotion: 'Le New Deal de Roosevelt (1933) : l’État relance la machine',
      visual: 'decision',
      inPlainFrench:
        'Face au blocage de l’économie libérale, le président Franklin D. Roosevelt, investi le 4 mars 1933, rompt avec le « laisser-faire » : l’État intervient massivement pour assainir les banques, lancer de grands travaux publics, donner du travail aux chômeurs et relancer la consommation (logique keynésienne).',
      whenToUse:
        'Pour analyser les réponses démocratiques à la crise des années 1930 et les comparer au Front populaire en France (1936) ou aux politiques autarciques des régimes totalitaires.',
      realExample:
        'Dès les « Cent Jours » de 1933, la Tennessee Valley Authority (TVA) fait bâtir des barrages hydroélectriques pour électrifier une région pauvre tout en créant des dizaines de milliers d’emplois, et le Social Security Act (1935) pose les bases de l’État-providence américain.',
    },
  ],

  'regimes-totalitaires': [
    {
      id: 'hist-tot-exp-1',
      formulaOrNotion: 'Dictature classique vs Régime totalitaire (Contrôle total)',
      visual: 'prism',
      inPlainFrench:
        'Une dictature classique exige seulement qu’on ne s’oppose pas au pouvoir. Un régime totalitaire (URSS stalinienne, Italie fasciste, Allemagne nazie) va bien plus loin : parti unique, chef charismatique, propagande omniprésente, terreur policière et embrigadement dès l’enfance visent à contrôler les corps, les esprits et la vie privée pour façonner un « homme nouveau ».',
      whenToUse:
        'Pour caractériser les traits communs du stalinisme, du fascisme et du nazisme, et expliquer comment ces régimes détruisent la démocratie de l’intérieur.',
      realExample:
        'Nommé chancelier le 30 janvier 1933, Adolf Hitler utilise l’incendie du Reichstag (27 février 1933) pour suspendre les libertés, obtient les pleins pouvoirs le 23 mars 1933, interdit les autres partis, embrigade la jeunesse dans les Jeunesses hitlériennes et interne ses opposants à Dachau.',
    },
    {
      id: 'hist-tot-exp-2',
      formulaOrNotion: 'Méthodes proches, idéologies opposées (URSS vs Allemagne nazie)',
      visual: 'balance',
      inPlainFrench:
        'Staline et Hitler emploient des outils très proches (parti unique, culte du chef, camps, police politique : NKVD / Gestapo), mais leurs projets idéologiques s’opposent radicalement. Le stalinisme vise une société sans classes par la collectivisation économique, tandis que le nazisme repose sur un racisme biologique et antisémite obsédé par la « pureté raciale » et l’« espace vital » (Lebensraum).',
      whenToUse:
        'Pour éviter tout amalgame dans une composition ou une étude de documents comparant le régime soviétique et le IIIe Reich dans les années 1930.',
      realExample:
        'En URSS, la Grande Terreur (1937-1938) et le Goulag frappent les « ennemis de classe » (koulaks, opposants réels ou supposés). En Allemagne nazie, les lois de Nuremberg (1935) excluent les Juifs de la citoyenneté sur des critères raciaux, préparant les violences de la Nuit de Cristal (9-10 novembre 1938).',
    },
  ],

  'seconde-guerre-mondiale': [
    {
      id: 'hist-sgm-exp-1',
      formulaOrNotion: 'Guerre totale et guerre d’anéantissement (1939-1945)',
      visual: 'timeline',
      inPlainFrench:
        'La Seconde Guerre mondiale est une « guerre totale » car toute l’économie, la science et les civils sont mobilisés, mais aussi une « guerre d’anéantissement » : l’ennemi n’est plus seulement vaincu, il doit être détruit idéologiquement, militairement et parfois physiquement, notamment sur le front de l’Est et dans le génocide des Juifs et des Tziganes.',
      whenToUse:
        'Pour expliquer la violence sans précédent du conflit (plus de 50 à 60 millions de morts, en majorité des civils) et la spécificité de la Shoah.',
      realExample:
        'À partir de l’invasion de l’URSS en juin 1941, les Einsatzgruppen fusillent plus d’un million de Juifs (« Shoah par balles »), avant la mise en place des centres de mise à mort comme Auschwitz-Birkenau et Treblinka (1942-1945). Dans le Pacifique, Hiroshima et Nagasaki (6 et 9 août 1945) illustrent l’usage extrême de la science contre les civils.',
    },
    {
      id: 'hist-sgm-exp-2',
      formulaOrNotion: '1942-1943 : Le grand tournant mondial',
      visual: 'map',
      inPlainFrench:
        'Jusqu’au printemps 1942, les forces de l’Axe (Allemagne, Italie, Japon) enchaînent les victoires. En quelques mois, trois batailles décisives sur trois théâtres renversent définitivement le rapport de force : l’Axe passe sur la défensive face à la supériorité industrielle et humaine des Alliés (États-Unis, URSS, Royaume-Uni).',
      whenToUse:
        'Pour structurer chronologiquement la guerre en distinguant la phase d’expansion de l’Axe (1939-1942) de la contre-offensive alliée jusqu’aux capitulations (1943-1945).',
      realExample:
        'En juin 1942, la flotte américaine stoppe le Japon à Midway (Pacifique) ; en octobre-novembre 1942, les Britanniques repoussent l’Afrika Korps à El-Alamein (Afrique du Nord) ; en février 1943, la reddition de la VIe armée allemande à Stalingrad marque le début du recul irréversible de la Wehrmacht à l’Est.',
    },
  ],

  // ── GÉOGRAPHIE ─────────────────────────────────────────────────────────────
  'mers-oceans-mondialisation': [
    {
      id: 'geo-mom-exp-1',
      formulaOrNotion: 'Maritimisation et conteneurisation : l’autoroute des échanges',
      visual: 'map',
      inPlainFrench:
        'Environ 80 à 90 % du commerce mondial de marchandises en volume passe par la mer, car le transport maritime est de loin le moins cher sur longue distance. Le conteneur — une boîte métallique standardisée — a révolutionné les ports : il passe du navire au train ou au camion sans jamais être déballé, créant de véritables autoroutes maritimes reliées par des façades portuaires géantes.',
      whenToUse:
        'Dès qu’un sujet porte sur le rôle des mers et océans dans la mondialisation, les flux matériels (marchandises, hydrocarbures) ou immatériels (câbles sous-marins transportant près de 98 % du trafic Internet intercontinental).',
      realExample:
        'Un porte-conteneurs géant partant de Shanghai (1er port mondial) vers Rotterdam (1er port européen) emprunte la grande route maritime Est-Ouest via le détroit de Malacca et le canal de Suez, en transportant plus de 20 000 conteneurs (EVP) à lui seul.',
    },
    {
      id: 'geo-mom-exp-2',
      formulaOrNotion: 'Les « chokepoints » (détroits et canaux) : artères vitales et fragiles',
      visual: 'decision',
      inPlainFrench:
        'Malgré l’immensité des océans, les navires sont obligés de passer par quelques goulets d’étranglement stratégiques (détroits naturels ou canaux creusés par l’homme) pour économiser des milliers de kilomètres. Si l’un de ces verrous se bloque — accident, piraterie ou conflit —, toute l’économie mondiale est immédiatement grippée.',
      whenToUse:
        'Pour nuancer l’idée d’une mondialisation fluide en mettant en évidence les vulnérabilités géopolitiques, sécuritaires et économiques des routes maritimes.',
      realExample:
        'En mars 2021, l’échouage du porte-conteneurs Ever Given a bloqué le canal de Suez pendant six jours, paralysant plus de 10 % du commerce maritime mondial ; de même, le détroit d’Ormuz concentre une part cruciale des exportations mondiales de pétrole et de GNL.',
    },
  ],

  'mers-oceans-appropriation': [
    {
      id: 'geo-moa-exp-1',
      formulaOrNotion: 'Convention de Montego Bay (1982) : le découpage des océans',
      visual: 'map',
      inPlainFrench:
        'Pour éviter la loi du plus fort en mer, l’ONU a fixé des règles claires en 1982 (Convention de Montego Bay). Plus on s’éloigne des côtes, moins l’État a de droits : pleine souveraineté dans la mer territoriale (12 milles nautiques), droits économiques exclusifs sur les ressources dans la ZEE (jusqu’à 200 milles, soit environ 370 km), puis haute mer libre pour tous au-delà.',
      whenToUse:
        'Indispensable sur tout sujet traitant de la territorialisation des mers, de l’exploitation des ressources halieutiques ou énergétiques, et des rivalités de frontières maritimes.',
      realExample:
        'Grâce à ses territoires ultramarins (Polynésie française, Nouvelle-Calédonie, La Réunion, etc.), la France dispose de la 2e ZEE mondiale (environ 10,7 millions de km²), juste derrière les États-Unis, ce qui lui assure un rayonnement stratégique sur presque tous les océans.',
    },
    {
      id: 'geo-moa-exp-2',
      formulaOrNotion: 'Appropriation, ressources et tensions géopolitiques',
      visual: 'balance',
      inPlainFrench:
        'Les océans ne sont plus des espaces vides : ils renferment poissons, pétrole, gaz offshore et minerais rares dans les grands fonds. En cherchant à étendre leur plateau continental (jusqu’à 350 milles) ou à contrôler des îlots stratégiques, les puissances transforment certaines mers en zones de rivalités militaires et environnementales.',
      whenToUse:
        'Pour analyser les conflits maritimes contemporains et le dilemme entre exploitation économique des ressources océaniques et préservation de la biodiversité (aires marines protégées, traité BBNJ de 2023 sur la haute mer).',
      realExample:
        'En mer de Chine méridionale, Pékin revendique la quasi-totalité du bassin (ligne en neuf traits) et poldérise des récifs (îles Spratleys), attisant les tensions avec ses voisins et les États-Unis ; en Arctique, la fonte de la banquise aiguise les appétits russes, canadiens et américains pour les nouvelles routes maritimes et les hydrocarbures.',
    },
  ],
};
