---
title: "Méthodes chimiques d'analyse : titrages directs"
subject: physique-chimie
chapterSlug: methodes-chimiques-analyse
chapterNumber: 3
subtitle: "Protocole de titrage direct, réaction support, équivalence, suivi pH-métrique, suivi conductimétrique, choix d'indicateur coloré et exploitation quantitative"
estimatedMinutes: 65
sourceScope: lgf
prerequisites:
  - "Tableau d'avancement, réactif limitant et stœchiométrie (Première)"
  - "Loi de Kohlrausch et conductivités molaires ioniques lambda_i (Terminale Ch.2)"
keyNotions:
  - "Titre massique, densité et concentration d'une solution commerciale"
  - "Réaction support (rapide, totale, unique)"
  - "Montage et verrerie de précision"
  - "Équivalence et relation stœchiométrique"
  - "Suivi pH-métrique (tangentes / dérivée) et indicateur coloré"
  - "Suivi conductimétrique (bilan ionique et rupture de pente)"
  - "Incertitudes composées et validation par z-score"
sourceDocs:
  - "LGF/document/Physique Chimie/drive-download-20261202T113619Z-1-001/T°Chap3 Méthodes chimiques d_analyse.pdf"
  - "LGF/document/Physique Chimie/drive-download-20261202T113619Z-1-001/T°Chap3TP1 Titrage pH-métrique (Vinaigre).pdf"
  - "LGF/document/Physique Chimie/drive-download-20261202T113619Z-1-001/T°Chap3TP2 Titrage conductimétrique Sel régénérant.pdf"
  - "LGF/document/Physique Chimie/drive-download-20261202T113619Z-1-001/T°Chap3 Type Bac 1.pdf"
  - "LGF/document/Physique Chimie/drive-download-20261202T113619Z-1-001/T°Chap3 Type Bac 2.pdf"
---

## 1. Solutions commerciales, principe du titrage et équivalence

