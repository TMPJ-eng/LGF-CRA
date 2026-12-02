---
title: "Méthodes chimiques d'analyse : titrages directs"
subject: physique-chimie
chapterSlug: methodes-chimiques-analyse
chapterNumber: 3
subtitle: "Protocole de titrage direct, réaction support, équivalence, suivi pH-métrique, suivi conductimétrique, choix d'indicateur coloré et exploitation quantitative"
estimatedMinutes: 50
sourceScope: lgf
prerequisites:
  - "Tableau d'avancement, réactif limitant et stœchiométrie (Première)"
  - "Loi de Kohlrausch et conductivités molaires ioniques $\\lambda_i$ (Terminale Ch.2)"
keyNotions:
  - "Réaction support (rapide, totale, unique)"
  - "Montage et verrerie de précision"
  - "Équivalence et relation stœchiométrique"
  - "Suivi pH-métrique (tangentes / dérivée)"
  - "Suivi conductimétrique (rupture de pente)"
  - "Indicateur coloré et zone de virage"
sourceDocs:
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 3/T°Chap3 Méthodes chimiques d'analyse.pdf"
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 3/T°Chap3TP2 Titrage conductimétrique Sel régénérant.pdf"
---

## 1. Principe, montage et relation à l'équivalence

:::prerequis[Vu en Première]
Contrairement au dosage par étalonnage (méthode physique non destructive), un **titrage** est une **méthode chimique destructive** qui repose sur une réaction chimique entre l'espèce à doser (titrée) et une espèce de concentration connue (titrante).
- **Verrerie de précision** : la solution titrée (volume $V_A$) est prélevée à la **pipette jaugée** et placée dans un bécher sur agitateur magnétique ; la solution titrante (concentration $c_B$) est placée dans la **burette graduée** (rincée préalablement avec la solution titrante).
:::

