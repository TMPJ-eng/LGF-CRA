import type { QuickDrillsBySlug } from '@/lib/course-quick-drills';

export const QUICK_DRILLS_SCIENCES: QuickDrillsBySlug = {
  suites: [
    {
      id: 'suites-qd-1',
      notion: 'Récurrence et inégalité de Bernoulli',
      formulaUsed: '$(1+a)^n \\ge 1 + na$ pour $a > 0$',
      prompt:
        'Pour démontrer par récurrence que $(1+a)^n \\ge 1 + na$ ($a > 0$), on suppose la propriété vraie au rang $n$ et on multiplie chaque membre par $(1+a) > 0$. Quelle expression obtient-on au membre de droite avant de conclure ?',
      choices: [
        '$1 + na + a^2$',
        '$1 + (n+1)a + na^2$',
        '$1 + (n+1)a - na^2$',
        '$1 + n(a+1)$',
      ],
      correctIndex: 1,
      howToApply: [
        'Étape 1 : Partir de l’hypothèse de récurrence $(1+a)^n \\ge 1 + na$ et multiplier les deux membres par $(1+a) > 0$ (le sens de l’inégalité est conservé).',
        'Étape 2 : Développer le membre de droite : $(1+na)(1+a) = 1 + a + na + na^2 = 1 + (n+1)a + na^2$.',
        'Étape 3 : Comme $n \\ge 0$ et $a^2 > 0$, on a $na^2 \\ge 0$, donc $1 + (n+1)a + na^2 \\ge 1 + (n+1)a$, ce qui établit l’hérédité.',
      ],
      keyTakeaway:
        'Dans une récurrence sur une inégalité, on vérifie le signe du facteur multiplicatif puis on minorise le terme résiduel positif ($na^2 \\ge 0$).',
    },
    {
      id: 'suites-qd-2',
      notion: 'Forme indéterminée $\\infty/\\infty$',
      formulaUsed: 'Factorisation par le terme de plus haut degré',
      prompt:
        'Quelle est la limite de la suite $u_n = \\dfrac{3n^2 - 5n + 1}{2n^2 + 7}$ lorsque $n \\to +\\infty$ ?',
      choices: [
        '$\\dfrac{3}{2}$',
        '$+\\infty$',
        '$0$',
        '$\\dfrac{1}{7}$',
      ],
      correctIndex: 0,
      howToApply: [
        'Étape 1 : Repérer la forme indéterminée $\\infty/\\infty$ puis factoriser le numérateur et le dénominateur par $n^2$.',
        'Étape 2 : Simplifier : $u_n = \\dfrac{n^2(3 - 5/n + 1/n^2)}{n^2(2 + 7/n^2)} = \\dfrac{3 - 5/n + 1/n^2}{2 + 7/n^2}$.',
        'Étape 3 : Passer à la limite : comme $1/n \\to 0$ et $1/n^2 \\to 0$, on obtient $\\lim_{n \\to +\\infty} u_n = \\dfrac{3}{2}$.',
      ],
      keyTakeaway:
        'La limite en $+\\infty$ d’un quotient de polynômes en $n$ est celle du quotient de leurs termes de plus haut degré.',
    },
    {
      id: 'suites-qd-3',
      notion: 'Théorème des gendarmes',
      formulaUsed: 'Encadrement $v_n \\le u_n \\le w_n$ avec $\\lim v_n = \\lim w_n = \\ell$',
      prompt:
        'Soit $u_n = \\dfrac{2n + (-1)^n}{n + 1}$ pour tout $n \\in \\mathbb{N}$. En encadrant $(-1)^n$, quelle est la limite de $(u_n)$ ?',
      choices: [
        '$0$',
        '$1$',
        '$2$',
        'La suite diverge sans limite',
      ],
      correctIndex: 2,
      howToApply: [
        'Étape 1 : Encadrer le terme oscillant : pour tout $n \\in \\mathbb{N}$, $-1 \\le (-1)^n \\le 1$.',
        'Étape 2 : Ajouter $2n$ puis diviser par $n+1 > 0$ : $\\dfrac{2n - 1}{n + 1} \\le u_n \\le \\dfrac{2n + 1}{n + 1}$.',
        'Étape 3 : Les deux suites encadrantes convergent vers $\\dfrac{2}{1} = 2$ ; d’après le théorème des gendarmes, $\\lim_{n \\to +\\infty} u_n = 2$.',
      ],
      keyTakeaway:
        'Dès qu’une suite contient $(-1)^n$, $\\cos(n)$ ou $\\sin(n)$, penser immédiatement à l’encadrer entre $-1$ et $1$.',
    },
    {
      id: 'suites-qd-4',
      notion: 'Suite géométrique $q^n$ et point fixe',
      formulaUsed: '$\\ell = f(\\ell)$ et $\\lim_{n \\to +\\infty} q^n = 0$ pour $|q| < 1$',
      prompt:
        'La suite $(u_n)$ définie par $u_0 = 5$ et $u_{n+1} = 0{,}6\\,u_n + 8$ converge vers un réel $\\ell$. Quelle est la valeur de $\\ell$ ?',
      choices: [
        '$8$',
        '$12{,}8$',
        '$13{,}3$',
        '$20$',
      ],
      correctIndex: 3,
      howToApply: [
        'Étape 1 : La fonction $f(x) = 0{,}6x + 8$ étant continue, la limite $\\ell$ vérifie l’équation du point fixe $\\ell = 0{,}6\\ell + 8$.',
        'Étape 2 : Isoler $\\ell$ : $(1 - 0{,}6)\\ell = 8$, soit $0{,}4\\ell = 8$, d’où $\\ell = \\dfrac{8}{0{,}4} = 20$.',
        'Étape 3 : Vérifier que $v_n = u_n - 20$ est géométrique de raison $q = 0{,}6 \\in ]-1\\,; 1[$, donc $v_n \\to 0$ et $u_n \\to 20$.',
      ],
      keyTakeaway:
        'Pour une suite arithmético-géométrique $u_{n+1} = q u_n + b$ avec $|q| < 1$, la limite est toujours le point fixe $\\ell = \\dfrac{b}{1-q}$.',
    },
  ],

  'geometrie-espace': [
    {
      id: 'geometrie-espace-qd-1',
      notion: 'Produit scalaire et orthogonalité',
      formulaUsed: '$\\overrightarrow{u}\\cdot\\overrightarrow{v} = xx\' + yy\' + zz\' = 0$',
      prompt:
        'Dans un repère orthonormé, on considère $\\overrightarrow{u}(2\\,; -1\\,; 3)$ et $\\overrightarrow{v}(1\\,; 5\\,; m)$. Pour quelle valeur de $m$ ces deux vecteurs sont-ils orthogonaux ?',
      choices: [
        '$m = -1$',
        '$m = 1$',
        '$m = 3$',
        '$m = \\dfrac{7}{3}$',
      ],
      correctIndex: 1,
      howToApply: [
        'Étape 1 : Traduire l’orthogonalité par la nullité du produit scalaire : $\\overrightarrow{u}\\cdot\\overrightarrow{v} = 0$.',
        'Étape 2 : Calculer avec les coordonnées : $2 \\times 1 + (-1) \\times 5 + 3m = 2 - 5 + 3m = -3 + 3m$.',
        'Étape 3 : Résoudre $-3 + 3m = 0$, ce qui donne $3m = 3$, donc $m = 1$.',
      ],
      keyTakeaway:
        'En repère orthonormé, deux vecteurs sont orthogonaux si et seulement si la somme des produits de leurs coordonnées vaut $0$.',
    },
    {
      id: 'geometrie-espace-qd-2',
      notion: 'Équation cartésienne de plan',
      formulaUsed: '$ax + by + cz + d = 0$ avec $\\overrightarrow{n}(a\\,; b\\,; c)$',
      prompt:
        'Quelle est une équation cartésienne du plan $\\mathcal{P}$ passant par $A(1\\,; -2\\,; 3)$ et de vecteur normal $\\overrightarrow{n}(2\\,; -1\\,; 4)$ ?',
      choices: [
        '$2x - y + 4z - 16 = 0$',
        '$2x - y + 4z + 16 = 0$',
        '$2x - y + 4z - 12 = 0$',
        '$x - 2y + 3z - 16 = 0$',
      ],
      correctIndex: 0,
      howToApply: [
        'Étape 1 : Utiliser les coordonnées de $\\overrightarrow{n}(2\\,; -1\\,; 4)$ pour écrire la forme $2x - y + 4z + d = 0$.',
        'Étape 2 : Injecter les coordonnées de $A(1\\,; -2\\,; 3) \\in \\mathcal{P}$ : $2(1) - (-2) + 4(3) + d = 0$.',
        'Étape 3 : Calculer $2 + 2 + 12 + d = 0 \\implies d = -16$, d’où l’équation $2x - y + 4z - 16 = 0$.',
      ],
      keyTakeaway:
        'Les coefficients $(a, b, c)$ devant $x, y, z$ sont directement les coordonnées du vecteur normal $\\overrightarrow{n}$ ; le point $A$ sert uniquement à trouver $d$.',
    },
    {
      id: 'geometrie-espace-qd-3',
      notion: 'Distance point-plan',
      formulaUsed: '$d(M,\\mathcal{P}) = \\dfrac{|ax_M + by_M + cz_M + d|}{\\sqrt{a^2 + b^2 + c^2}}$',
      prompt:
        'Quelle est la distance du point $M(2\\,; 0\\,; -1)$ au plan $\\mathcal{P}$ d’équation $2x - 2y + z + 3 = 0$ ?',
      choices: [
        '$\\dfrac{2}{3}$',
        '$\\dfrac{6}{5}$',
        '$2$',
        '$6$',
      ],
      correctIndex: 2,
      howToApply: [
        'Étape 1 : Évaluer le numérateur en valeur absolue : $|2(2) - 2(0) + (-1) + 3| = |4 - 0 - 1 + 3| = 6$.',
        'Étape 2 : Calculer la norme du vecteur normal $\\overrightarrow{n}(2\\,; -2\\,; 1)$ : $\\|\\overrightarrow{n}\\| = \\sqrt{2^2 + (-2)^2 + 1^2} = \\sqrt{9} = 3$.',
        'Étape 3 : Diviser : $d(M,\\mathcal{P}) = \\dfrac{6}{3} = 2$.',
      ],
      keyTakeaway:
        'Ne jamais oublier la valeur absolue au numérateur ni la racine carrée de la somme des carrés au dénominateur.',
    },
  ],

  denombrement: [
    {
      id: 'denombrement-qd-1',
      notion: '$k$-uplets sans répétition ($A_n^k$) vs avec répétition ($n^k$)',
      formulaUsed: '$A_n^k = n(n-1)\\cdots(n-k+1)$',
      prompt:
        'Un cadenas possède $4$ molettes numérotées de $0$ à $9$. Combien de codes à $4$ chiffres **tous distincts** peut-on former ?',
      choices: [
        '$210$',
        '$5\\,040$',
        '$10\\,000$',
        '$24$',
      ],
      correctIndex: 1,
      howToApply: [
        'Étape 1 : Identifier le modèle : l’ordre compte (un code) et les chiffres sont distincts (sans répétition) parmi $n = 10$ chiffres.',
        'Étape 2 : Appliquer le nombre de $4$-uplets d’éléments distincts : $A_{10}^4 = 10 \\times 9 \\times 8 \\times 7$.',
        'Étape 3 : Calculer $10 \\times 9 = 90$, puis $90 \\times 8 = 720$, et $720 \\times 7 = 5\\,040$.',
      ],
      keyTakeaway:
        'Ordre + répétition autorisée $\\to n^k$ ($10\\,000$) ; ordre + sans répétition $\\to A_n^k$ ($5\\,040$) ; sans ordre + sans répétition $\\to \\binom{n}{k}$ ($210$).',
    },
    {
      id: 'denombrement-qd-2',
      notion: 'Combinaisons et passage au complémentaire',
      formulaUsed: '$\\binom{n}{k} = \\dfrac{n!}{k!(n-k)!}$ et $\\mathrm{Card}(\\overline{A}) = \\mathrm{Card}(\\Omega) - \\mathrm{Card}(A)$',
      prompt:
        'Une urne contient $5$ boules rouges et $3$ boules bleues. On tire simultanément $3$ boules. Combien de tirages contiennent **au moins une boule bleue** ?',
      choices: [
        '$10$',
        '$30$',
        '$46$',
        '$56$',
      ],
      correctIndex: 2,
      howToApply: [
        'Étape 1 : Compter tous les tirages simultanés possibles de $3$ boules parmi $8$ : $\\binom{8}{3} = \\dfrac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = 56$.',
        'Étape 2 : Compter le complémentaire (« aucune boule bleue », soit $3$ rouges parmi $5$) : $\\binom{5}{3} = \\dfrac{5 \\times 4}{2} = 10$.',
        'Étape 3 : Soustraire : $56 - 10 = 46$ tirages contiennent au moins une boule bleue.',
      ],
      keyTakeaway:
        'L’expression « au moins un » est le signal réflexe pour passer par le complémentaire (« aucun »).',
    },
    {
      id: 'denombrement-qd-3',
      notion: 'Relation de Pascal',
      formulaUsed: '$\\binom{n}{k-1} + \\binom{n}{k} = \\binom{n+1}{k}$',
      prompt:
        'Sachant que $\\binom{7}{2} = 21$ et $\\binom{7}{3} = 35$, que vaut $\\binom{8}{3}$ grâce à la relation de Pascal ?',
      choices: [
        '$14$',
        '$42$',
        '$70$',
        '$56$',
      ],
      correctIndex: 3,
      howToApply: [
        'Étape 1 : Reconnaître la relation de Pascal au rang $n = 7$ et $k = 3$ : $\\binom{7}{2} + \\binom{7}{3} = \\binom{8}{3}$.',
        'Étape 2 : Additionner directement les deux coefficients : $21 + 35 = 56$.',
        'Étape 3 : Contrôle rapide : $\\binom{8}{3} = \\dfrac{8 \\times 7 \\times 6}{6} = 56$.',
      ],
      keyTakeaway:
        'Dans le triangle de Pascal, chaque coefficient est la somme des deux coefficients situés juste au-dessus de lui.',
    },
  ],

  'limites-fonctions': [
    {
      id: 'limites-fonctions-qd-1',
      notion: 'Croissances comparées avec $\\mathrm{e}^x$',
      formulaUsed: '$\\lim_{x \\to +\\infty} \\dfrac{\\mathrm{e}^x}{x^n} = +\\infty$',
      prompt:
        'Quelle est la limite de la fonction $f(x) = \\dfrac{\\mathrm{e}^x - x^3}{x^2}$ lorsque $x \\to +\\infty$ ?',
      choices: [
        '$+\\infty$',
        '$-\\infty$',
        '$0$',
        '$1$',
      ],
      correctIndex: 0,
      howToApply: [
        'Étape 1 : Séparer la fraction ou factoriser par $x$ : $f(x) = \\dfrac{\\mathrm{e}^x}{x^2} - x = x\\left(\\dfrac{\\mathrm{e}^x}{x^3} - 1\\right)$.',
        'Étape 2 : Appliquer les croissances comparées : $\\lim_{x \\to +\\infty} \\dfrac{\\mathrm{e}^x}{x^3} = +\\infty$, donc $\\dfrac{\\mathrm{e}^x}{x^3} - 1 \\to +\\infty$.',
        'Étape 3 : Par produit avec $x \\to +\\infty$, on conclut $\\lim_{x \\to +\\infty} f(x) = +\\infty$.',
      ],
      keyTakeaway:
        'En $+\\infty$, l’exponentielle $\\mathrm{e}^x$ l’emporte toujours sur toute puissance $x^n$ ; factoriser pour faire apparaître $\\mathrm{e}^x / x^n$ lève la forme indéterminée.',
    },
    {
      id: 'limites-fonctions-qd-2',
      notion: 'Limite en $a^+$ et asymptote verticale',
      formulaUsed: 'Limite infinie en un réel fini $a \\implies$ asymptote verticale $x = a$',
      prompt:
        'Soit $f(x) = \\dfrac{2x - 5}{x - 2}$. Quelle est la limite de $f(x)$ lorsque $x \\to 2^+$ et quelle asymptote en déduit-on ?',
      choices: [
        '$+\\infty$ ; asymptote verticale $x = 2$',
        '$-\\infty$ ; asymptote verticale $x = 2$',
        '$-\\infty$ ; asymptote horizontale $y = 2$',
        '$0$ ; pas d’asymptote',
      ],
      correctIndex: 1,
      howToApply: [
        'Étape 1 : Calculer la limite du numérateur en $2$ : $\\lim_{x \\to 2} (2x - 5) = 4 - 5 = -1 < 0$.',
        'Étape 2 : Étudier le signe du dénominateur quand $x \\to 2^+$ (donc $x > 2$) : $x - 2 \\to 0^+$.',
        'Étape 3 : Par quotient (négatif sur $0^+$), $\\lim_{x \\to 2^+} f(x) = -\\infty$, donc la droite d’équation $x = 2$ est asymptote verticale.',
      ],
      keyTakeaway:
        'Toujours déterminer séparément le signe du numérateur et le signe du zéro ($0^+$ ou $0^-$) au dénominateur avant de conclure $+\\infty$ ou $-\\infty$.',
    },
    {
      id: 'limites-fonctions-qd-3',
      notion: 'Composition de limites et asymptote horizontale',
      formulaUsed: '$\\lim_{X \\to -\\infty} \\mathrm{e}^X = 0$',
      prompt:
        'Quelle est la limite de $g(x) = 4 - 3\\mathrm{e}^{-2x + 1}$ lorsque $x \\to +\\infty$ ?',
      choices: [
        '$-\\infty$',
        '$1$',
        '$4$',
        '$+\\infty$',
      ],
      correctIndex: 2,
      howToApply: [
        'Étape 1 : Poser $X = -2x + 1$. Lorsque $x \\to +\\infty$, on a $\\lim_{x \\to +\\infty} (-2x + 1) = -\\infty$.',
        'Étape 2 : Composer avec l’exponentielle : $\\lim_{X \\to -\\infty} \\mathrm{e}^X = 0$, donc $\\lim_{x \\to +\\infty} \\mathrm{e}^{-2x + 1} = 0$.',
        'Étape 3 : Conclure : $\\lim_{x \\to +\\infty} g(x) = 4 - 3 \\times 0 = 4$ (asymptote horizontale $y = 4$ en $+\\infty$).',
      ],
      keyTakeaway:
        'Rédiger la composition en deux temps : d’abord la limite de l’exposant $X(x)$, puis la limite de $\\mathrm{e}^X$.',
    },
  ],

  'schema-bernoulli': [
    {
      id: 'schema-bernoulli-qd-1',
      notion: 'Calcul de $P(X = k)$ par la loi binomiale',
      formulaUsed: '$P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}$',
      prompt:
        'Soit $X \\sim \\mathcal{B}(4\\,; 0{,}5)$. Quelle est la valeur exacte de $P(X = 2)$ ?',
      choices: [
        '$0{,}25$',
        '$0{,}375$',
        '$0{,}5$',
        '$0{,}125$',
      ],
      correctIndex: 1,
      howToApply: [
        'Étape 1 : Écrire la formule pour $n = 4$, $k = 2$ et $p = 0{,}5$ : $P(X = 2) = \\binom{4}{2} (0{,}5)^2 (1 - 0{,}5)^2$.',
        'Étape 2 : Calculer $\\binom{4}{2} = \\dfrac{4 \\times 3}{2} = 6$ et $(0{,}5)^4 = \\dfrac{1}{16}$.',
        'Étape 3 : Multiplier : $P(X = 2) = \\dfrac{6}{16} = \\dfrac{3}{8} = 0{,}375$.',
      ],
      keyTakeaway:
        'Vérifier que la somme des exposants de $p$ et $(1-p)$ vaut bien $n$ et ne jamais oublier le coefficient binomial $\\binom{n}{k}$.',
    },
    {
      id: 'schema-bernoulli-qd-2',
      notion: 'Passage au complémentaire $P(X \\ge 1)$',
      formulaUsed: '$P(X \\ge 1) = 1 - P(X = 0) = 1 - (1-p)^n$',
      prompt:
        'Un archer atteint sa cible avec une probabilité $p = 0{,}2$ à chaque tir indépendant. Il effectue $3$ tirs. Quelle est la probabilité qu’il touche la cible **au moins une fois** ?',
      choices: [
        '$0{,}600$',
        '$0{,}512$',
        '$0{,}488$',
        '$0{,}008$',
      ],
      correctIndex: 2,
      howToApply: [
        'Étape 1 : Modéliser le nombre de réussites par $X \\sim \\mathcal{B}(3\\,; 0{,}2)$.',
        'Étape 2 : Passer à l’événement contraire : $P(X \\ge 1) = 1 - P(X = 0) = 1 - (1 - 0{,}2)^3 = 1 - 0{,}8^3$.',
        'Étape 3 : Calculer $0{,}8^3 = 0{,}512$, puis $1 - 0{,}512 = 0{,}488$.',
      ],
      keyTakeaway:
        'Pour $P(X \\ge 1)$, passer par $1 - (1-p)^n$ évite d’additionner $P(X=1) + P(X=2) + \\dots + P(X=n)$.',
    },
    {
      id: 'schema-bernoulli-qd-3',
      notion: 'Espérance et écart-type de la loi binomiale',
      formulaUsed: '$E(X) = np$ et $\\sigma(X) = \\sqrt{np(1-p)}$',
      prompt:
        'Soit $X \\sim \\mathcal{B}(100\\,; 0{,}2)$. Que valent l’espérance $E(X)$ et l’écart-type $\\sigma(X)$ ?',
      choices: [
        '$E(X) = 20$ et $\\sigma(X) = 16$',
        '$E(X) = 80$ et $\\sigma(X) = 4$',
        '$E(X) = 20$ et $\\sigma(X) = 2$',
        '$E(X) = 20$ et $\\sigma(X) = 4$',
      ],
      correctIndex: 3,
      howToApply: [
        'Étape 1 : Calculer l’espérance : $E(X) = np = 100 \\times 0{,}2 = 20$.',
        'Étape 2 : Calculer la variance : $V(X) = np(1-p) = 100 \\times 0{,}2 \\times 0{,}8 = 16$.',
        'Étape 3 : Prendre la racine carrée pour obtenir l’écart-type : $\\sigma(X) = \\sqrt{16} = 4$.',
      ],
      keyTakeaway:
        'Attention à ne pas confondre la variance $V(X) = np(1-p)$ avec l’écart-type $\\sigma(X) = \\sqrt{V(X)}$.',
    },
  ],

  'acides-bases': [
    {
      id: 'acides-bases-qd-1',
      notion: 'Calcul du $\\mathrm{pH}$',
      formulaUsed: '$\\mathrm{pH} = -\\log\\!\\left(\\dfrac{[\\mathrm{H_3O^+}]}{c^\\circ}\\right)$',
      prompt:
        'Une solution aqueuse a une concentration $[\\mathrm{H_3O^+}] = 2{,}0 \\times 10^{-4}\\ \\mathrm{mol\\cdot L^{-1}}$ (avec $c^\\circ = 1\\ \\mathrm{mol\\cdot L^{-1}}$ et $\\log 2 \\approx 0{,}30$). Quel est son $\\mathrm{pH}$ ?',
      choices: [
        '$3{,}7$',
        '$4{,}3$',
        '$2{,}0$',
        '$4{,}0$',
      ],
      correctIndex: 0,
      howToApply: [
        'Étape 1 : Appliquer $\\mathrm{pH} = -\\log(2{,}0 \\times 10^{-4})$.',
        'Étape 2 : Décomposer avec les propriétés du logarithme décimal : $-\\log(2{,}0) - \\log(10^{-4}) = -0{,}30 + 4$.',
        'Étape 3 : Conclure $\\mathrm{pH} = 3{,}7$ (un chiffre après la virgule pour une mesure usuelle, deux chiffres significatifs ici).',
      ],
      keyTakeaway:
        'Plus $[\\mathrm{H_3O^+}]$ est grand, plus le $\\mathrm{pH}$ est petit : comme $2 \\times 10^{-4} > 10^{-4}$, on sait immédiatement que $\\mathrm{pH} < 4$.',
    },
    {
      id: 'acides-bases-qd-2',
      notion: 'Calcul de $[\\mathrm{H_3O^+}]$ à partir du $\\mathrm{pH}$',
      formulaUsed: '$[\\mathrm{H_3O^+}] = c^\\circ \\cdot 10^{-\\mathrm{pH}}$',
      prompt:
        'Le $\\mathrm{pH}$ d’un jus de citron vaut $2{,}5$. Sachant que $10^{-0{,}5} \\approx 0{,}316$, quelle est la concentration $[\\mathrm{H_3O^+}]$ ?',
      choices: [
        '$2{,}5 \\times 10^{-2}\\ \\mathrm{mol\\cdot L^{-1}}$',
        '$3{,}2 \\times 10^{-3}\\ \\mathrm{mol\\cdot L^{-1}}$',
        '$3{,}2 \\times 10^{-2}\\ \\mathrm{mol\\cdot L^{-1}}$',
        '$5{,}0 \\times 10^{-3}\\ \\mathrm{mol\\cdot L^{-1}}$',
      ],
      correctIndex: 1,
      howToApply: [
        'Étape 1 : Écrire $[\\mathrm{H_3O^+}] = 1{,}0 \\times 10^{-2{,}5}\\ \\mathrm{mol\\cdot L^{-1}}$.',
        'Étape 2 : Réécrire $10^{-2{,}5} = 10^{-0{,}5} \\times 10^{-2} \\approx 0{,}316 \\times 10^{-2}$.',
        'Étape 3 : Mettre en écriture scientifique avec 2 chiffres significatifs : $[\\mathrm{H_3O^+}] = 3{,}2 \\times 10^{-3}\\ \\mathrm{mol\\cdot L^{-1}}$.',
      ],
      keyTakeaway:
        'Un $\\mathrm{pH}$ compris entre $2$ et $3$ correspond toujours à une concentration $[\\mathrm{H_3O^+}]$ comprise entre $10^{-3}$ et $10^{-2}\\ \\mathrm{mol\\cdot L^{-1}}$.',
    },
    {
      id: 'acides-bases-qd-3',
      notion: 'Couples acide/base et équation de réaction',
      formulaUsed: '$\\mathrm{AH} = \\mathrm{A^-} + \\mathrm{H^+}$ (transfert d’un proton $\\mathrm{H^+}$)',
      prompt:
        'On fait réagir l’acide éthanoïque $\\mathrm{CH_3COOH}$ (couple $\\mathrm{CH_3COOH}/\\mathrm{CH_3COO^-}$) avec l’ammoniac $\\mathrm{NH_3}$ (couple $\\mathrm{NH_4^+}/\\mathrm{NH_3}$). Quelle est l’équation de la réaction ?',
      choices: [
        '$\\mathrm{CH_3COOH} + \\mathrm{NH_4^+} \\rightleftharpoons \\mathrm{CH_3COO^-} + \\mathrm{NH_3}$',
        '$\\mathrm{CH_3COOH} + \\mathrm{NH_3} \\rightleftharpoons \\mathrm{CH_3COOH_2^+} + \\mathrm{NH_2^-}$',
        '$\\mathrm{CH_3COOH} + \\mathrm{NH_3} \\rightleftharpoons \\mathrm{CH_3COO^-} + \\mathrm{NH_4^+}$',
        '$\\mathrm{CH_3COO^-} + \\mathrm{NH_3} \\rightleftharpoons \\mathrm{CH_3COOH} + \\mathrm{NH_4^+}$',
      ],
      correctIndex: 2,
      howToApply: [
        'Étape 1 : Identifier l’acide qui cède $\\mathrm{H^+}$ : $\\mathrm{CH_3COOH} = \\mathrm{CH_3COO^-} + \\mathrm{H^+}$.',
        'Étape 2 : Identifier la base qui capte $\\mathrm{H^+}$ : $\\mathrm{NH_3} + \\mathrm{H^+} = \\mathrm{NH_4^+}$.',
        'Étape 3 : Additionner les deux demi-équations (les $\\mathrm{H^+}$ se simplifient) : $\\mathrm{CH_3COOH} + \\mathrm{NH_3} \\rightleftharpoons \\mathrm{CH_3COO^-} + \\mathrm{NH_4^+}$.',
      ],
      keyTakeaway:
        'Une réaction acido-basique fait toujours réagir l’acide d’un couple avec la base de l’autre couple, avec conservation des éléments et de la charge électrique.',
    },
  ],

  'methodes-physiques-analyse': [
    {
      id: 'methodes-physiques-analyse-qd-1',
      notion: 'Loi de Beer-Lambert',
      formulaUsed: '$A = \\varepsilon \\ell c$',
      prompt:
        'Une solution colorée dans une cuve de largeur $\\ell = 1{,}0\\ \\mathrm{cm}$ a une absorbance $A = 0{,}60$. Sachant que $\\varepsilon = 1{,}2 \\times 10^3\\ \\mathrm{L\\cdot mol^{-1}\\cdot cm^{-1}}$, quelle est sa concentration $c$ ?',
      choices: [
        '$5{,}0 \\times 10^{-4}\\ \\mathrm{mol\\cdot L^{-1}}$',
        '$2{,}0 \\times 10^{-3}\\ \\mathrm{mol\\cdot L^{-1}}$',
        '$7{,}2 \\times 10^2\\ \\mathrm{mol\\cdot L^{-1}}$',
        '$5{,}0 \\times 10^{-3}\\ \\mathrm{mol\\cdot L^{-1}}$',
      ],
      correctIndex: 0,
      howToApply: [
        'Étape 1 : Isoler $c$ dans la loi de Beer-Lambert : $c = \\dfrac{A}{\\varepsilon \\ell}$.',
        'Étape 2 : Vérifier la cohérence des unités : $\\ell$ est en $\\mathrm{cm}$ et $\\varepsilon$ en $\\mathrm{L\\cdot mol^{-1}\\cdot cm^{-1}}$, donc $c$ sera en $\\mathrm{mol\\cdot L^{-1}}$.',
        'Étape 3 : Calculer $c = \\dfrac{0{,}60}{1{,}2 \\times 10^3 \\times 1{,}0} = 0{,}50 \\times 10^{-3} = 5{,}0 \\times 10^{-4}\\ \\mathrm{mol\\cdot L^{-1}}$.',
      ],
      keyTakeaway:
        'L’absorbance $A$ est sans unité et la loi de Beer-Lambert n’est valable que pour des solutions suffisamment diluées.',
    },
    {
      id: 'methodes-physiques-analyse-qd-2',
      notion: 'Loi de Kohlrausch et conversion d’unités',
      formulaUsed: '$\\sigma = \\sum \\lambda_i [X_i]$ avec $[X_i]$ en $\\mathrm{mol\\cdot m^{-3}}$',
      prompt:
        'Une solution de chlorure de sodium $(\\mathrm{Na^+} + \\mathrm{Cl^-})$ a une concentration $c = 2{,}0 \\times 10^{-3}\\ \\mathrm{mol\\cdot L^{-1}}$. Données : $\\lambda_{\\mathrm{Na^+}} = 5{,}0$ et $\\lambda_{\\mathrm{Cl^-}} = 7{,}6\\ \\mathrm{mS\\cdot m^2\\cdot mol^{-1}}$. Quelle est sa conductivité $\\sigma$ ?',
      choices: [
        '$2{,}52 \\times 10^{-5}\\ \\mathrm{S\\cdot m^{-1}}$',
        '$2{,}52 \\times 10^{-2}\\ \\mathrm{S\\cdot m^{-1}}$',
        '$25{,}2\\ \\mathrm{S\\cdot m^{-1}}$',
        '$1{,}26 \\times 10^{-2}\\ \\mathrm{S\\cdot m^{-1}}$',
      ],
      correctIndex: 1,
      howToApply: [
        'Étape 1 : Convertir la concentration en $\\mathrm{mol\\cdot m^{-3}}$ ($1\\ \\mathrm{m^3} = 10^3\\ \\mathrm{L}$) : $c = 2{,}0 \\times 10^{-3} \\times 10^3 = 2{,}0\\ \\mathrm{mol\\cdot m^{-3}}$.',
        'Étape 2 : Somme des conductivités molaires ioniques : $\\lambda_{\\mathrm{Na^+}} + \\lambda_{\\mathrm{Cl^-}} = (5{,}0 + 7{,}6) \\times 10^{-3} = 12{,}6 \\times 10^{-3}\\ \\mathrm{S\\cdot m^2\\cdot mol^{-1}}$.',
        'Étape 3 : Calculer $\\sigma = 12{,}6 \\times 10^{-3} \\times 2{,}0 = 25{,}2 \\times 10^{-3} = 2{,}52 \\times 10^{-2}\\ \\mathrm{S\\cdot m^{-1}}$.',
      ],
      keyTakeaway:
        'Piège classique du Bac : dans la loi de Kohlrausch, toujours convertir $[X_i]$ de $\\mathrm{mol\\cdot L^{-1}}$ en $\\mathrm{mol\\cdot m^{-3}}$ en multipliant par $10^3$.',
    },
    {
      id: 'methodes-physiques-analyse-qd-3',
      notion: 'Loi des gaz parfaits',
      formulaUsed: '$PV = nRT$ (unités SI : $\\mathrm{Pa}$, $\\mathrm{m^3}$, $\\mathrm{K}$)',
      prompt:
        'Quelle quantité de matière $n$ de gaz parfait occupe un volume $V = 2{,}0\\ \\mathrm{L}$ à $P = 1{,}0 \\times 10^5\\ \\mathrm{Pa}$ et $T = 300\\ \\mathrm{K}$ ? ($R = 8{,}31\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$)',
      choices: [
        '$80\\ \\mathrm{mol}$',
        '$8{,}0 \\times 10^{-1}\\ \\mathrm{mol}$',
        '$8{,}0 \\times 10^{-3}\\ \\mathrm{mol}$',
        '$8{,}0 \\times 10^{-2}\\ \\mathrm{mol}$',
      ],
      correctIndex: 3,
      howToApply: [
        'Étape 1 : Convertir le volume en $\\mathrm{m^3}$ : $V = 2{,}0\\ \\mathrm{L} = 2{,}0 \\times 10^{-3}\\ \\mathrm{m^3}$.',
        'Étape 2 : Isoler $n = \\dfrac{PV}{RT}$.',
        'Étape 3 : Calculer $n = \\dfrac{1{,}0 \\times 10^5 \\times 2{,}0 \\times 10^{-3}}{8{,}31 \\times 300} = \\dfrac{200}{2\\,493} \\approx 8{,}0 \\times 10^{-2}\\ \\mathrm{mol}$.',
      ],
      keyTakeaway:
        'Dans $PV = nRT$, $V$ doit impérativement être en $\\mathrm{m^3}$ ($1\\ \\mathrm{L} = 10^{-3}\\ \\mathrm{m^3}$), $P$ en $\\mathrm{Pa}$ et $T$ en $\\mathrm{K}$ ($T(\\mathrm{K}) = \\theta(^\\circ\\mathrm{C}) + 273{,}15$).',
    },
  ],

  'methodes-chimiques-analyse': [
    {
      id: 'methodes-chimiques-analyse-qd-1',
      notion: 'Relation à l’équivalence d’un titrage',
      formulaUsed: '$\\dfrac{c_A V_A}{a} = \\dfrac{c_B V_E}{b}$',
      prompt:
        'On titre $V_A = 10{,}0\\ \\mathrm{mL}$ d’un diacide $\\mathrm{H_2A}$ par de la soude ($c_B = 0{,}10\\ \\mathrm{mol\\cdot L^{-1}}$) selon $\\mathrm{H_2A} + 2\\,\\mathrm{HO^-} \\to \\mathrm{A^{2-}} + 2\\,\\mathrm{H_2O}$. L’équivalence est atteinte pour $V_E = 15{,}0\\ \\mathrm{mL}$. Que vaut $c_A$ ?',
      choices: [
        '$7{,}5 \\times 10^{-2}\\ \\mathrm{mol\\cdot L^{-1}}$',
        '$1{,}5 \\times 10^{-1}\\ \\mathrm{mol\\cdot L^{-1}}$',
        '$3{,}0 \\times 10^{-1}\\ \\mathrm{mol\\cdot L^{-1}}$',
        '$6{,}7 \\times 10^{-2}\\ \\mathrm{mol\\cdot L^{-1}}$',
      ],
      correctIndex: 0,
      howToApply: [
        'Étape 1 : Écrire la relation de stœchiométrie à l’équivalence : $\\dfrac{n(\\mathrm{H_2A})}{1} = \\dfrac{n(\\mathrm{HO^-})_E}{2}$, soit $c_A V_A = \\dfrac{c_B V_E}{2}$.',
        'Étape 2 : Isoler $c_A = \\dfrac{c_B V_E}{2 V_A}$ (les volumes peuvent rester en $\\mathrm{mL}$ car ils sont au numérateur et au dénominateur).',
        'Étape 3 : Calculer $c_A = \\dfrac{0{,}10 \\times 15{,}0}{2 \\times 10{,}0} = \\dfrac{1{,}5}{20} = 7{,}5 \\times 10^{-2}\\ \\mathrm{mol\\cdot L^{-1}}$.',
      ],
      keyTakeaway:
        'Toujours diviser chaque quantité de matière par son propre nombre stœchiométrique ($a$ ou $b$) plutôt que de placer le facteur $2$ « de mémoire ».',
    },
    {
      id: 'methodes-chimiques-analyse-qd-2',
      notion: 'Facteur de dilution $F$ dans un titrage',
      formulaUsed: '$F = \\dfrac{V_{\\text{fiole}}}{V_{\\text{prélevé}}} = \\dfrac{c_0}{c_1}$',
      prompt:
        'Pour titrer un vinaigre de concentration $c_0$, on prélève $10{,}0\\ \\mathrm{mL}$ que l’on complète à $100{,}0\\ \\mathrm{mL}$ dans une fiole jaugée. Le titrage de la solution diluée donne $c_1 = 0{,}12\\ \\mathrm{mol\\cdot L^{-1}}$. Quelle est la concentration $c_0$ du vinaigre ?',
      choices: [
        '$0{,}012\\ \\mathrm{mol\\cdot L^{-1}}$',
        '$0{,}12\\ \\mathrm{mol\\cdot L^{-1}}$',
        '$1{,}2\\ \\mathrm{mol\\cdot L^{-1}}$',
        '$12\\ \\mathrm{mol\\cdot L^{-1}}$',
      ],
      correctIndex: 2,
      howToApply: [
        'Étape 1 : Calculer le facteur de dilution : $F = \\dfrac{100{,}0}{10{,}0} = 10$.',
        'Étape 2 : Remonter à la solution mère (plus concentrée) : $c_0 = F \\times c_1$.',
        'Étape 3 : Calculer $c_0 = 10 \\times 0{,}12 = 1{,}2\\ \\mathrm{mol\\cdot L^{-1}}$.',
      ],
      keyTakeaway:
        'La solution mère commerciale est toujours plus concentrée que la solution diluée titrée : on multiplie donc par $F > 1$.',
    },
    {
      id: 'methodes-chimiques-analyse-qd-3',
      notion: 'Interprétation d’une courbe conductimétrique en « V »',
      formulaUsed: '$\\sigma = \\sum \\lambda_i [X_i]$',
      prompt:
        'On titre de l’acide chlorhydrique $(\\mathrm{H_3O^+} + \\mathrm{Cl^-})$ par de la soude $(\\mathrm{Na^+} + \\mathrm{HO^-})$. Pourquoi la conductivité $\\sigma$ décroît-elle avant l’équivalence ? ($\\lambda_{\\mathrm{H_3O^+}} = 35{,}0$ ; $\\lambda_{\\mathrm{Na^+}} = 5{,}0$ ; $\\lambda_{\\mathrm{HO^-}} = 19{,}9$ en $\\mathrm{mS\\cdot m^2\\cdot mol^{-1}}$)',
      choices: [
        'Parce que les ions $\\mathrm{Cl^-}$ précipitent avec $\\mathrm{Na^+}$',
        'Parce que les ions $\\mathrm{H_3O^+}$ très conducteurs sont remplacés par des ions $\\mathrm{Na^+}$ moins conducteurs',
        'Parce que la concentration en ions $\\mathrm{HO^-}$ augmente dès le début',
        'Parce que l’eau formée consomme les ions spectateurs',
      ],
      correctIndex: 1,
      howToApply: [
        'Étape 1 : Identifier la réaction support : $\\mathrm{H_3O^+} + \\mathrm{HO^-} \\to 2\\,\\mathrm{H_2O}$ (l’eau n’est pas conductrice).',
        'Étape 2 : Faire le bilan des ions avant $V_E$ : chaque $\\mathrm{H_3O^+}$ consommé est remplacé par un ion spectateur $\\mathrm{Na^+}$ apporté par la burette.',
        'Étape 3 : Comparer les conductivités molaires : $\\lambda_{\\mathrm{Na^+}} < \\lambda_{\\mathrm{H_3O^+}}$, donc $\\sigma$ diminue linéairement jusqu’à $V_E$.',
      ],
      keyTakeaway:
        'Après l’équivalence, les ions $\\mathrm{Na^+}$ et $\\mathrm{HO^-}$ s’accumulent dans le bécher, ce qui explique la remontée de la courbe en « V ».',
    },
  ],

  newton: [
    {
      id: 'newton-qd-1',
      notion: 'Projection du poids sur un plan incliné',
      formulaUsed: '$P_x = mg\\sin\\alpha$ et $\\sum \\overrightarrow{F} = m\\overrightarrow{a}$',
      prompt:
        'Un skieur glisse sans frottement sur une piste rectiligne inclinée d’un angle $\\alpha = 30^\\circ$ par rapport à l’horizontale, selon un axe $(Ox)$ dirigé vers le bas de la pente. Avec $g = 9{,}8\\ \\mathrm{m\\cdot s^{-2}}$ et $\\sin 30^\\circ = 0{,}5$, quelle est son accélération $a_x$ ?',
      choices: [
        '$4{,}9\\ \\mathrm{m\\cdot s^{-2}}$',
        '$8{,}5\\ \\mathrm{m\\cdot s^{-2}}$',
        '$9{,}8\\ \\mathrm{m\\cdot s^{-2}}$',
        '$2{,}45\\ \\mathrm{m\\cdot s^{-2}}$',
      ],
      correctIndex: 0,
      howToApply: [
        'Étape 1 : Appliquer la 2e loi de Newton : $\\overrightarrow{P} + \\overrightarrow{R_N} = m\\overrightarrow{a}$.',
        'Étape 2 : Projeter sur $(Ox)$ parallèle à la pente : $R_{Nx} = 0$ et $P_x = +mg\\sin\\alpha$, donc $ma_x = mg\\sin\\alpha$.',
        'Étape 3 : Simplifier par $m$ : $a_x = g\\sin 30^\\circ = 9{,}8 \\times 0{,}5 = 4{,}9\\ \\mathrm{m\\cdot s^{-2}}$.',
      ],
      keyTakeaway:
        'Test de bon sens pour ne jamais confondre $\\sin\\alpha$ et $\\cos\\alpha$ : si $\\alpha = 0^\\circ$ (plan horizontal), l’accélération doit être nulle, donc c’est bien $\\sin\\alpha$.',
    },
    {
      id: 'newton-qd-2',
      notion: 'Accélération dans le repère de Frenet',
      formulaUsed: '$\\overrightarrow{a} = \\dfrac{\\mathrm{d}v}{\\mathrm{d}t}\\overrightarrow{u_T} + \\dfrac{v^2}{r}\\overrightarrow{u_N}$',
      prompt:
        'Une voiture roule à vitesse constante $v = 20\\ \\mathrm{m\\cdot s^{-1}}$ dans un virage circulaire de rayon $r = 100\\ \\mathrm{m}$. Quelle est la norme de son vecteur accélération $\\overrightarrow{a}$ ?',
      choices: [
        '$0\\ \\mathrm{m\\cdot s^{-2}}$',
        '$0{,}20\\ \\mathrm{m\\cdot s^{-2}}$',
        '$4{,}0\\ \\mathrm{m\\cdot s^{-2}}$',
        '$20\\ \\mathrm{m\\cdot s^{-2}}$',
      ],
      correctIndex: 2,
      howToApply: [
        'Étape 1 : La vitesse étant constante, l’accélération tangentielle est nulle : $a_T = \\dfrac{\\mathrm{d}v}{\\mathrm{d}t} = 0$.',
        'Étape 2 : Calculer l’accélération normale (centripète) : $a_N = \\dfrac{v^2}{r} = \\dfrac{20^2}{100}$.',
        'Étape 3 : Conclure : $a = a_N = \\dfrac{400}{100} = 4{,}0\\ \\mathrm{m\\cdot s^{-2}}$.',
      ],
      keyTakeaway:
        'Un mouvement circulaire uniforme a une accélération non nulle, purement normale et dirigée vers le centre de la trajectoire.',
    },
    {
      id: 'newton-qd-3',
      notion: 'Vitesse orbitale circulaire',
      formulaUsed: '$v = \\sqrt{\\dfrac{GM}{r}}$',
      prompt:
        'Un satellite est en orbite circulaire de rayon $r$ autour d’une planète de masse $M$. Si l’on place un second satellite sur une orbite circulaire de rayon $4r$, comment évolue sa vitesse orbitale $v\'$ par rapport à $v$ ?',
      choices: [
        '$v\' = \\dfrac{v}{4}$',
        '$v\' = \\dfrac{v}{2}$',
        '$v\' = 2v$',
        '$v\' = 4v$',
      ],
      correctIndex: 1,
      howToApply: [
        'Étape 1 : Écrire l’expression de la vitesse orbitale issue de la 2e loi de Newton : $v = \\sqrt{\\dfrac{GM}{r}}$.',
        'Étape 2 : Remplacer $r$ par $4r$ : $v\' = \\sqrt{\\dfrac{GM}{4r}} = \\dfrac{1}{\\sqrt{4}}\\sqrt{\\dfrac{GM}{r}}$.',
        'Étape 3 : Simplifier : $v\' = \\dfrac{v}{2}$.',
      ],
      keyTakeaway:
        'La vitesse orbitale est indépendante de la masse du satellite et diminue en $1/\\sqrt{r}$ quand l’altitude augmente.',
    },
    {
      id: 'newton-qd-4',
      notion: '3e loi de Kepler',
      formulaUsed: '$\\dfrac{T^2}{r^3} = \\dfrac{4\\pi^2}{GM} = \\mathrm{cste}$',
      prompt:
        'Deux satellites gravitent en orbite circulaire autour de la même planète aux rayons $r_1$ et $r_2 = 4r_1$. Quel est le rapport de leurs périodes de révolution $T_2 / T_1$ ?',
      choices: [
        '$2$',
        '$4$',
        '$16$',
        '$8$',
      ],
      correctIndex: 3,
      howToApply: [
        'Étape 1 : Appliquer la 3e loi de Kepler autour du même astre attracteur : $\\dfrac{T_2^2}{r_2^3} = \\dfrac{T_1^2}{r_1^3}$.',
        'Étape 2 : Exprimer le rapport au carré : $\\left(\\dfrac{T_2}{T_1}\\right)^2 = \\left(\\dfrac{r_2}{r_1}\\right)^3 = 4^3 = 64$.',
        'Étape 3 : Prendre la racine carrée : $\\dfrac{T_2}{T_1} = \\sqrt{64} = 8$.',
      ],
      keyTakeaway:
        'Retenir le moyen mnémotechnique « $T$ au carré, $r$ au cube » : multiplier le rayon par $4$ multiplie la période par $4^{3/2} = 8$.',
    },
  ],

  'champ-uniforme': [
    {
      id: 'champ-uniforme-qd-1',
      notion: 'Équations horaires par primitives',
      formulaUsed: '$\\overrightarrow{a} = \\dfrac{\\mathrm{d}\\overrightarrow{v}}{\\mathrm{d}t}$ et $\\overrightarrow{v} = \\dfrac{\\mathrm{d}\\overrightarrow{OM}}{\\mathrm{d}t}$',
      prompt:
        'Un projectile est lancé depuis $O(0\\,; 0)$ à $t = 0$ avec $\\overrightarrow{v_0}(v_0\\cos\\alpha\\,; v_0\\sin\\alpha)$ dans un champ de pesanteur uniforme $\\overrightarrow{g}(0\\,; -g)$. Quelle est l’équation horaire $y(t)$ ?',
      choices: [
        '$y(t) = -\\dfrac{1}{2}gt^2 + (v_0\\sin\\alpha)t$',
        '$y(t) = -gt^2 + (v_0\\sin\\alpha)t$',
        '$y(t) = -\\dfrac{1}{2}gt^2 + (v_0\\cos\\alpha)t$',
        '$y(t) = \\dfrac{1}{2}gt^2 + (v_0\\sin\\alpha)t$',
      ],
      correctIndex: 0,
      howToApply: [
        'Étape 1 : Partir de $a_y(t) = -g$ et prendre la primitive en utilisant $v_y(0) = v_0\\sin\\alpha$ : $v_y(t) = -gt + v_0\\sin\\alpha$.',
        'Étape 2 : Prendre une seconde primitive en utilisant $y(0) = 0$ : $y(t) = -\\dfrac{1}{2}gt^2 + (v_0\\sin\\alpha)t$.',
        'Étape 3 : Vérifier par dérivation que $y\'(t) = -gt + v_0\\sin\\alpha$ et $y\'\'(t) = -g$.',
      ],
      keyTakeaway:
        'Ne jamais oublier le facteur $\\dfrac{1}{2}$ en primitivant $t$ en $\\dfrac{1}{2}t^2$, et toujours déterminer chaque constante d’intégration à $t = 0$.',
    },
    {
      id: 'champ-uniforme-qd-2',
      notion: 'Flèche $y_{\\max}$ au sommet de la trajectoire',
      formulaUsed: 'Au sommet $S$, $v_y(t_S) = 0$',
      prompt:
        'Un ballon est lancé depuis le sol ($y_0 = 0$) avec une composante verticale initiale $v_{0y} = 10\\ \\mathrm{m\\cdot s^{-1}}$ ($g = 10\\ \\mathrm{m\\cdot s^{-2}}$). Quelle est son altitude maximale (flèche) $y_{\\max}$ ?',
      choices: [
        '$1{,}0\\ \\mathrm{m}$',
        '$5{,}0\\ \\mathrm{m}$',
        '$10\\ \\mathrm{m}$',
        '$20\\ \\mathrm{m}$',
      ],
      correctIndex: 1,
      howToApply: [
        'Étape 1 : Traduire la condition au sommet $S$ : $v_y(t_S) = -gt_S + v_{0y} = 0$, d’où $t_S = \\dfrac{v_{0y}}{g} = \\dfrac{10}{10} = 1{,}0\\ \\mathrm{s}$.',
        'Étape 2 : Substituer $t_S$ dans $y(t) = -\\dfrac{1}{2}gt^2 + v_{0y}t$.',
        'Étape 3 : Calculer $y_{\\max} = -\\dfrac{1}{2}(10)(1{,}0)^2 + 10(1{,}0) = -5 + 10 = 5{,}0\\ \\mathrm{m}$.',
      ],
      keyTakeaway:
        'Au sommet d’une trajectoire parabolique, la vitesse n’est pas nulle ($v_x \\neq 0$), seule sa composante verticale $v_y$ s’annule.',
    },
    {
      id: 'champ-uniforme-qd-3',
      notion: 'Force électrique et théorème de l’énergie cinétique (TEC)',
      formulaUsed: '$\\overrightarrow{F}_e = q\\overrightarrow{E}$ et $v = \\sqrt{\\dfrac{2|q|U}{m}}$',
      prompt:
        'Un proton (charge $q = +e$, masse $m$) est accéléré sans vitesse initiale par une tension $U$. Si l’on quadruple la tension ($U\' = 4U$), comment varie sa vitesse finale $v\'$ ?',
      choices: [
        '$v\' = \\dfrac{v}{2}$',
        '$v\' = 4v$',
        '$v\' = 2v$',
        '$v\' = 16v$',
      ],
      correctIndex: 2,
      howToApply: [
        'Étape 1 : Appliquer le TEC entre l’entrée ($v_0 = 0$) et la sortie : $\\dfrac{1}{2}mv^2 - 0 = W(\\overrightarrow{F}_e) = |q|U$.',
        'Étape 2 : Isoler la vitesse : $v = \\sqrt{\\dfrac{2|q|U}{m}}$.',
        'Étape 3 : Remplacer $U$ par $4U$ : $v\' = \\sqrt{4}\\,v = 2v$.',
      ],
      keyTakeaway:
        'Le TEC donne directement la norme de la vitesse en sortie d’un accélérateur électrostatique sans passer par les équations horaires.',
    },
  ],

  'sons-doppler': [
    {
      id: 'sons-doppler-qd-1',
      notion: 'Niveau sonore et addition de sources identiques',
      formulaUsed: '$L = 10\\log\\!\\left(\\dfrac{I}{I_0}\\right)$ ; doubler $I \\iff +3\\ \\mathrm{dB}$',
      prompt:
        'Un violon seul produit un niveau sonore $L_1 = 70\\ \\mathrm{dB}$. Quel niveau sonore $L_4$ produisent $4$ violons identiques jouant simultanément ?',
      choices: [
        '$73\\ \\mathrm{dB}$',
        '$76\\ \\mathrm{dB}$',
        '$82\\ \\mathrm{dB}$',
        '$280\\ \\mathrm{dB}$',
      ],
      correctIndex: 1,
      howToApply: [
        'Étape 1 : Additionner les intensités sonores (et jamais les niveaux en $\\mathrm{dB}$) : $I_4 = 4\\,I_1$.',
        'Étape 2 : Calculer le gain : $\\Delta L = 10\\log(4) = 10\\log(2^2) = 2 \\times 10\\log(2) \\approx 2 \\times 3 = 6\\ \\mathrm{dB}$.',
        'Étape 3 : Ajouter au niveau initial : $L_4 = 70 + 6 = 76\\ \\mathrm{dB}$.',
      ],
      keyTakeaway:
        'Les intensités sonores $I$ s’additionnent, pas les décibels : $\\times 2 \\to +3\\ \\mathrm{dB}$, $\\times 4 \\to +6\\ \\mathrm{dB}$, $\\times 10 \\to +10\\ \\mathrm{dB}$.',
    },
    {
      id: 'sons-doppler-qd-2',
      notion: 'Atténuation géométrique',
      formulaUsed: '$A = L_1 - L_2 = 20\\log\\!\\left(\\dfrac{d_2}{d_1}\\right)$',
      prompt:
        'Une enceinte ponctuelle produit un niveau sonore de $92\\ \\mathrm{dB}$ à $d_1 = 2{,}0\\ \\mathrm{m}$. En négligeant l’absorption, quel est le niveau sonore à $d_2 = 20\\ \\mathrm{m}$ ?',
      choices: [
        '$72\\ \\mathrm{dB}$',
        '$82\\ \\mathrm{dB}$',
        '$86\\ \\mathrm{dB}$',
        '$9{,}2\\ \\mathrm{dB}$',
      ],
      correctIndex: 0,
      howToApply: [
        'Étape 1 : Calculer le rapport des distances : $\\dfrac{d_2}{d_1} = \\dfrac{20}{2{,}0} = 10$.',
        'Étape 2 : Calculer l’atténuation géométrique : $A = 20\\log(10) = 20\\ \\mathrm{dB}$.',
        'Étape 3 : Soustraire au niveau initial : $L_2 = 92 - 20 = 72\\ \\mathrm{dB}$.',
      ],
      keyTakeaway:
        'En champ libre, doubler la distance fait perdre $6\\ \\mathrm{dB}$ et multiplier la distance par $10$ fait perdre $20\\ \\mathrm{dB}$.',
    },
    {
      id: 'sons-doppler-qd-3',
      notion: 'Effet Doppler (approche / éloignement)',
      formulaUsed: '$f_R = f_E \\dfrac{c}{c - v_E}$ en approche',
      prompt:
        'Une ambulance émettant un son de fréquence $f_E = 640\\ \\mathrm{Hz}$ s’approche d’un piéton immobile à $v_E = 20\\ \\mathrm{m\\cdot s^{-1}}$ ($c = 340\\ \\mathrm{m\\cdot s^{-1}}$). Quelle fréquence $f_R$ perçoit le piéton ?',
      choices: [
        '$600\\ \\mathrm{Hz}$',
        '$604\\ \\mathrm{Hz}$',
        '$680\\ \\mathrm{Hz}$',
        '$678\\ \\mathrm{Hz}$',
      ],
      correctIndex: 2,
      howToApply: [
        'Étape 1 : La source s’approche, donc le son perçu est plus aigu ($f_R > f_E$) : on choisit le signe « $-$ » au dénominateur.',
        'Étape 2 : Appliquer $f_R = f_E \\cdot \\dfrac{c}{c - v_E} = 640 \\times \\dfrac{340}{340 - 20}$.',
        'Étape 3 : Simplifier : $f_R = 640 \\times \\dfrac{340}{320} = 2 \\times 340 = 680\\ \\mathrm{Hz}$.',
      ],
      keyTakeaway:
        'En approche, les fronts d’onde sont comprimés ($\\lambda_R < \\lambda_E$ et $f_R > f_E$) ; en éloignement, ils sont étirés ($f_R < f_E$).',
    },
    {
      id: 'sons-doppler-qd-4',
      notion: 'Double effet Doppler (radar)',
      formulaUsed: '$|\\Delta f| = \\dfrac{2 v \\cos\\alpha \\, f_0}{c}$',
      prompt:
        'Un radar émet une onde de fréquence $f_0 = 24\\ \\mathrm{GHz}$ face à un véhicule ($\\alpha = 0^\\circ$) roulant à $v = 25\\ \\mathrm{m\\cdot s^{-1}}$ ($c = 3{,}0 \\times 10^8\\ \\mathrm{m\\cdot s^{-1}}$). Que vaut le décalage en fréquence $|\\Delta f|$ ?',
      choices: [
        '$2{,}0\\ \\mathrm{kHz}$',
        '$400\\ \\mathrm{Hz}$',
        '$8{,}0\\ \\mathrm{kHz}$',
        '$4{,}0\\ \\mathrm{kHz}$',
      ],
      correctIndex: 3,
      howToApply: [
        'Étape 1 : Convertir la fréquence en $\\mathrm{Hz}$ : $f_0 = 24\\ \\mathrm{GHz} = 24 \\times 10^9\\ \\mathrm{Hz}$, avec $\\cos 0^\\circ = 1$.',
        'Étape 2 : Appliquer la formule du double effet Doppler (aller-retour) : $|\\Delta f| = \\dfrac{2 \\times 25 \\times 1 \\times 24 \\times 10^9}{3{,}0 \\times 10^8}$.',
        'Étape 3 : Simplifier : $|\\Delta f| = 50 \\times 8 \\times 10 = 4\\,000\\ \\mathrm{Hz} = 4{,}0\\ \\mathrm{kHz}$.',
      ],
      keyTakeaway:
        'Le facteur $2$ provient du double effet Doppler : le véhicule reçoit l’onde décalée une première fois, puis la réfléchit vers le radar (second décalage).',
    },
  ],

  'diffraction-interferences': [
    {
      id: 'diffraction-interferences-qd-1',
      notion: 'Largeur de la tache centrale de diffraction',
      formulaUsed: '$L = \\dfrac{2\\lambda D}{a}$',
      prompt:
        'Un laser de longueur d’onde $\\lambda = 600\\ \\mathrm{nm}$ éclaire une fente de largeur $a = 0{,}10\\ \\mathrm{mm}$. On observe la diffraction sur un écran à $D = 2{,}0\\ \\mathrm{m}$. Quelle est la largeur $L$ de la tache centrale ?',
      choices: [
        '$1{,}2\\ \\mathrm{cm}$',
        '$2{,}4\\ \\mathrm{cm}$',
        '$2{,}4\\ \\mathrm{mm}$',
        '$4{,}8\\ \\mathrm{cm}$',
      ],
      correctIndex: 1,
      howToApply: [
        'Étape 1 : Convertir toutes les longueurs en mètres : $\\lambda = 600 \\times 10^{-9}\\ \\mathrm{m}$, $a = 0{,}10 \\times 10^{-3}\\ \\mathrm{m} = 1{,}0 \\times 10^{-4}\\ \\mathrm{m}$, $D = 2{,}0\\ \\mathrm{m}$.',
        'Étape 2 : Appliquer $L = \\dfrac{2\\lambda D}{a} = \\dfrac{2 \\times 600 \\times 10^{-9} \\times 2{,}0}{1{,}0 \\times 10^{-4}}$.',
        'Étape 3 : Calculer $L = 2{,}4 \\times 10^{-2}\\ \\mathrm{m} = 2{,}4\\ \\mathrm{cm}$.',
      ],
      keyTakeaway:
        'Ne pas confondre la demi-largeur $\\ell = \\lambda D / a$ avec la largeur totale $L = 2\\lambda D / a$, et tout convertir en mètres.',
    },
    {
      id: 'diffraction-interferences-qd-2',
      notion: 'Différence de marche et nature des interférences',
      formulaUsed: 'Constructive : $\\delta = k\\lambda$ ; Destructive : $\\delta = (k + 1/2)\\lambda$',
      prompt:
        'Deux ondes lumineuses cohérentes de longueur d’onde $\\lambda = 600\\ \\mathrm{nm}$ arrivent en un point $M$ avec une différence de marche $\\delta = 1{,}5\\ \\mu\\mathrm{m}$. De quel type d’interférence s’agit-il ?',
      choices: [
        'Constructive (frange brillante), car $\\delta / \\lambda = 2{,}5$',
        'Constructive (frange brillante), car $\\delta = 3\\lambda$',
        'Destructive (frange sombre), car $\\delta = (2 + 1/2)\\lambda$',
        'Destructive (frange sombre), car $\\delta < \\lambda$',
      ],
      correctIndex: 2,
      howToApply: [
        'Étape 1 : Exprimer $\\delta$ et $\\lambda$ dans la même unité : $\\delta = 1{,}5\\ \\mu\\mathrm{m} = 1\\,500\\ \\mathrm{nm}$ et $\\lambda = 600\\ \\mathrm{nm}$.',
        'Étape 2 : Calculer le rapport sans unité : $\\dfrac{\\delta}{\\lambda} = \\dfrac{1\\,500}{600} = 2{,}5 = 2 + \\dfrac{1}{2}$.',
        'Étape 3 : Le rapport est un demi-entier, les ondes arrivent en opposition de phase : l’interférence est destructive (frange sombre).',
      ],
      keyTakeaway:
        'Pour conclure à coup sûr, toujours calculer le quotient $\\delta / \\lambda$ : entier $\\to$ constructive, demi-entier $\\to$ destructive.',
    },
    {
      id: 'diffraction-interferences-qd-3',
      notion: 'Interfrange $i$ et comptage de $N-1$ interfranges',
      formulaUsed: '$i = \\dfrac{\\lambda D}{b}$ et $d = (N - 1)\\,i$',
      prompt:
        'Dans une expérience de fentes d’Young ($\\lambda = 500\\ \\mathrm{nm}$, $D = 2{,}0\\ \\mathrm{m}$, écart entre fentes $b = 0{,}20\\ \\mathrm{mm}$), quelle distance sépare le centre de la 1re frange brillante du centre de la 6e frange brillante ?',
      choices: [
        '$25\\ \\mathrm{mm}$',
        '$30\\ \\mathrm{mm}$',
        '$5{,}0\\ \\mathrm{mm}$',
        '$20\\ \\mathrm{mm}$',
      ],
      correctIndex: 0,
      howToApply: [
        'Étape 1 : Calculer l’interfrange en mètres : $i = \\dfrac{500 \\times 10^{-9} \\times 2{,}0}{0{,}20 \\times 10^{-3}} = \\dfrac{1{,}0 \\times 10^{-6}}{2{,}0 \\times 10^{-4}} = 5{,}0 \\times 10^{-3}\\ \\mathrm{m} = 5{,}0\\ \\mathrm{mm}$.',
        'Étape 2 : Compter le nombre d’interfranges entre la 1re et la 6e frange brillante : $N - 1 = 6 - 1 = 5$ interfranges.',
        'Étape 3 : Multiplier : $d = 5 \\times 5{,}0 = 25\\ \\mathrm{mm}$.',
      ],
      keyTakeaway:
        'Pour réduire l’incertitude en TP, on mesure la distance sur $N$ franges brillantes consécutives, ce qui correspond toujours à $(N - 1)$ interfranges.',
    },
  ],
};
