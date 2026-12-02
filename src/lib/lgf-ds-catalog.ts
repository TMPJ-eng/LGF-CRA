import type { Exercise, SubjectId } from '@/types/content';

export interface LgfDsPreset {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  subject: SubjectId;
  durationMinutes: number;
  totalPoints: number;
  sourceDoc: string;
  exercices: Array<{
    chapterSlug: string;
    chapterTitle: string;
    exercise: Exercise;
  }>;
}

export const LGF_DS_PRESETS: readonly LgfDsPreset[] = [
  {
    id: 'lgf-dst-1',
    code: 'D.S.T. N°1 (LGF)',
    title: 'D.S.T. N°1 — Suites : récurrence, limites et problème type Bac',
    subtitle: 'Question de cours (Bernoulli), somme par récurrence, limites, service de lecture & Python + Bonus',
    subject: 'mathematiques',
    durationMinutes: 90,
    totalPoints: 20,
    sourceDoc: 'LGF/DS et Interros/TG.3.DS1.pdf',
    exercices: [
      {
        chapterSlug: 'suites',
        chapterTitle: 'Suites : récurrence, limites et comparaison',
        exercise: {
          id: 'lgf-ds1-ex1-2',
          title: 'Exercices 1 & 2 (7 pts) — Question de cours (Bernoulli) & Récurrence sur une somme',
          notion: 'Récurrence et limites',
          difficulty: 'bac',
          estimatedMinutes: 25,
          isAnnale: false,
          reflexeCle:
            'Toujours rédiger une récurrence en 3 étapes strictes : Initialisation, Hérédité (en utilisant explicitement HR), Conclusion. Pour $q^n$ ($q>1$), poser $q = 1 + a$ avec $a > 0$ puis appliquer Bernoulli + comparaison.',
          context:
            '**Exercice 1 (3 pts)** : Démonstrations de cours sur l’inégalité de Bernoulli et $\\lim q^n$.\n**Exercice 2 (4 pts)** : Soit $S_n = 1\\times 2 + 2\\times 3 + \\dots + n(n+1)$ pour $n \\ge 1$.',
          parts: [
            {
              id: 'p1',
              label: 'Ex. 1.1 — Inégalité de Bernoulli (2 pts)',
              prompt:
                'Démontrer par récurrence sur feuille que pour tout réel $a \\ge 0$ et tout entier naturel $n$, $(1 + a)^n \\ge 1 + na$.',
              inputMode: 'self-eval',
              hints: [
                'Initialisation ($n=0$) : $(1+a)^0 = 1$ et $1 + 0\\cdot a = 1$.',
                'Hérédité : multiplie $(1+a)^k \\ge 1 + ka$ par $(1+a) > 0$, développe et remarque que $ka^2 \\ge 0$.',
              ],
              solutionSteps: [
                { title: 'Initialisation ($n=0$)', content: '$(1+a)^0 = 1 \\ge 1 + 0 = 1$, donc $P(0)$ est vraie.' },
                {
                  title: 'Hérédité',
                  content:
                    'Si $(1+a)^k \\ge 1 + ka$, en multipliant par $1+a > 0$ : $(1+a)^{k+1} \\ge (1+ka)(1+a) = 1 + (k+1)a + ka^2 \\ge 1 + (k+1)a$ car $ka^2 \\ge 0$.',
                },
              ],
              expectedDisplay: 'Pour tout $n \\in \\mathbb{N}$, $(1+a)^n \\ge 1 + na$.',
            },
            {
              id: 'p2',
              label: 'Ex. 1.2 — Limite de $q^n$ pour $q > 1$ (1 pt)',
              prompt: 'En déduire sur feuille que si $q > 1$, alors $\\lim_{n \\to +\\infty} q^n = +\\infty$.',
              inputMode: 'self-eval',
              hints: ['Pose $a = q - 1 > 0$, donc $q^n = (1+a)^n \\ge 1 + na$.'],
              solutionSteps: [
                {
                  title: 'Comparaison',
                  content:
                    'On pose $a = q - 1 > 0$. Par Bernoulli, $q^n = (1+a)^n \\ge 1 + na$. Or $\\lim_{n\\to+\\infty}(1+na) = +\\infty$ (car $a > 0$), donc par comparaison $\\lim_{n\\to+\\infty} q^n = +\\infty$.',
                },
              ],
              expectedDisplay: '$\\lim_{n\\to+\\infty} q^n = +\\infty$.',
            },
            {
              id: 'p3',
              label: 'Ex. 2.1 — Premiers termes de $S_n$ (1,5 pt)',
              prompt: 'Calculer $S_1$, $S_2$ et $S_3$. Saisir la valeur exacte de $S_3$.',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '20',
              expectedNumeric: 20,
              keyboardPreset: 'numeric',
              hints: ['$S_1 = 1\\times 2 = 2$, $S_2 = 2 + 2\\times 3 = 8$, $S_3 = 8 + 3\\times 4$.'],
              solutionSteps: [
                { title: 'Calculs', content: '$S_1 = 2$, $S_2 = 2 + 6 = 8$, $S_3 = 8 + 12 = 20$. Relation : $S_{n+1} = S_n + (n+1)(n+2)$.' },
              ],
              expectedDisplay: '$S_1 = 2$, $S_2 = 8$, $S_3 = 20$ et $S_{n+1} = S_n + (n+1)(n+2)$.',
            },
            {
              id: 'p4',
              label: 'Ex. 2.2 — Somme par récurrence (2,5 pts)',
              prompt:
                'Démontrer par récurrence sur feuille que pour tout $n \\ge 1$, $S_n = \\dfrac{n(n+1)(n+2)}{3}$.',
              inputMode: 'self-eval',
              hints: [
                'Hérédité : $S_{k+1} = \\dfrac{k(k+1)(k+2)}{3} + (k+1)(k+2)$, puis factorise par $(k+1)(k+2)$.',
              ],
              solutionSteps: [
                {
                  title: 'Hérédité par factorisation',
                  content:
                    '$S_{k+1} = \\dfrac{k(k+1)(k+2)}{3} + \\dfrac{3(k+1)(k+2)}{3} = \\dfrac{(k+1)(k+2)(k+3)}{3}$. La propriété est héréditaire et vraie pour $n=1$ ($\\frac{1\\times 2\\times 3}{3}=2=S_1$).',
                },
              ],
              expectedDisplay: '$S_n = \\dfrac{n(n+1)(n+2)}{3}$.',
            },
          ],
        },
      },
      {
        chapterSlug: 'suites',
        chapterTitle: 'Suites : récurrence, limites et comparaison',
        exercise: {
          id: 'lgf-ds1-ex3',
          title: 'Exercice 3 (5 pts) — Calculs de limites de suites',
          notion: 'Formes indéterminées et gendarmes',
          difficulty: 'moyen',
          estimatedMinutes: 20,
          isAnnale: false,
          reflexeCle:
            'Polynôme : factoriser par $n^2$ ; $(-1)^n/n^2$ : théorème des gendarmes ; $3^n - 5^n$ : factoriser par le terme dominant $5^n$.',
          context:
            'Déterminer soigneusement les limites des trois suites suivantes :\n1) $u_n = -n^2 + 3n + 5$ ; 2) $v_n = \\dfrac{(-1)^n}{n^2}$ ($n \\ge 1$) ; 3) $w_n = 3^n - 5^n$.',
          parts: [
            {
              id: 'p1',
              label: 'Question 1 — Limite de $u_n = -n^2 + 3n + 5$',
              prompt: 'Lever la forme indéterminée sur feuille pour déterminer $\\lim u_n$.',
              inputMode: 'mcq',
              choices: ['$-\\infty$', '$+\\infty$', '$5$', '$0$'],
              correctIndex: 0,
              hints: ['Factorise par $n^2$ : $u_n = n^2\\left(-1 + \\frac{3}{n} + \\frac{5}{n^2}\\right)$.'],
              solutionSteps: [
                { title: 'Factorisation', content: '$u_n = n^2\\left(-1 + \\frac{3}{n} + \\frac{5}{n^2}\\right) \\to (+\\infty)\\times(-1) = -\\infty$.' },
              ],
              expectedDisplay: '$-\\infty$',
            },
            {
              id: 'p2',
              label: 'Question 2 — Limite de $v_n = \\frac{(-1)^n}{n^2}$',
              prompt: 'Déterminer $\\lim_{n \\to +\\infty} v_n$ par le théorème des gendarmes.',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '0',
              expectedNumeric: 0,
              keyboardPreset: 'numeric',
              hints: ['Encadre $-\\frac{1}{n^2} \\le v_n \\le \\frac{1}{n^2}$.'],
              solutionSteps: [
                { title: 'Gendarmes', content: '$-\\frac{1}{n^2} \\le \\frac{(-1)^n}{n^2} \\le \\frac{1}{n^2}$ et les deux bornes tendent vers $0$, donc $\\lim v_n = 0$.' },
              ],
              expectedDisplay: '$0$',
            },
            {
              id: 'p3',
              label: 'Question 3 — Limite de $w_n = 3^n - 5^n$',
              prompt: 'Déterminer $\\lim_{n \\to +\\infty} w_n$ en factorisant par $5^n$.',
              inputMode: 'mcq',
              choices: ['$-\\infty$', '$+\\infty$', '$0$', '$-2$'],
              correctIndex: 0,
              hints: ['$w_n = 5^n\\left(\\left(\\frac{3}{5}\\right)^n - 1\\right)$, et $\\left(\\frac{3}{5}\\right)^n \\to 0$.'],
              solutionSteps: [
                { title: 'Terme dominant $5^n$', content: '$w_n = 5^n\\left(\\left(\\frac{3}{5}\\right)^n - 1\\right) \\to (+\\infty)\\times(-1) = -\\infty$.' },
              ],
              expectedDisplay: '$-\\infty$',
            },
          ],
        },
      },
      {
        chapterSlug: 'suites',
        chapterTitle: 'Suites : récurrence, limites et comparaison',
        exercise: {
          id: 'lgf-ds1-ex4',
          title: 'Exercice 4 (8 pts) + Bonus — Service de lecture ($u_{n+1} = 0{,}95 u_n + 30$) & Vrai/Faux',
          notion: 'Suite arithmético-géométrique, Python et Vrai/Faux',
          difficulty: 'bac',
          estimatedMinutes: 45,
          isAnnale: false,
          reflexeCle:
            'Baisse de $5\\,\\%$ $\\iff \\times 0{,}95$. Poser $v_n = u_n - 600$ géométrique de raison $0{,}95$. Attention au Bonus : minorée par $0$ et décroissante implique convergence vers $\\ell \\ge 0$ (pas forcément $0$ !).',
          context:
            'Un service de lecture dispose de $u_0 = 500$ livres en 2024. Chaque année, il supprime $5\\,\\%$ de ses livres et en rajoute $30$. On note $u_n$ le nombre de livres en $2024 + n$, avec $u_{n+1} = 0{,}95 u_n + 30$.',
          parts: [
            {
              id: 'p1',
              label: 'Question 1 — Calcul de $u_1$',
              prompt: 'Calculer $u_1$ et justifier sur feuille $u_{n+1} = 0{,}95 u_n + 30$.',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '505',
              expectedNumeric: 505,
              keyboardPreset: 'numeric',
              hints: ['$u_1 = 0{,}95 \\times 500 + 30 = 475 + 30$.'],
              solutionSteps: [
                { title: 'Modélisation et calcul', content: 'Supprimer $5\\,\\%$ revient à multiplier par $1 - 0{,}05 = 0{,}95$, puis on ajoute $30$ : $u_{n+1} = 0{,}95 u_n + 30$, et $u_1 = 505$.' },
              ],
              expectedDisplay: '$u_1 = 505$',
            },
            {
              id: 'p2',
              label: 'Question 2 — Récurrence et convergence',
              prompt: 'Démontrer par récurrence sur feuille que pour tout $n \\in \\mathbb{N}$, $u_n < u_{n+1} < 600$, puis en déduire que $(u_n)$ converge.',
              inputMode: 'self-eval',
              hints: ['Multiplie $u_k < u_{k+1} < 600$ par $0{,}95 > 0$ puis ajoute $30$ ($0{,}95\\times 600 + 30 = 600$).'],
              solutionSteps: [
                { title: 'Convergence monotone', content: 'Par récurrence, $(u_n)$ est strictement croissante et majorée par $600$, donc elle converge vers une limite finie $\\ell \\le 600$.' },
              ],
              expectedDisplay: '$(u_n)$ croissante majorée par $600 \\implies$ convergente.',
            },
            {
              id: 'p3',
              label: 'Question 3 — Suite auxiliaire $v_n = u_n - 600$ et limite',
              prompt: 'Exprimer $u_n$ en fonction de $n$ (avec $v_n = u_n - 600$ géométrique de raison $0{,}95$ et $v_0 = -100$).',
              inputMode: 'mathlive',
              evalMode: 'symbolic',
              expectedLatex: '600 - 100 \\times 0.95^n',
              symbolicVariables: ['n'],
              keyboardPreset: 'maths',
              hints: ['$v_n = -100 \\times 0{,}95^n$, puis $u_n = v_n + 600$.'],
              solutionSteps: [
                { title: 'Forme explicite et limite', content: '$u_n = 600 - 100 \\times 0{,}95^n$. Comme $-1 < 0{,}95 < 1$, $\\lim u_n = 600$ : le stock augmente et se stabilise vers $600$ livres.' },
              ],
              expectedDisplay: '$u_n = 600 - 100 \\times 0{,}95^n$, $\\lim u_n = 600$.',
            },
            {
              id: 'p4',
              label: 'Question 4 — Seuil de 550 livres et Python',
              prompt: 'Compléter sur feuille le programme Python (`while u < 550:`) et déterminer le nombre minimal d’années $n$ pour atteindre au moins $550$ livres.',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '14',
              expectedNumeric: 14,
              keyboardPreset: 'numeric',
              hints: ['$-100\\times 0{,}95^n + 600 \\ge 550 \\iff 0{,}95^n \\le 0{,}5 \\iff n \\ge \\frac{\\ln(0{,}5)}{\\ln(0{,}95)} \\approx 13{,}51$.'],
              solutionSteps: [
                { title: 'Python et seuil', content: '`while u < 550: n = n + 1 ; u = 0.95 * u + 30 ; print(n)` renvoie $n = 14$ (en $2024 + 14 = 2038$).' },
              ],
              expectedDisplay: '$n = 14$ (année 2038).',
            },
            {
              id: 'p5',
              label: 'Bonus — Vrai ou Faux',
              prompt: 'Affirmation 1 : « Toute suite décroissante et minorée par $0$ converge vers $0$. » Vrai ou Faux ?',
              inputMode: 'mcq',
              choices: [
                'Faux : elle converge vers un réel $\\ell \\ge 0$, pas forcément $0$ (contre-exemple : $u_n = 1 + \\frac{1}{n+1} \\to 1$)',
                'Vrai d’après le théorème de convergence monotone',
              ],
              correctIndex: 0,
              hints: ['Teste avec $u_n = 1 + \\frac{1}{n+1}$.'],
              solutionSteps: [
                { title: 'Contre-exemple', content: 'FAUX : $u_n = 1 + \\frac{1}{n+1}$ est décroissante, minorée par $0$, et converge vers $1 \\ne 0$.' },
              ],
              expectedDisplay: '**Faux** (contre-exemple $u_n = 1 + \\frac{1}{n+1}$).',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'lgf-dst-2',
    code: 'D.S.T. N°2 (LGF)',
    title: 'D.S.T. N°2 — Géométrie dans l’espace (Cube & Repère) & Réserve marine de cétacés',
    subtitle: 'Positions relatives dans le cube, droite (CI), base de l’espace et problème de suites arithmético-géométriques + Python',
    subject: 'mathematiques',
    durationMinutes: 90,
    totalPoints: 20,
    sourceDoc: 'LGF/DS et Interros/TG.4.DS2.pdf',
    exercices: [
      {
        chapterSlug: 'geometrie-espace',
        chapterTitle: 'Vecteurs, droites et plans de l’espace',
        exercise: {
          id: 'lgf-ds2-ex1-3',
          title: 'Exercices 1 à 3 (11 pts) — Cube ABCDEFGH, positions relatives, repère et base de l’espace',
          notion: 'Vecteurs, droites et repère de l’espace',
          difficulty: 'bac',
          estimatedMinutes: 45,
          isAnnale: false,
          reflexeCle:
            'Dans le repère $(A ; \\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AE})$, note d’abord les coordonnées des 8 sommets. Pour prouver que 3 vecteurs forment une base, montre que $\\alpha\\vec{u} + \\beta\\vec{v} + \\gamma\\vec{w} = \\vec{0} \\implies \\alpha = \\beta = \\gamma = 0$.',
          context:
            'On considère le cube $ABCDEFGH$ muni du repère orthonormé $(A ; \\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AE})$.\nOn place le point $I\\left(\\dfrac{1}{3} ; 1 ; 1\\right)$ sur l’arête $[HG]$ et le point $K(-1 ; 1 ; 3)$.',
          parts: [
            {
              id: 'p1',
              label: 'Ex. 1 & 2 — Positions relatives dans le cube (3 pts)',
              prompt:
                'Soient $M$, $N$ et $P$ les milieux respectifs des arêtes $[AB]$, $[BC]$ et $[CG]$. Quelle est la position relative des droites $(MN)$ et $(EG)$ ?',
              inputMode: 'mcq',
              choices: [
                'Elles sont strictement parallèles (car $(MN) \\parallel (AC)$ par Thalès/milieux et $(AC) \\parallel (EG)$)',
                'Elles sont sécantes au centre du cube',
                'Elles sont non coplanaires',
                'Elles sont confondues',
              ],
              correctIndex: 0,
              hints: [
                'Dans le triangle $ABC$, la droite des milieux $(MN)$ est parallèle à $(AC)$.',
                'Dans le cube, $ACGE$ est un rectangle donc $(AC) \\parallel (EG)$.',
              ],
              solutionSteps: [
                {
                  title: 'Théorème des milieux + transitivité',
                  content:
                    'Dans le triangle $ABC$, $M$ et $N$ sont milieux de $[AB]$ et $[BC]$ donc $(MN) \\parallel (AC)$. Or $ACGE$ est un rectangle donc $(AC) \\parallel (EG)$. Par transitivité, $(MN) \\parallel (EG)$, et elles n’ont aucun point commun donc elles sont strictement parallèles.',
                },
              ],
              expectedDisplay: 'Strictement parallèles.',
            },
            {
              id: 'p2',
              label: 'Ex. 3.1 — Vecteur directeur et représentation paramétrique de $(CI)$ (3 pts)',
              prompt:
                'Déterminer les coordonnées du vecteur $\\overrightarrow{CI}$ puis une représentation paramétrique de la droite $(CI)$ sur feuille.',
              inputMode: 'self-eval',
              hints: [
                '$C(1 ; 1 ; 0)$ et $I(\\frac{1}{3} ; 1 ; 1)$, donc $\\overrightarrow{CI}(-\\frac{2}{3} ; 0 ; 1)$.',
                'Un point $M(x;y;z)$ appartient à $(CI)$ ssi $\\overrightarrow{CM} = t\\overrightarrow{CI}$ ($t \\in \\mathbb{R}$).',
              ],
              solutionSteps: [
                {
                  title: 'Coordonnées et équation paramétrique',
                  content:
                    '$\\overrightarrow{CI}\\begin{pmatrix}-2/3 \\\\ 0 \\\\ 1\\end{pmatrix}$. Une représentation paramétrique de $(CI)$ est : $\\begin{cases} x = 1 - \\frac{2}{3}t \\\\ y = 1 \\\\ z = t \\end{cases}$, $t \\in \\mathbb{R}$.',
                },
              ],
              expectedDisplay:
                '$\\overrightarrow{CI}\\left(-\\frac{2}{3};0;1\\right)$ et $\\begin{cases} x = 1 - \\frac{2}{3}t \\\\ y = 1 \\\\ z = t \\end{cases}$ ($t \\in \\mathbb{R}$).',
            },
            {
              id: 'p3',
              label: 'Ex. 3.2 — Appartenance de $K(-1 ; 1 ; 3)$ à $(CI)$ (2 pts)',
              prompt:
                'Pour quelle valeur du paramètre $t$ obtient-on le point $K(-1 ; 1 ; 3)$ sur la droite $(CI)$ ? (Vérifier sur feuille que les 3 coordonnées concordent.)',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '3',
              expectedNumeric: 3,
              keyboardPreset: 'numeric',
              hints: ['La 3e équation $z = t$ donne directement $t = 3$. Vérifie $x = 1 - \\frac{2}{3}(3) = -1$ et $y = 1$.'],
              solutionSteps: [
                {
                  title: 'Vérification du système',
                  content:
                    'Pour $t = 3$ : $x = 1 - \\frac{2}{3}\\times 3 = -1$, $y = 1$, $z = 3$. Les trois coordonnées coïncident, donc $K \\in (CI)$.',
                },
              ],
              expectedDisplay: '$t = 3$, donc $K \\in (CI)$.',
            },
            {
              id: 'p4',
              label: 'Ex. 3.3 — Base $(\\overrightarrow{AC}, \\overrightarrow{AG}, \\overrightarrow{AH})$ (3 pts)',
              prompt:
                'Démontrer sur feuille que les vecteurs $\\overrightarrow{AC}$, $\\overrightarrow{AG}$ et $\\overrightarrow{AH}$ forment une base de l’espace.',
              inputMode: 'self-eval',
              hints: [
                '$\\overrightarrow{AC}(1;1;0)$, $\\overrightarrow{AG}(1;1;1)$, $\\overrightarrow{AH}(0;1;1)$.',
                'Résous $\\alpha\\overrightarrow{AC} + \\beta\\overrightarrow{AG} + \\gamma\\overrightarrow{AH} = \\vec{0}$ et montre que $\\alpha = \\beta = \\gamma = 0$.',
              ],
              solutionSteps: [
                {
                  title: 'Système linéaire',
                  content:
                    '$\\begin{cases} \\alpha + \\beta = 0 \\\\ \\alpha + \\beta + \\gamma = 0 \\\\ \\beta + \\gamma = 0 \\end{cases} \\iff \\begin{cases} \\gamma = 0 \\\\ \\beta = 0 \\\\ \\alpha = 0 \\end{cases}$. Les 3 vecteurs sont linéairement indépendants (non coplanaires), ils forment donc une base de l’espace.',
                },
              ],
              expectedDisplay:
                'Seule solution $\\alpha = \\beta = \\gamma = 0$ $\\implies$ famille libre de 3 vecteurs $\\implies$ base de l’espace.',
            },
          ],
        },
      },
      {
        chapterSlug: 'suites',
        chapterTitle: 'Suites : récurrence, limites et comparaison',
        exercise: {
          id: 'lgf-ds2-ex4',
          title: 'Exercice 4 (9 pts) — Réserve marine de cétacés (récurrence, suite auxiliaire & Python)',
          notion: 'Suite arithmético-géométrique et algorithme de seuil',
          difficulty: 'bac',
          estimatedMinutes: 45,
          isAnnale: false,
          reflexeCle:
            'Montrer d’abord $u_n \\ge 1\\,520$ par récurrence, puis étudier le signe de $u_{n+1} - u_n$, puis passer par $a_n = u_n - 1\\,520$ géométrique de raison $0{,}95$.',
          context:
            'Dans une réserve marine, la population de cétacés est modélisée par $u_0 = 3\\,000$ (en 2020) et, pour tout $n \\in \\mathbb{N}$,\n$$u_{n+1} = 0{,}95\\,u_n + 76$$\n(baisse naturelle de $5\\,\\%$ par an et arrivée de $76$ nouveaux individus).',
          parts: [
            {
              id: 'p1',
              label: 'Question 1 — Calcul de $u_1$ (1,5 pt)',
              prompt: 'Calculer $u_1$ (population estimée en 2021).',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '2926',
              expectedNumeric: 2926,
              keyboardPreset: 'numeric',
              hints: ['$u_1 = 0{,}95 \\times 3\\,000 + 76 = 2\\,850 + 76$.'],
              solutionSteps: [
                { title: 'Calcul', content: '$u_1 = 0{,}95 \\times 3\\,000 + 76 = 2\\,926$ cétacés.' },
              ],
              expectedDisplay: '$u_1 = 2\\,926$',
            },
            {
              id: 'p2',
              label: 'Question 2 — Minoration par récurrence et convergence (2,5 pts)',
              prompt:
                'Démontrer par récurrence sur feuille que pour tout $n \\in \\mathbb{N}$, $u_n \\ge 1\\,520$, puis en déduire que $(u_n)$ est décroissante et convergente.',
              inputMode: 'self-eval',
              hints: [
                'Hérédité : $u_k \\ge 1520 \\implies 0{,}95 u_k + 76 \\ge 0{,}95 \\times 1520 + 76 = 1444 + 76 = 1520$.',
                'Signe : $u_{n+1} - u_n = -0{,}05 u_n + 76 = -0{,}05(u_n - 1520) \\le 0$.',
              ],
              solutionSteps: [
                {
                  title: 'Récurrence & convergence monotone',
                  content:
                    'Init : $u_0 = 3000 \\ge 1520$. Hérédité : $u_{k+1} = 0{,}95 u_k + 76 \\ge 1444 + 76 = 1520$. De plus $u_{n+1} - u_n = -0{,}05(u_n - 1520) \\le 0$, donc $(u_n)$ est décroissante et minorée par $1\\,520$ : elle converge d’après le théorème de convergence monotone.',
                },
              ],
              expectedDisplay: '$(u_n)$ est décroissante et minorée par $1\\,520$, donc convergente.',
            },
            {
              id: 'p3',
              label: 'Question 3 — Suite auxiliaire $a_n = u_n - 1\\,520$ et forme explicite (3 pts)',
              prompt:
                'En posant $a_n = u_n - 1\\,520$, montrer sur feuille que $(a_n)$ est géométrique de raison $0{,}95$, puis exprimer $u_n$ en fonction de $n$ et donner $\\lim_{n\\to+\\infty} u_n$.',
              inputMode: 'mathlive',
              evalMode: 'symbolic',
              expectedLatex: '1520 + 1480 \\times 0.95^n',
              symbolicVariables: ['n'],
              keyboardPreset: 'maths',
              hints: [
                '$a_0 = u_0 - 1520 = 1480$ et $a_{n+1} = 0{,}95 a_n$.',
                '$u_n = 1520 + a_n = 1520 + 1480 \\times 0{,}95^n$.',
              ],
              solutionSteps: [
                {
                  title: 'Forme explicite et limite',
                  content:
                    '$a_{n+1} = 0{,}95 u_n + 76 - 1520 = 0{,}95(u_n - 1520) = 0{,}95 a_n$, avec $a_0 = 1480$. Donc $u_n = 1520 + 1480 \\times 0{,}95^n$. Comme $0 < 0{,}95 < 1$, $\\lim_{n\\to+\\infty} 0{,}95^n = 0$ donc $\\lim_{n\\to+\\infty} u_n = 1\\,520$.',
                },
              ],
              expectedDisplay: '$u_n = 1\\,520 + 1\\,480 \\times 0{,}95^n$ et $\\lim u_n = 1\\,520$.',
            },
            {
              id: 'p4',
              label: 'Question 4 — Fonction Python `seuil()` sous 2 000 cétacés (2 pts)',
              prompt:
                'Compléter sur feuille la fonction Python `seuil()` renvoyant la première année où la population passe strictement sous $2\\,000$ cétacés, et saisir la valeur exacte de $n$ correspondante.',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '22',
              expectedNumeric: 22,
              keyboardPreset: 'numeric',
              hints: [
                '$1520 + 1480 \\times 0{,}95^n < 2000 \\iff 0{,}95^n < \\dfrac{480}{1480} = \\dfrac{12}{37}$.',
                '$n > \\dfrac{\\ln(12/37)}{\\ln(0{,}95)} \\approx 21{,}95$.',
              ],
              solutionSteps: [
                {
                  title: 'Python et résolution',
                  content:
                    '`while u >= 2000: n += 1 ; u = 0.95 * u + 76 ; return n`. Comme $\\frac{\\ln(12/37)}{\\ln(0{,}95)} \\approx 21{,}95$, on obtient $n = 22$ (année $2020 + 22 = 2042$, avec $u_{21} \\approx 2024$ et $u_{22} \\approx 1999$).',
                },
              ],
              expectedDisplay: '$n = 22$ (année 2042).',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'lgf-dst-3',
    code: 'D.S.T. N°3 (LGF)',
    title: 'D.S.T. N°3 — Dénombrement (Machine Enigma), Anagrammes, Espace & Suites',
    subtitle: 'Sujet complet 1h45 de LGF : Enigma (8 pts), Anagrammes (2 pts), Cube/Espace (4 pts), Gâteaux de Cécile (6 pts)',
    subject: 'mathematiques',
    durationMinutes: 105,
    totalPoints: 20,
    sourceDoc: 'LGF/DS et Interros/TG.7.DS3.pdf',
    exercices: [
      {
        chapterSlug: 'denombrement',
        chapterTitle: 'Combinatoire et dénombrement',
        exercise: {
          id: 'lgf-ds3-enigma',
          title: 'Exercices 1 & 2 (10 pts) — La machine Enigma & Anagrammes (PAPETERIE / CHAISE)',
          notion: 'Arrangements, k-uplets, combinaisons et anagrammes',
          difficulty: 'bac',
          estimatedMinutes: 50,
          isAnnale: false,
          reflexeCle:
            'Décomposer Enigma étape par étape : choix ordonné de 3 rotors parmi 5 ($A_5^3$), positions indépendantes ($26^3$), 6 lettres inchangées ($\\binom{26}{6}$), puis paires non ordonnées (diviser par $10!$).',
          context:
            'La machine Enigma comporte : 3 rotors choisis dans l’ordre parmi 5 modèles ; 26 positions indépendantes par rotor ; un tableau de connexion laissant 6 lettres inchangées et reliant les 20 restantes par 10 paires de câbles.',
          parts: [
            {
              id: 'p1',
              label: 'Ex. 1.1 — Choix des 3 rotors parmi 5 (1 pt)',
              prompt: 'Combien de configurations ordonnées de 3 rotors choisis parmi 5 modèles existe-t-il ?',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '60',
              expectedNumeric: 60,
              keyboardPreset: 'numeric',
              hints: ['$A_5^3 = 5 \\times 4 \\times 3$.'],
              solutionSteps: [{ title: 'Arrangements', content: '$5 \\times 4 \\times 3 = 60$ configurations.' }],
              expectedDisplay: '$60$',
            },
            {
              id: 'p2',
              label: 'Ex. 1.2 — Positions des 3 rotors (1 pt)',
              prompt: 'Les 3 rotors étant choisis (26 positions chacun), combien de positions différentes peut-on former ?',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '17576',
              expectedNumeric: 17576,
              keyboardPreset: 'numeric',
              hints: ['$26^3$.'],
              solutionSteps: [{ title: '3-uplets', content: '$26^3 = 17\\,576$ positions.' }],
              expectedDisplay: '$26^3 = 17\\,576$',
            },
            {
              id: 'p3',
              label: 'Ex. 1.3a — Choix des 6 lettres inchangées (0,75 pt)',
              prompt: 'De combien de manières peut-on choisir les 6 lettres inchangées parmi 26 ?',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '230230',
              expectedNumeric: 230230,
              keyboardPreset: 'numeric',
              hints: ['Calcule $\\binom{26}{6}$.'],
              solutionSteps: [{ title: 'Combinaisons', content: '$\\binom{26}{6} = 230\\,230$.' }],
              expectedDisplay: '$\\binom{26}{6} = 230\\,230$',
            },
            {
              id: 'p4',
              label: 'Ex. 1.3b & c — Câbles 1 et 2 (1 pt)',
              prompt: 'Parmi les 20 lettres restantes, combien de choix pour la paire du câble 1 ? (puis câble 2 parmi 18). Saisir le nombre de choix pour le câble 1.',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '190',
              expectedNumeric: 190,
              keyboardPreset: 'numeric',
              hints: ['$\\binom{20}{2} = \\frac{20\\times 19}{2}$ (et $\\binom{18}{2} = 153$ pour le câble 2).'],
              solutionSteps: [
                {
                  title: 'Câblage complet Enigma',
                  content: 'Câble 1 : $\\binom{20}{2} = 190$ ; câble 2 : $\\binom{18}{2} = 153$. Total câblages : $\\dfrac{\\binom{26}{6}\\binom{20}{2}\\binom{18}{2}\\cdots\\binom{2}{2}}{10!} \\approx 1{,}507 \\times 10^{14}$, soit $\\approx 1{,}59 \\times 10^{20}$ configurations au total !',
                },
              ],
              expectedDisplay: '$\\binom{20}{2} = 190$ (total Enigma $\\approx 1{,}59 \\times 10^{20}$).',
            },
            {
              id: 'p5',
              label: 'Ex. 2.1 — Anagrammes de « PAPETERIE » (1 pt)',
              prompt: 'Combien d’anagrammes distincts du mot « PAPETERIE » (9 lettres : 3 E, 2 P, 1 A, 1 T, 1 R, 1 I) existe-t-il ?',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '30240',
              expectedNumeric: 30240,
              keyboardPreset: 'numeric',
              hints: ['Divise $9!$ par les permutations des lettres répétées : $\\dfrac{9!}{3! \\times 2!}$.'],
              solutionSteps: [
                { title: 'Permutations avec répétitions', content: '$\\dfrac{9!}{3!\\,2!} = \\dfrac{362\\,880}{12} = 30\\,240$.' },
              ],
              expectedDisplay: '$30\\,240$',
            },
            {
              id: 'p6',
              label: 'Ex. 2.2 — Mots de 3 lettres avec « CHAISE » (1 pt)',
              prompt: 'Combien de mots de 3 lettres distinctes peut-on former avec les 6 lettres de « CHAISE » ?',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '120',
              expectedNumeric: 120,
              keyboardPreset: 'numeric',
              hints: ['$A_6^3 = 6 \\times 5 \\times 4$.'],
              solutionSteps: [{ title: 'Arrangements', content: '$6 \\times 5 \\times 4 = 120$ mots.' }],
              expectedDisplay: '$120$',
            },
          ],
        },
      },
      {
        chapterSlug: 'suites',
        chapterTitle: 'Suites : récurrence, limites et comparaison',
        exercise: {
          id: 'lgf-ds3-gateaux',
          title: 'Exercice 4 (6 pts) — Gâteaux surgelés de Cécile ($T_{n+1} = 0{,}94 T_n + 1{,}5$)',
          notion: 'Suite arithmético-géométrique, modélisation physique et Python',
          difficulty: 'bac',
          estimatedMinutes: 35,
          isAnnale: false,
          reflexeCle: 'Passer de $T_{n+1} - T_n = -0{,}06(T_n - 25)$ à $T_{n+1} = 0{,}94 T_n + 1{,}5$, poser $U_n = T_n - 25$ géométrique de raison $0{,}94$.',
          context:
            'Cécile sort des gâteaux du congélateur à $T_0 = -19\\,^\\circ\\mathrm{C}$ sur une terrasse à $25\\,^\\circ\\mathrm{C}$. La température $T_n$ après $n$ minutes vérifie $T_{n+1} - T_n = -0{,}06(T_n - 25)$, soit $T_{n+1} = 0{,}94 T_n + 1{,}5$.',
          parts: [
            {
              id: 'p1',
              label: 'Question 1 — Calcul de $T_1$',
              prompt: 'Calculer $T_1$ arrondi au dixième.',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '-16.4',
              expectedNumeric: -16.36,
              tolerance: 0.1,
              unit: '°C',
              keyboardPreset: 'numeric',
              hints: ['$T_1 = 0{,}94 \\times (-19) + 1{,}5$.'],
              solutionSteps: [{ title: 'Calcul', content: '$T_1 = -17{,}86 + 1{,}5 = -16{,}36 \\approx -16{,}4\\,^\\circ\\mathrm{C}$.' }],
              expectedDisplay: '$T_1 \\approx -16{,}4\\,^\\circ\\mathrm{C}$',
            },
            {
              id: 'p2',
              label: 'Question 2 — Récurrence $T_n \\le 25$ et convergence',
              prompt: 'Démontrer par récurrence sur feuille que $T_n \\le 25$, en déduire que $(T_n)$ est croissante et convergente.',
              inputMode: 'self-eval',
              hints: ['Comme $T_n \\le 25$, $T_{n+1} - T_n = -0{,}06(T_n - 25) \\ge 0$ : croissante et majorée par $25$.'],
              solutionSteps: [
                { title: 'Récurrence et variations', content: 'Hérédité : $T_k \\le 25 \\implies 0{,}94 T_k + 1{,}5 \\le 0{,}94(25) + 1{,}5 = 25$. $T_{n+1}-T_n \\ge 0$ donc $(T_n)$ croît et converge.' },
              ],
              expectedDisplay: '$(T_n)$ croissante et majorée par $25 \\implies$ convergente.',
            },
            {
              id: 'p3',
              label: 'Question 3 — Température au bout de 30 minutes',
              prompt: 'À l’aide de $T_n = -44 \\times 0{,}94^n + 25$, calculer $T_{30}$ arrondi à l’entier le plus proche.',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '18',
              expectedNumeric: 18,
              tolerance: 0.5,
              unit: '°C',
              keyboardPreset: 'numeric',
              hints: ['$0{,}94^{30} \\approx 0{,}15625$, donc $T_{30} \\approx -44 \\times 0{,}15625 + 25 \\approx 18{,}1$.'],
              solutionSteps: [{ title: 'Calcul de $T_{30}$', content: '$T_{30} = -44 \\times 0{,}94^{30} + 25 \\approx 18{,}1 \\approx 18\\,^\\circ\\mathrm{C}$.' }],
              expectedDisplay: '$T_{30} \\approx 18\\,^\\circ\\mathrm{C}$',
            },
            {
              id: 'p4',
              label: 'Question 4 — Temps pour atteindre $10\\,^\\circ\\mathrm{C}$',
              prompt: 'Au bout de combien de minutes entières (plus petit entier $n$) a-t-on $T_n \\ge 10\\,^\\circ\\mathrm{C}$ ?',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '18',
              expectedNumeric: 18,
              keyboardPreset: 'numeric',
              hints: ['$-44\\times 0{,}94^n + 25 \\ge 10 \\iff 0{,}94^n \\le \\frac{15}{44} \\iff n \\ge \\frac{\\ln(15/44)}{\\ln(0{,}94)} \\approx 17{,}38$.'],
              solutionSteps: [{ title: 'Seuil', content: '$n \\ge 17{,}38 \\implies n = 18\\ \\mathrm{min}$ (entre 17 et 18 min).' }],
              expectedDisplay: '$n = 18\\ \\mathrm{min}$',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'lgf-dst-4',
    code: 'D.S.T. N°4 (LGF)',
    title: 'D.S.T. N°4 — Limites de fonctions : opérations, gendarmes, composition & croissances comparées',
    subtitle: 'Sujet complet 1h00 de LGF : 4 exercices progressifs couvrant toutes les techniques de limites',
    subject: 'mathematiques',
    durationMinutes: 60,
    totalPoints: 20,
    sourceDoc: 'LGF/DS et Interros/TG.7.DS4.pdf',
    exercices: [
      {
        chapterSlug: 'limites-fonctions',
        chapterTitle: 'Limites de fonctions et asymptotes',
        exercise: {
          id: 'lgf-ds4-complet',
          title: 'D.S.T. N°4 complet — Opérations, comparaison, composition et croissances comparées',
          notion: 'Limites de fonctions (toutes méthodes)',
          difficulty: 'bac',
          estimatedMinutes: 60,
          isAnnale: false,
          reflexeCle:
            'Chaque exercice teste une méthode précise : factorisation, expression conjuguée, gendarmes, composition en 3 lignes et croissances comparées avec $\\mathrm{e}^x$.',
          context:
            'Sujet intégral du D.S.T. N°4 (A) de LGF (1h00) : calculer chaque limite en rédigeant soigneusement les levées d’indétermination.',
          parts: [
            {
              id: 'p1',
              label: 'Ex. 2.2 — Fraction rationnelle en $-\\infty$',
              prompt: 'Calculer $\\lim_{x \\to -\\infty} \\dfrac{4x^2 - 3x + 2}{2x^2 + 5}$.',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '2',
              expectedNumeric: 2,
              keyboardPreset: 'numeric',
              hints: ['Factorise par $x^2$ au numérateur et au dénominateur.'],
              solutionSteps: [{ title: 'Factorisation', content: '$\\dfrac{4 - 3/x + 2/x^2}{2 + 5/x^2} \\to \\dfrac{4}{2} = 2$.' }],
              expectedDisplay: '$2$',
            },
            {
              id: 'p2',
              label: 'Ex. 2.3 — Expression conjuguée en $+\\infty$',
              prompt: 'Calculer $\\lim_{x \\to +\\infty} \\left(\\sqrt{x^2 + 3x} - x\\right)$ (fraction exacte ou décimal).',
              inputMode: 'mathlive',
              evalMode: 'exact-fraction',
              expectedLatex: '\\frac{3}{2}',
              expectedNumeric: 1.5,
              keyboardPreset: 'maths',
              hints: ['Multiplie haut et bas par $\\sqrt{x^2+3x} + x$ pour obtenir $\\dfrac{3x}{\\sqrt{x^2+3x}+x}$.'],
              solutionSteps: [
                { title: 'Conjuguée', content: '$\\dfrac{3x}{x(\\sqrt{1+3/x}+1)} = \\dfrac{3}{\\sqrt{1+3/x}+1} \\to \\dfrac{3}{2}$.' },
              ],
              expectedDisplay: '$\\dfrac{3}{2} = 1{,}5$',
            },
            {
              id: 'p3',
              label: 'Ex. 3.1 — Théorème des gendarmes',
              prompt: 'Soit $g(x) = \\dfrac{3\\cos(x) - 2}{x^2}$ sur $]0;+\\infty[$. Encadrer $g(x)$ sur feuille et déterminer $\\lim_{x \\to +\\infty} g(x)$.',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '0',
              expectedNumeric: 0,
              keyboardPreset: 'numeric',
              hints: ['$-1 \\le \\cos x \\le 1 \\implies -\\frac{5}{x^2} \\le g(x) \\le \\frac{1}{x^2}$.'],
              solutionSteps: [{ title: 'Gendarmes', content: '$-\\frac{5}{x^2} \\le g(x) \\le \\frac{1}{x^2} \\implies \\lim_{+\\infty} g(x) = 0$.' }],
              expectedDisplay: '$0$',
            },
            {
              id: 'p4',
              label: 'Ex. 4.1 — Limite composée avec racine',
              prompt: 'Calculer $\\lim_{x \\to -\\infty} \\sqrt{\\dfrac{4x - 1}{x + 3}}$ en rédigeant la composition.',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '2',
              expectedNumeric: 2,
              keyboardPreset: 'numeric',
              hints: ['$\\lim_{-\\infty}\\frac{4x-1}{x+3} = 4$, puis $\\lim_{X\\to 4}\\sqrt{X} = 2$.'],
              solutionSteps: [{ title: 'Composition', content: '$\\frac{4x-1}{x+3} \\to 4$, et $\\sqrt{4} = 2$, donc la limite vaut $2$.' }],
              expectedDisplay: '$2$',
            },
            {
              id: 'p5',
              label: 'Ex. 5.2 — Croissance comparée : $\\frac{\\mathrm{e}^x - x^4}{\\mathrm{e}^x + 2x}$',
              prompt: 'Calculer $\\lim_{x \\to +\\infty} \\dfrac{\\mathrm{e}^x - x^4}{\\mathrm{e}^x + 2x}$.',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '1',
              expectedNumeric: 1,
              keyboardPreset: 'numeric',
              hints: ['Factorise numérateur et dénominateur par $\\mathrm{e}^x$.'],
              solutionSteps: [
                { title: 'Factorisation par $\\mathrm{e}^x$', content: '$\\dfrac{1 - x^4/\\mathrm{e}^x}{1 + 2x/\\mathrm{e}^x} \\to \\dfrac{1 - 0}{1 + 0} = 1$.' },
              ],
              expectedDisplay: '$1$',
            },
            {
              id: 'p6',
              label: 'Ex. 5.3 — Croissance comparée en $-\\infty$',
              prompt: 'Calculer $\\lim_{x \\to -\\infty} (x^2 - 3x + 1)\\mathrm{e}^x$.',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '0',
              expectedNumeric: 0,
              keyboardPreset: 'numeric',
              hints: ['Développe $x^2\\mathrm{e}^x - 3x\\mathrm{e}^x + \\mathrm{e}^x$ : chaque terme tend vers $0$ en $-\\infty$.'],
              solutionSteps: [{ title: 'Développement', content: 'Par croissance comparée en $-\\infty$, $x^2\\mathrm{e}^x \\to 0$, $x\\mathrm{e}^x \\to 0$ et $\\mathrm{e}^x \\to 0$, donc somme $= 0$.' }],
              expectedDisplay: '$0$',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'lgf-dst-5',
    code: 'D.S.T. SYNTHÈSE (LGF)',
    title: 'D.S.T. Synthèse — Suites, Limites de fonctions, Composition & Médiathèque',
    subtitle: 'Sujet officiel 50 min de LGF : 4 exercices de synthèse (Suites + Limites + Asymptote + Python)',
    subject: 'mathematiques',
    durationMinutes: 50,
    totalPoints: 20,
    sourceDoc: 'LGF/DS et Interros/TG.8.DS5.pdf',
    exercices: [
      {
        chapterSlug: 'suites',
        chapterTitle: 'Suites et Limites de fonctions (Synthèse)',
        exercise: {
          id: 'lgf-ds5-synthese',
          title: 'D.S.T. Synthèse complet — Limites de suites & fonctions, composition et Médiathèque',
          notion: 'Synthèse Suites + Limites de fonctions',
          difficulty: 'bac',
          estimatedMinutes: 50,
          isAnnale: false,
          reflexeCle: 'Contrôle rapide 50 min : maîtriser les 3 réflexes de limites (factorisation, gendarmes, conjuguée) et la méthode complète sur la suite arithmético-géométrique.',
          context:
            'Sujet intégral du D.S.T. Synthèse (Sujet A) de LGF (50 min, 20 pts) regroupant limites de suites, limites de fonctions, asymptote de $f(x) = \\mathrm{e}^{-2x+1} + 3$ et problème de la médiathèque ($u_0 = 2000$, $u_{n+1} = 0{,}9 u_n + 300$).',
          parts: [
            {
              id: 'p1',
              label: 'Ex. 1.2 — Limite de $v_n = \\frac{4n + (-1)^n}{n}$ (1,5 pt)',
              prompt: 'Déterminer $\\lim_{n \\to +\\infty} \\dfrac{4n + (-1)^n}{n}$.',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '4',
              expectedNumeric: 4,
              keyboardPreset: 'numeric',
              hints: ['$4 - \\frac{1}{n} \\le v_n \\le 4 + \\frac{1}{n}$.'],
              solutionSteps: [{ title: 'Gendarmes', content: '$4 - \\frac{1}{n} \\le v_n \\le 4 + \\frac{1}{n} \\implies \\lim v_n = 4$.' }],
              expectedDisplay: '$4$',
            },
            {
              id: 'p2',
              label: 'Ex. 2.3 — Conjuguée $\\sqrt{x^2+4x} - x$ (1,5 pt)',
              prompt: 'Déterminer $\\lim_{x \\to +\\infty} (\\sqrt{x^2 + 4x} - x)$.',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '2',
              expectedNumeric: 2,
              keyboardPreset: 'numeric',
              hints: ['Multiplie par $\\sqrt{x^2+4x}+x$ : $\\dfrac{4}{\\sqrt{1+4/x}+1} \\to 2$.'],
              solutionSteps: [{ title: 'Conjuguée', content: '$\\dfrac{4x}{x(\\sqrt{1+4/x}+1)} \\to \\dfrac{4}{2} = 2$.' }],
              expectedDisplay: '$2$',
            },
            {
              id: 'p3',
              label: 'Ex. 3 — Asymptote de $f(x) = \\mathrm{e}^{-2x+1} + 3$ (3 pts)',
              prompt: 'Calculer $\\lim_{x \\to +\\infty} (\\mathrm{e}^{-2x+1} + 3)$ par composition (donner la valeur de l’asymptote horizontale).',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '3',
              expectedNumeric: 3,
              keyboardPreset: 'numeric',
              hints: ['$-2x+1 \\to -\\infty$ et $\\mathrm{e}^X \\to 0$.'],
              solutionSteps: [{ title: 'Composition', content: '$\\lim_{+\\infty} f(x) = 3$, donc $y = 3$ est asymptote horizontale en $+\\infty$ (et $\\lim_{-\\infty} f(x) = +\\infty$).' }],
              expectedDisplay: '$3$ (asymptote horizontale $y = 3$).',
            },
            {
              id: 'p4',
              label: 'Ex. 4.1 — Médiathèque : calcul de $u_2$ (1,5 pt)',
              prompt: 'Avec $u_0 = 2\\,000$ et $u_{n+1} = 0{,}9 u_n + 300$, calculer $u_1$ puis $u_2$. Saisir $u_2$.',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '2190',
              expectedNumeric: 2190,
              keyboardPreset: 'numeric',
              hints: ['$u_1 = 0{,}9(2000) + 300 = 2100$, puis $u_2 = 0{,}9(2100) + 300$.'],
              solutionSteps: [{ title: 'Premiers termes', content: '$u_1 = 2\\,100$ et $u_2 = 1\\,890 + 300 = 2\\,190$.' }],
              expectedDisplay: '$u_1 = 2\\,100$ et $u_2 = 2\\,190$',
            },
            {
              id: 'p5',
              label: 'Ex. 4.3 — Forme explicite et limite (3,5 pts)',
              prompt: 'Avec $v_n = u_n - 3\\,000$ géométrique de raison $0{,}9$, exprimer $u_n$ en fonction de $n$.',
              inputMode: 'mathlive',
              evalMode: 'symbolic',
              expectedLatex: '3000 - 1000 \\times 0.9^n',
              symbolicVariables: ['n'],
              keyboardPreset: 'maths',
              hints: ['$v_0 = -1000$, donc $u_n = 3000 - 1000 \\times 0{,}9^n$.'],
              solutionSteps: [{ title: 'Expression et limite', content: '$u_n = 3000 - 1000 \\times 0{,}9^n \\to 3000$ ouvrages.' }],
              expectedDisplay: '$u_n = 3\\,000 - 1\\,000 \\times 0{,}9^n$',
            },
            {
              id: 'p6',
              label: 'Ex. 4.4 — Seuil de 2 800 ouvrages (Python)',
              prompt: 'Quel est le plus petit entier $n$ tel que $u_n > 2\\,800$ ?',
              inputMode: 'mathlive',
              evalMode: 'numeric',
              expectedLatex: '16',
              expectedNumeric: 16,
              keyboardPreset: 'numeric',
              hints: ['$3000 - 1000\\times 0{,}9^n > 2800 \\iff 0{,}9^n < 0{,}2 \\iff n > \\frac{\\ln(0{,}2)}{\\ln(0{,}9)} \\approx 15{,}28$.'],
              solutionSteps: [{ title: 'Seuil', content: '$n > 15{,}28 \\implies n = 16$ (année $2041$).' }],
              expectedDisplay: '$n = 16$',
            },
          ],
        },
      },
    ],
  },
];
