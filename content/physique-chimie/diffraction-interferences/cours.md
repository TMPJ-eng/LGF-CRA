---
title: "Diffraction et interférences lumineuses"
subject: physique-chimie
chapterSlug: diffraction-interferences
chapterNumber: 18
subtitle: "Phénomène de diffraction, écart angulaire θ = λ/a, largeur de tache centrale, superposition d'ondes cohérentes, différence de marche, interférences constructives/destructives et fentes d'Young"
estimatedMinutes: 50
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
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 18/T°Chap18 Diffraction et interférences.pdf.pdf"
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 18/T°Chap18TP1 Diffraction.pdf"
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 18/TP 2 Chapitre 18.pdf"
---

## 1. Phénomène de diffraction

:::prerequis[Vu en Première]
La lumière se propage dans le vide (ou l'air) à la célérité $c = 3{,}00 \times 10^8\ \mathrm{m\cdot s^{-1}}$. Le spectre visible s'étend d'environ **$400\ \mathrm{nm}$ (violet)** à **$800\ \mathrm{nm}$ (rouge)**. Une onde monochromatique (comme un laser) est caractérisée par une unique longueur d'onde $\lambda$.
:::

:::definition[Diffraction d'une onde]
La **diffraction** est le phénomène par lequel une onde qui rencontre une ouverture ou un obstacle de dimension $a$ **de l'ordre de grandeur de sa longueur d'onde $\lambda$** (en pratique observable jusqu'à $a \approx 100\,\lambda$ avec un laser) change de direction de propagation et s'étale au-delà de l'ombre géométrique.
- La diffraction **ne modifie ni la fréquence $\nu$, ni la longueur d'onde $\lambda$, ni la célérité $c$**.
- La figure de diffraction s'étale toujours **perpendiculairement** à la fente ou au fil.
- **Théorème de Babinet** : un fil de diamètre $a$ et une fente de largeur $a$ produisent la **même** figure de diffraction.
:::

:::formule[Écart angulaire $\theta$ et largeur $L$ de la tache centrale]{usage="Déterminer le diamètre $a$ d'un cheveu/fil ou la largeur d'une fente à partir de la figure de diffraction sur un écran à distance $D$" units="$\theta$ en $\mathrm{rad}$ ; $\lambda, a, L, D$ TOUS convertis en mètres ($\mathrm{m}$)" trap="$\theta$ est le DEMI-angle au sommet de la tache centrale : $\tan\theta = \frac{L/2}{D} = \frac{L}{2D}$, d'où le facteur $2$ dans $L = \frac{2\lambda D}{a}$ ! Les taches latérales ont pour largeur $L/2$"}
$$\theta = \dfrac{\lambda}{a} \qquad \text{et (petits angles)} \qquad \tan\theta \approx \theta = \dfrac{L}{2D} \implies L = \dfrac{2\lambda D}{a}$$

*Méthode expérimentale :* Pour mesurer un fil inconnu avec précision, on trace la droite d'étalonnage **$L = f\!\left(\dfrac{1}{a}\right)$** avec des fils calibrés : c'est une droite passant par l'origine de pente $2\lambda D$.
:::

## 2. Interférences lumineuses et fentes d'Young

:::definition[Sources cohérentes et différence de marche $\delta$]
Pour observer une figure d'**interférences** stable (alternance de franges brillantes et sombres), les deux sources $S_1$ et $S_2$ doivent être **cohérentes** : même fréquence et déphasage constant au cours du temps *(on les obtient en divisant un même faisceau laser par deux fentes d'Young)*.

En un point $M$ de l'écran, la **différence de marche** est $\delta = d_2 - d_1 = S_2 M - S_1 M$ :
- **Interférences constructives (frange brillante, ondes en phase)** : $\delta = k \cdot \lambda$ avec $k \in \mathbb{Z}$.
- **Interférences destructives (frange sombre, ondes en opposition de phase)** : $\delta = \left(k + \dfrac{1}{2}\right)\lambda$ avec $k \in \mathbb{Z}$.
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
On mesure la distance $d$ séparant les centres de **$N$ franges brillantes consécutives**. Entre $N$ franges consécutives, il y a exactement **$N - 1$ interfranges** :
$$i = \dfrac{d}{N - 1}$$
*Exemple :* $d = 22{,}8\ \mathrm{mm}$ entre $9$ franges brillantes $\implies 8$ interfranges $\implies i = \dfrac{22{,}8}{8} = 2{,}85\ \mathrm{mm}$.
:::

:::attention[Les 3 pièges classiques d'optique ondulatoire au Bac]
1. **Facteur $2$** : présent dans $L = \frac{2\lambda D}{a}$, absent dans $i = \frac{\lambda D}{b}$.
2. **Comptage des franges** : $N$ franges brillantes $\implies \mathbf{N - 1}$ interfranges !
3. **Conversions SI** : $\mathrm{nm} \to 10^{-9}\ \mathrm{m}$, $\mu\mathrm{m} \to 10^{-6}\ \mathrm{m}$, $\mathrm{mm} \to 10^{-3}\ \mathrm{m}$.
:::
