---
title: "Schéma de Bernoulli et loi binomiale"
subject: mathematiques
chapterSlug: schema-bernoulli
chapterNumber: 5
subtitle: "Probabilités conditionnelles, épreuve et schéma de Bernoulli, loi binomiale B(n, p), espérance, variance, écart-type, probabilités cumulées et recherche de seuil"
estimatedMinutes: 45
sourceScope: lgf
prerequisites:
  - "Probabilités conditionnelles, arbres pondérés et formule des probabilités totales (Première)"
  - "Variables aléatoires discrètes : loi, espérance et variance (Première)"
  - "Coefficients binomiaux $\\binom{n}{k}$ (Terminale Ch.3)"
keyNotions:
  - "Épreuve et loi de Bernoulli"
  - "Schéma de Bernoulli (indépendance et répétition)"
  - "Loi binomiale B(n, p)"
  - "Espérance, variance et écart-type"
  - "Probabilités cumulées (discret)"
  - "Recherche de seuil par logarithme népérien"
sourceDocs:
  - "LGF/document/Mathématique/Cours_Maths_Terminale_Pronote/Chapitre 5 - Schéma de Bernoulli/T.C5 - 1.1 S1.pdf"
---

## 1. Rappels indispensables et épreuve de Bernoulli

:::prerequis[Vu en Première]
Dans un **arbre pondéré** :
- La somme des probabilités des branches issues d'un même nœud vaut toujours $1$.
- La probabilité d'un chemin est le **produit** des probabilités de ses branches : $P(A \cap B) = P(A) \times P_A(B)$.
- **Formule des probabilités totales** : si $A_1, \dots, A_k$ forment une partition de l'univers, $P(B) = P(A_1 \cap B) + \dots + P(A_k \cap B)$.
- **Indépendance** : $A$ et $B$ sont indépendants $\iff P(A \cap B) = P(A) \times P(B) \iff P_A(B) = P(B)$.
:::

### Probabilités conditionnelles (Première) : réflexes de calcul mental sans calculatrice

En Première comme en Terminale, la quasi-totalité des questions de probabilités conditionnelles repose sur **5 formules courtes** qu'il faut savoir retourner instantanément de tête :

:::formule[Boîte à outils Probabilités conditionnelles (Première)]{usage="Calculer $P_A(B)$, $P(A \cap B)$, $P(A \cup B)$, $P(B)$ ou tester l'indépendance sans calculatrice ni brouillon" units="Probabilité sans unité, toujours comprise entre $0$ et $1$" trap="Ne jamais confondre $P_A(B)$ (sachant $A$) et $P_B(A)$ (sachant $B$) : le dénominateur est toujours l'événement mis en indice ! Et attention : $P_{\overline{A}}(B) \neq 1 - P_A(B)$, c'est $P_A(\overline{B}) = 1 - P_A(B)$."}
1. **Probabilité conditionnelle** (pour $P(A) \neq 0$) :
$$P_A(B) = \dfrac{P(A \cap B)}{P(A)} \quad \Longleftrightarrow \quad P(A \cap B) = P(A) \times P_A(B) \quad \Longleftrightarrow \quad P(A) = \dfrac{P(A \cap B)}{P_A(B)}$$
2. **Complémentaire (à nœud fixé)** :
$$P(\overline{A}) = 1 - P(A) \qquad ; \qquad P_A(\overline{B}) = 1 - P_A(B)$$
3. **Réunion de deux événements** :
$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$
4. **Formule des probabilités totales** (partition $\{A, \overline{A}\}$) :
$$P(B) = P(A \cap B) + P(\overline{A} \cap B) = P(A) \times P_A(B) + P(\overline{A}) \times P_{\overline{A}}(B)$$
5. **Indépendance** :
$$A \text{ et } B \text{ indépendants} \iff P(A \cap B) = P(A) \times P(B) \iff P_A(B) = P(B)$$
:::

