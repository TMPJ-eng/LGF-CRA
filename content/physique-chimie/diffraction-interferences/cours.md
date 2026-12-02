---
title: "Diffraction et interférences lumineuses"
subject: physique-chimie
chapterSlug: diffraction-interferences
chapterNumber: 18
subtitle: "Phénomène de diffraction, écart angulaire θ = λ/a, largeur de tache centrale, superposition d'ondes cohérentes, différence de marche, interférences constructives/destructives et fentes d'Young"
estimatedMinutes: 65
sourceScope: lgf
prerequisites:
  - "Longueur d'onde dans le vide $\\lambda = c/\\nu$, domaine visible $400\\text{–}800\\ \\mathrm{nm}$ (Seconde / Première)"
  - "Trigonométrie dans le triangle rectangle et approximation des petits angles $\\tan\\theta \\approx \\theta$ en radians"
keyNotions:
  - "Condition et propriétés de la diffraction"
  - "Écart angulaire θ = λ/a et largeur L = 2λD/a"
  - "Courbe d'étalonnage L = f(1/a)"
  - "Conditions de cohérence et différence de marche δ"
  - "Interférences constructives et destructives"
  - "Fentes d'Young et interfrange i = λD/b"
sourceDocs:
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 18/T°Chap18 Diffraction et interférences.pdf"
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 18/T°Chap18TP1 Diffraction.pdf"
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 18/T°Chap18TP2 Interferences.pdf"
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 18/T°Chap18 Type Bac1.pdf"
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 18/T°Chap18 Type Bac2.pdf"
---

## 1. Phénomène de diffraction

