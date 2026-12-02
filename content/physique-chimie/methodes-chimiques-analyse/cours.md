---
title: "Méthodes chimiques d'analyse : titrages directs"
subject: physique-chimie
chapterSlug: methodes-chimiques-analyse
chapterNumber: 3
subtitle: "Réaction support de titrage, équivalence, suivi pH-métrique, suivi conductimétrique et indicateurs colorés"
estimatedMinutes: 45
sourceScope: lgf
prerequisites:
  - "Tableau d'avancement et réactif limitant (Première)"
  - "Loi de Kohlrausch et conductivités molaires ioniques (Terminale Ch.2)"
keyNotions:
  - "Réaction support (rapide, totale, unique)"
  - "Relation à l'équivalence"
  - "Titrage pH-métrique (méthode des tangentes / dérivée)"
  - "Titrage conductimétrique (rupture de pente)"
  - "Choix d'un indicateur coloré"
sourceDocs:
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 3/T°Chap3 Méthodes chimiques d'analyse.pdf"
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 3/T°Chap3TP2 Titrage conductimétrique Sel régénérant.pdf"
---

## Principe d'un titrage direct et relation à l'équivalence

:::prerequis[Vu en Première]
Lors d'un titrage, la **solution titrante** (concentration connue $c_B$) est placée dans la **burette graduée**, tandis qu'un volume précis $V_A$ de **solution titrée** (concentration inconnue $c_A$) est prélevé à la **pipette jaugée** et placé dans le bécher sous agitation magnétique.
:::

:::definition[Réaction support et équivalence]
Une réaction chimique utilisable pour un titrage direct doit être **rapide**, **totale** et **unique**.
L'**équivalence** (atteinte au volume versé $V_E$) est l'état où les réactifs titré et titrant ont été introduits dans les **proportions stœchiométriques** : il y a changement de réactif limitant (les deux réactifs sont totalement consommés à l'équivalence).
:::

:::formule[Relation à l'équivalence]{usage="Calculer la concentration inconnue $c_A$ (ou la quantité de matière $n_A$) de l'espèce titrée à partir du volume équivalent $V_E$" units="$c_A, c_B$ en $\mathrm{mol\cdot L^{-1}}$ ; $V_A, V_E$ dans la même unité ($\mathrm{mL}$ ou $\mathrm{L}$)" trap="Ne jamais oublier les coefficients stœchiométriques $a$ et $b$ ! Si $aA + bB \to \text{produits}$, c'est $\frac{n_A}{a} = \frac{n_{B,E}}{b}$ (on DIVISE par le coefficient, on ne multiplie pas !)"}
Pour une réaction support $a\,\mathrm{A} + b\,\mathrm{B} \longrightarrow \text{produits}$ :
$$\dfrac{n_0(\mathrm{A})}{a} = \dfrac{n_E(\mathrm{B})}{b} \qquad \Longleftrightarrow \qquad \dfrac{c_A \cdot V_A}{a} = \dfrac{c_B \cdot V_E}{b}$$
:::

:::formule[De la concentration au pourcentage massique (pureté / degré)]{usage="Remonter de la concentration molaire $c_0$ d'un produit commercial à sa masse pure $m$ et son pourcentage massique $w$" units="$m$ en $\mathrm{g}$, $n$ en $\mathrm{mol}$, $M$ en $\mathrm{g\cdot mol^{-1}}$, $C_m$ en $\mathrm{g\cdot L^{-1}}$, $w$ en $\%$" trap="Penser au facteur de dilution $F = V_{\text{fiole}}/V_{\text{pipette}}$ avant de calculer $c_0 = F \cdot c_{\text{dil}}$ !"}
$$m = n \cdot M \qquad ; \qquad C_m = c_0 \cdot M \qquad ; \qquad w(\%) = \dfrac{m_{\text{espèce}}}{m_{\text{échantillon}}} \times 100$$
:::

## Suivi pH-métrique et indicateur coloré

:::methode[Repérer l'équivalence d'un titrage pH-métrique]
- **Méthode des tangentes parallèles** : tracer deux tangentes parallèles aux deux coudes de la courbe $\mathrm{pH} = f(V)$, puis la droite équidistante parallèle ; son intersection avec la courbe donne le point équivalent $E(V_E ; \mathrm{pH}_E)$.
- **Méthode de la dérivée** : l'abscisse $V_E$ correspond à l'extremum (pic) de la courbe dérivée $\dfrac{\mathrm{d}\,\mathrm{pH}}{\mathrm{d}V} = f(V)$.
- **Indicateur coloré** : pour un titrage colorimétrique, l'indicateur est bien choisi si sa **zone de virage contient $\mathrm{pH}_E$**.
:::

## Suivi conductimétrique

:::theoreme[Rupture de pente en conductimétrie]
Lors d'un titrage conductimétrique, on ajoute un grand volume d'eau distillée dans le bécher afin que la **dilution** due à l'ajout de solution titrante soit négligeable (ainsi $\sigma(V)$ est formée de **deux portions de droite**).
- L'équivalence correspond à l'**intersection des deux droites** (rupture de pente).
- La pente change car les ions consommés avant $V_E$ sont remplacés par d'autres ions de conductivité molaire ionique $\lambda_i$ différente, puis après $V_E$ les ions titrants s'accumulent en excès.
:::

:::attention[L'eau ajoutée dans le bécher modifie-t-elle $V_E$ ?]
**NON !** Ajouter de l'eau distillée dans le bécher pour immerger la sonde pH-métrique ou conductimétrique ne modifie **pas** la quantité de matière $n_0(\mathrm{A})$ présente dans le bécher, donc le volume équivalent $V_E$ reste strictement inchangé !
:::
