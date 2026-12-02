---
title: "Méthodes physiques d'analyse d'un système chimique"
subject: physique-chimie
chapterSlug: methodes-physiques-analyse
chapterNumber: 2
subtitle: "Spectrophotométrie UV-visible et loi de Beer-Lambert, conductimétrie et loi de Kohlrausch, dosage par étalonnage, spectroscopie infrarouge (IR) et équation d'état des gaz parfaits"
estimatedMinutes: 50
sourceScope: lgf
prerequisites:
  - "Concentration molaire, concentration en masse Cm = c × M et protocole de dilution (Première)"
  - "Spectre d'absorption et couleur complémentaire sur le cercle chromatique (Première)"
keyNotions:
  - "Spectre UV-visible et longueur d'onde maximale"
  - "Loi de Beer-Lambert (absorbance)"
  - "Conductivité et loi de Kohlrausch"
  - "Protocole du dosage par étalonnage"
  - "Spectroscopie infrarouge (IR) et groupes caractéristiques"
  - "Loi des gaz parfaits PV = nRT"
sourceDocs:
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 2/T°Chap2 Méthodes physiques d'analyse.pdf"
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 2/T°Chap2TP1 Dosage du sirop de menthe.pdf"
---

## 1. Spectrophotométrie UV-visible et loi de Beer-Lambert

:::prerequis[Vu en Première]
- Une solution est **colorée** si elle absorbe au moins une radiation du domaine visible ($400\text{–}800\ \mathrm{nm}$). Sa couleur perçue est la **couleur complémentaire** (opposée sur le cercle chromatique) de la radiation majoritairement absorbée.
- Exemple : le diiode absorbe dans le bleu ($\lambda_{\max} \approx 460\ \mathrm{nm}$) $\implies$ il apparaît **jaune-orangé** ; le sulfate de cuivre absorbe dans le rouge ($\approx 700\ \mathrm{nm}$) $\implies$ il apparaît **cyan/bleu**.
:::

:::formule[Loi de Beer-Lambert]{usage="Relier l'absorbance $A$ d'une solution diluée contenant une unique espèce colorée à sa concentration molaire $c$" units="$A$ sans unité ; $\varepsilon_\lambda$ en $\mathrm{L\cdot mol^{-1}\cdot cm^{-1}}$ ; $\ell$ en $\mathrm{cm}$ (souvent $1{,}0\ \mathrm{cm}$) ; $c$ en $\mathrm{mol\cdot L^{-1}}$" trap="Valable UNIQUEMENT pour des solutions suffisamment diluées ($A < 1{,}5$ à $2$) et en lumière monochromatique. Toujours régler le spectrophotomètre à $\lambda_{\max}$ et faire le « blanc » avec le solvant seul !"}
$$A(\lambda) = \varepsilon_\lambda \cdot \ell \cdot c = k \cdot c$$
*(S'il y a plusieurs espèces colorées absorbant à $\lambda$, les absorbances s'additionnent : $A = \sum_i \varepsilon_i \ell c_i$.)*
:::

## 2. Conductimétrie et loi de Kohlrausch

:::definition[Conductance $G$ et conductivité $\sigma$]
Une solution **ionique** conduit le courant électrique grâce au déplacement des cations et des anions. Un conductimètre mesure la **conductivité $\sigma$** (en $\mathrm{S\cdot m^{-1}}$ ou $\mathrm{mS\cdot m^{-1}}$), qui dépend de la nature des ions, de leurs concentrations et de la **température** (donc on travaille à température constante).
:::

:::formule[Loi de Kohlrausch]{usage="Calculer la conductivité $\sigma$ d'une solution ionique diluée à partir des concentrations des ions présents, ou retrouver une concentration par étalonnage" units="$\sigma$ en $\mathrm{S\cdot m^{-1}}$ (ou $\mathrm{mS\cdot m^{-1}}$) ; $\lambda_i$ en $\mathrm{S\cdot m^2\cdot mol^{-1}}$ (ou $\mathrm{mS\cdot m^2\cdot mol^{-1}}$) ; $[X_i]$ en $\mathrm{mol\cdot m^{-3}}$" trap="PIÈGE N°1 DU BAC : les concentrations $[X_i]$ doivent IMPÉRATIVEMENT être en $\mathrm{mol\cdot m^{-3}}$ : $1\ \mathrm{mol\cdot L^{-1}} = 10^3\ \mathrm{mol\cdot m^{-3}}$ ! Ne fonctionne pas pour les molécules neutres (sucre, diiode…)"}
$$\sigma = \sum_i \lambda_i \cdot [X_i]$$
*Exemple rédigé :* Solution de $\mathrm{NaCl}$ à $c = 2{,}0 \times 10^{-3}\ \mathrm{mol\cdot L^{-1}}$.
1. Conversion : $[\mathrm{Na^+}] = [\mathrm{Cl^-}] = 2{,}0 \times 10^{-3} \times 10^3 = 2{,}0\ \mathrm{mol\cdot m^{-3}}$.
2. Avec $\lambda(\mathrm{Na^+}) = 5{,}01$ et $\lambda(\mathrm{Cl^-}) = 7{,}63\ \mathrm{mS\cdot m^2\cdot mol^{-1}}$ : $\sigma = (5{,}01 + 7{,}63) \times 2{,}0 = 25{,}3\ \mathrm{mS\cdot m^{-1}}$.
:::