| Ce que l'énoncé te donne | Ce qu'on te demande | Réflexe mental (sans feuille) | Exemple éclair |
|---|---|---|---|
| $P(A)$ et $P(A \cap B)$ | $P_A(B)$ | Diviser l'intersection par l'événement « sachant » : $\dfrac{P(A \cap B)}{P(A)}$ | $P(A) = 0{,}4$ et $P(A \cap B) = 0{,}12 \implies P_A(B) = \dfrac{12}{40} = \dfrac{3}{10} = 0{,}3$ |
| $P(A)$ et $P_A(B)$ | $P(A \cap B)$ | Multiplier les deux branches du chemin | $P(A) = \dfrac{3}{5}$ et $P_A(B) = \dfrac{1}{3} \implies P(A \cap B) = \dfrac{1}{5}$ |
| $P(A \cap B)$ et $P_A(B)$ | $P(A)$ | Isoler $P(A) = \dfrac{P(A \cap B)}{P_A(B)}$ | $P(A \cap B) = 0{,}24$ et $P_A(B) = 0{,}6 \implies P(A) = \dfrac{24}{60} = 0{,}4$ |
| $P(A \cap B)$ et $P(\overline{A} \cap B)$ | $P(B)$ | Additionner les deux chemins qui mènent à $B$ | $0{,}18 + 0{,}27 = 0{,}45$ |
| $P(A)$, $P(B)$ et $P(A \cap B)$ | $P(A \cup B)$ | Additionner puis retirer l'intersection comptée deux fois | $0{,}5 + 0{,}4 - 0{,}15 = 0{,}75$ |
| $P(A)$, $P(B)$ et $P(A \cap B)$ | Indépendants ? | Comparer $P(A) \times P(B)$ à $P(A \cap B)$ | $0{,}5 \times 0{,}6 = 0{,}30$ : oui si $P(A \cap B) = 0{,}30$ |

:::methode[Astuce calcul mental : transformer les décimaux en entiers ou fractions simples]
Pour diviser deux probabilités décimales sans calculatrice, multiplie numérateur et dénominateur par $10$ ou $100$ :
$$\dfrac{0{,}18}{0{,}6} = \dfrac{18}{60} = \dfrac{3}{10} = 0{,}3 \qquad ; \qquad \dfrac{0{,}15}{0{,}25} = \dfrac{15}{25} = \dfrac{3}{5} = 0{,}6$$
Et pour diviser deux fractions, multiplie par l'inverse : $\dfrac{3/10}{3/5} = \dfrac{3}{10} \times \dfrac{5}{3} = \dfrac{5}{10} = \dfrac{1}{2}$.
Entraîne-toi en illimité dans l'onglet **Exos de tête** (filtre *Probabilités — Première & Terminale*) !
:::

### Variables aléatoires discrètes (Première) : loi, espérance, jeu équitable et variance

:::formule[Loi de probabilité, espérance, variance et écart-type (Première)]{usage="Retrouver une probabilité manquante $p$, calculer un gain moyen $E(X)$, vérifier si un jeu est équitable et mesurer la dispersion autour de la moyenne" units="$E(X)$ et $\sigma(X)$ ont la même unité que $X$ (ex. €) ; $V(X)$ est en unité au carré" trap="Ne jamais oublier de prendre la racine carrée pour passer de la variance $V(X)$ à l'écart-type $\sigma(X) = \sqrt{V(X)}$, et vérifier que $\sum P(X = x_i) = 1$."}
Soit $X$ une variable aléatoire prenant les valeurs distinctes $x_1, x_2, \dots, x_r$ avec les probabilités $p_i = P(X = x_i)$ :
- **Condition de loi de probabilité** : $p_1 + p_2 + \dots + p_r = 1$ (avec chaque $p_i \in [0 ; 1]$).
- **Espérance** (valeur moyenne attendue) : $E(X) = \sum_{i=1}^r x_i p_i$.
- **Jeu équitable** : un jeu de gain algébrique $X$ est équitable $\iff E(X) = 0$.
- **Variance et écart-type** :
$$V(X) = \sum_{i=1}^r p_i \bigl(x_i - E(X)\bigr)^2 = E(X^2) - \bigl(E(X)\bigr)^2 \qquad ; \qquad \sigma(X) = \sqrt{V(X)}$$
:::