:::formule[Titre massique $w$, densité $d$ et concentration d'une solution commerciale]{usage="Calculer la concentration molaire $c$ d'une solution commerciale à partir des indications de son étiquette (pourcentage massique et densité)" units="$w$ (ou $t$) et $d$ sans unité ; $\rho_{\text{eau}} = 1{,}00 \times 10^3\ \mathrm{g\cdot L^{-1}}$ ; $M$ en $\mathrm{g\cdot mol^{-1}}$ ; $c$ en $\mathrm{mol\cdot L^{-1}}$" trap="Ne JAMAIS confondre masse volumique $\rho = m_{\text{solution}}/V$ et concentration en masse $C_m = m_{\text{soluté}}/V$ ! Le titre massique $w$ est toujours compris entre $0$ et $1$ (pour $37\,\%$, $w = 0{,}37$)."}
$$w = \dfrac{m_{\text{soluté}}}{m_{\text{solution}}} \qquad ; \qquad d = \dfrac{\rho}{\rho_{\text{eau}}} \qquad \Longrightarrow \qquad c = \dfrac{w \cdot d \cdot \rho_{\text{eau}}}{M}$$

**Démonstration du cours :** $c = \dfrac{n}{V} = \dfrac{m_{\text{soluté}}}{M \cdot V} = \dfrac{w \cdot m_{\text{solution}}}{M \cdot V} = \dfrac{w \cdot \rho}{M} = \dfrac{w \cdot d \cdot \rho_{\text{eau}}}{M}$.

*Exemple du cours ($\mathrm{HCl}$ commercial)* : $d = 1{,}18$, $w = 37\,\% = 0{,}37$, $M(\mathrm{HCl}) = 36{,}5\ \mathrm{g\cdot mol^{-1}}$, $\rho_{\text{eau}} = 1{,}00 \times 10^3\ \mathrm{g\cdot L^{-1}}$.
1. $c_0 = \dfrac{0{,}37 \times 1{,}18 \times 1{,}00 \times 10^3}{36{,}5} \approx 12{,}0\ \mathrm{mol\cdot L^{-1}}$.
2. Pour préparer $V_{\text{dil}} = 500\ \mathrm{mL}$ à $c_{\text{dil}} = 0{,}10\ \mathrm{mol\cdot L^{-1}}$, on prélève $V_0 = \dfrac{0{,}10 \times 500}{12{,}0} \approx 4{,}2\ \mathrm{mL}$.
:::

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

:::methode[Repérer $V_E$ en pH-métrie, valeur de $\mathrm{pH}_E$ et choix d'un indicateur coloré]
1. **Méthode des tangentes parallèles** : choisir deux points dans les deux coudes de la courbe $\mathrm{pH} = f(V)$ de part et d'autre du saut, tracer deux tangentes parallèles entre elles, puis la droite parallèle équidistante : son intersection avec la courbe donne le point équivalent $E(V_E ; \mathrm{pH}_E)$.
2. **Méthode de la courbe dérivée** : sous tableur (Regressi), l'abscisse $V_E$ est exactement l'abscisse de l'**extremum (pic)** de $\dfrac{\mathrm{d}\,\mathrm{pH}}{\mathrm{d}V} = f(V)$. *(En pratique, il faut **resserrer les mesures** tous les $0{,}2\ \mathrm{mL}$ à l'approche du saut de pH !)*
3. **Valeur de $\mathrm{pH}_E$ selon la nature des espèces** *(la solution titrante est toujours forte pour que la réaction soit totale)* :
   - **Acide fort + base forte** (ex. $\mathrm{HCl}$ par $\mathrm{NaOH}$) : à l'équivalence il ne reste que de l'eau $\implies \mathbf{\mathrm{pH}_E = 7}$.
   - **Acide faible + base forte** (ex. acide éthanoïque ou vitamine C par $\mathrm{NaOH}$) : il reste la base conjuguée $\mathrm{A^-} \implies \mathbf{\mathrm{pH}_E > 7}$ (typiquement $8\text{–}9$).
   - **Base faible + acide fort** (ex. $\mathrm{NH_3}$ par $\mathrm{HCl}$) : il reste l'acide conjugué $\mathrm{AH} \implies \mathbf{\mathrm{pH}_E < 7}$ (typiquement $5\text{–}6$).
4. **Indicateur coloré** : on choisit un indicateur dont la **zone de virage encadre $\mathrm{pH}_E$** :
   - Hélianthine ($3{,}1\text{–}4{,}4$) / Rouge de méthyle ($4{,}2\text{–}6{,}2$) : base faible par acide fort ;
   - Bleu de bromothymol — BBT ($6{,}0\text{–}7{,}6$) : acide fort + base forte ($\mathrm{pH}_E = 7$) ;
   - Rouge de crésol ($7{,}2\text{–}8{,}8$) / Phénolphtaléine ($8{,}2\text{–}10{,}0$) : acide faible par base forte ($\mathrm{pH}_E \approx 8{,}1\text{–}8{,}5$).
:::

## 3. Suivi conductimétrique

:::theoreme[Allure de $\sigma = f(V)$, méthode du bilan ionique et rupture de pente]
Lors d'un titrage conductimétrique, on ajoute un **grand volume d'eau distillée** ($150\text{–}200\ \mathrm{mL}$) dans le bécher pour deux raisons :
1. Immerger correctement la cellule conductimétrique.
2. Rendre la **dilution négligeable** durant l'ajout de titrant : ainsi $\sigma(V)$ est constituée de **deux portions de droite** dont l'intersection donne précisément $V_E$.

*(Remarques pratiques du cours : il n'est **pas nécessaire d'étalonner** le conductimètre ni de resserrer les mesures près de $V_E$, car seule la rupture de pente entre les deux droites compte !)*

**Méthode en 3 étapes pour justifier les pentes au Bac :**
1. **Inventorier tous les ions** présents dans le bécher (réactifs, produits ET **ions spectateurs** des deux solutions).
2. **Dresser le tableau d'évolution** de leurs quantités de matière avant $V_E$ et après $V_E$ (diminue / augmente / constante / nulle).
3. **Comparer les conductivités molaires ioniques $\lambda_i$** (loi de Kohlrausch) :
   - **$\mathrm{H_3O^+} + \mathrm{HO^-} \to 2\,\mathrm{H_2O}$** : avant $V_E$, $\mathrm{H_3O^+}$ ($\lambda = 35{,}0$) est remplacé par $\mathrm{Na^+}$ ($\lambda = 5{,}0$) $\implies \sigma$ **diminue fortement** ; après $V_E$, $\mathrm{Na^+}$ et $\mathrm{HO^-}$ ($19{,}8$) s'accumulent $\implies \sigma$ **augmente**.
   - **$\mathrm{Ag^+} + \mathrm{Cl^-} \to \mathrm{AgCl}_{(s)}$** : avant $V_E$, $\mathrm{Cl^-}$ ($7{,}63$) est remplacé par $\mathrm{NO_3^-}$ ($7{,}14$) $\implies \sigma$ **diminue très légèrement** ; après $V_E$, $\mathrm{Ag^+}$ ($6{,}19$) et $\mathrm{NO_3^-}$ ($7{,}14$) s'accumulent $\implies \sigma$ **augmente nettement**.
   - **$\mathrm{CH_3COOH} + \mathrm{HO^-} \to \mathrm{CH_3COO^-} + \mathrm{H_2O}$** : avant $V_E$, formation de $\mathrm{CH_3COO^-}$ ($4{,}09$) + apport de $\mathrm{Na^+}$ ($5{,}0$) $\implies \sigma$ **augmente faiblement** ; après $V_E$, apport de $\mathrm{HO^-}$ ($19{,}8 \gg 4{,}09$) et $\mathrm{Na^+} \implies \sigma$ **augmente beaucoup plus fortement**.
:::

:::attention[Effet de l'eau ajoutée dans le bécher]
Ajouter de l'eau distillée dans le bécher (avant ou pendant le titrage) ne modifie **ni** la quantité de matière $n_0(\mathrm{A})$ présente dans le bécher, **ni** le volume équivalent $V_E$ ! En revanche, cela abaisse légèrement la conductivité globale.
:::

## 4. Exemples chiffrés résolus (exercices du cours)

:::methode[Application 1 — Stœchiométrie non $1:1$ : titrage de l'acide citrique (triacide $\mathrm{AH_3}$)]
Équation support : $\mathrm{AH_3}_{(aq)} + 3\,\mathrm{HO^-}_{(aq)} \to \mathrm{A^{3-}}_{(aq)} + 3\,\mathrm{H_2O}_{(\ell)}$.
On titre $V_1 = 10{,}0\ \mathrm{mL}$ d'acide citrique par de la soude à $c_2 = 2{,}5 \times 10^{-3}\ \mathrm{mol\cdot L^{-1}}$ ; on mesure $V_{2E} = 13{,}8\ \mathrm{mL}$.
1. Relation à l'équivalence ($a = 1, b = 3$) :

$$\dfrac{c_1 \cdot V_1}{1} = \dfrac{c_2 \cdot V_{2E}}{3} \qquad \Longrightarrow \qquad c_1 = \dfrac{c_2 \cdot V_{2E}}{3 \cdot V_1}$$

2. Application numérique : $c_1 = \dfrac{2{,}5 \times 10^{-3} \times 13{,}8}{3 \times 10{,}0} = 1{,}15 \times 10^{-3} \approx 1{,}2 \times 10^{-3}\ \mathrm{mol\cdot L^{-1}}$ ($2\ \text{CS}$).
:::

:::methode[Application 2 — Titrage d'oxydoréduction : ions ferreux $\mathrm{Fe^{2+}}$ par $\mathrm{MnO_4^-}$]
Couples : $\mathrm{Fe^{3+}}/\mathrm{Fe^{2+}}$ et $\mathrm{MnO_4^-}/\mathrm{Mn^{2+}}$. Équation support : $\mathrm{MnO_4^-} + 5\,\mathrm{Fe^{2+}} + 8\,\mathrm{H^+} \to \mathrm{Mn^{2+}} + 5\,\mathrm{Fe^{3+}} + 4\,\mathrm{H_2O}$.
On titre $V_{\text{Fe}} = 20{,}0\ \mathrm{mL}$ par $c_{\text{perm}} = 0{,}050\ \mathrm{mol\cdot L^{-1}}$, avec $V_{\text{perm},E} = 15{,}7\ \mathrm{mL}$.
- À l'équivalence : $\dfrac{n(\mathrm{Fe^{2+}})}{5} = \dfrac{n_E(\mathrm{MnO_4^-})}{1} \implies c_{\text{Fe}} = \dfrac{5 \cdot c_{\text{perm}} \cdot V_{\text{perm},E}}{V_{\text{Fe}}} = \dfrac{5 \times 0{,}050 \times 15{,}7}{20{,}0} = 0{,}196 \approx 0{,}20\ \mathrm{mol\cdot L^{-1}}$.
:::

## 5. TP & Protocoles expérimentaux du cours

### TP n°1 : Titrage pH-métrique d'un vinaigre commercial

:::methode[Objectif, protocole en 2 étapes et formule du degré d'acidité (TP1)]
**Objectif** : Déterminer le **degré d'acidité $d^\circ$** d'un vinaigre commercial (masse d'acide éthanoïque $\mathrm{CH_3COOH}$ contenue dans $100\ \mathrm{g}$ de vinaigre, généralement entre $5^\circ$ et $8^\circ$) et vérifier la conformité avec l'étiquette (la législation autorise un écart de $-0{,}2^\circ$ au maximum).

**1. Dilution préalable ($F = 10$) :**
- Le vinaigre commercial $S$ étant trop concentré ($\approx 1\ \mathrm{mol\cdot L^{-1}}$), on prépare $100{,}0\ \mathrm{mL}$ de solution diluée $S'$ : prélever $V_p = 10{,}0\ \mathrm{mL}$ de $S$ à la **pipette jaugée de $10{,}0\ \mathrm{mL}$**, introduire dans une **fiole jaugée de $100{,}0\ \mathrm{mL}$** et compléter à l'eau distillée jusqu'au trait de jauge.

**2. Protocole de titrage pH-métrique en deux temps :**
- **Titrage rapide (repérage)** : dans un bécher contenant $V_A = 10{,}0\ \mathrm{mL}$ de $S'$ (pipette jaugée) + un peu d'eau distillée pour immerger la sonde du pH-mètre étalonné, verser la soude ($c_B = 0{,}10\ \mathrm{mol\cdot L^{-1}}$, burette de $25\ \mathrm{mL}$) **$2\ \mathrm{mL}$ par $2\ \mathrm{mL}$** jusqu'à $20\ \mathrm{mL}$ pour localiser grossièrement le saut de pH.
- **Titrage précis** : recommencer avec un nouveau prélèvement de $10{,}0\ \mathrm{mL}$ de $S'$, en relevant le pH tous les **$1\ \mathrm{mL}$** loin de $V_E$, puis tous les **$0{,}2\ \mathrm{mL}$** dans la zone du saut de pH. Tracer $\mathrm{pH} = f(V)$ et sa dérivée sous Regressi pour lire $V_E$.

**3. Exploitation (formule du degré d'acidité $d^\circ$) :**
- Réaction support : $\mathrm{CH_3COOH}_{(aq)} + \mathrm{HO^-}_{(aq)} \to \mathrm{CH_3COO^-}_{(aq)} + \mathrm{H_2O}_{(\ell)}$.
- À l'équivalence : $c'_A = \dfrac{c_B \cdot V_E}{V_A}$, donc dans le vinaigre commercial ($F = 10$) : $c_A = 10 \cdot \dfrac{c_B \cdot V_E}{V_A}$ et $C_m = c_A \cdot M$.
- Dans $100\ \mathrm{g}$ de vinaigre (de masse volumique $\rho = 1{,}00 \times 10^3\ \mathrm{g\cdot L^{-1}}$), la masse d'acide vaut $d^\circ = \dfrac{C_m}{\rho} \times 100$ :

$$d^\circ = \dfrac{1000 \cdot c_B \cdot V_E \cdot M}{V_A \cdot \rho} \qquad (\text{avec } \rho \text{ en } \mathrm{g\cdot L^{-1}} \text{ et } M = 60{,}0\ \mathrm{g\cdot mol^{-1}})$$

**4. Incertitude composée et z-score :**

$$\dfrac{U(d^\circ)}{d^\circ} = \sqrt{\left(\dfrac{U(V_p)}{V_p}\right)^2 + \left(\dfrac{U(c_B)}{c_B}\right)^2 + \left(\dfrac{U(V_f)}{V_f}\right)^2 + \left(\dfrac{U(V_A)}{V_A}\right)^2 + \left(\dfrac{U(V_E)}{V_E}\right)^2}$$

On présente $d^\circ = d^\circ_{\text{mes}} \pm U(d^\circ)$ puis on calcule $z = \dfrac{|d^\circ_{\text{mes}} - d^\circ_{\text{étiquette}}|}{U(d^\circ)}$ (compatible si $z < 2$).
:::

### TP n°2 : Titrage conductimétrique d'un sel régénérant ($\mathrm{NaCl}$ à $99{,}8\,\%$)

:::methode[Objectif, protocole et validation de l'étiquette (TP2)]
**Objectif** : Vérifier le pourcentage massique indiqué « $99{,}8\,\%$ de chlorure de sodium $\mathrm{NaCl}$ » à partir d'une solution $S$ préparée en dissolvant $1{,}00\ \mathrm{g}$ de sel régénérant dans $1{,}00\ \mathrm{L}$ d'eau.

**1. Faut-il diluer $S$ avant le titrage ?**
- Concentration attendue de $S$ : $c_{\text{th}} \approx \dfrac{0{,}998}{58{,}5} \approx 1{,}71 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}}$, du même ordre de grandeur que la solution titrante de nitrate d'argent ($c_B = 2{,}00 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}}$) $\implies$ **pas besoin de diluer** $S$ au préalable ! Avec $V_A = 10{,}0\ \mathrm{mL}$, on attend $V_E \approx 8{,}5\ \mathrm{mL}$ (bien adapté à une burette de $25\ \mathrm{mL}$).

**2. Montage et protocole :**
- Pipeter $V_A = 10{,}0\ \mathrm{mL}$ de $S$ (pipette jaugée) dans un bécher de $250\ \mathrm{mL}$, ajouter environ **$150\text{–}200\ \mathrm{mL}$ d'eau distillée** (pour immerger la sonde et négliger la dilution), placer sur agitateur magnétique (vitesse modérée, sans que le barreau ne touche la sonde).
- Verser la solution de nitrate d'argent ($\mathrm{Ag^+} + \mathrm{NO_3^-}$) mL par mL jusqu'à $20\ \mathrm{mL}$, relever $\sigma$, puis modéliser les deux segments de droite sous Regressi pour lire $V_E$.

**3. Exploitation et incertitude composée :**
- Réaction support : $\mathrm{Ag^+}_{(aq)} + \mathrm{Cl^-}_{(aq)} \to \mathrm{AgCl}_{(s)}$ (précipité blanc).
- $c_A = \dfrac{c_B \cdot V_E}{V_A}$ puis concentration en masse $t_A = c_A \cdot M(\mathrm{NaCl})$ (en $\mathrm{g\cdot L^{-1}}$).
- Incertitude-type sur $t_A$ (avec $U(c_B) = 0{,}04 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}}$, $U(V_A) = 0{,}020\ \mathrm{mL}$, $U(V_E) = 0{,}5\ \mathrm{mL}$) :

$$U(t_A) = t_A \cdot \sqrt{\left(\dfrac{U(c_B)}{c_B}\right)^2 + \left(\dfrac{U(V_E)}{V_E}\right)^2 + \left(\dfrac{U(V_A)}{V_A}\right)^2}$$

- Si la valeur théorique $0{,}998\ \mathrm{g\cdot L^{-1}}$ appartient à l'intervalle $[t_A - U(t_A) ; t_A + U(t_A)]$ (ou $z < 2$), l'étiquette est **conforme**.
:::

:::attention[Pièges classiques d'ECE et du Bac (TP1 & TP2)]
- **Toujours rincer la burette** avec un peu de solution titrante (et non seulement à l'eau distillée) avant de la remplir, et **ajuster le zéro** en éliminant la bulle d'air sous le robinet.
- **Ne pas oublier la température / caractère athermique** : les conductivités molaires ioniques $\lambda_i$ dépendent de la température ; une réaction de titrage conductimétrique doit être quasi athermique pour que la température reste constante.
- **Dans un titrage par précipitation ($\mathrm{Ag^+} + \mathrm{Cl^-}$)**, le précipité solide $\mathrm{AgCl}_{(s)}$ est électriquement neutre et ne participe **pas** à la conductivité !
:::

## À connaître PAR CŒUR vs Donné au contrôle / au Bac

:::theoreme[À connaître PAR CŒUR (exigible sans document)]
- **Concentration d'une solution commerciale** : titre massique $w = \dfrac{m_{\text{soluté}}}{m_{\text{solution}}}$, densité $d = \dfrac{\rho}{\rho_{\text{eau}}}$ ($\rho_{\text{eau}} = 1{,}00 \times 10^3\ \mathrm{g\cdot L^{-1}}$) et **démonstration exigible** de $c = \dfrac{w \cdot d \cdot \rho_{\text{eau}}}{M}$ ; distinction entre $\rho$ et $C_m = c \cdot M$.
- **Principe du titrage direct et montage** : méthode chimique **destructive** ; les **3 qualités d'une réaction support** (**rapide, totale, unique**) ; schéma légendé du montage (burette graduée pour le titrant, bécher contenant $V_A$ prélevé à la **pipette jaugée**, agitateur magnétique + barreau aimanté, sonde pH-métrique ou conductimétrique).
- **Équivalence et relation stœchiométrique** : à l'équivalence ($V = V_E$), les réactifs ont été introduits dans les proportions stœchiométriques (changement de réactif limitant) ; pour $a\,\mathrm{A} + b\,\mathrm{B} \to \text{produits}$, **$\dfrac{n_0(\mathrm{A})}{a} = \dfrac{n_E(\mathrm{B})}{b} \iff \dfrac{c_A \cdot V_A}{a} = \dfrac{c_B \cdot V_E}{b}$** ; ajouter de l'eau distillée dans le bécher ne modifie **pas** $V_E$.
- **Suivi pH-métrique et indicateur coloré** : détermination de $V_E$ par la **méthode des tangentes parallèles** ou par l'extremum de la **courbe dérivée** $\dfrac{\mathrm{d}\,\mathrm{pH}}{\mathrm{d}V}$ ; choix d'un indicateur coloré dont la **zone de virage encadre $\mathrm{pH}_E$** ; valeur attendue de $\mathrm{pH}_E$ ($= 7$ acide fort/base forte, $> 7$ acide faible/base forte, $< 7$ base faible/acide fort).
- **Suivi conductimétrique** : ajout d'un **grand volume d'eau distillée** ($150\text{–}200\ \mathrm{mL}$) pour immerger la sonde et **négliger la dilution** (courbe $\sigma(V)$ en deux portions de droite sécantes en $V_E$) ; méthode du **bilan ionique** (tous les ions y compris spectateurs, évolution avant/après $V_E$, comparaison des $\lambda_i$ via Kohlrausch).
- **Exploitation quantitative et validation** : prise en compte du facteur de dilution ($c_0 = F \cdot c_{\text{dil}}$), pourcentage massique $w(\%) = \dfrac{m_{\text{espèce}}}{m_{\text{échantillon}}} \times 100$, degré d'acidité d'un vinaigre, z-score $z = \dfrac{|x_{\text{mes}} - x_{\text{réf}}|}{U(x)}$ (compatible si $z < 2$).
:::

:::prerequis[Donné dans l'énoncé au contrôle / au Bac (à savoir exploiter)]
- **Données chimiques et commerciales** : masses molaires $M$, densité $d$ et titre massique $w$ de la solution commerciale, $\rho_{\text{eau}}$ (généralement rappelée), couples acide/base ou oxydant/réducteur et valeurs de $\mathrm{pK_A}$.
- **Conductivités molaires ioniques $\lambda_i$** : toujours fournies en tableau (en $\mathrm{mS\cdot m^2\cdot mol^{-1}}$) pour justifier les pentes de $\sigma = f(V)$ avant et après $V_E$.
- **Zones de virage des indicateurs colorés** : tableau des indicateurs (BBT, phénolphtaléine, hélianthine, rouge de crésol...) avec leurs zones de virage et teintes toujours fourni dans le sujet.
- **Incertitudes-types composées** : valeurs des incertitudes de la verrerie ($U(V_A)$, $U(V_E)$, $U(c_B)$...) et **formule de propagation d'incertitude composée** toujours données dans l'énoncé (à savoir appliquer et interpréter).
:::