:::methode[Protocole complet d'un dosage par étalonnage (non destructif)]
1. **Gamme d'étalonnage** : préparer $4$ à $6$ solutions filles de concentrations connues $c_1, \dots, c_n$ par dilution d'une solution mère (pipette jaugée + fiole jaugée).
2. **Mesures** : mesurer $A$ (à $\lambda_{\max}$, après le blanc) ou $\sigma$ (à température constante) pour chaque étalon.
3. **Modélisation** : tracer $A = f(c)$ ou $\sigma = f(c)$ et vérifier que les points s'alignent sur une **droite passant par l'origine** ($y = k \cdot c$).
4. **Exploitation** : mesurer la solution inconnue (diluée d'un facteur $F$ si elle sort de la gamme), calculer $c_{\text{dil}} = y_{\text{inc}} / k$, puis remonter à $c_0 = F \cdot c_{\text{dil}}$ et $C_m = c_0 \cdot M$.
:::

## 3. Spectroscopie infrarouge (IR) et gaz parfaits

:::definition[Lecture d'un spectre infrarouge (IR)]
Le spectre IR trace la **transmittance $T$** (en $\%$) en fonction du **nombre d'onde $\tilde{\nu} = 1/\lambda$** (en $\mathrm{cm}^{-1}$, axe gradué de droite à gauche). Les **bandes d'absorption** pointent vers le bas et identifient les liaisons caractéristiques :

| Liaison / Groupe | Nombre d'onde ($\mathrm{cm}^{-1}$) | Aspect de la bande | Famille identifiée |
|---|---|---|---|
| $\mathrm{O{-}H}$ lié (alcool) | $3200\text{–}3400$ | **Large et forte** | Alcool |
| $\mathrm{O{-}H}$ (acide carb.) | $2500\text{–}3200$ | **Très large et forte** | Acide carboxylique |
| $\mathrm{C=O}$ (carbonyle) | $1700\text{–}1740$ | **Fine et très intense** | Aldéhyde, cétone, ester, acide carb. |
| $\mathrm{N{-}H}$ | $3300\text{–}3500$ | Moyenne (1 ou 2 pics) | Amine, amide |
| $\mathrm{C{-}H}$ | $2850\text{–}3000$ | Moyenne | Chaîne carbonée (présente partout) |
:::

:::formule[Équation d'état des gaz parfaits]{usage="Calculer la quantité de matière $n$ d'un gaz à partir de sa pression $P$, son volume $V$ et sa température absolue $T$" units="$P$ en $\mathrm{Pa}$ ; $V$ en $\mathrm{m^3}$ ; $n$ en $\mathrm{mol}$ ; $T$ en $\mathrm{K}$ ; $R = 8{,}314\ \mathrm{J\cdot mol^{-1}\cdot K^{-1}}$" trap="TOUJOURS convertir en SI avant le calcul : $1\ \mathrm{bar} = 10^5\ \mathrm{Pa}$, $1\ \mathrm{hPa} = 10^2\ \mathrm{Pa}$, $1\ \mathrm{L} = 10^{-3}\ \mathrm{m^3}$, et $T(\mathrm{K}) = \theta(^\circ\mathrm{C}) + 273{,}15$ !"}
$$P \cdot V = n \cdot R \cdot T \qquad \Longrightarrow \qquad V_m = \dfrac{V}{n} = \dfrac{R \cdot T}{P}$$
:::

:::attention[Encadrement dans la gamme et incertitudes]
La mesure de la solution inconnue doit toujours tomber **à l'intérieur** de la gamme des étalons (pas d'extrapolation). Si l'absorbance dépasse $1{,}5\text{–}2$, la loi de Beer-Lambert n'est plus linéaire : il faut diluer d'un facteur $F$ connu.
:::