:::definition[Épreuve, loi et schéma de Bernoulli]
- Une **épreuve de Bernoulli** de paramètre $p \in [0 ; 1]$ est une expérience aléatoire ne comportant que **deux issues** : le **succès $S$** (probabilité $p$) et l'**échec $\overline{S}$** (probabilité $1 - p$).
- La variable aléatoire $Y$ qui vaut $1$ en cas de succès et $0$ en cas d'échec suit la **loi de Bernoulli** de paramètre $p$ : $E(Y) = p$ et $V(Y) = p(1 - p)$.
- Un **schéma de Bernoulli** de paramètres $n$ et $p$ consiste à répéter **$n$ fois** la même épreuve de Bernoulli de manière **identique et indépendante**.
:::

:::methode[Justifier une loi binomiale au Bac (les 4 critères obligatoires)]
Au Bac, toute question « Quelle loi suit $X$ ? Justifier » exige ces **4 éléments explicites** :
1. On répète **$n$ fois** la même épreuve de Bernoulli (préciser le succès $S$ et sa probabilité $p$).
2. Les répétitions sont **identiques et indépendantes** *(tirage avec remise, ou population très grande devant $n$ permettant d'assimiler le prélèvement à un tirage avec remise)*.
3. La variable aléatoire $X$ compte le **nombre de succès** obtenus au cours des $n$ épreuves.
4. **Conclusion** : $X$ suit la loi binomiale de paramètres $n$ et $p$, notée $X \sim \mathcal{B}(n ; p)$.
:::

## 2. Loi binomiale $\mathcal{B}(n ; p)$, espérance et variance

:::formule[Loi de probabilité binomiale]{usage="Calculer la probabilité exacte d'obtenir $k$ succès parmi $n$ épreuves indépendantes" units="Probabilité sans unité dans $[0 ; 1]$" trap="Le coefficient binomial $\binom{n}{k}$ est indispensable : il compte le nombre de chemins dans l'arbre comportant exactement $k$ succès et $n-k$ échecs"}
Si $X \sim \mathcal{B}(n ; p)$, pour tout entier $k \in \{0, 1, \dots, n\}$ :
$$P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}$$
En particulier : $P(X = 0) = (1 - p)^n$ et $P(X = n) = p^n$.

*Exemple :* On lance $4$ fois une pièce équilibrée ($X \sim \mathcal{B}(4 ; 0{,}5)$). La probabilité d'obtenir exactement $2$ Piles vaut $P(X = 2) = \binom{4}{2}(0{,}5)^2(0{,}5)^2 = 6 \times \dfrac{1}{16} = \dfrac{3}{8} = 0{,}375$.
:::

:::formule[Espérance, variance et écart-type de $\mathcal{B}(n ; p)$]{usage="Interpréter le nombre moyen de succès attendus ($E(X)$) et mesurer la dispersion autour de cette moyenne ($\sigma(X)$)" units="$E(X)$ et $\sigma(X)$ ont la même unité que $X$ (nombre de succès)" trap="Ne pas confondre la variance $V(X) = np(1-p)$ et l'écart-type $\sigma(X) = \sqrt{np(1-p)}$ !"}
$$E(X) = n p \qquad ; \qquad V(X) = n p (1 - p) \qquad ; \qquad \sigma(X) = \sqrt{n p (1 - p)}$$
:::

## 3. Probabilités cumulées et recherche de seuil

### Tableau de traduction des inégalités (variable discrète entière)

| Événement demandé | Traduction pour la calculatrice (`BinomFRép` / `binomCDF`) | Piège à éviter |
|---|---|---|
| **Au plus $k$ succès** : $P(X \le k)$ | Direct : $P(X \le k)$ | — |
| **Strictement moins de $k$** : $P(X < k)$ | $P(X \le k - 1)$ | Ne pas inclure $k$ ! |
| **Au moins 1 succès** : $P(X \ge 1)$ | $1 - P(X = 0) = 1 - (1 - p)^n$ | Formule la plus rapide ! |
| **Au moins $k$ succès** : $P(X \ge k)$ | $1 - P(X \le k - 1)$ | **Attention : $k - 1$, pas $k$ !** |
| **Strictement plus de $k$** : $P(X > k)$ | $1 - P(X \le k)$ | Ici on enlève jusqu'à $k$ inclus |
| **Entre $a$ et $b$ inclus** : $P(a \le X \le b)$ | $P(X \le b) - P(X \le a - 1)$ | Bien soustraire $a - 1$ (pour garder $a$) |