:::prerequis[Vu en Première]
La lumière se propage dans le vide (ou l'air) à la célérité $c = 3{,}00 \times 10^8\ \mathrm{m\cdot s^{-1}}$. Le spectre visible s'étend d'environ **$400\ \mathrm{nm}$ (violet)** à **$800\ \mathrm{nm}$ (rouge)**. Une onde monochromatique (comme un laser) est caractérisée par une unique longueur d'onde $\lambda$.
:::

:::definition[Diffraction d'une onde]
La **diffraction** est la propriété qu'a une onde de changer de direction de propagation et de s'étaler au-delà de l'ombre géométrique lorsqu'elle rencontre une ouverture ou un obstacle de petite dimension $a$ :
- **Ondes mécaniques** : observable si $a$ est de l'ordre de grandeur de $\lambda$ ($a \approx \lambda$).
- **Ondes lumineuses monochromatiques (laser)** : observable jusqu'à quelques dizaines de fois $\lambda$ (environ $a \lesssim 100\,\lambda$), et d'autant plus marquée que $a$ est petit.
- La diffraction **ne modifie ni la fréquence $\nu$, ni la longueur d'onde $\lambda$, ni la célérité $c$**.
- La figure de diffraction s'étale toujours **perpendiculairement** à la fente ou au fil. Pour une **ouverture circulaire**, l'étalement se fait dans toutes les directions (tache circulaire concentrique, ce qui limite la résolution des télescopes et microscopes).
- **Principe de Babinet** : deux écrans complémentaires — par exemple un **fil** de diamètre $a$ et une **fente** de largeur $a$ — produisent la **même** figure de diffraction.
:::

:::formule[Écart angulaire $\theta$ et largeur $L$ de la tache centrale]{usage="Déterminer le diamètre $a$ d'un cheveu/fil ou la largeur d'une fente à partir de la figure de diffraction sur un écran à distance $D$" units="$\theta$ en $\mathrm{rad}$ ; $\lambda, a, L, D$ TOUS convertis en mètres ($\mathrm{m}$)" trap="$\theta$ est le DEMI-angle au sommet de la tache centrale : $\tan\theta = \frac{L/2}{D} = \frac{L}{2D}$, d'où le facteur $2$ dans $L = \frac{2\lambda D}{a}$ ! Les taches latérales ont pour largeur $L/2$"}
$$\theta = \dfrac{\lambda}{a} \qquad \text{et (petits angles)} \qquad \tan\theta \approx \theta = \dfrac{L}{2D} \implies L = \dfrac{2\lambda D}{a}$$

*Démonstration exigible :* dans le triangle rectangle formé par l'axe optique ($D$) et la demi-largeur de la tache centrale ($L/2$), $\tan\theta = \dfrac{L/2}{D} = \dfrac{L}{2D}$. Pour des petits angles ($\theta < 0{,}17\ \mathrm{rad} \approx 10^\circ$, calculatrice en **radians**), $\tan\theta \approx \theta = \dfrac{\lambda}{a}$, d'où $L = \dfrac{2\lambda D}{a}$.
:::

:::methode[Mesurer un fil inconnu par courbe d'étalonnage $L = f(1/a)$ ou $\theta = f(1/a)$]
Pour déterminer avec précision le diamètre $a$ d'un cheveu ou d'un fil de suture :
1. On mesure la largeur $L$ de la tache centrale pour plusieurs fils ou fentes calibrés à distance $D$ fixée.
2. On trace la droite **$L = f\!\left(\dfrac{1}{a}\right)$** (droite passant par l'origine de pente $p = 2\lambda D$) ou **$\theta = f\!\left(\dfrac{1}{a}\right)$** (droite passant par l'origine de pente $\lambda$).
3. Pour le fil inconnu, on mesure sa largeur $L_{\text{fil}}$ puis on lit $1/a$ sur la droite d'étalonnage (ou on calcule $a = \dfrac{p}{L_{\text{fil}}} = \dfrac{2\lambda D}{L_{\text{fil}}}$).
:::

## 2. Interférences lumineuses et fentes d'Young

:::definition[Sources cohérentes et différence de marche $\delta$]
Lorsque deux ondes se superposent (corde, cuve à ondes, lumière), leurs élongations s'additionnent. Pour observer une figure d'**interférences** stable dans le temps (alternance de franges brillantes et sombres), les deux sources $S_1$ et $S_2$ doivent être **cohérentes** : même fréquence et déphasage constant au cours du temps *(en optique, on divise un même faisceau laser par deux fentes ou trous d'Young)*.

En un point $M$ de l'écran, la **différence de chemin optique (ou différence de marche)** est $\delta = d_2 - d_1 = S_2 M - S_1 M$ :
- **Interférences constructives (frange brillante, ondes en phase)** : $\delta = k \cdot \lambda$ avec $k \in \mathbb{Z}$ (*ordre d'interférence*).
- **Interférences destructives (frange sombre, ondes en opposition de phase)** : $\delta = \left(k + \dfrac{1}{2}\right)\lambda$ avec $k \in \mathbb{Z}$.
:::

:::methode[Démonstration de la différence de marche $\delta = \dfrac{b x}{D}$ et de l'interfrange $i$]
On note $b = S_1 S_2$ la distance entre les deux fentes *(certains sujets la notent $a$)*, $C$ le milieu de $[S_1 S_2]$, $O$ le centre de l'écran situé à la distance $D \gg b$, et $x = OM$ l'abscisse du point $M$ sur l'écran :
1. Soit $H$ le projeté orthogonal de $S_1$ sur $[S_2 M]$. Comme $D \gg b$, on admet que $\delta = S_2 M - S_1 M \approx S_2 H = b \sin\theta$.
2. Dans le triangle rectangle $MCO$, $\tan\theta = \dfrac{x}{D}$.
3. Dans l'approximation des petits angles ($\theta \ll 1\ \mathrm{rad}$), $\sin\theta \approx \tan\theta \approx \theta$, d'où :
$$\delta = \dfrac{b \cdot x}{D}$$

4. **Abscisses des franges brillantes** : $\delta = k\lambda \implies \dfrac{b \cdot x_k}{D} = k\lambda \implies x_k = k \cdot \dfrac{\lambda D}{b}$.
5. **Interfrange $i$** (distance entre deux franges brillantes consécutives, ou deux franges sombres consécutives) :
$$i = x_{k+1} - x_k = \dfrac{\lambda \cdot D}{b}$$

*Cas d'un milieu transparent d'indice $n$ :* la différence de chemin optique devient $\delta = n\,(S_2 M - S_1 M) = \dfrac{n b x}{D}$ (où $\lambda$ est la longueur d'onde dans le vide), et l'interfrange devient $i = \dfrac{\lambda D}{n b}$.
:::

:::formule[Interfrange $i$ des fentes d'Young]{usage="Relier la distance $i$ entre deux franges brillantes (ou sombres) consécutives à $\lambda$, $D$ et la distance $b$ entre les deux fentes" units="$i, \lambda, D, b$ TOUS en mètres ($\mathrm{m}$)" trap="PAS de facteur $2$ dans $i = \frac{\lambda D}{b}$ ! Plus $\lambda$ est grande (rouge vs bleu), plus l'interfrange $i$ est grand ; plus $b$ est petit, plus $i$ est grand"}
$$i = \dfrac{\lambda \cdot D}{b}$$
:::

### Tableau comparatif : Diffraction vs Interférences (pour ne plus jamais confondre)

| Critère | Diffraction (1 fente ou 1 fil) | Interférences (2 fentes d'Young) |
|---|---|---|
| **Dispositif** | 1 ouverture / obstacle de taille $a$ | 2 sources cohérentes distantes de $b$ |
| **Aspect sur l'écran** | Tache centrale **2× plus large** que les taches latérales | Franges **régulièrement espacées** (même pas $i$) dans l'enveloppe de diffraction |
| **Formule clé** | $L = \dfrac{\mathbf{2}\lambda D}{a}$ | $i = \dfrac{\lambda D}{b}$ |
| **En lumière blanche** | Centre blanc, bords irisés | Frange centrale ($\delta = 0$) **blanche**, puis franges irisées |

:::methode[Mesurer un interfrange $i$ avec précision au Bac]
On mesure la distance $d$ séparant les centres de **$N$ franges brillantes consécutives** (ou $N$ minima sombres consécutifs). Entre $N$ franges consécutives, il y a exactement **$N - 1$ interfranges** :
$$i = \dfrac{d}{N - 1}$$

*Exemple :* $d = 22{,}8\ \mathrm{mm}$ entre $9$ franges brillantes $\implies 8$ interfranges $\implies i = \dfrac{22{,}8}{8} = 2{,}85\ \mathrm{mm}$. Cette méthode divise l'incertitude sur $i$ par $N - 1$.
:::

:::attention[Les 3 pièges classiques d'optique ondulatoire au Bac]
1. **Facteur $2$** : présent dans $L = \frac{2\lambda D}{a}$, absent dans $i = \frac{\lambda D}{b}$.
2. **Comptage des franges** : $N$ franges brillantes $\implies \mathbf{N - 1}$ interfranges !
3. **Conversions SI** : $\mathrm{nm} \to 10^{-9}\ \mathrm{m}$, $\mu\mathrm{m} \to 10^{-6}\ \mathrm{m}$, $\mathrm{mm} \to 10^{-3}\ \mathrm{m}$.
:::

## 3. TP & Protocoles expérimentaux du cours

### TP n°1 : Diffraction et principe de Babinet — Mesurer le diamètre d'un cheveu

- **Problématique & sécurité laser** : Un cheveu a un diamètre de $50$ à $100\ \mu\mathrm{m}$ ($0{,}05$ à $0{,}10\ \mathrm{mm}$), trop fin pour être mesuré à la règle graduée ($1\ \mathrm{mm}$). **Précautions laser obligatoires** : ne jamais regarder le faisceau directement ni après réflexion ; ne pas le diriger vers les yeux d'un camarade ; retirer les objets réfléchissants (montres, bagues).
- **Montage & mesures** : Laser rouge ($\lambda = 650\ \mathrm{nm}$), jeu de $7$ fentes calibrées ($400\ \mu\mathrm{m}$ à $40\ \mu\mathrm{m}$), écran placé à $D = 1{,}50\ \mathrm{m}$. On mesure pour chaque fente la largeur $\ell$ de la tache centrale (entre les deux premières extinctions) : plus $a$ diminue, plus $\ell$ augmente (ex. $a = 40\ \mu\mathrm{m} \implies \ell = 4{,}9\ \mathrm{cm}$).
- **Exploitation graphique sous Regressi** :
  1. Saisir $a$ et $\ell$ en **mètres**, puis créer deux colonnes calculées : `inv_a = 1/a` et $\theta = \ell / (2D)$.
  2. Tracer $\theta = f(1/a)$ et réaliser une régression linéaire : on obtient une droite passant par l'origine d'équation $\theta = k \cdot (1/a)$ avec $k \approx 6{,}5 \times 10^{-7}\ \mathrm{m} = 650\ \mathrm{nm} = \lambda$, validant la relation $\theta = \lambda / a$.
- **Mesure du cheveu & incertitude** : d'après le **principe de Babinet**, le cheveu tendu sur un support donne la même figure de diffraction qu'une fente de largeur $a$. Pour $\ell = 3{,}0\ \mathrm{cm}$ à $D = 1{,}50\ \mathrm{m}$, on trouve $\theta = 1{,}0 \times 10^{-2}\ \mathrm{rad}$ puis $a = \dfrac{2\lambda D}{\ell} = 65\ \mu\mathrm{m}$.
  - Incertitude-type composée (avec $U(\lambda) = 1\ \mathrm{nm}$, $U(\ell) = 1\ \mathrm{mm}$, $U(D) = 1\ \mathrm{cm}$) :
$$U(a) = a \sqrt{\left(\dfrac{U(\lambda)}{\lambda}\right)^2 + \left(\dfrac{U(\ell)}{\ell}\right)^2 + \left(\dfrac{U(D)}{D}\right)^2}$$

  - Exemple numérique : $U(a) \approx 2{,}2\ \mu\mathrm{m}$, arrondi **par excès** à $U(a) = 3\ \mu\mathrm{m} \implies a = (65 \pm 3)\ \mu\mathrm{m}$ (cheveu fin : $50\text{–}70\ \mu\mathrm{m}$).

### TP n°2 : Interférences — Déterminer la longueur d'onde d'un laser (Fentes d'Young)

- **Montage & méthode d'étude d'un paramètre** : Dispositif des fentes d'Young (simulation Ostralo ou banc optique) avec $\lambda_{\text{théo}} = 680\ \mathrm{nm}$, largeur de chaque fente $a = 200\ \mu\mathrm{m}$, écran à $D = 2{,}00\ \mathrm{m}$. Pour étudier l'influence de la distance $b$ entre les deux fentes sur l'interfrange $i$, on fait varier **uniquement $b$** ($500$, $800$, $1200$, $1500\ \mu\mathrm{m}$) en maintenant $a$, $D$ et $\lambda$ constants.
- **Mesure précise & modélisation sous Regressi** :
  1. Pour chaque valeur de $b$, mesurer la distance $d$ sur un maximum de franges consécutives ($N$ franges $\implies i = d/(N - 1)$) afin de réduire l'incertitude relative.
  2. Tracer $i = f(1/b)$ sous Regressi : les points s'alignent sur une droite passant par l'origine de pente $p = \lambda \cdot D$, ce qui permet de déterminer $\lambda_{\text{exp}} = \dfrac{p}{D}$.
- **Incertitudes et validation par z-score** :
  - Double lecture sur une règle graduée : $U(X) = \sqrt{2} \times \dfrac{2 \times \text{plus petite graduation}}{\sqrt{12}}$.
  - Incertitude-type sur $\lambda$ (avec $U(b) = 2\ \mu\mathrm{m}$, $U(D) = 1\ \mathrm{cm}$) :
$$U(\lambda) = \lambda \sqrt{\left(\dfrac{U(b)}{b}\right)^2 + \left(\dfrac{U(i)}{i}\right)^2 + \left(\dfrac{U(D)}{D}\right)^2}$$

  - **Test de compatibilité (z-score)** :
$$Z = \dfrac{|\lambda_{\text{théo}} - \lambda_{\text{exp}}|}{U(\lambda)}$$

  La mesure est en accord avec la valeur constructeur si **$Z < 2$**.

:::attention[Pièges d'ECE et du Bac sur les TP Diffraction / Interférences]
1. **Confondre $a$ et $b$** : dans un dispositif d'Young, $a$ est la **largeur d'une fente** (qui contrôle l'enveloppe de diffraction) et $b$ est la **distance entre les centres des deux fentes** (qui contrôle l'interfrange $i = \lambda D / b$).
2. **Arrondi des incertitudes** : une incertitude-type $U(a)$ s'arrondit toujours **par excès** (1 ou 2 chiffres significatifs), et le résultat $a$ doit avoir le même nombre de décimales que $U(a)$.
3. **Précision de lecture** : toujours mesurer la largeur de la tache centrale de centre d'extinction à centre d'extinction, et mesurer $N - 1$ interfranges plutôt qu'un seul.
:::

## À connaître PAR CŒUR vs Donné au contrôle / au Bac

:::theoreme[À connaître PAR CŒUR (exigible sans document)]
- **Phénomène de diffraction** : définition, condition d'observation ($a$ de l'ordre de $\lambda$, jusqu'à $\sim 100\,\lambda$ pour un laser), propriétés ($\nu$, $\lambda$ et $c$ inchangées ; étalement **perpendiculaire** à la fente ou au fil ; principe de Babinet : un fil et une fente de même taille $a$ donnent la même figure).
- **Formules de diffraction et démonstration exigible** : écart angulaire **$\theta = \dfrac{\lambda}{a}$** ($\theta$ en $\mathrm{rad}$) ; dans l'approximation des petits angles ($\tan\theta \approx \theta$), $\tan\theta = \dfrac{L/2}{D} = \dfrac{L}{2D} \implies$ **largeur de la tache centrale $L = \dfrac{2\lambda D}{a}$** (les taches latérales mesurent $L/2$).
- **Interférences lumineuses** : condition de **cohérence** des deux sources (même fréquence et déphasage constant) ; définition de la **différence de marche** $\delta = S_2 M - S_1 M$ ; **interférences constructives** ($\delta = k\lambda$, frange brillante, ondes en phase) et **destructives** ($\delta = \left(k + \dfrac{1}{2}\right)\lambda$, frange sombre, ondes en opposition de phase), avec $k \in \mathbb{Z}$.
- **Fentes d'Young et interfrange $i$** : différence de marche $\delta = \dfrac{b\,x}{D}$ et **interfrange $i = \dfrac{\lambda D}{b}$** (**sans** facteur $2$, contrairement à $L = \dfrac{2\lambda D}{a}$ !) ; en lumière blanche, frange centrale ($\delta = 0$) blanche entourée de franges irisées.
- **Méthodes expérimentales (TP & ECE)** : courbe d'étalonnage $L = f(1/a)$ ou $\theta = f(1/a)$ (droite passant par l'origine), mesure précise sur **$N$ franges consécutives $\implies N - 1$ interfranges** ($i = \dfrac{d}{N - 1}$), règles de sécurité laser, z-score $Z = \dfrac{|\lambda_{\text{théo}} - \lambda_{\text{exp}}|}{U(\lambda)}$ (compatible si $Z < 2$).
- **Conversions SI obligatoires** : toutes les longueurs en mètres ($\mathrm{m}$) : $1\ \mathrm{nm} = 10^{-9}\ \mathrm{m}$, $1\ \mu\mathrm{m} = 10^{-6}\ \mathrm{m}$, $1\ \mathrm{mm} = 10^{-3}\ \mathrm{m}$, $1\ \mathrm{cm} = 10^{-2}\ \mathrm{m}$ ; spectre visible $400\text{–}800\ \mathrm{nm}$.
:::

:::prerequis[Donné dans l'énoncé au contrôle / au Bac (à savoir exploiter)]
- **Différence de marche des fentes d'Young** : l'expression $\delta = \dfrac{b\,x}{D}$ (ou $\delta = \dfrac{n\,b\,x}{D}$ dans un milieu d'indice $n$) est souvent donnée dans le sujet ; il faut savoir l'exploiter pour **retrouver** $i = \dfrac{\lambda D}{b}$.
- **Données optiques et géométriques** : longueur d'onde $\lambda$ du laser, célérité $c = 3{,}00 \times 10^8\ \mathrm{m\cdot s^{-1}}$, indice de réfraction $n$, distance $D$ fentes-écran, dimensions $a$ ou $b$, et éventuelle formule pour une ouverture circulaire ($\theta = 1{,}22\,\dfrac{\lambda}{a}$).
- **Incertitudes-types et formules composées** : incertitudes de mesure ($U(D)$, $U(\ell)$, $U(b)$, double lecture à la règle) et **formules d'incertitude composée** $U(a)$ ou $U(\lambda)$ toujours fournies dans le sujet (à savoir appliquer en arrondissant $U$ par excès).
- **Documents expérimentaux** : photographies de figures de diffraction ou d'interférences avec échelle, courbes d'étalonnage ou résultats de régression linéaire à exploiter.
:::
