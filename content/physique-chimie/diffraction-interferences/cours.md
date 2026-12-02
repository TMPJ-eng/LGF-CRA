---
title: "Diffraction et interférences lumineuses"
subject: physique-chimie
chapterSlug: diffraction-interferences
chapterNumber: 18
subtitle: "Phénomène de diffraction, écart angulaire θ = λ/a, tache centrale, interférences constructives et destructives, différence de marche et interfrange de Young"
estimatedMinutes: 45
sourceScope: lgf
prerequisites:
  - "Longueur d'onde dans le vide $\\lambda = c/\\nu$, domaine du visible $400\\text{–}800\\ \\mathrm{nm}$ (Seconde / Première)"
  - "Approximation des petits angles : $\\tan\\theta \\approx \\theta$ en radians"
keyNotions:
  - "Condition de diffraction ($a \\sim \\lambda$)"
  - "Écart angulaire $\\theta = \\lambda/a$"
  - "Largeur de la tache centrale $L = 2\\lambda D/a$"
  - "Cohérence et superposition d'ondes"
  - "Différence de marche $\\delta$"
  - "Interfrange des fentes d'Young $i = \\lambda D / b$"
sourceDocs:
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 18/T°Chap18 Diffraction et interférences.pdf.pdf"
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 18/T°Chap18TP1 Diffraction.pdf"
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 18/TP 2 Chapitre 18.pdf"
---

## Phénomène de diffraction

:::prerequis[Vu en Première]
Le spectre visible s'étend environ de $400\ \mathrm{nm}$ (violet) à $800\ \mathrm{nm}$ (rouge). La lumière se comporte comme une onde électromagnétique de célérité $c = 3{,}00 \times 10^8\ \mathrm{m\cdot s^{-1}}$ dans le vide ou l'air.
:::

:::definition[Diffraction d'une onde]
La **diffraction** est la modification de la direction de propagation d'une onde lorsqu'elle rencontre un obstacle ou une ouverture de dimension $a$ **de l'ordre de grandeur de sa longueur d'onde $\lambda$** (en pratique, pour la lumière laser, visible jusqu'à $a \approx 100\,\lambda$). La fréquence et la longueur d'onde ne sont **pas** modifiées par la diffraction.
:::

:::formule[Écart angulaire et largeur de la tache centrale]{usage="Déterminer le diamètre $a$ d'un fil/cheveu ou la largeur d'une fente à partir de la figure de diffraction sur un écran à distance $D$" units="$\theta$ en $\mathrm{rad}$ ; $\lambda, a, L, D$ TOUS en mètres ($\mathrm{m}$)" trap="Attention au facteur $2$ ! $\theta$ est le DEMI-angle au sommet de la tache centrale : $\tan\theta = \frac{L/2}{D} = \frac{L}{2D}$, donc $L = \frac{2\lambda D}{a}$. La figure de diffraction s'étale PERPENDICULAIREMENT à la fente (ou au fil) !"}
$$\theta = \dfrac{\lambda}{a} \qquad \text{et} \qquad \tan\theta \approx \theta = \dfrac{L}{2D} \implies L = \dfrac{2\lambda D}{a}$$
:::

## Interférences lumineuses et fentes d'Young

:::definition[Conditions d'interférences et différence de marche $\delta$]
Pour observer des **interférences** stables entre deux ondes lumineuses issues de deux sources $S_1$ et $S_2$, les sources doivent être **cohérentes** (même fréquence et déphasage constant).
En un point $M$ de l'écran, la **différence de marche** est $\delta = d_2 - d_1 = S_2 M - S_1 M$ :
- **Interférences constructives** (frange brillante, ondes en phase) : $\delta = k \cdot \lambda$ ($k \in \mathbb{Z}$).
- **Interférences destructives** (frange sombre, ondes en opposition de phase) : $\delta = \left(k + \dfrac{1}{2}\right)\lambda$ ($k \in \mathbb{Z}$).
:::

:::formule[Interfrange $i$ des fentes d'Young]{usage="Relier la distance $i$ entre deux franges brillantes (ou sombres) consécutives à $\lambda$, $D$ et l'écartement $b$ entre les deux fentes" units="$i, \lambda, D, b$ TOUS en mètres ($\mathrm{m}$)" trap="Ne pas confondre $L = \frac{2\lambda D}{a}$ (diffraction, largeur de la tache centrale avec un facteur $2$) et $i = \frac{\lambda D}{b}$ (interférences, PAS de facteur $2$, et $b$ est la distance ENTRE les deux fentes) !"}
$$i = \dfrac{\lambda \cdot D}{b}$$
:::

:::methode[Mesurer précisément un interfrange $i$ en TP / au Bac]
Plutôt que de mesurer un seul interfrange (incertitude relative élevée), on mesure la distance $d_N$ séparant **$N$ interfranges consécutifs** (soit $N+1$ franges brillantes ou sombres) et on calcule $i = \dfrac{d_N}{N}$ : l'incertitude sur $i$ est ainsi divisée par $N$.
:::

:::attention[Les 3 pièges classiques d'optique ondulatoire au Bac]
1. **Facteur $2$** : $L = \dfrac{2\lambda D}{a}$ (diffraction) mais $i = \dfrac{\lambda D}{b}$ (interférences, sans le $2$).
2. **Comptage des franges** : entre $N$ franges brillantes consécutives, il y a **$N - 1$ interfranges** (et non $N$).
3. **Conversions SI** : convertir $\lambda$ ($\mathrm{nm} \to 10^{-9}\ \mathrm{m}$), $a$ ($\mu\mathrm{m} \to 10^{-6}\ \mathrm{m}$) et $b, i, L$ ($\mathrm{mm} \to 10^{-3}\ \mathrm{m}$).
:::
