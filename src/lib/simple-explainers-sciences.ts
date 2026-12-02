import type { SimpleExplainersBySlug } from '@/lib/simple-explainers';

export const SIMPLE_EXPLAINERS_SCIENCES: SimpleExplainersBySlug = {
  suites: [
    {
      id: 'suites-exp-1',
      formulaOrNotion: 'Récurrence & Inégalité de Bernoulli $(1+a)^n \\ge 1 + na$',
      visual: 'domino',
      inPlainFrench:
        'La récurrence, c’est exactement une file infinie de dominos : tu pousses le premier domino (initialisation au rang $n_0$), puis tu prouves que si un domino quelconque tombe, il fait forcément tomber le suivant (hérédité). Résultat : toute la file tombe ! L’inégalité de Bernoulli $(1+a)^n \\ge 1 + na$ (pour $a > 0$) dit simplement que les intérêts composés rapportent toujours au moins autant que des intérêts simples.',
      whenToUse:
        'Dès que l’énoncé dit « Montrer que pour tout entier naturel $n$… » (une formule explicite, une inégalité ou un encadrement) ou quand tu veux minorer une puissance $(1+a)^n$ pour prouver qu’elle tend vers $+\\infty$.',
      realExample:
        'Un livret placé à $5\\,\\%$ par an ($a = 0{,}05$) pendant $10$ ans : en intérêts simples tu gagnes $1 + 10 \\times 0{,}05 = 1{,}50$ (soit $+50\\,\\%$). En intérêts composés, $(1{,}05)^{10} \\approx 1{,}63 \\ge 1{,}50$. Plus tu attends, plus l’écart explose.',
    },
    {
      id: 'suites-exp-2',
      formulaOrNotion: 'Suite géométrique $u_n = u_0 \\times q^n$ et sa limite',
      visual: 'curve',
      inPlainFrench:
        'Une suite géométrique, c’est une photocopieuse qui zoome toujours du même facteur $q$ à chaque étape. Si $q > 1$, ça grossit sans limite vers $+\\infty$. Si $-1 < q < 1$, ça rétrécit à chaque copie jusqu’à s’écraser sur $0$. Si $q \\le -1$, ça rebondit d’un signe à l’autre sans jamais se stabiliser.',
      whenToUse:
        'Dès qu’un phénomène augmente ou diminue d’un même pourcentage à chaque étape (population, remboursement, décroissance radioactive) ou pour étudier une suite auxiliaire $v_n = u_n - L$.',
      realExample:
        'Un médicament perd $20\\,\\%$ de sa concentration chaque heure : il reste $80\\,\\%$ à chaque heure, donc $q = 0{,}8$. Comme $-1 < 0{,}8 < 1$, la dose $u_n = u_0 \\times 0{,}8^n$ tend vers $0$ : le corps finit par tout éliminer.',
    },
    {
      id: 'suites-exp-3',
      formulaOrNotion: 'Théorème de convergence monotone & théorème des gendarmes',
      visual: 'balance',
      inPlainFrench:
        'Convergence monotone : si tu montes un escalier sans jamais redescendre (suite croissante) et qu’il y a un plafond au-dessus de ta tête (suite majorée), tu es obligé de finir par te rapprocher d’une hauteur limite $L$. Gendarmes : si tu marches coincé entre deux personnes qui vont toutes les deux au même point $L$, tu arrives forcément en $L$ aussi.',
      whenToUse:
        'Convergence monotone : quand tu ne connais pas la formule explicite de $u_n$ mais que tu as prouvé qu’elle est croissante et majorée (ou décroissante et minorée). Gendarmes : dès qu’un terme oscillant comme $(-1)^n$ ou $\\cos(n)$ bloque le calcul direct.',
      realExample:
        'Pour $u_n = \\frac{\\cos(n)}{n}$, comme $-1 \\le \\cos(n) \\le 1$, on coince la suite entre $-\\frac{1}{n}$ et $+\\frac{1}{n}$. Les deux « gendarmes » tendent vers $0$, donc $u_n$ converge vers $0$.',
    },
  ],

  'geometrie-espace': [
    {
      id: 'geometrie-espace-exp-1',
      formulaOrNotion: 'Produit scalaire $\\overrightarrow{u} \\cdot \\overrightarrow{v} = xx\' + yy\' + zz\' = 0$',
      visual: 'map',
      inPlainFrench:
        'Le produit scalaire mesure à quel point deux vecteurs « vont dans le même sens ». Le cas star du Bac, c’est quand il vaut $0$ : les deux directions sont parfaitement perpendiculaires (orthogonales). Dans un repère orthonormé, il suffit de multiplier les coordonnées deux à deux et d’additionner.',
      whenToUse:
        'Pour prouver qu’un triangle est rectangle, que deux droites sont orthogonales, qu’une droite est perpendiculaire à un plan (en testant deux vecteurs directeurs du plan) ou pour calculer un angle entre deux vecteurs.',
      realExample:
        'Avec $\\overrightarrow{u}(2 ; -1 ; 3)$ et $\\overrightarrow{v}(1 ; 5 ; 1)$, on calcule $2\\times 1 + (-1)\\times 5 + 3\\times 1 = 2 - 5 + 3 = 0$. Les deux poutres représentées par $\\overrightarrow{u}$ et $\\overrightarrow{v}$ forment un angle droit parfait.',
    },
    {
      id: 'geometrie-espace-exp-2',
      formulaOrNotion: 'Représentation paramétrique d’une droite dans l’espace',
      visual: 'beam',
      inPlainFrench:
        'Imagine un drone qui part d’un point de départ $A(x_A ; y_A ; z_A)$ et qui avance en ligne droite avec une vitesse constante $\\overrightarrow{u}(a ; b ; c)$. Le paramètre $t$ est simplement le chronomètre : à l’instant $t$, le drone se trouve en $(x_A + at ; y_A + bt ; z_A + ct)$.',
      whenToUse:
        'Dès que tu dois trouver le point d’intersection d’une droite avec un plan (tu remplaces $x, y, z$ dans l’équation du plan pour trouver $t$) ou vérifier si un point appartient à une droite.',
      realExample:
        'Un faisceau laser part de $A(1 ; 0 ; 2)$ selon $\\overrightarrow{u}(2 ; -1 ; 1)$ : sa position est $x = 1 + 2t$, $y = -t$, $z = 2 + t$. S’il touche le sol $z = 0$, alors $2 + t = 0 \\Rightarrow t = -2$, ce qui donne immédiatement les coordonnées du point d’impact.',
    },
    {
      id: 'geometrie-espace-exp-3',
      formulaOrNotion: 'Équation d’un plan $ax + by + cz + d = 0$ & vecteur normal $\\overrightarrow{n}$',
      visual: 'prism',
      inPlainFrench:
        'Un plan dans l’espace, c’est comme un plateau de table infini. Pour savoir comment il est incliné, il suffit de planter un bâton parfaitement à la verticale dessus : c’est le vecteur normal $\\overrightarrow{n}(a ; b ; c)$. Magie : ses coordonnées se lisent directement devant $x$, $y$ et $z$ !',
      whenToUse:
        'Pour écrire l’équation d’un plan connaissant un point et un vecteur normal, pour savoir si deux plans sont parallèles ($\\overrightarrow{n}_1$ et $\\overrightarrow{n}_2$ colinéaires) ou perpendiculaires ($\\overrightarrow{n}_1 \\cdot \\overrightarrow{n}_2 = 0$), ou pour calculer la distance d’un point à un plan.',
      realExample:
        'Le plan $2x - 3y + z - 5 = 0$ a pour vecteur normal $\\overrightarrow{n}(2 ; -3 ; 1)$. Si on cherche le projeté orthogonal d’un point $M$ sur ce plan, on trace la droite passant par $M$ de direction $\\overrightarrow{n}$ et on cherche où elle perce le plan.',
    },
  ],

  denombrement: [
    {
      id: 'denombrement-exp-1',
      formulaOrNotion: '$k$-uplets ($n^k$), Arrangements vs Combinaisons $\\binom{n}{k}$',
      visual: 'decision',
      inPlainFrench:
        'Pose-toi toujours deux questions simples : « L’ordre compte-t-il ? » et « Peut-on répéter ? ». Ordre + répétition = code PIN ($n^k$). Ordre sans répétition = podium de course (arrangements). Sans ordre et sans répétition = poignée de cartes ou équipe de foot : on utilise la combinaison $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$.',
      whenToUse:
        'Pour tout problème de tirage (simultané = combinaison, successif avec remise = $k$-uplet, successif sans remise = arrangement) ou de constitution de comités, codes et grilles.',
      realExample:
        'Dans une classe de $30$ élèves : un code à $3$ chiffres parmi $10$ donne $10^3 = 1000$ codes ; un podium (1er, 2e, 3e) parmi $30$ élèves donne $30 \\times 29 \\times 28 = 24\\,360$ podiums ; une délégation de $3$ élèves sans rôle précis donne $\\binom{30}{3} = 4060$ groupes.',
    },
    {
      id: 'denombrement-exp-2',
      formulaOrNotion: 'Permutations $n!$ et nombre de parties d’un ensemble ($2^n$)',
      visual: 'domino',
      inPlainFrench:
        'La factorielle $n!$, c’est le nombre de façons de mélanger $n$ objets distincts sur une étagère : $n$ choix pour la 1re place, puis $n-1$, etc. Quant à $2^n$, c’est le nombre total de sous-ensembles : pour chacun des $n$ éléments, tu as un interrupteur à $2$ positions (je le prends / je ne le prends pas).',
      whenToUse:
        'Utilise $n!$ pour les anagrammes sans lettres répétées et les classements complets. Utilise $2^n$ pour compter tous les menus possibles, tous les mots binaires de longueur $n$ ou toutes les parties d’un ensemble.',
      realExample:
        'Pour ranger $5$ livres différents sur une étagère : $5! = 120$ ordres possibles. Dans une pizzeria proposant $6$ ingrédients en option, chaque ingrédient est pris ou non : il y a $2^6 = 64$ pizzas différentes (y compris la nature sans garniture).',
    },
    {
      id: 'denombrement-exp-3',
      formulaOrNotion: 'Relation de Pascal $\\binom{n}{k} + \\binom{n}{k+1} = \\binom{n+1}{k+1}$',
      visual: 'timeline',
      inPlainFrench:
        'Tu veux choisir une équipe de $k+1$ joueurs parmi $n+1$ candidats, dont ton ami Léo. Il y a deux cas qui ne se mélangent jamais : soit Léo est pris (il reste $k$ joueurs à choisir parmi $n$, soit $\\binom{n}{k}$), soit Léo n’est pas pris (il faut choisir les $k+1$ joueurs parmi les $n$ autres, soit $\\binom{n}{k+1}$). En additionnant les deux cas, tu retrouves toutes les équipes !',
      whenToUse:
        'Pour construire le triangle de Pascal de tête sans calculatrice, simplifier une somme de coefficients binomiaux ou compter des chemins sur une grille (droite / haut).',
      realExample:
        'Choisir $3$ délégués parmi $5$ élèves : $\\binom{5}{3} = \\binom{4}{2} + \\binom{4}{3} = 6 + 4 = 10$ groupes possibles.',
    },
  ],

  'limites-fonctions': [
    {
      id: 'limites-fonctions-exp-1',
      formulaOrNotion: 'Formes indéterminées ($\\frac{\\infty}{\\infty}$, $\\infty - \\infty$) & terme dominant',
      visual: 'balance',
      inPlainFrench:
        'Une forme indéterminée, ce n’est pas « impossible », c’est un bras de fer entre deux géants ! Quand $x \\to +\\infty$, dans un polynôme ou une fraction, seul le terme de plus haut degré compte vraiment : les autres sont des moustiques à côté d’un éléphant. On met le terme dominant en facteur pour voir qui gagne.',
      whenToUse:
        'Dès que tu tombes sur $\\frac{\\infty}{\\infty}$, $\\infty - \\infty$, $0 \\times \\infty$ ou $\\frac{0}{0}$ : factorise par le terme le plus fort (ou multiplie par la quantité conjuguée s’il y a une racine carrée).',
      realExample:
        'Pour $f(x) = \\frac{3x^2 + 5x - 1}{2x^2 - 7}$ quand $x \\to +\\infty$, factorise par $x^2$ : $f(x) = \\frac{3 + \\frac{5}{x} - \\frac{1}{x^2}}{2 - \\frac{7}{x^2}} \\to \\frac{3}{2}$. À $x = 1000$, $3x^2 = 3\\,000\\,000$ écrase totalement le $-1$.',
    },
    {
      id: 'limites-fonctions-exp-2',
      formulaOrNotion: 'Asymptotes verticale ($x = a$) et horizontale ($y = L$)',
      visual: 'curve',
      inPlainFrench:
        'Une asymptote, c’est une droite « mur invisible » que la courbe longe de plus en plus près sans jamais s’en éloigner. Mur vertical $x = a$ : la courbe s’envole vers $\\pm\\infty$ quand on approche d’une valeur interdite $a$. Plafond horizontal $y = L$ : quand $x$ part à l’infini, la courbe se stabilise à l’altitude $L$.',
      whenToUse:
        'Dès que l’énoncé demande « Interpréter graphiquement ce résultat » juste après un calcul de limite en $\\pm\\infty$ ou en une valeur interdite.',
      realExample:
        'Un café chaud à $80\\,^\\circ\\text{C}$ posé dans une pièce à $20\\,^\\circ\\text{C}$ a une température $T(t) = 20 + 60e^{-0{,}1t}$. Quand $t \\to +\\infty$, $T(t) \\to 20$ : la droite horizontale $y = 20$ est asymptote, le café ne descendra jamais sous la température ambiante.',
    },
    {
      id: 'limites-fonctions-exp-3',
      formulaOrNotion: 'Croissances comparées : $e^x \\gg x^n \\gg \\ln(x)$',
      visual: 'timeline',
      inPlainFrench:
        'À l’infini, il y a une hiérarchie absolue de vitesse : l’exponentielle $e^x$ est une fusée, les puissances $x^n$ sont des voitures, et le logarithme $\\ln(x)$ est un escargot. Dans un quotient ou un produit en $+\\infty$, c’est toujours le plus rapide qui impose sa limite !',
      whenToUse:
        'Dès que tu as une forme indéterminée mélangeant $e^x$, $x^n$ et $\\ln(x)$ (comme $\\frac{e^x}{x^2}$, $x e^{-x}$ ou $\\frac{\\ln x}{x}$) : cite explicitement « par croissance comparée ».',
      realExample:
        'Pour $x = 100$ : $\\ln(100) \\approx 4{,}6$, $x^2 = 10\\,000$, et $e^{100} \\approx 2{,}7 \\times 10^{43}$. Donc $\\lim_{x \\to +\\infty} \\frac{e^x}{x^2} = +\\infty$ et $\\lim_{x \\to +\\infty} \\frac{\\ln x}{x} = 0$.',
    },
  ],

  'schema-bernoulli': [
    {
      id: 'schema-bernoulli-exp-1',
      formulaOrNotion: 'Loi binomiale $P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}$',
      visual: 'decision',
      inPlainFrench:
        'Tu répètes $n$ fois de façon identique et indépendante une même épreuve à deux issues (Succès de proba $p$, Échec de proba $1-p$). La formule se lit mot à mot : $\\binom{n}{k}$ = le nombre de chemins avec $k$ succès dans l’arbre, $p^k$ = la proba des $k$ succès, et $(1-p)^{n-k}$ = la proba des $n-k$ échecs.',
      whenToUse:
        'Dès qu’un énoncé parle de tirages avec remise, de pièces/dés répétés ou d’un échantillon prélevé dans une très grande population (assimilation à un tirage indépendant). Vérifie toujours les 3 mots clés : identique, indépendant, deux issues.',
      realExample:
        'Un basketteur réussit $70\\,\\%$ de ses lancers francs ($p = 0{,}7$) et tire $5$ fois ($n = 5$). La proba d’en marquer exactement $3$ est $P(X=3) = \\binom{5}{3} \\times 0{,}7^3 \\times 0{,}3^2 = 10 \\times 0{,}343 \\times 0{,}09 \\approx 0{,}309$ (environ $31\\,\\%$).',
    },
    {
      id: 'schema-bernoulli-exp-2',
      formulaOrNotion: 'Espérance $E(X) = np$ et écart-type $\\sigma(X) = \\sqrt{np(1-p)}$',
      visual: 'balance',
      inPlainFrench:
        'L’espérance $E(X) = np$, c’est tout simplement le nombre moyen de succès auquel tu t’attends si tu fais l’expérience un très grand nombre de fois. L’écart-type $\\sigma(X)$ mesure l’amplitude typique des fluctuations autour de cette moyenne : plus il est petit, plus les résultats restent collés à $np$.',
      whenToUse:
        'Quand on demande le nombre moyen attendu de succès, de pièces défectueuses ou de clients, ou pour appliquer l’inégalité de Bienaymé-Tchebychev.',
      realExample:
        'Si tu lances $100$ fois une pièce équilibrée ($n = 100$, $p = 0{,}5$), tu attends en moyenne $E(X) = 50$ fois Pile, avec un écart-type $\\sigma = \\sqrt{100 \\times 0{,}5 \\times 0{,}5} = 5$ : obtenir entre $45$ et $55$ Piles est tout à fait normal.',
    },
    {
      id: 'schema-bernoulli-exp-3',
      formulaOrNotion: 'Événement « au moins un succès » : $P(X \\ge 1) = 1 - (1-p)^n$',
      visual: 'domino',
      inPlainFrench:
        'Calculer « au moins $1$ succès », ça voudrait dire additionner $P(X=1) + P(X=2) + \\dots + P(X=n)$ : beaucoup trop long ! Passe par le contraire : le contraire d’avoir au moins un succès, c’est de tout rater ($X = 0$), qui a pour probabilité $(1-p)^n$.',
      whenToUse:
        'Dès que tu lis « au moins un » et surtout quand on te demande de trouver le nombre minimal d’essais $n$ pour que $P(X \\ge 1) \\ge 0{,}99$ (résolution avec $\\ln$).',
      realExample:
        'À un jeu où chaque ticket a $10\\,\\%$ de chances de gagner ($p = 0{,}1$), la proba de gagner au moins une fois avec $n$ tickets est $1 - 0{,}9^n$. Pour dépasser $90\\,\\%$ de chances, on résout $1 - 0{,}9^n \\ge 0{,}9 \\Leftrightarrow 0{,}9^n \\le 0{,}1 \\Rightarrow n \\ge \\frac{\\ln(0{,}1)}{\\ln(0{,}9)} \\approx 21{,}9$, soit $22$ tickets.',
    },
  ],

  'acides-bases': [
    {
      id: 'acides-bases-exp-1',
      formulaOrNotion: 'Couple acide/base $\\text{AH}/\\text{A}^-$ et transfert de proton $\\text{H}^+$',
      visual: 'balance',
      inPlainFrench:
        'Selon Brønsted, un acide est un « donneur » de proton $\\text{H}^+$ et une base est un « receveur » de proton $\\text{H}^+$. Une réaction acide-base, c’est simplement une passe de ballon : l’acide du couple 1 lance un $\\text{H}^+$ à la base du couple 2. Rien ne se perd, le proton change juste de main.',
      whenToUse:
        'Pour écrire toute équation de réaction acide-base : écris les deux demi-équations $\\text{AH} = \\text{A}^- + \\text{H}^+$, mets le donneur à gauche et le receveur à gauche aussi, puis additionne pour éliminer $\\text{H}^+$.',
      realExample:
        'Dans le vinaigre, l’acide éthanoïque $\\text{CH}_3\\text{COOH}$ donne un $\\text{H}^+$ à l’eau $\\text{H}_2\\text{O}$ (qui joue la base) : $\\text{CH}_3\\text{COOH} + \\text{H}_2\\text{O} \\rightleftharpoons \\text{CH}_3\\text{COO}^- + \\text{H}_3\\text{O}^+$.',
    },
    {
      id: 'acides-bases-exp-2',
      formulaOrNotion: '$\\text{pH} = -\\log\\left(\\frac{[\\text{H}_3\\text{O}^+]}{c^\\circ}\\right)$ : une échelle logarithmique',
      visual: 'curve',
      inPlainFrench:
        'Le $\\text{pH}$ compte l’ordre de grandeur des ions acides $\\text{H}_3\\text{O}^+$ avec un signe moins : plus le $\\text{pH}$ est petit, plus la solution est acide. Attention à l’effet logarithme : baisser le $\\text{pH}$ de $1$ unité, ce n’est pas un petit peu plus acide, c’est $10$ fois plus concentré en $\\text{H}_3\\text{O}^+$ !',
      whenToUse:
        'Pour passer de $[\\text{H}_3\\text{O}^+]$ au $\\text{pH}$ (et inversement $[\\text{H}_3\\text{O}^+] = c^\\circ \\times 10^{-\\text{pH}}$), ou pour vérifier si un acide est fort ($\\text{pH} = -\\log(C/c^\\circ)$) ou faible.',
      realExample:
        'Un jus de citron ($\\text{pH} = 2$) a $[\\text{H}_3\\text{O}^+] = 10^{-2}\\text{ mol}\\cdot\\text{L}^{-1}$. Un soda ($\\text{pH} = 3$) a $[\\text{H}_3\\text{O}^+] = 10^{-3}\\text{ mol}\\cdot\\text{L}^{-1}$. Le jus de citron est donc $10$ fois plus acide que le soda, et $100\\,000$ fois plus que l’eau pure ($\\text{pH} = 7$).',
    },
    {
      id: 'acides-bases-exp-3',
      formulaOrNotion: 'Relation $\\text{pH} = \\text{p}K_a + \\log\\left(\\frac{[\\text{A}^-]}{[\\text{AH}]}\\right)$ et prédominance',
      visual: 'decision',
      inPlainFrench:
        'Le $\\text{p}K_a$ est la « frontière de bascule » d’un couple. Si le $\\text{pH}$ est en dessous du $\\text{p}K_a$ (milieu plutôt acide), c’est la forme acide $\\text{AH}$ qui domine. Si le $\\text{pH}$ est au-dessus du $\\text{p}K_a$, c’est la forme basique $\\text{A}^-$ qui domine. À $\\text{pH} = \\text{p}K_a$, c’est $50/50$.',
      whenToUse:
        'Pour tracer un diagramme de prédominance, expliquer la couleur d’un indicateur coloré, choisir un acide/base pour préparer une solution tampon ou déterminer la forme majoritaire d’un médicament dans l’estomac.',
      realExample:
        'L’aspirine a un $\\text{p}K_a = 3{,}5$. Dans l’estomac ($\\text{pH} \\approx 2 < 3{,}5$), elle reste sous sa forme acide neutre $\\text{AH}$ (qui traverse bien les membranes). Dans le sang ($\\text{pH} \\approx 7{,}4 > 3{,}5$), elle est quasi totalement sous sa forme basique $\\text{A}^-$.',
    },
  ],

  'methodes-physiques-analyse': [
    {
      id: 'methodes-physiques-analyse-exp-1',
      formulaOrNotion: 'Loi de Beer-Lambert $A = \\varepsilon \\cdot \\ell \\cdot C$',
      visual: 'prism',
      inPlainFrench:
        'Un spectrophotomètre envoie de la lumière à travers une cuve colorée et mesure combien est absorbé (l’absorbance $A$). Plus ton sirop est concentré ($C$) ou plus le verre est large ($\\ell$), plus la lumière est bloquée : $A$ est strictement proportionnelle à $C$ (tant que la solution reste diluée).',
      whenToUse:
        'Pour doser une espèce chimique colorée par étalonnage (tracer la droite $A = k \\cdot C$ avec des solutions connues, puis lire $C$ pour l’échantillon inconnu) ou suivre une cinétique chimique.',
      realExample:
        'Avec un sirop de menthe bleu (colorant E131) : si une solution à $2{,}0\\text{ mg}\\cdot\\text{L}^{-1}$ donne $A = 0{,}40$, alors une boisson inconnue qui donne $A = 0{,}60$ dans la même cuve a forcément une concentration de $3{,}0\\text{ mg}\\cdot\\text{L}^{-1}$.',
    },
    {
      id: 'methodes-physiques-analyse-exp-2',
      formulaOrNotion: 'Loi de Kohlrausch $\\sigma = \\sum \\lambda_i [X_i]$ (conductimétrie)',
      visual: 'wave',
      inPlainFrench:
        'L’eau pure ne conduit presque pas le courant ; ce sont les ions dissous qui transportent l’électricité comme des livreurs. Chaque type d’ion a sa propre vitesse de livraison $\\lambda_i$ (les ions $\\text{H}_3\\text{O}^+$ et $\\text{HO}^-$ sont des fusées !). La conductivité $\\sigma$ est simplement la somme des contributions de tous les ions présents.',
      whenToUse:
        'Pour doser une solution ionique incolore (comme du sérum physiologique $\\text{Na}^+ + \\text{Cl}^-$) par étalonnage, ou pour expliquer pourquoi la courbe change de pente à l’équivalence d’un titrage conductimétrique.',
      realExample:
        'Dans une solution de sel $\\text{NaCl}$ à concentration $C$, $\\sigma = (\\lambda_{\\text{Na}^+} + \\lambda_{\\text{Cl}^-}) \\cdot C$. Attention aux unités au Bac : dans cette formule, les concentrations $[X_i]$ s’expriment en $\\text{mol}\\cdot\\text{m}^{-3}$ (et $1\\text{ mol}\\cdot\\text{L}^{-1} = 1000\\text{ mol}\\cdot\\text{m}^{-3}$).',
    },
    {
      id: 'methodes-physiques-analyse-exp-3',
      formulaOrNotion: 'Spectroscopie Infrarouge (IR) : identifier les groupes fonctionnels',
      visual: 'curve',
      inPlainFrench:
        'Les liaisons chimiques vibrent comme des petits ressorts. Quand on éclaire une molécule avec de l’infrarouge, chaque type de liaison absorbe une fréquence précise, ce qui crée un pic vers le bas (bande d’absorption) sur le spectre. C’est la carte d’identité des fonctions chimiques !',
      whenToUse:
        'Pour identifier la famille d’une molécule organique (alcool, cétone, acide carboxylique, ester…) ou vérifier à la fin d’une synthèse qu’un réactif a bien disparu et que le produit s’est formé.',
      realExample:
        'Un pic très fin et intense vers $1700\\text{ cm}^{-1}$ signe la double liaison $\\text{C}=\\text{O}$ (aldéhyde, cétone, ester ou acide). Si tu vois en plus une grosse « langue » large vers $3200\\text{–}3400\\text{ cm}^{-1}$, c’est une liaison $\\text{O–H}$ d’alcool ou d’acide carboxylique.',
    },
  ],

  'methodes-chimiques-analyse': [
    {
      id: 'methodes-chimiques-analyse-exp-1',
      formulaOrNotion: 'Équivalence d’un titrage : $\\frac{n_{\\text{titré}}}{a} = \\frac{n_{\\text{titrant, E}}}{b}$',
      visual: 'balance',
      inPlainFrench:
        'Titrer, c’est compter un nombre inconnu de molécules dans un bécher en les faisant réagir une par une avec un réactif de concentration connue (dans la burette). L’équivalence, c’est l’instant exact où il n’y a plus ni surplus ni manque : les deux réactifs ont été introduits dans les proportions exactes de la recette ($a$ pour $b$).',
      whenToUse:
        'À chaque exercice de titrage pour calculer la concentration inconnue $C_A$ après avoir repéré le volume équivalent $V_E$. Vérifie toujours les coefficients stœchiométriques $a$ et $b$ !',
      realExample:
        'Pour doser $V_A = 10{,}0\\text{ mL}$ de détartrant ($\\text{H}_3\\text{O}^+$) par de la soude à $C_B = 0{,}10\\text{ mol}\\cdot\\text{L}^{-1}$ (réaction $1$ pour $1$), si le changement de couleur arrive à $V_E = 15{,}0\\text{ mL}$, alors $C_A = \\frac{C_B V_E}{V_A} = 0{,}15\\text{ mol}\\cdot\\text{L}^{-1}$.',
    },
    {
      id: 'methodes-chimiques-analyse-exp-2',
      formulaOrNotion: 'Repérer $V_E$ : saut de $\\text{pH}$, rupture de pente ou virage',
      visual: 'curve',
      inPlainFrench:
        'Comment savoir que la recette est terminée ? Trois détecteurs possibles : en colorimétrie, la couleur change brusquement à la goutte près ; en $\\text{pH}$-métrie, la courbe fait une « falaise » (saut de $\\text{pH}$, pic de la dérivée $\\frac{\\text{d}\\text{pH}}{\\text{d}V}$) ; en conductimétrie, la courbe fait un « V » (intersection de deux droites).',
      whenToUse:
        'Pour lire graphiquement $V_E$ sans erreur : méthode des tangentes parallèles ou maximum de la dérivée en $\\text{pH}$-métrie ; prolongement des deux segments droits en conductimétrie.',
      realExample:
        'Lors du titrage d’un acide fort par de la soude en conductimétrie, les ions $\\text{H}_3\\text{O}^+$ très conducteurs disparaissent d’abord (la courbe descend), puis après $V_E$ les ions $\\text{HO}^-$ s’accumulent (la courbe remonte). Le creux du « V » donne $V_E$.',
    },
    {
      id: 'methodes-chimiques-analyse-exp-3',
      formulaOrNotion: 'Facteur de dilution $F = \\frac{C_{\\text{mère}}}{C_{\\text{fille}}} = \\frac{V_{\\text{fille}}}{V_{\\text{mère}}}$',
      visual: 'decision',
      inPlainFrench:
        'Quand tu rajoutes de l’eau dans un verre de sirop, tu ne changes pas la quantité de sucre dedans ($n_{\\text{mère}} = n_{\\text{fille}}$, donc $C_{\\text{mère}} V_{\\text{mère}} = C_{\\text{fille}} V_{\\text{fille}}$). Si tu multiplies le volume par $10$, tu divises forcément la concentration par $10$ !',
      whenToUse:
        'Avant presque tous les titrages de produits commerciaux (vinaigre, déboucheur, eau de Javel) trop concentrés : n’oublie surtout pas de remultiplier par $F$ à la toute fin pour retrouver la concentration commerciale !',
      realExample:
        'Tu prélèves $V_{\\text{mère}} = 10{,}0\\text{ mL}$ de vinaigre avec une pipette jaugée et tu complètes à l’eau distillée dans une fiole jaugée de $V_{\\text{fille}} = 100{,}0\\text{ mL}$ : le facteur de dilution vaut $F = 10$. Si tu trouves $C_{\\text{fille}} = 0{,}13\\text{ mol}\\cdot\\text{L}^{-1}$, le vinaigre du flacon est à $1{,}3\\text{ mol}\\cdot\\text{L}^{-1}$.',
    },
  ],

  newton: [
    {
      id: 'newton-exp-1',
      formulaOrNotion: 'Deuxième loi de Newton $\\sum \\overrightarrow{F} = m\\overrightarrow{a}$',
      visual: 'domino',
      inPlainFrench:
        'La somme des forces qui poussent un objet ne dicte pas sa vitesse, elle dicte comment sa vitesse CHANGE (son accélération $\\overrightarrow{a}$). Plus l’objet est lourd ($m$ grand), plus il résiste au changement. Et si toutes les forces s’annulent ($\\sum \\overrightarrow{F} = \\overrightarrow{0}$), l’accélération est nulle : l’objet continue tout droit à vitesse constante.',
      whenToUse:
        'Dans tout problème de mécanique pour trouver l’accélération, puis remonter aux équations horaires. Toujours suivre le rituel en 4 étapes : Système, Référentiel galiléen, Bilan des forces, Projection sur les axes.',
      realExample:
        'Un skieur de $70\\text{ kg}$ sur une pente à $30^\\circ$ sans frottements subit la composante de son poids $mg\\sin(30^\\circ)$ le long de la piste : son accélération vaut $a = g\\sin(30^\\circ) \\approx 4{,}9\\text{ m}\\cdot\\text{s}^{-2}$, indépendante de sa masse !',
    },
    {
      id: 'newton-exp-2',
      formulaOrNotion: 'Position $\\overrightarrow{OM}$ $\\leftrightarrow$ Vitesse $\\overrightarrow{v}$ $\\leftrightarrow$ Accélération $\\overrightarrow{a}$',
      visual: 'timeline',
      inPlainFrench:
        'C’est un ascenseur à 3 étages : Position en haut, Vitesse au milieu, Accélération en bas. Pour descendre d’un étage, on DÉRIVE par rapport au temps ($\\overrightarrow{v} = \\frac{\\text{d}\\overrightarrow{OM}}{\\text{d}t}$, $\\overrightarrow{a} = \\frac{\\text{d}\\overrightarrow{v}}{\\text{d}t}$). Pour remonter d’un étage, on PRIMITIVE en n’oubliant jamais la constante (les conditions initiales à $t = 0$).',
      whenToUse:
        'Juste après avoir trouvé $\\overrightarrow{a}$ avec la 2e loi de Newton : tu primitives une fois pour avoir $\\overrightarrow{v}(t)$, une deuxième fois pour avoir $\\overrightarrow{OM}(t)$.',
      realExample:
        'Une voiture démarre de $x_0 = 0$ avec $v_0 = 0$ et une accélération constante $a = 2\\text{ m}\\cdot\\text{s}^{-2}$. En remontant : $v(t) = 2t$ puis $x(t) = t^2$. En $5\\text{ s}$, elle atteint $10\\text{ m}\\cdot\\text{s}^{-1}$ ($36\\text{ km/h}$) et parcourt $25\\text{ m}$.',
    },
    {
      id: 'newton-exp-3',
      formulaOrNotion: 'Repère de Frenet : $\\overrightarrow{a} = \\frac{\\text{d}v}{\\text{d}t}\\overrightarrow{u}_t + \\frac{v^2}{R}\\overrightarrow{u}_n$',
      visual: 'orbit',
      inPlainFrench:
        'Dans un virage circulaire de rayon $R$, tu peux accélérer de deux façons : en appuyant sur l’accélérateur/frein (accélération tangentielle $\\frac{\\text{d}v}{\\text{d}t}$) OU simplement en tournant le volant (accélération normale $\\frac{v^2}{R}$ dirigée vers le centre). Même à vitesse constante sur un rond-point, tu accélères vers le centre !',
      whenToUse:
        'Dès que la trajectoire est circulaire (satellite en orbite, planète, virage en voiture, looping) pour démontrer qu’un mouvement circulaire uniforme a $v = \\sqrt{\\frac{GM}{R}}$ ou trouver la période $T$.',
      realExample:
        'Dans un rond-point de rayon $R = 20\\text{ m}$ pris à vitesse constante $v = 10\\text{ m}\\cdot\\text{s}^{-1}$ ($36\\text{ km/h}$), $\\frac{\\text{d}v}{\\text{d}t} = 0$, mais l’accélération vers le centre vaut $a_n = \\frac{10^2}{20} = 5\\text{ m}\\cdot\\text{s}^{-2}$ (soit environ $0{,}5\\,g$ sur le côté).',
    },
  ],

  'champ-uniforme': [
    {
      id: 'champ-uniforme-exp-1',
      formulaOrNotion: 'Tir parabolique dans $\\overrightarrow{g}$ : $x(t)$ et $z(t)$ sont indépendants',
      visual: 'curve',
      inPlainFrench:
        'Quand tu lances un ballon sans frottements, la gravité ne tire que vers le bas : elle ne freine jamais le mouvement horizontal ! Horizontalement, le ballon avance à vitesse constante ($x(t) = v_0\\cos(\\alpha)\\,t$). Verticalement, il monte puis retombe comme s’il était lancé tout droit vers le haut ($z(t) = -\\frac{1}{2}gt^2 + v_0\\sin(\\alpha)\\,t + h$).',
      whenToUse:
        'Pour tout lancer de balle, saut, tir sportif ou jet d’eau : pour trouver l’équation de la trajectoire $z(x)$, isole $t = \\frac{x}{v_0\\cos\\alpha}$ et injecte-le dans $z(t)$. Pour la flèche (sommet), résous $v_z(t) = 0$.',
      realExample:
        'Un service de tennis frappé horizontalement ($\\alpha = 0$) à $h = 2{,}5\\text{ m}$ de hauteur met exactement le même temps à toucher le sol qu’une balle lâchée sans vitesse initiale depuis $2{,}5\\text{ m}$ : $t = \\sqrt{\\frac{2h}{g}} \\approx 0{,}71\\text{ s}$.',
    },
    {
      id: 'champ-uniforme-exp-2',
      formulaOrNotion: 'Champ électrostatique uniforme $\\overrightarrow{F} = q\\overrightarrow{E}$ et $E = \\frac{U}{d}$',
      visual: 'beam',
      inPlainFrench:
        'Entre deux plaques métalliques planes chargées, le champ électrique $\\overrightarrow{E}$ joue exactement le même rôle que la gravité $\\overrightarrow{g}$, mais il agit sur la charge $q$ au lieu de la masse $m$ ! Une charge positive ($q > 0$) est poussée dans le sens de $\\overrightarrow{E}$ (vers la plaque $-$), tandis qu’un électron ($q < 0$) part en sens inverse (vers la plaque $+$).',
      whenToUse:
        'Dans un condensateur plan (déviation d’un faisceau d’électrons ou de protons, imprimante à jet d’encre, accélérateur de particules) : le poids $mg$ est quasi toujours négligeable devant $qE$.',
      realExample:
        'Entre deux plaques distantes de $d = 2{,}0\\text{ cm}$ soumises à $U = 400\\text{ V}$, le champ vaut $E = \\frac{400}{0{,}02} = 2{,}0 \\times 10^4\\text{ V}\\cdot\\text{m}^{-1}$. Un électron y subit une accélération de $3{,}5 \\times 10^{15}\\text{ m}\\cdot\\text{s}^{-2}$, soit $10^{14}$ fois plus forte que la gravité !',
    },
    {
      id: 'champ-uniforme-exp-3',
      formulaOrNotion: 'Théorème de l’énergie cinétique $\\Delta E_c = \\frac{1}{2}mv_B^2 - \\frac{1}{2}mv_A^2 = W_{AB}(\\overrightarrow{F})$',
      visual: 'balance',
      inPlainFrench:
        'C’est le raccourci magique de la mécanique : quand l’énoncé ne te parle PAS du temps $t$ et te demande juste une vitesse finale entre deux points $A$ et $B$, inutile de calculer les équations horaires ! L’énergie gagnée par la vitesse égale le travail fourni par les forces ($mgh$ pour la gravité, $|q|U$ pour un champ électrique).',
      whenToUse:
        'Pour trouver la vitesse d’un électron en sortie d’un accélérateur ($\\frac{1}{2}mv^2 = eU$), ou la vitesse d’une bille/skieur en bas d’une pente sans frottements ($v = \\sqrt{2gh}$).',
      realExample:
        'Un électron parti au repos dans un canon à électrons soumis à $U = 1000\\text{ V}$ acquiert une énergie cinétique $E_c = eU = 1{,}6 \\times 10^{-16}\\text{ J}$, ce qui donne directement sa vitesse $v = \\sqrt{\\frac{2eU}{m}} \\approx 1{,}9 \\times 10^7\\text{ m}\\cdot\\text{s}^{-1}$ en deux lignes de calcul.',
    },
  ],

  'sons-doppler': [
    {
      id: 'sons-doppler-exp-1',
      formulaOrNotion: 'Niveau sonore $L = 10\\log\\left(\\frac{I}{I_0}\\right)$ : doubler le son = $+3\\text{ dB}$',
      visual: 'wave',
      inPlainFrench:
        'L’oreille humaine perçoit les sons de manière logarithmique : les décibels ($\\text{dB}$) ne s’additionnent PAS ! Deux violons identiques à $70\\text{ dB}$ chacun ne font pas $140\\text{ dB}$ : ils doublent l’intensité $I$, ce qui ajoute seulement $+10\\log(2) \\approx +3\\text{ dB}$, soit $73\\text{ dB}$. Pour ajouter $+10\\text{ dB}$, il faut $10$ sources identiques !',
      whenToUse:
        'Dès qu’on additionne plusieurs sources sonores (toujours additionner les intensités $I$ en $\\text{W}\\cdot\\text{m}^{-2}$, jamais les niveaux $L$ en $\\text{dB}$ !) ou pour inverser la formule : $I = I_0 \\times 10^{L/10}$.',
      realExample:
        'Une tondeuse fait $80\\text{ dB}$. Si ton voisin sort exactement la même tondeuse à la même distance, l’intensité est multipliée par $2$, donc le niveau sonore passe à $80 + 3 = 83\\text{ dB}$ (et non $160\\text{ dB}$, qui crèverait les tympans).',
    },
    {
      id: 'sons-doppler-exp-2',
      formulaOrNotion: 'Effet Doppler : plus aigu à l’approche, plus grave à l’éloignement',
      visual: 'timeline',
      inPlainFrench:
        'Quand une ambulance fonce vers toi, elle « court après » ses propres ondes sonores et les compresse : les crêtes arrivent plus serrées, donc la fréquence reçue $f_R$ est plus grande (son plus aigu). Dès qu’elle te dépasse, elle étire ses ondes derrière elle : la fréquence reçue baisse (son plus grave).',
      whenToUse:
        'Pour calculer la vitesse d’une voiture au radar routier, la vitesse du sang par échographie Doppler ou la vitesse d’une étoile/galaxie (décalage vers le rouge ou le bleu) à partir du décalage $\\Delta f$.',
      realExample:
        'Un radar routier envoie une onde vers une voiture qui s’approche : le décalage de fréquence mesuré après réflexion permet de déduire sa vitesse au $\\text{km/h}$ près. En astronomie, une galaxie qui s’éloigne voit sa lumière décalée vers des longueurs d’onde plus grandes (le rouge).',
    },
    {
      id: 'sons-doppler-exp-3',
      formulaOrNotion: 'Atténuation géométrique ($I = \\frac{P}{4\\pi d^2}$) et par absorption',
      visual: 'beam',
      inPlainFrench:
        'Pourquoi entend-on moins fort en s’éloignant d’une enceinte ? Deux raisons : d’abord la même puissance sonore $P$ s’étale sur une sphère de plus en plus grande ($4\\pi d^2$), donc doubler la distance divise $I$ par $4$ et enlève $-6\\text{ dB}$ (atténuation géométrique). Ensuite, un mur ou un casque absorbe une partie de l’énergie (atténuation par absorption).',
      whenToUse:
        'Pour comparer le niveau sonore à deux distances $d_1$ et $d_2$ ($A = L_1 - L_2 = 20\\log\\frac{d_2}{d_1}$ en champ libre) ou calculer l’épaisseur de mousse acoustique nécessaire pour respecter une norme.',
      realExample:
        'À $2\\text{ m}$ d’un haut-parleur de concert, tu mesures $100\\text{ dB}$. En reculant à $4\\text{ m}$ (distance doublée), tu perds $6\\text{ dB}$ ($94\\text{ dB}$). À $20\\text{ m}$ (distance $\\times 10$), tu perds $20\\text{ dB}$ ($80\\text{ dB}$).',
    },
  ],

  'diffraction-interferences': [
    {
      id: 'diffraction-interferences-exp-1',
      formulaOrNotion: 'Diffraction : $\\theta = \\frac{\\lambda}{a}$ (demi-angle de la tache centrale)',
      visual: 'prism',
      inPlainFrench:
        'Quand une onde passe par une ouverture minuscule de largeur $a$ (du même ordre que sa longueur d’onde $\\lambda$), elle ne file plus tout droit : elle s’étale en éventail ! Retiens le paradoxe clé : plus la fente $a$ est ÉTROITE, plus l’angle $\\theta$ et la tache centrale $L = \\frac{2\\lambda D}{a}$ sur l’écran sont LARGES.',
      whenToUse:
        'Pour mesurer le diamètre d’un cheveu ou d’un fil très fin grâce à un laser (par étalonnage $L$ en fonction de $1/a$), ou pour trouver la longueur d’onde $\\lambda$ d’un laser inconnu.',
      realExample:
        'En plaçant un cheveu de diamètre $a = 80\\,\\mu\\text{m}$ devant un laser rouge ($\\lambda = 650\\text{ nm}$) à $D = 2{,}0\\text{ m}$ d’un mur, on observe une tache centrale brillante de largeur $L = \\frac{2\\lambda D}{a} \\approx 3{,}25\\text{ cm}$ : plus le cheveu est fin, plus la tache est grande !',
    },
    {
      id: 'diffraction-interferences-exp-2',
      formulaOrNotion: 'Interférences : constructives ($\\delta = k\\lambda$) vs destructives ($\\delta = (k+\\frac{1}{2})\\lambda$)',
      visual: 'wave',
      inPlainFrench:
        'Quand deux ondes cohérentes se croisent, elles s’additionnent. Tout dépend de la différence de chemin parcouru $\\delta = d_2 - d_1$ : si elles arrivent « en phase » (décalage d’un nombre entier $k$ de longueurs d’onde), crête + crête = frange brillante (constructif). Si elles arrivent décalées d’une demi-longueur d’onde, crête + creux = $0$, noir complet (destructif) !',
      whenToUse:
        'Pour expliquer l’alternance de franges brillantes et sombres (lumière), de zones calmes et agitées (vagues), ou le principe d’un casque à réduction active de bruit (onde sonore en opposition de phase).',
      realExample:
        'Un casque antibruit capte le ronronnement d’un avion et génère exactement la même onde décalée d’une demi-longueur d’onde ($\\delta = \\lambda/2$) : les deux ondes s’annulent par interférence destructive, créant le silence.',
    },
    {
      id: 'diffraction-interferences-exp-3',
      formulaOrNotion: 'Interfrange $i = \\frac{\\lambda D}{b}$ (fentes d’Young)',
      visual: 'beam',
      inPlainFrench:
        'L’interfrange $i$, c’est la distance entre deux franges brillantes consécutives (ou deux sombres consécutives) sur l’écran. Comme $i$ est souvent tout petit (quelques millimètres), en TP on mesure la longueur de $10$ interfranges d’un coup et on divise par $10$ pour être $10$ fois plus précis !',
      whenToUse:
        'Dans tout exercice sur les fentes d’Young : attention à ne jamais confondre $a$ (la largeur d’une fente, qui règle la diffraction) et $b$ (l’écartement entre les deux fentes, qui règle l’interfrange $i$).',
      realExample:
        'Avec un laser vert ($\\lambda = 532\\text{ nm}$), deux fentes séparées de $b = 0{,}20\\text{ mm}$ et un écran à $D = 1{,}5\\text{ m}$, l’interfrange vaut $i = \\frac{532 \\times 10^{-9} \\times 1{,}5}{0{,}20 \\times 10^{-3}} \\approx 4{,}0\\text{ mm}$ : les raies lumineuses reviennent tous les $4\\text{ mm}$.',
    },
  ],
};
