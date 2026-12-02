---
title: "Méthodes physiques d'analyse d'un système chimique"
subject: physique-chimie
chapterSlug: methodes-physiques-analyse
chapterNumber: 2
subtitle: "Spectrophotométrie UV-visible et loi de Beer-Lambert, conductimétrie et loi de Kohlrausch, spectres IR, dosage par étalonnage et gaz parfaits"
estimatedMinutes: 45
sourceScope: lgf
prerequisites:
  - "Concentration molaire et massique, dilution (Première)"
  - "Spectre d'absorption et couleur d'une solution (Première)"
keyNotions:
  - "Loi de Beer-Lambert"
  - "Longueur d'onde maximale et cercle chromatique"
  - "Loi de Kohlrausch (conductivité)"
  - "Dosage par étalonnage"
  - "Spectroscopie infrarouge (IR)"
  - "Équation d'état des gaz parfaits"
sourceDocs:
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 2/T°Chap2 Méthodes physiques d'analyse.pdf"
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 2/T°Chap2TP1 Dosage du sirop de menthe.pdf"
---

## Spectrophotométrie UV-visible et loi de Beer-Lambert

:::prerequis[Vu en Première]
Une solution colorée absorbe la radiation correspondant à la **couleur complémentaire** de celle qu'elle transmet (lue sur le cercle chromatique). L'absorbance $A$ est une grandeur positive **sans unité** mesurée au spectrophotomètre après avoir fait le « blanc » avec le solvant.
:::

:::formule[Loi de Beer-Lambert]{usage="Relier l'absorbance $A$ d'une solution diluée contenant une espèce colorée à sa concentration molaire $c$ (dosage par étalonnage)" units="$A$ sans unité, $\varepsilon_\lambda$ en $\mathrm{L\cdot mol^{-1}\cdot cm^{-1}}$, $\ell$ en $\mathrm{cm}$, $c$ en $\mathrm{mol\cdot L^{-1}}$" trap="Valable UNIQUEMENT pour des solutions suffisamment diluées ($c \lesssim 10^{-2}\ \mathrm{mol\cdot L^{-1}}$, soit $A < 1{,}5$ à $2$). Toujours se placer à $\lambda_{\max}$ pour une sensibilité maximale !"}
$$A(\lambda) = \varepsilon_\lambda \cdot \ell \cdot c = k \cdot c$$
:::

## Conductimétrie et loi de Kohlrausch

:::formule[Loi de Kohlrausch]{usage="Relier la conductivité $\sigma$ d'une solution ionique diluée aux concentrations des ions présents" units="$\sigma$ en $\mathrm{S\cdot m^{-1}}$, $\lambda_i$ en $\mathrm{S\cdot m^2\cdot mol^{-1}}$, $[X_i]$ en $\mathrm{mol\cdot m^{-3}}$" trap="PIÈGE N°1 DU BAC : les concentrations $[X_i]$ doivent être converties en $\mathrm{mol\cdot m^{-3}}$ (et NON en $\mathrm{mol\cdot L^{-1}}$) : $1\ \mathrm{mol\cdot L^{-1}} = 10^3\ \mathrm{mol\cdot m^{-3}}$ !"}
$$\sigma = \sum_i \lambda_i \cdot [X_i]$$
:::

:::methode[Réaliser un dosage par étalonnage (spectrophotométrie ou conductimétrie)]
1. Préparer une gamme de solutions étalons de concentrations connues $c_1, c_2, \dots, c_n$ par dilution d'une solution mère.
2. Mesurer $A$ (à $\lambda_{\max}$) ou $\sigma$ pour chaque étalon et tracer la droite d'étalonnage passant par l'origine ($A = k \cdot c$ ou $\sigma = k \cdot c$).
3. Mesurer la grandeur pour la solution inconnue (éventuellement diluée d'un facteur $F$ pour rester dans la gamme d'étalonnage) et en déduire sa concentration par lecture graphique ou calcul $c = A / k$ (puis multiplier par $F$).
:::

## Spectroscopie infrarouge (IR) et gaz parfaits

:::definition[Spectre infrarouge (IR)]
Le spectre IR représente la **transmittance $T$** (en $\%$) en fonction du **nombre d'onde $\tilde{\nu} = 1/\lambda$** (en $\mathrm{cm}^{-1}$). Les bandes d'absorption pointent vers le bas et identifient les **groupes caractéristiques** :
- $\mathrm{O{-}H}$ lié (alcool) : bande large et forte vers $3200\text{–}3400\ \mathrm{cm}^{-1}$ ;
- $\mathrm{O{-}H}$ d'acide carboxylique : bande très large $2500\text{–}3200\ \mathrm{cm}^{-1}$ ;
- $\mathrm{C=O}$ (carbonyle) : bande fine et forte vers $1700\text{–}1740\ \mathrm{cm}^{-1}$.
:::

:::formule[Équation d'état des gaz parfaits]{usage="Calculer la quantité de matière $n$ d'un gaz à partir de sa pression $P$, de son volume $V$ et de sa température $T$" units="$P$ en $\mathrm{Pa}$, $V$ en $\mathrm{m^3}$, $n$ en $\mathrm{mol}$, $T$ en $\mathrm{K}$, $R = 8{,}314\ \mathrm{J\cdot mol^{-1}\cdot K^{-1}}$" trap="Convertir systématiquement : $T(\mathrm{K}) = \theta(^\circ\mathrm{C}) + 273{,}15$ ; $1\ \mathrm{bar} = 10^5\ \mathrm{Pa}$ ; $1\ \mathrm{L} = 10^{-3}\ \mathrm{m^3}$ !"}
$$P \cdot V = n \cdot R \cdot T$$
:::

:::attention[Rappel sur les incertitudes et le facteur de dilution]
Lors d'un dosage par étalonnage, la mesure de la solution inconnue doit toujours tomber **à l'intérieur** de la gamme des étalons (pas d'extrapolation hors droite). Si la solution mère est trop concentrée, on la dilue d'un facteur $F$ connu, puis on multiplie le résultat lu par $F$.
:::