:::definition[Réaction support et équivalence]
Une réaction chimique utilisable comme **réaction support de titrage** doit être impérativement :
1. **Rapide** (l'état final est atteint instantanément après chaque ajout) ;
2. **Totale** (quasiment quantitative) ;
3. **Unique** (aucune réaction parasite avec le solvant ou d'autres espèces).

L'**équivalence** (au volume versé $V_E$) est l'état pour lequel les réactifs titré et titrant ont été introduits dans les **proportions stœchiométriques** : il y a **changement de réactif limitant** :
- Avant $V_E$ : le réactif **titrant** (versé par la burette) est limitant.
- À $V = V_E$ : les deux réactifs sont totalement consommés.
- Après $V_E$ : le réactif **titré** (du bécher) est limitant, le titrant s'accumule en excès.
:::

:::formule[Relation à l'équivalence]{usage="Calculer la concentration inconnue $c_A$ (ou la quantité de matière $n_0(\mathrm{A})$) à partir du volume équivalent $V_E$" units="$c_A, c_B$ en $\mathrm{mol\cdot L^{-1}}$ ; $V_A, V_E$ dans la même unité (tous deux en $\mathrm{mL}$ ou tous deux en $\mathrm{L}$)" trap="Ne JAMAIS oublier les coefficients stœchiométriques $a$ et $b$ : on DIVISE par le coefficient ($n_A/a = n_{B,E}/b$), on ne multiplie pas !"}
Pour la réaction support $a\,\mathrm{A} + b\,\mathrm{B} \longrightarrow \text{produits}$ :
$$\dfrac{n_0(\mathrm{A})}{a} = \dfrac{n_E(\mathrm{B})}{b} \qquad \Longleftrightarrow \qquad \dfrac{c_A \cdot V_A}{a} = \dfrac{c_B \cdot V_E}{b}$$
*Exemple :* On titre $V_A = 20{,}0\ \mathrm{mL}$ d'un diacide $\mathrm{H_2A}$ par $\mathrm{HO^-}$ ($c_B = 0{,}10\ \mathrm{mol\cdot L^{-1}}$) : $\mathrm{H_2A} + 2\,\mathrm{HO^-} \to \mathrm{A^{2-}} + 2\,\mathrm{H_2O}$. Ici $a=1, b=2$, donc $c_A V_A = \dfrac{c_B V_E}{2}$.
:::

:::formule[Du titrage au pourcentage massique (pureté / degré)]{usage="Vérifier l'étiquette d'un produit commercial (vinaigre, détartrant, sel régénérant)" units="$m$ en $\mathrm{g}$, $M$ en $\mathrm{g\cdot mol^{-1}}$, $C_m$ en $\mathrm{g\cdot L^{-1}}$, $w$ en $\%$" trap="N'oublie jamais le facteur de dilution $F = V_{\text{fiole}}/V_{\text{pipette}}$ avant de calculer $c_0 = F \cdot c_{\text{dil}}$ !"}
$$m = n \cdot M \qquad ; \qquad C_m = c_0 \cdot M \qquad ; \qquad w(\%) = \dfrac{m_{\text{espèce}}}{m_{\text{échantillon}}} \times 100$$
:::

## 2. Suivi pH-métrique et titrage colorimétrique

:::methode[Repérer $V_E$ en pH-métrie et choisir un indicateur coloré]
1. **Méthode des tangentes parallèles** : tracer deux tangentes parallèles aux deux coudes de la courbe $\mathrm{pH} = f(V)$, tracer la droite parallèle équidistante : son intersection avec la courbe donne $E(V_E ; \mathrm{pH}_E)$.
2. **Méthode de la dérivée** : l'abscisse $V_E$ est exactement l'abscisse du **pic (extremum)** de la courbe dérivée $\dfrac{\mathrm{d}\,\mathrm{pH}}{\mathrm{d}V} = f(V)$.
3. **Indicateur coloré** : pour un titrage colorimétrique, on choisit un indicateur dont la **zone de virage encadre $\mathrm{pH}_E$** :
   - Hélianthine : $3{,}1\text{–}4{,}4$ (titrage d'une base faible par acide fort) ;
   - Bleu de bromothymol (BBT) : $6{,}0\text{–}7{,}6$ (acide fort + base forte, $\mathrm{pH}_E = 7$) ;
   - Phénolphtaléine : $8{,}2\text{–}10{,}0$ (acide faible par base forte, $\mathrm{pH}_E \approx 8{,}5$).
:::

## 3. Suivi conductimétrique

:::theoreme[Allure de $\sigma = f(V)$ et rupture de pente]
Lors d'un titrage conductimétrique, on ajoute un **grand volume d'eau distillée** ($150\text{–}200\ \mathrm{mL}$) dans le bécher pour deux raisons :
1. Immerger correctement la cellule conductimétrique.
2. Rendre la **dilution négligeable** durant l'ajout de titrant : ainsi $\sigma(V)$ est constituée de **deux portions de droite** dont l'intersection donne précisément $V_E$.

**Comment expliquer le sens des pentes au Bac :**
- **Avant $V_E$** : faire le bilan des ions consommés et formés, et comparer leurs conductivités molaires ioniques $\lambda_i$ (ex. $\lambda(\mathrm{H_3O^+}) = 35{,}0 \gg \lambda(\mathrm{Na^+}) = 5{,}0\ \mathrm{mS\cdot m^2\cdot mol^{-1}}$, donc remplacer $\mathrm{H_3O^+}$ par $\mathrm{Na^+}$ fait fortement **baisser** $\sigma$).
- **Après $V_E$** : les ions apportés par la burette ne réagissent plus et s'accumulent $\implies \sigma$ **augmente** toujours après $V_E$.
:::

:::attention[Effet de l'eau ajoutée dans le bécher]
Ajouter de l'eau distillée dans le bécher (avant ou pendant le titrage) ne modifie **ni** la quantité de matière $n_0(\mathrm{A})$ présente dans le bécher, **ni** le volume équivalent $V_E$ ! En revanche, cela abaisse légèrement la conductivité globale.
:::