:::attention[Sens de l'inégalité lors d'une recherche de seuil avec $\ln$]
Comme $0 < 1 - p < 1$, on a toujours **$\ln(1 - p) < 0$** ! Lorsque tu divises les deux membres de l'inéquation par $\ln(1 - p)$, il faut **impérativement inverser le sens de l'inégalité**.
:::

:::methode[Trouver le plus petit entier $n$ tel que $P(X \ge 1) \ge 0{,}99$ (exemple rédigé)]
Soit $X \sim \mathcal{B}(n ; 0{,}15)$. On cherche le plus petit entier $n$ tel que $P(X \ge 1) \ge 0{,}99$ :
1. Passer au complémentaire : $P(X \ge 1) = 1 - P(X = 0) = 1 - 0{,}85^n$.
2. Isoler la puissance : $1 - 0{,}85^n \ge 0{,}99 \iff 0{,}85^n \le 0{,}01$.
3. Appliquer la fonction $\ln$ (strictement croissante sur $]0;+\infty[$) : $n \ln(0{,}85) \le \ln(0{,}01)$.
4. Diviser par $\ln(0{,}85) < 0$ (en inversant le sens !) : $n \ge \dfrac{\ln(0{,}01)}{\ln(0{,}85)} \approx 28{,}34$.
5. **Conclusion** : le plus petit entier convenable est **$n = 29$**.
:::

## À connaître PAR CŒUR vs Donné au contrôle / au Bac

:::theoreme[À connaître PAR CŒUR (exigible sans document)]
- **Rappels de Première** : règles d'un arbre pondéré, probabilités conditionnelles $P(A \cap B) = P(A) \times P_A(B)$, formule des probabilités totales et caractérisation de l'indépendance ($P(A \cap B) = P(A) \times P(B)$).
- **Justification d'une loi binomiale $\mathcal{B}(n ; p)$ (4 critères obligatoires)** : répétition de $n$ épreuves de Bernoulli, de manière identique et indépendante, succès $S$ de probabilité $p$, et $X$ compte le nombre de succès.
- **Loi binomiale** : $P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}$ pour $k \in \{0, \dots, n\}$, avec les cas usuels $P(X = 0) = (1 - p)^n$ et $P(X \ge 1) = 1 - (1 - p)^n$.
- **Espérance, variance et écart-type** : pour une loi de Bernoulli $E(Y) = p$, $V(Y) = p(1 - p)$ ; pour $\mathcal{B}(n ; p)$, $E(X) = np$, $V(X) = np(1 - p)$ et $\sigma(X) = \sqrt{np(1 - p)}$.
- **Traduction des inégalités discrètes** : $P(X < k) = P(X \le k - 1)$, $P(X \ge k) = 1 - P(X \le k - 1)$, $P(X > k) = 1 - P(X \le k)$ et $P(a \le X \le b) = P(X \le b) - P(X \le a - 1)$.
- **Recherche de seuil avec $\ln$** : passer au complémentaire $P(X \ge 1) = 1 - (1 - p)^n$, appliquer $\ln$ et **inverser le sens de l'inégalité** lors de la division par $\ln(1 - p) < 0$.
:::

:::prerequis[Donné dans l'énoncé au contrôle / au Bac (à savoir exploiter)]
- **Calculatrice en mode examen** (`BinomFdp` / `binomPDF` pour $P(X = k)$ et `BinomFRép` / `binomCDF` pour $P(X \le k)$) : autorisée pour les valeurs numériques de probabilités cumulées (toujours indiquer la loi, l'expression ramenée à $P(X \le \dots)$ et respecter l'arrondi demandé).
- **Assimilation à un tirage avec remise** : lorsque la population est très grande devant $n$, l'énoncé indique explicitement qu'on assimile le prélèvement à un tirage avec remise (à reprendre dans la justification de $\mathcal{B}(n ; p)$).
- **Arbre pondéré partiellement rempli** dans les questions préliminaires de probabilités conditionnelles, et **valeurs approchées de $\ln$** ou **tables** uniquement si l'épreuve est sans calculatrice.
- **Squelette d'algorithme / script Python** (simulation d'un schéma de Bernoulli ou recherche de seuil sur $P(X \le k)$) à compléter ou interpréter.
:::
