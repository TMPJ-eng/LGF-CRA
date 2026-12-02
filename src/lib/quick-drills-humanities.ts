import type { QuickDrillsBySlug } from '@/lib/course-quick-drills';

export const QUICK_DRILLS_HUMANITIES: QuickDrillsBySlug = {
  // ── PHILOSOPHIE ────────────────────────────────────────────────────────────
  methode: [
    {
      id: 'philo-meth-qd-1',
      notion: 'Analyse d’un sujet en « Peut-on ? »',
      formulaUsed: '3 sens de « Peut-on ? » : 1. Moral · 2. Politique / juridique · 3. Factuel / technique',
      prompt:
        'Sur le sujet « Peut-on tout dire ? », un élève se demande si le langage humain dispose des mots nécessaires pour exprimer toutes nos émotions intimes. À quel sens du verbe « pouvoir » correspond cette interrogation ?',
      choices: [
        'Le sens moral : est-ce bien ou légitime de dire toute la vérité ?',
        'Le sens factuel / technique : en a-t-on réellement la capacité ?',
        'Le sens politique / juridique : l’État autorise-t-il cette parole sans censure ?',
        'Un hors-sujet, car le verbe « pouvoir » ne renvoie qu’au droit légal.',
      ],
      correctIndex: 1,
      howToApply: [
        'Étape 1 : Décomposer systématiquement « Peut-on ? » en ses trois plans : moral (est-ce bien ?), politique/juridique (a-t-on le droit ?) et factuel/technique (en est-on capable ?).',
        'Étape 2 : Rattacher l’interrogation sur les limites du langage au sens factuel/technique (comme « Peut-on sauter 30 mètres ? »).',
        'Étape 3 : Penser l’alternative : si les mots ne suffisent pas, comment exprimer l’indicible autrement (actes, gestes, corps, art) ?',
      ],
      keyTakeaway:
        'Un sujet en « Peut-on ? » s’approfondit en croisant les plans moral, politique et technique — et non en ne traitant que la censure.',
    },
    {
      id: 'philo-meth-qd-2',
      notion: 'Éviter le plan « pour / contre » en dissertation',
      formulaUsed: 'Plan progressif : Thèse initiale → Limite / critique → Dépassement problématisé',
      prompt:
        'Pour traiter le sujet « L’art n’est-il qu’un jeu ? », quelle démarche d’introduction et de plan respecte la méthode de la dissertation philosophique ?',
      choices: [
        'Lister en I tous les arguments « pour » (l’art est un jeu) et en II tous les arguments « contre » (l’art n’est pas un jeu).',
        'Répondre immédiatement « non » dès la première ligne et consacrer tout le devoir à citer des artistes engagés.',
        'Définir l’art et repérer la restriction « ne… que », montrer en quoi l’art partage la gratuité du jeu, puis dépasser cette réduction (vérité, critique sociale, sacré).',
        'Remplacer la question par une biographie chronologique des grands mouvements artistiques.',
      ],
      correctIndex: 2,
      howToApply: [
        'Étape 1 : Définir simplement le terme central (l’art : productions humaines qui touchent notre sensibilité et procurent un plaisir) et relever la tournure restrictive « n’est-il que… ».',
        'Étape 2 : Formuler une première thèse défendable (l’art comme activité libre, gratuite et ludique) puis identifier sa limite précise.',
        'Étape 3 : Construire un plan progressif où chaque partie répond à une difficulté de la précédente plutôt que de juxtaposer « oui » et « non ».',
      ],
      keyTakeaway:
        'Le plan « pour / contre » est le piège fatal : un plan philosophique fait progresser la réflexion en approfondissant une tension problématique.',
    },
    {
      id: 'philo-meth-qd-3',
      notion: 'Découper une explication de texte en mouvements logiques',
      formulaUsed: 'Problème → Thèse → Plan en 2 ou 3 grands mouvements (« le texte n’est pas un saucisson »)',
      prompt:
        'Face à un extrait non linéaire de Nietzsche critiquant l’invention du libre arbitre par les théologiens, comment structurer le plan de son explication de texte ?',
      choices: [
        'Dégager 2 ou 3 grandes idées directrices articulées autour du problème et de la thèse de l’auteur, sans casser l’unité du raisonnement.',
        'Découper le texte phrase par phrase afin de commenter mécaniquement chaque ligne dans l’ordre.',
        'Résumer le texte en un paragraphe puis rédiger une dissertation personnelle sur la liberté.',
        'Critiquer systématiquement chaque phrase de Nietzsche à la fin de chaque paragraphe.',
      ],
      correctIndex: 0,
      howToApply: [
        'Étape 1 : Identifier au brouillon le problème posé par le texte et la thèse centrale de l’auteur.',
        'Étape 2 : Si le texte n’est pas strictement linéaire (cas Nietzsche), le décomposer en 2 ou 3 grandes idées directrices (invention théologique → but de contrôle/culpabilisation → innocence du devenir).',
        'Étape 3 : N’introduire le commentaire critique qu’en présence d’une vraie difficulté ou d’une confrontation féconde avec un autre auteur.',
      ],
      keyTakeaway:
        '« Le texte n’est pas un saucisson » : une explication de texte suit la dynamique logique de la démonstration en 2 ou 3 mouvements articulés.',
    },
  ],

  'conscience-liberte': [
    {
      id: 'philo-cl-qd-1',
      notion: 'Conscience spontanée vs conscience réfléchie',
      formulaUsed: 'Spontanée (présent immédiat) ≠ Réfléchie (passé/futur, irréel, bien/mal, dédoublement de soi, concepts)',
      prompt:
        'Dans L’Évolution créatrice (1907), Henri Bergson compare la mémoire du chien et celle de l’homme. Quelle formule caractérise le mieux la conscience réfléchie propre à l’être humain ?',
      choices: [
        'Un simple mécanisme stimulus–réponse identique au conditionnement réflexe de Pavlov (1905).',
        'Un souvenir « captif de la perception » et « plutôt joué que pensé » devant une scène analogue.',
        'La capacité de se représenter librement ce qui n’est pas présent (passé, futur, bien/mal, soi-même, concepts abstraits).',
        'Le seul fait de ressentir des émotions immédiates comme la peur ou la douleur.',
      ],
      correctIndex: 2,
      howToApply: [
        'Étape 1 : Ne jamais confondre sentir (émotions, perception immédiate) et savoir (cum scientia).',
        'Étape 2 : Distinguer la conscience spontanée (présence directe au présent) de la conscience réfléchie (retour sur soi, évocation volontaire du passé comme dans le regret, jugement moral).',
        'Étape 3 : Appuyer la distinction sur Bergson (1907) : chez le chien le souvenir reste captif de la perception, tandis que l’homme se représente et rêve son passé.',
      ],
      keyTakeaway:
        'La conscience réfléchie permet de s’arracher au présent immédiat : c’est elle qui rend possibles le regret, le dédoublement de soi et la responsabilité morale.',
    },
    {
      id: 'philo-cl-qd-2',
      notion: 'L’image de la pierre consciente chez Spinoza',
      formulaUsed: 'Lettre à Schuller (1675) : Illusion du libre arbitre = conscience des appétits + ignorance des causes',
      prompt:
        'Dans la Lettre à Schuller (n° 58, 1675), pourquoi Baruch Spinoza imagine-t-il une pierre lancée dans les airs qui deviendrait soudainement consciente de son mouvement ?',
      choices: [
        'Pour montrer que la conscience de nos désirs ne prouve pas le libre arbitre : nous nous croyons libres parce que nous ignorons les causes qui nous déterminent.',
        'Pour prouver que la nature entière, y compris la matière inerte, possède une volonté libre.',
        'Pour démontrer que l’homme est « un empire dans un empire » échappant aux lois de la nature.',
        'Pour défendre la théorie cartésienne selon laquelle la seule force de la volonté suffit à vaincre toute passion.',
      ],
      correctIndex: 0,
      howToApply: [
        'Étape 1 : Rappeler le point de départ déterministe de Spinoza : « L’homme n’est pas un empire dans un empire », tout est causé.',
        'Étape 2 : Expliquer l’analogie : la pierre n’a décidé ni sa mise en mouvement ni sa trajectoire, mais, consciente de son seul effort, elle s’imagine avancer librement.',
        'Étape 3 : Transposer à l’humain : lorsqu’on change de comportement, ce n’est pas par « libre arbitre » mais parce qu’un désir plus fort l’emporte sur un autre.',
      ],
      keyTakeaway:
        'Pour Spinoza, avoir conscience de ce que l’on veut n’équivaut pas à en être la cause première : le libre arbitre est une illusion née de l’ignorance de nos déterminismes.',
    },
    {
      id: 'philo-cl-qd-3',
      notion: 'Le postulat de la raison pratique chez Kant',
      formulaUsed: 'Raison théorique (1781) : phénomènes déterminés · Raison pratique (1788) : postulat du libre arbitre',
      prompt:
        'Comment Emmanuel Kant répond-il au déterminisme scientifique dans la Critique de la raison pure (1781) et la Critique de la raison pratique (1788) ?',
      choices: [
        'Il démontre mathématiquement l’existence du libre arbitre grâce aux lois de la physique newtonienne.',
        'Il rejette la science moderne et affirme que les phénomènes naturels n’ont pas de causes efficientes.',
        'Il conclut que le libre arbitre est une illusion et qu’il faut supprimer la notion de responsabilité morale.',
        'Il montre que la science ne connaît que les phénomènes déterminés (ni preuve ni réfutation), mais que la raison pratique doit postuler le libre arbitre pour fonder la morale et le droit.',
      ],
      correctIndex: 3,
      howToApply: [
        'Étape 1 : Citer la limite de la raison théorique (1781) : la science applique le cadre de la causalité aux phénomènes ; elle ne peut donc ni prouver ni réfuter le libre arbitre.',
        'Étape 2 : Mobiliser la formule clé : « J’ai dû limiter la connaissance pour faire une place à la croyance. »',
        'Étape 3 : Conclure avec la raison pratique (1788) : le libre arbitre est un postulat — admis sans démonstration scientifique — indispensable pour qu’existent la morale et les tribunaux.',
      ],
      keyTakeaway:
        'Kant ne « prouve » pas scientifiquement le libre arbitre : il en fait un postulat nécessaire de la raison pratique pour fonder la responsabilité.',
    },
  ],

  bonheur: [
    {
      id: 'philo-bon-qd-1',
      notion: 'Distinguer plaisir et bonheur (Aristote et Kant)',
      formulaUsed: 'Plaisir = ponctuel/éphémère ≠ Bonheur = durable/global (Kant 1785 : idéal de l’imagination, concept empirique)',
      prompt:
        'Quelle proposition distingue rigoureusement le plaisir du bonheur selon Aristote et Emmanuel Kant (Fondements de la métaphysique des mœurs, 1785) ?',
      choices: [
        'Le plaisir est ponctuel et éphémère (« une hirondelle ne fait pas le printemps »), alors que le bonheur est la satisfaction complète et durable de son état présent et futur, concept empirique relevant de l’imagination.',
        'Pour Kant, dire que le bonheur est un « idéal de l’imagination » signifie que le bonheur est purement imaginaire et n’existe pas.',
        'Plaisir et bonheur sont synonymes : il suffit d’additionner des plaisirs immédiats pour obtenir une démonstration rationnelle du bonheur.',
        'Le bonheur est une certitude démontrable par la raison pure, tandis que le plaisir dépend uniquement du hasard.',
      ],
      correctIndex: 0,
      howToApply: [
        'Étape 1 : Poser l’opposition de base : le plaisir est une brique ponctuelle, le bonheur est la maison entière (Aristote : « une hirondelle ne fait pas le printemps »).',
        'Étape 2 : Préciser la définition kantienne : satisfaction complète de son état pour le présent et le futur.',
        'Étape 3 : Éviter le contresens sur Kant (1785) : « idéal de l’imagination » ne veut pas dire « imaginaire », mais que le bonheur est un concept empirique dont la raison ne peut garantir la recette à l’avance.',
      ],
      keyTakeaway:
        'Le bonheur n’est ni un plaisir isolé ni une formule démontrable par la raison : on l’imagine, mais seule l’expérience en juge.',
    },
    {
      id: 'philo-bon-qd-2',
      notion: 'Impératif catégorique : personne vs moyen (Kant)',
      formulaUsed: 'Formule de l’humanité (1785) : « jamais simplement comme un moyen, mais toujours en même temps comme une fin »',
      prompt:
        'Un client paie un chauffeur de taxi pour se rendre à la gare en le traitant avec respect et en rémunérant justement son travail. Que dit l’impératif catégorique de Kant (1785) dans cette situation ?',
      choices: [
        'C’est immoral car Kant interdit absolument d’utiliser autrui comme moyen dans toute relation sociale.',
        'C’est moral uniquement si le client éprouve un sentiment spontané d’amitié envers le chauffeur.',
        'C’est immoral car un chauffeur de taxi est réduit au statut d’objet fabriqué pour servir.',
        'C’est conforme à l’impératif catégorique : on utilise le chauffeur comme moyen, mais pas « simplement » comme un moyen puisqu’on respecte sa liberté et sa dignité de personne.',
      ],
      correctIndex: 3,
      howToApply: [
        'Étape 1 : Rappeler la distinction kantienne entre objet (simple moyen) et personne (dotée d’une dignité et d’une fin en soi).',
        'Étape 2 : Lire attentivement l’adverbe « simplement » dans la formule de l’humanité : en société, nous recourons constamment aux services d’autrui.',
        'Étape 3 : Opposer l’échange respectueux (chauffeur de taxi) à l’exploitation qui nie la dignité humaine (ex. le travail forcé d’Iqbal Masih).',
      ],
      keyTakeaway:
        'L’impératif catégorique n’interdit pas de recourir à autrui comme moyen, mais de l’y réduire : toute personne doit toujours être traitée en même temps comme une fin.',
    },
    {
      id: 'philo-bon-qd-3',
      notion: 'Répondre au pessimisme de Schopenhauer par le plaisir esthétique',
      formulaUsed: 'Schopenhauer (bonheur négatif = fin d’une souffrance) ↔ Contre-exemple : plaisir esthétique désintéressé (Kant)',
      prompt:
        'Arthur Schopenhauer affirme que toute jouissance suppose une souffrance préalable et que le bonheur n’est que « négatif ». Comment l’hypothèse du plaisir esthétique permet-elle de nuancer cette thèse ?',
      choices: [
        'En montrant qu’acheter un chef-d’œuvre comble un manque financier et supprime l’ennui.',
        'En soulignant que la contemplation désintéressée (ex. Versailles ou le Taj Mahal) procure un pur plaisir positif sans désir de possession ni manque préalable.',
        'En prouvant que l’art augmente la souffrance afin d’amplifier le soulagement final.',
        'En affirmant que le plaisir esthétique est identique à la satisfaction d’un besoin biologique comme la faim.',
      ],
      correctIndex: 1,
      howToApply: [
        'Étape 1 : Formuler la thèse cible : chez Schopenhauer, le désir est manque (souffrance), la satisfaction un simple retour à l’état zéro (bonheur négatif), suivie de l’ennui.',
        'Étape 2 : Poser la question critique précise : existe-t-il un plaisir qui ne soit pas proportionnel à une souffrance préalable ?',
        'Étape 3 : Mobiliser le plaisir esthétique (Kant, Critique de la faculté de juger) : admirer le château de Versailles ou le Taj Mahal suspend le désir pratique et offre un plaisir pur et positif.',
      ],
      keyTakeaway:
        'La contemplation esthétique désintéressée (comme, sur un autre plan, l’élan imaginatif du désir chez Rousseau) montre que le plaisir ne se réduit pas à l’arrêt d’une souffrance.',
    },
  ],

  // ── HISTOIRE ───────────────────────────────────────────────────────────────
  'crise-1929': [
    {
      id: 'hist-1929-qd-1',
      notion: 'Mondialisation du krach et loi Hawley-Smoot (1930)',
      formulaUsed: 'Krach (24 oct. 1929) → Rapatriement des capitaux + loi Hawley-Smoot (1930) → Dépression mondiale',
      prompt:
        'Comment le krach boursier de Wall Street (24 octobre 1929) se transforme-t-il en une Grande Dépression mondiale frappant l’Europe et l’Amérique latine dès 1930–1932 ?',
      choices: [
        'Uniquement parce que l’URSS ferme ses frontières et suspend ses exportations industrielles vers New York.',
        'Par le rapatriement des capitaux américains placés à l’étranger et le vote de la loi protectionniste Hawley-Smoot (1930), qui étranglent le crédit européen et effondrent le commerce mondial.',
        'Parce que la conférence économique mondiale de Londres (juin 1933) impose une monnaie unique déflationniste.',
        'Uniquement par la baisse immédiate des salaires ouvriers en France dès novembre 1929.',
      ],
      correctIndex: 1,
      howToApply: [
        'Étape 1 : Ne pas confondre l’étincelle (krach du 24 octobre 1929, > 12 millions d’actions vendues) avec les mécanismes de propagation.',
        'Étape 2 : Articuler les deux canaux américains : rapatriement des capitaux (faillites bancaires en Europe, comme la Kreditanstalt) et loi protectionniste Hawley-Smoot (1930) relevant les droits de douane.',
        'Étape 3 : Illustrer par les impacts régionaux : chômage allemand (6 % à 17 % en 1932), chute de 45 % du prix du café brésilien, arrivée plus tardive en France (1931–1932), exception de l’URSS planifiée.',
      ],
      keyTakeaway:
        'Le rapatriement des capitaux et le repli protectionniste (loi Hawley-Smoot, 1930) transforment une crise financière américaine en dépression planétaire.',
    },
    {
      id: 'hist-1929-qd-2',
      notion: 'Comparer les politiques anti-crise : New Deal vs Front populaire',
      formulaUsed: 'New Deal (Roosevelt, 4 mars 1933, Keynes) ↔ Front populaire (Léon Blum, juin 1936, accords Matignon)',
      prompt:
        'Quel couple associe correctement les dates, dirigeants et mesures phares du New Deal américain et du Front populaire français ?',
      choices: [
        'New Deal (1936, Herbert Hoover : 40 heures et congés payés) / Front populaire (1933, Paul Claudel : dévaluation du dollar).',
        'New Deal (1930, Roosevelt : autarcie totale) / Front populaire (1933, Léon Blum : loi Hawley-Smoot).',
        'New Deal (1933, Keynes élu président : suppression des assurances sociales) / Front populaire (1937, Vargas : Estado Novo).',
        'New Deal (lancé par F. D. Roosevelt dès mars 1933, inspiré par Keynes : grands travaux, dévaluation, assurances chômage/vieillesse) / Front populaire (Léon Blum, juin 1936 : accords Matignon, 15 jours de congés payés, semaine de 40 h).',
      ],
      correctIndex: 3,
      howToApply: [
        'Étape 1 : Repérer le point commun : deux réponses démocratiques et interventionnistes rompant avec le libéralisme classique après l’échec de la conférence de Londres (juin 1933).',
        'Étape 2 : Ancrer précisément les États-Unis : investiture de F. D. Roosevelt le 4 mars 1933, inspiration keynésienne, dépenses publiques, dévaluation et bases d’un État-providence (bilan en demi-succès avant 1939).',
        'Étape 3 : Ancrer précisément la France : victoire du Front populaire (Léon Blum) et accords Matignon de juin 1936 (15 jours de congés payés, 40 heures hebdomadaires).',
      ],
      keyTakeaway:
        'New Deal (1933) et Front populaire (1936) illustrent le tournant interventionniste et social des démocraties, distinct du repli autoritaire.',
    },
    {
      id: 'hist-1929-qd-3',
      notion: 'Dépression économique et basculement autoritaire (1933–1937)',
      formulaUsed: 'Chômage de masse + échec de la déflation → fragilisation démocratique (Hitler 30 janv. 1933 · Vargas 1937)',
      prompt:
        'Comment la Grande Dépression favorise-t-elle le basculement vers des régimes autoritaires ou totalitaires entre 1933 et 1937 en Europe et en Amérique latine ?',
      choices: [
        'La prospérité retrouvée dès 1931 pousse les électeurs à confier les pleins pouvoirs aux partis libéraux.',
        'L’échec du New Deal provoque un coup d’État militaire aux États-Unis en 1935.',
        'L’impuissance des politiques de rigueur face au chômage de masse discrédite les démocraties : Hitler devient chancelier le 30 janvier 1933 en Allemagne et Getulio Vargas instaure l’Estado Novo au Brésil en 1937.',
        'La crise n’a aucun effet politique en Amérique latine, car les exportations de matières premières restent stables.',
      ],
      correctIndex: 2,
      howToApply: [
        'Étape 1 : Relier économie et politique : la paupérisation, le chômage (jusqu’à 17 % en Allemagne en 1932) et l’échec des politiques de déflation minent la légitimité démocratique.',
        'Étape 2 : Citer l’exemple européen décisif : propagande du NSDAP (« Notre dernier espoir : Hitler ») et nomination d’Adolf Hitler comme chancelier le 30 janvier 1933.',
        'Étape 3 : Mobiliser l’échelle mondiale avec l’Amérique latine : coups d’État (Argentine dès 1930) et instauration de l’Estado Novo par Getulio Vargas au Brésil en 1937, puis recours à l’autarcie et aux grands travaux.',
      ],
      keyTakeaway:
        'La Grande Dépression déstabilise les démocraties sur plusieurs continents : elle porte Hitler au pouvoir (30 janvier 1933) et favorise les dictatures latino-américaines (Estado Novo, 1937).',
    },
  ],

  'regimes-totalitaires': [
    {
      id: 'hist-tot-qd-1',
      notion: 'Comparer les 3 projets d’« Homme nouveau »',
      formulaUsed: 'URSS = Prolétaire · Italie = Guerrier soumis à l’État · Allemagne = Aryen de la « race supérieure »',
      prompt:
        'Quel tableau distingue sans erreur le projet idéologique et le modèle d’« Homme nouveau » propres à chacun des trois régimes totalitaires ?',
      choices: [
        'URSS : l’Aryen conquérant · Italie : le prolétaire marxiste · Allemagne : le guerrier héritier de Rome.',
        'URSS, Italie et Allemagne partagent exactement la même idéologie antisémite et collectiviste dès 1922.',
        'URSS : le bourgeois entrepreneur · Italie : le Koulak · Allemagne : le citoyen démocrate de Weimar.',
        'URSS : le prolétaire (ouvrier/kolkhozien) construisant le communisme · Italie : le guerrier viril et discipliné soumis à l’État · Allemagne : l’Aryen de la « race supérieure » (pureté raciale et Lebensraum).',
      ],
      correctIndex: 3,
      howToApply: [
        'Étape 1 : Poser le point commun structurel : les trois régimes veulent façonner un « Homme nouveau » effacé au profit du collectif (sport, jeunesse, propagande).',
        'Étape 2 : Ne jamais confondre leurs idéologies, qui sont ennemies : lutte des classes et propriété collective en URSS (ennemis : bourgeoisie, Koulaks) vs ultranationalisme romain en Italie (ennemis : communistes, démocrates) vs racisme biologique, antisémitisme et eugénisme en Allemagne (Mein Kampf).',
        'Étape 3 : Privilégier en copie un plan thématique comparatif plutôt qu’un catalogue pays par pays.',
      ],
      keyTakeaway:
        'Mêmes méthodes d’embrigadement, mais trois idéologies distinctes et rivales : prolétaire soviétique, guerrier fasciste et Aryen nazi.',
    },
    {
      id: 'hist-tot-qd-2',
      notion: 'Identifier les instruments et étapes de la terreur de masse',
      formulaUsed: 'URSS : NKVD · Goulag · Grande Terreur (1937–1938) | Allemagne : Gestapo/SS · Nuremberg (1935) · Nuit de Cristal (1938) | Italie : OVRA',
      prompt:
        'Dans une étude critique de document, quelle association entre régime, police politique et événement répressif est rigoureusement exacte ?',
      choices: [
        'URSS : Gestapo et lois de Nuremberg (1935) ; Allemagne : NKVD et Grande Terreur (1937–1938).',
        'URSS : NKVD, troïkas et Goulag lors de la Grande Terreur (1937–1938 : 750 000 exécutions, 800 000 déportations) ; Allemagne : Gestapo/SS, Nuit des Longs Couteaux (juin 1934), lois de Nuremberg (1935) et Nuit de Cristal (9–10 nov. 1938).',
        'Italie : Komsomol et Nuit de Cristal (1938) ; URSS : OVRA et autodafés de Berlin.',
        'Allemagne : OVRA et collectivisation forcée des terres ; Italie : Goulag et boycott d’avril 1933.',
      ],
      correctIndex: 1,
      howToApply: [
        'Étape 1 : Vérifier les sigles par régime : URSS (PCUS, NKVD, Komsomol, Goulag) ; Italie (PNF, OVRA, Fils de la Louve) ; Allemagne (NSDAP, Gestapo/SS, Jeunesses hitlériennes).',
        'Étape 2 : Situer la Grande Terreur stalinienne en 1937–1938 (750 000 exécutions, 800 000 déportations au Goulag).',
        'Étape 3 : Restituer la gradation antisémite nazie : boycott d’avril 1933 → lois de Nuremberg (1935) → Nuit de Cristal (9–10 novembre 1938).',
      ],
      keyTakeaway:
        'La terreur de masse combine police secrète, élimination des opposants et camps — chaque sigle et chaque date doivent être attribués au bon régime.',
    },
    {
      id: 'hist-tot-qd-3',
      notion: 'Analyser la marche à la guerre (1936–1939)',
      formulaUsed: '1936 (Rhénanie, Axe, Espagne) → 1937 (Guernica) → 1938 (Anschluss, Sudètes) → mai 1939 (Pacte d’Acier) → 23 août 1939 (Pacte germano-soviétique)',
      prompt:
        'Quelle séquence chronologique restitue exactement l’enchaînement de la marche à la guerre en Europe entre 1936 et août 1939 ?',
      choices: [
        'Remilitarisation de la Rhénanie et début de la guerre d’Espagne (1936) → bombardement de Guernica (26 avril 1937) → Anschluss (mars 1938) → Pacte d’Acier (mai 1939) → Pacte germano-soviétique (23 août 1939).',
        'Pacte germano-soviétique (1936) → Anschluss (1937) → guerre d’Espagne (1938) → retrait allemand de la SDN (1939).',
        'Bombardement de Guernica (1935) → Pacte d’Acier (1936) → remilitarisation de la Rhénanie (1938) → invasion de l’Éthiopie (août 1939).',
        'Anschluss (1936) → Axe Rome-Berlin (1938) → Pacte germano-soviétique (mai 1939) → Pacte d’Acier (août 1939).',
      ],
      correctIndex: 0,
      howToApply: [
        'Étape 1 : Distinguer les alliances par date : Axe Rome-Berlin (1936), Pacte d’Acier italo-allemand (mai 1939) et Pacte germano-soviétique de non-agression (23 août 1939).',
        'Étape 2 : Montrer le rôle de la guerre d’Espagne (1936–1939) : affrontement idéologique (Allemagne/Italie pour Franco, Guernica le 26 avril 1937 ; URSS et Brigades internationales pour les Républicains ; non-intervention franco-britannique).',
        'Étape 3 : Souligner que le Pacte germano-soviétique du 23 août 1939 est un accord tactique et temporaire qui ouvre directement la voie à l’invasion de la Pologne.',
      ],
      keyTakeaway:
        'Face à la non-intervention des démocraties et à l’impuissance de la SDN, les coups de force de l’Axe puis le pacte tactique du 23 août 1939 précipitent l’Europe dans la guerre.',
    },
  ],

  'seconde-guerre-mondiale': [
    {
      id: 'hist-sgm-qd-1',
      notion: 'Distinguer guerre totale et guerre d’anéantissement',
      formulaUsed: 'Guerre totale (mobilisation globale civils/militaires) ≠ Guerre d’anéantissement (extermination raciale/idéologique)',
      prompt:
        'Qu’est-ce qui distingue spécifiquement la « guerre d’anéantissement » de la simple « guerre totale » durant la Seconde Guerre mondiale ?',
      choices: [
        'La guerre d’anéantissement vise non seulement la défaite militaire, mais la destruction physique, raciale ou idéologique de populations entières (opération Barbarossa, Einsatzgruppen, Solution finale décidée à Wannsee le 20 janvier 1942).',
        'La guerre d’anéantissement désigne uniquement l’usage des chars et de l’aviation pendant la Blitzkrieg de mai 1940.',
        'La guerre totale ne concerne que les soldats au front, tandis que la guerre d’anéantissement ne touche que le Pacifique.',
        'Les deux expressions sont strictement synonymes et renvoient toutes deux à la mobilisation industrielle du Victory Program.',
      ],
      correctIndex: 0,
      howToApply: [
        'Étape 1 : Définir la guerre totale : mobilisation de toutes les ressources économiques, technologiques et humaines (ex. Victory Program de janv. 1942, bombardements stratégiques).',
        'Étape 2 : Définir la guerre d’anéantissement : projet raciste et idéologique visant l’extermination de populations civiles (15 millions de civils soviétiques morts, 6 millions de Juifs dans la Shoah, génocide des Tziganes).',
        'Étape 3 : Distinguer les étapes du génocide : ghettos (1939–1940) → Shoah par balles via les Einsatzgruppen (août 1941) → conférence de Wannsee (20 janv. 1942) et centres d’extermination (Auschwitz-Birkenau).',
      ],
      keyTakeaway:
        'Toute guerre d’anéantissement est totale, mais elle franchit un seuil supplémentaire : la destruction planifiée de groupes humains au nom d’une idéologie raciale.',
    },
    {
      id: 'hist-sgm-qd-2',
      notion: 'Situer le tournant de 1942–1943 sur les 3 théâtres',
      formulaUsed: 'Tournant 1942–1943 : Pacifique = Midway (juin 1942) · Afrique du Nord = El-Alamein (3 nov. 1942) · Est = Stalingrad (2 fév. 1943)',
      prompt:
        'Quelle triade de batailles et de dates correspond exactement au tournant stratégique de 1942–1943 sur les trois grands théâtres d’opérations ?',
      choices: [
        'Pacifique : Pearl Harbor (déc. 1941) · Afrique du Nord : Overlord (juin 1944) · Est : Barbarossa (juin 1941).',
        'Pacifique : Hiroshima (août 1945) · Afrique du Nord : Dunkerque (mai 1940) · Est : Bagration (1944).',
        'Pacifique : Midway (juin 1942) · Afrique du Nord : El-Alamein (3 novembre 1942) · Front de l’Est : Stalingrad (capitulation allemande le 2 février 1943).',
        'Pacifique : Iwo Jima (fév. 1945) · Afrique du Nord : Dragoon (août 1944) · Est : jonction sur l’Elbe (avril 1945).',
      ],
      correctIndex: 2,
      howToApply: [
        'Étape 1 : Relier le renversement du rapport de forces à l’entrée en guerre des États-Unis (7 déc. 1941) et au Victory Program (janv. 1942).',
        'Étape 2 : Associer chaque théâtre à sa victoire charnière : Midway (juin 1942, puis Guadalcanal) dans le Pacifique ; El-Alamein (3 nov. 1942, suivi du débarquement du 8 nov.) en Afrique du Nord ; Stalingrad (2 fév. 1943, VIe armée de von Paulus) sur le front de l’Est.',
        'Étape 3 : Ne pas confondre ce tournant (1942–1943) avec les offensives finales de 1944–1945 (Overlord, Dragoon, Bagration, Hiroshima/Nagasaki).',
      ],
      keyTakeaway:
        'Midway (juin 1942), El-Alamein (3 nov. 1942) et Stalingrad (2 fév. 1943) stoppent l’expansion de l’Axe et ouvrent la phase des victoires alliées.',
    },
    {
      id: 'hist-sgm-qd-3',
      notion: 'Opposer collaboration de Vichy et Résistance / CNR',
      formulaUsed: 'Vichy : 10 juil. 1940 · Montoire (oct. 1940) · Vel’ d’Hiv (16 juil. 1942) · Milice/STO (1943) ↔ Résistance : 18 juin 1940 · Jean Moulin / CNR (1943)',
      prompt:
        'Quelle affirmation oppose avec exactitude le régime de Vichy (collaboration d’État) et la Résistance en France entre 1940 et 1944 ?',
      choices: [
        'La rafle du Vel’ d’Hiv (16 juillet 1942) a été menée exclusivement par la Wehrmacht malgré l’opposition du gouvernement de Vichy.',
        'Le général de Gaulle signe l’armistice à Rethondes le 22 juin 1940 avant de créer le Conseil national de la Résistance (CNR) à Vichy.',
        'La Milice et le STO sont institués par le GPRF en août 1944 pour préparer la Libération de Paris.',
        'Vichy engage la collaboration d’État (Montoire, oct. 1940 ; rafle du Vel’ d’Hiv par la police française, 16 juil. 1942 ; Milice et STO en 1943), tandis que la Résistance s’organise autour de l’appel du 18 juin 1940 et de l’unification du CNR par Jean Moulin en 1943.',
      ],
      correctIndex: 3,
      howToApply: [
        'Étape 1 : Dater la rupture de 1940 : appel du 18 juin (de Gaulle, BBC) vs armistice de Rethondes (22 juin) et pleins pouvoirs à Pétain (10 juillet, Révolution nationale « Travail, Famille, Patrie »).',
        'Étape 2 : Qualifier juridiquement et historiquement Vichy : collaboration d’État (Montoire, oct. 1940), antisémitisme d’État (statut des Juifs dès oct. 1940, rafle du Vel’ d’Hiv menée par la police française le 16 juil. 1942 : ~13 000 Juifs), radicalisation (Milice janv. 1943, STO fév. 1943).',
        'Étape 3 : Relier Résistance extérieure (France libre / FFL) et intérieure (unifiée par Jean Moulin au sein du CNR en 1943), débouchant sur la Libération de Paris (août 1944) et le GPRF.',
      ],
      keyTakeaway:
        'Vichy mène une collaboration d’État active (Montoire, Vel’ d’Hiv, Milice, STO), combattue par une Résistance extérieure et intérieure unifiée par Jean Moulin au sein du CNR.',
    },
  ],

  // ── GÉOGRAPHIE ─────────────────────────────────────────────────────────────
  'mers-oceans-mondialisation': [
    {
      id: 'geo-mom-qd-1',
      notion: 'Exploiter les chiffres clés des flux matériels et immatériels',
      formulaUsed: '90 % des flux commerciaux par mer · 99 % des flux immatériels par 1,3 million de km de câbles sous-marins (40 % GAFAM)',
      prompt:
        'En comparant une carte du trafic maritime mondial et une carte des câbles sous-marins, quelle analyse chiffrée est parfaitement exacte ?',
      choices: [
        '99 % des marchandises transitent par mer, tandis que 90 % des données numériques passent par satellite.',
        'Les câbles sous-marins évitent les grandes routes maritimes et sont financés à 100 % par l’ONU.',
        '90 % des flux commerciaux mondiaux empruntent la mer et 99 % des flux immatériels transitent par 1,3 million de km de câbles sous-marins (dont 40 % commandés par les GAFAM), selon les mêmes grands axes.',
        'Les mers ne supportent que 40 % du commerce mondial, le reste étant acheminé par voie aérienne entre l’Afrique et l’Europe.',
      ],
      correctIndex: 2,
      howToApply: [
        'Étape 1 : Ne jamais inverser les deux pourcentages clés : 90 % pour les flux matériels (commerce mondial), 99 % pour les flux immatériels (données, internet, capitaux).',
        'Étape 2 : Préciser les acteurs et supports : conteneurisation et gigantisme naval (> 21 000 conteneurs) côté marchandises ; 1,3 million de km de câbles sous-marins dont 40 % commandés par les GAFAM (ex. Marea, 2018) côté numérique.',
        'Étape 3 : Mettre en évidence la superposition spatiale des deux réseaux entre les trois grands pôles (Amérique du Nord, Europe, Asie-Pacifique).',
      ],
      keyTakeaway:
        'Flux matériels (90 %) et flux immatériels (99 %) se superposent sur les mêmes grandes routes océaniques, faisant des mers la colonne vertébrale de la mondialisation.',
    },
    {
      id: 'geo-mom-qd-2',
      notion: 'Localiser et caractériser les passages stratégiques',
      formulaUsed: 'Ormuz (40 % du pétrole) · Malacca (Asie-océan Indien) · Bab el-Mandeb & Suez (élargi 2015, 97 navires/j)',
      prompt:
        'Quel passage stratégique concentre à lui seul environ 40 % du trafic mondial de pétrole, et quel détroit situé en mer Rouge fragilise directement l’accès au canal de Suez lors de crises géopolitiques ?',
      choices: [
        'Le détroit d’Ormuz (40 % du pétrole mondial) et le détroit de Bab el-Mandeb (attaques des Houthis perturbant la route de Suez).',
        'Le canal de Panama (40 % du pétrole mondial) et le détroit de Gibraltar (qui commande l’entrée de la mer de Chine).',
        'Le détroit de Malacca (40 % du pétrole mondial) et la route du Nord-Ouest (qui relie directement la Méditerranée à la mer Rouge).',
        'Le détroit de Bab el-Mandeb (40 % du pétrole mondial) et le détroit d’Ormuz (qui débouche sur l’océan Atlantique).',
      ],
      correctIndex: 0,
      howToApply: [
        'Étape 1 : Mémoriser le rôle exact de chaque verrou : Ormuz (sortie du golfe Persique, 40 % du trafic pétrolier mondial), Malacca (entre océan Indien et mer de Chine), Bab el-Mandeb (entrée sud de la mer Rouge) et Gibraltar (entrée ouest de la Méditerranée).',
        'Étape 2 : Relier Bab el-Mandeb au canal de Suez (élargi en 2015 pour accueillir jusqu’à 97 navires/jour contre 49 auparavant) : une crise à Bab el-Mandeb détourne le trafic de Suez.',
        'Étape 3 : Rappeler l’ordre de grandeur global : 30 % du commerce mondial et 90 % du commerce chinois passent par des détroits.',
      ],
      keyTakeaway:
        'Les détroits et canaux (Ormuz, Malacca, Bab el-Mandeb, Suez, Panama) sont des verrous vitaux où se concentrent à la fois les flux et les vulnérabilités géopolitiques.',
    },
    {
      id: 'geo-mom-qd-3',
      notion: 'Recompositions maritimes : Chine (15/20 ports) et routes arctiques',
      formulaUsed: 'Chine : 15 des 20 plus grands ports (vs 4 en 2000), Nouvelles routes de la soie (2013) · Arctique : -40 % de temps (été uniquement)',
      prompt:
        'Quelle analyse synthétise le mieux les deux grandes recompositions maritimes actuelles (essor chinois et ouverture des routes arctiques) ?',
      choices: [
        'La Chine est devenue la première puissance militaire navale devant les États-Unis, et les routes arctiques sont déjà navigables toute l’année sans danger.',
        'La Chine compte désormais 15 des 20 plus grands ports mondiaux (contre 4 en 2000) et déploie depuis 2013 les Nouvelles routes de la soie (1re puissance commerciale maritime, les États-Unis restant 1re puissance militaire navale), tandis que les routes arctiques offriraient -40 % de temps Asie–Europe mais restent estivales et dangereuses.',
        'L’Afrique et l’Amérique du Sud concentrent aujourd’hui 15 des 20 plus grands ports mondiaux grâce à la conteneurisation.',
        'Les routes arctiques du Nord-Est et du Nord-Ouest allongent le trajet Asie–Europe de 40 % par rapport au canal de Suez.',
      ],
      correctIndex: 1,
      howToApply: [
        'Étape 1 : Mobiliser les chiffres de basculement vers l’Asie orientale : 15 des 20 plus grands ports mondiaux sont chinois (contre 4 en 2000), appuyés par les Nouvelles routes de la soie lancées par Xi Jinping en 2013.',
        'Étape 2 : Maintenir la nuance géopolitique : la Chine est la 1re puissance commerciale maritime, mais les États-Unis demeurent la 1re puissance militaire navale.',
        'Étape 3 : Nuancer l’essor des routes arctiques (Nord-Est le long de la Russie, Nord-Ouest au Canada) : gain de temps de 40 % par rapport à Suez, mais praticabilité limitée à l’été et risque élevé lié aux icebergs.',
      ],
      keyTakeaway:
        'La mondialisation maritime se recompose autour de la suprématie portuaire chinoise (15/20 ports) et de l’ouverture encore saisonnière et risquée des routes polaires (-40 % de temps).',
    },
  ],

  'mers-oceans-appropriation': [
    {
      id: 'geo-moa-qd-1',
      notion: 'Appliquer le découpage juridique de Montego Bay (1982)',
      formulaUsed: '12 milles = Eaux territoriales (souveraineté totale) · 200 milles = ZEE (souveraineté économique + libre circulation) · > 200 milles = Haute mer',
      prompt:
        'Un porte-conteneurs étranger navigue à 150 milles nautiques des côtes d’un État riverain, tandis qu’un chalutier étranger souhaite y pêcher sans autorisation. Que prévoit la Convention de Montego Bay (1982) ?',
      choices: [
        'À 150 milles, on se trouve en haute mer : le chalutier étranger peut pêcher librement sans accord de l’État riverain.',
        'À 150 milles, on est dans les eaux territoriales : l’État riverain peut interdire le passage du porte-conteneurs.',
        'À 150 milles, seul l’ONU autorise la navigation commerciale, tandis que la pêche est ouverte à tous.',
        'À 150 milles, on est dans la ZEE (jusqu’à 200 milles) : le porte-conteneurs bénéficie de la libre circulation, mais le chalutier étranger n’a pas le droit de pêcher car l’État riverain détient la souveraineté économique exclusive sur les ressources.',
      ],
      correctIndex: 3,
      howToApply: [
        'Étape 1 : Situer la distance par rapport aux seuils de Montego Bay (1982) : 0–12 milles = eaux territoriales ; 12–200 milles = ZEE ; jusqu’à 350 milles = extension possible du plateau continental (sol/sous-sol, sur validation ONU) ; au-delà de 200 milles = haute mer.',
        'Étape 2 : Appliquer le régime de la ZEE : monopole économique de l’État riverain (pêche, hydrocarbures, minerais), mais maintien de la libre circulation des navires et de la pose de câbles sous-marins.',
        'Étape 3 : Ne jamais confondre souveraineté totale (12 milles) et souveraineté économique (200 milles).',
      ],
      keyTakeaway:
        'Dans sa ZEE (jusqu’à 200 milles), un État contrôle exclusivement les ressources économiques, mais ne peut pas bloquer la libre circulation maritime.',
    },
    {
      id: 'geo-moa-qd-2',
      notion: 'Analyser les rivalités et la gouvernance dans l’océan Arctique',
      formulaUsed: '5 États riverains (Russie, Canada, États-Unis, Norvège, Danemark) + Chine + Inuits/ONG · Conseil de l’Arctique (1996)',
      prompt:
        'Pourquoi l’océan Arctique illustre-t-il à la fois des rivalités d’appropriation et une tentative de gouvernance coopérative ?',
      choices: [
        'Parce qu’il est régi par un traité interdisant toute exploitation économique, comme en Antarctique, sans aucun État riverain.',
        'Parce que le recul de la banquise ouvre l’accès aux ressources et aux routes polaires (-40 % de temps), poussant les 5 États riverains (Russie, Canada, États-Unis, Norvège, Danemark via le Groenland) à revendiquer l’extension de leur plateau continental (dorsale de Lomonossov) et la Chine à s’y intéresser, malgré la coopération encadrée par le Conseil de l’Arctique (1996).',
        'Parce que seuls la Russie et le Japon sont riverains de l’Arctique et se partagent la route du Nord-Ouest.',
        'Parce que le Conseil de l’Arctique (1996) dispose d’une flotte militaire chargée d’interdire les brise-glaces russes.',
      ],
      correctIndex: 1,
      howToApply: [
        'Étape 1 : Identifier le moteur géographique : le réchauffement climatique fait reculer la banquise estivale, rendant accessibles hydrocarbures offshore, minerais et routes du Nord-Est / Nord-Ouest.',
        'Étape 2 : Classer les acteurs : 5 États riverains (Russie, Canada, États-Unis, Norvège, Danemark/Groenland), puissances non riveraines (Chine et sa « Route de la soie polaire »), peuples autochtones (Inuits) et ONG.',
        'Étape 3 : Articuler tensions (revendications sur la dorsale de Lomonossov, bases et brise-glaces russes, tensions Russie/OTAN) et coopération (Conseil de l’Arctique créé en 1996).',
      ],
      keyTakeaway:
        'L’Arctique concentre les trois enjeux maritimes : appropriation (extensions de plateaux continentaux), circulation (routes polaires) et fragilité environnementale sous gouvernance encore précaire.',
    },
    {
      id: 'geo-moa-qd-3',
      notion: 'Articuler exploitation maritime et protection environnementale',
      formulaUsed: 'Pressions (32 % surpêche, pollutions, nodules) ↔ Leviers : AMP/quotas dans les ZEE + réglementation ONU en haute mer',
      prompt:
        'Quelle affirmation articule le plus rigoureusement les logiques d’appropriation, d’exploitation et de protection des milieux marins ?',
      choices: [
        'La création d’une ZEE interdit automatiquement toute protection écologique, qui n’est possible qu’en haute mer.',
        'La surpêche a disparu depuis la Convention de Montego Bay (1982) grâce aux navires-usines.',
        'L’appropriation n’est pas toujours opposée à la protection : un État peut créer des Aires marines protégées (AMP) et des quotas dans sa ZEE face à la surpêche (32 % des stocks surexploités), alors que la haute mer reste plus difficile à protéger et exige la coopération encadrée par l’ONU.',
        'Les nodules polymétalliques des grands fonds appartiennent exclusivement aux GAFAM qui posent les câbles sous-marins.',
      ],
      correctIndex: 2,
      howToApply: [
        'Étape 1 : Quantifier les menaces environnementales liées à la maritimisation : 32 % des stocks de poissons surexploités (contre 10 % en 1974), pollutions plastiques, dégazages, marées noires, acidification et projets miniers en grands fonds.',
        'Étape 2 : Distinguer les échelles de protection : à l’échelle nationale/régionale (dans les ZEE), création d’Aires marines protégées (AMP) et de quotas de pêche ; à l’échelle internationale (haute mer et fonds marins), réglementation et accords sous l’égide de l’ONU.',
        'Étape 3 : Éviter le piège d’opposer mécaniquement appropriation et protection : la souveraineté dans la ZEE est aussi un outil juridique de protection, contrairement à la haute mer sans souveraineté étatique.',
      ],
      keyTakeaway:
        'Protéger les océans face à la surpêche (32 %) et aux pollutions combine action des États dans leurs ZEE (AMP, quotas) et gouvernance onusienne en haute mer.',
    },
  ],
};
