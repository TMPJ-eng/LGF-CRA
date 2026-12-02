---
title: "Transformations acide-base et mesure de pH"
subject: physique-chimie
chapterSlug: acides-bases
chapterNumber: 1
subtitle: "Couples acide/base de Brønsted, ampholytes, réaction acide-base, pH, taux d'avancement, acides forts et faibles, produit ionique Ke, constante Ka/pKa et diagramme de prédominance"
estimatedMinutes: 65
sourceScope: lgf
prerequisites:
  - "Quantité de matière n = m/M = cV, concentration molaire, chiffres significatifs et dilution c0 V0 = c1 V1 (Première / Chap. 0)"
  - "Schémas de Lewis, doublets non liants et polarité des liaisons (Première)"
keyNotions:
  - "Acide et base selon Brønsted"
  - "Couples usuels et espèces amphotères"
  - "Relation pH et concentration en H3O+"
  - "Acide fort vs acide faible (taux d'avancement)"
  - "Produit ionique de l'eau Ke"
  - "Constante d'acidité Ka, pKa et diagramme de prédominance"
  - "Protocole de dilution en cascade, étalonnage du pH-mètre et z-score"
sourceDocs:
  - "LGF/document/Physique Chimie/drive-download-20261202T113619Z-1-001/T°Chap0 Révisions CS et Quantités de matière.pdf"
  - "LGF/document/Physique Chimie/drive-download-20261202T113619Z-1-001/T°Chap0 Révisions Concentration et dilution.pdf"
  - "LGF/document/Physique Chimie/drive-download-20261202T113619Z-1-001/T°Chap1 Les transformations acide-base.pdf"
  - "LGF/document/Physique Chimie/drive-download-20261202T113619Z-1-001/T°Chap1TP1 Mesure de pH.pdf"
  - "LGF/document/Physique Chimie/drive-download-20261202T113619Z-1-001/Term°Chap1 Exos Echauffement.pdf"
  - "LGF/document/Physique Chimie/drive-download-20261202T113619Z-1-001/Term°Chap1 Exos Applications.pdf"
---

## 1. Acides, bases, couples conjugués et ampholytes

:::prerequis[Rappels indispensables (Chapitre 0 & Première)]
- **Chiffres significatifs (CS)** : on compte tous les chiffres à partir du premier chiffre non nul en partant de la gauche (les zéros à gauche et les puissances de $10$ ne comptent pas : $0{,}040$ a $2\ \text{CS}$, $6{,}02 \times 10^{23}$ a $3\ \text{CS}$).
  - *Multiplication / division* : le résultat garde autant de CS que la donnée la moins précise.
  - *Addition / soustraction* : le résultat garde autant de décimales que la donnée la moins précise.
  - **Règle d'or** : ne jamais arrondir les étapes intermédiaires ; n'arrondir que le résultat final. La concentration standard $c^\circ = 1\ \mathrm{mol\cdot L^{-1}}$ est exacte et ne compte pas dans les CS.
- **Quantité de matière** : $n = \dfrac{m}{M}$ (tous états), $n = \dfrac{\rho \cdot V}{M}$ (liquide pur, $\rho$ en $\mathrm{g\cdot mL^{-1}}$ et $V$ en $\mathrm{mL}$), $n = \dfrac{V}{V_m}$ (gaz) et $n = c \cdot V$ (solution aqueuse).
- **Dilution** : la quantité de matière de soluté se conserve : $c_0 V_0 = c_1 V_1$. Le **facteur de dilution** (sans unité, toujours $> 1$) vaut :

$$F = \dfrac{c_0}{c_1} = \dfrac{C_{m0}}{C_{m1}} = \dfrac{V_1}{V_0} = \dfrac{\text{le plus grand}}{\text{le plus petit}}$$

- **Polarisation des liaisons** : une liaison covalente $\mathrm{A{-}B}$ est **polarisée** si la différence d'électronégativité entre $\mathrm{A}$ et $\mathrm{B}$ est supérieure à $0{,}4$ (ex. $\mathrm{O^{\delta-}{-}H^{\delta+}}$, $\mathrm{N^{\delta-}{-}H^{\delta+}}$, $\mathrm{C^{\delta+}{=}O^{\delta-}}$). En revanche, la liaison $\mathrm{C{-}H}$ n'est pas polarisée : $\mathrm{CH_4}$ n'est pas un acide.
:::

:::definition[Acide, base et couple conjugué (Brønsted)]
- Un **acide** $\mathrm{AH}$ est une espèce chimique (molécule ou ion) capable de **céder au moins un proton $\mathrm{H^+}$** : $\mathrm{AH} = \mathrm{A^-} + \mathrm{H^+}$.
- Une **base** $\mathrm{A^-}$ est une espèce chimique capable de **capter au moins un proton $\mathrm{H^+}$** : $\mathrm{A^-} + \mathrm{H^+} = \mathrm{AH}$.
- Deux espèces qui se transforment l'une en l'autre par échange d'un proton forment un **couple acide/base**, toujours noté **$\text{Acide}/\text{Base}$**.
:::

### Couples acide/base incontournables au Bac

| Famille | Couple $\text{Acide}/\text{Base}$ | Demi-équation protonique | Remarque structurale (Lewis) |
|---|---|---|---|
| **Eau (base)** | $\mathrm{H_3O^+}/\mathrm{H_2O}$ | $\mathrm{H_3O^+} = \mathrm{H_2O} + \mathrm{H^+}$ | L'oxygène de $\mathrm{H_2O}$ possède 2 doublets non liants |
| **Eau (acide)** | $\mathrm{H_2O}/\mathrm{HO^-}$ | $\mathrm{H_2O} = \mathrm{HO^-} + \mathrm{H^+}$ | $\mathrm{H_2O}$ est **amphotère** (ampholyte) |
| **Acides carboxyliques** | $\mathrm{R{-}COOH}/\mathrm{R{-}COO^-}$ | $\mathrm{R{-}COOH} = \mathrm{R{-}COO^-} + \mathrm{H^+}$ | Liaison $\mathrm{O{-}H}$ fortement polarisée |
| **Amines / Ammoniac** | $\mathrm{R{-}NH_3^+}/\mathrm{R{-}NH_2}$ et $\mathrm{NH_4^+}/\mathrm{NH_3}$ | $\mathrm{NH_4^+} = \mathrm{NH_3} + \mathrm{H^+}$ | Doublet non liant sur l'atome d'azote $\mathrm{N}$ |
| **Acide carbonique** | $\mathrm{CO_2,H_2O}/\mathrm{HCO_3^-}$ et $\mathrm{HCO_3^-}/\mathrm{CO_3^{2-}}$ | $\mathrm{HCO_3^-} = \mathrm{CO_3^{2-}} + \mathrm{H^+}$ | $\mathrm{HCO_3^-}$ est un ampholyte classique au Bac |

:::methode[Écrire une équation de réaction acide-base et identifier les couples]
**1. Écrire l'équation à partir des réactifs :**
1. Identifier les deux couples mis en jeu et repérer dans chacun le réactif présent (l'acide $\mathrm{A_1H}$ du couple 1, la base $\mathrm{A_2^-}$ du couple 2).
2. Écrire les deux demi-équations protoniques dans le sens de la réaction :
   - $\mathrm{A_1H} \rightleftharpoons \mathrm{A_1^-} + \mathrm{H^+}$
   - $\mathrm{A_2^-} + \mathrm{H^+} \rightleftharpoons \mathrm{A_2H}$
3. Additionner membre à membre : l'ion hydrogène $\mathrm{H^+}$ (qui n'existe pas à l'état libre en solution) **n'apparaît jamais** dans l'équation bilan :

$$\mathrm{A_1H} + \mathrm{A_2^-} \rightleftharpoons \mathrm{A_1^-} + \mathrm{A_2H}$$

*(Convention du cours : simple flèche $\to$ si la réaction est totale, double flèche $\rightleftharpoons$ si elle est non totale ou si rien n'est précisé.)*

**2. Identifier les couples à partir d'une équation donnée :**
- Le réactif qui **cède** $\mathrm{H^+}$ est l'acide du 1er couple ; celui qui **capte** $\mathrm{H^+}$ est la base du 2e couple.
- *Exemple du cours (détartrage)* : $\mathrm{H_3O^+}_{(aq)} + \mathrm{CO_3^{2-}}_{(aq)} \to \mathrm{H_2O}_{(\ell)} + \mathrm{HCO_3^-}_{(aq)} \implies$ couples $\mathrm{H_3O^+}/\mathrm{H_2O}$ et $\mathrm{HCO_3^-}/\mathrm{CO_3^{2-}}$.

**3. Justification structurale (Lewis) et nomenclature :**
- **Acides carboxyliques** ($\mathrm{R{-}CO_2H}/\mathrm{R{-}CO_2^-}$) : l'atome d'oxygène étant plus électronégatif que l'hydrogène, la liaison $\mathrm{O{-}H}$ est fortement polarisée et fragilisée ; $\mathrm{H^+}$ se détache facilement et l'ancienne liaison devient un doublet non liant sur $\mathrm{O}$. Pour nommer la base conjuguée, on supprime « acide » et on remplace « -oïque » par « -oate » (*acide méthanoïque $\to$ ion méthanoate ; acide benzoïque $\to$ ion benzoate*).
- **Amines** ($\mathrm{R{-}NH_3^+}/\mathrm{R{-}NH_2}$) : grâce au **doublet non liant** porté par l'atome d'azote $\mathrm{N}$, l'amine capte $\mathrm{H^+}$ pour former une nouvelle liaison covalente $\mathrm{N{-}H}$ (ion ammonium, ex. *méthanamine $\mathrm{CH_3{-}NH_2}$ / ion méthanammonium $\mathrm{CH_3{-}NH_3^+}$*).
:::

## 2. Définition du pH, acides forts et acides faibles

:::formule[Définition du pH et calcul inverse de $[\mathrm{H_3O^+}]$]{usage="Calculer le pH d'une solution aqueuse diluée connaissant $[\mathrm{H_3O^+}]$ ou déterminer $[\mathrm{H_3O^+}]$ à partir d'une mesure au pH-mètre" units="$[\mathrm{H_3O^+}]$ en $\mathrm{mol\cdot L^{-1}}$ ; $c^\circ = 1{,}0\ \mathrm{mol\cdot L^{-1}}$ ; $\mathrm{pH}$ sans unité" trap="Toujours utiliser $\log$ (logarithme décimal en base 10) et JAMAIS $\ln$ ! Valable pour des solutions diluées ($[\mathrm{H_3O^+}] \le 5 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}}$)"}
$$\mathrm{pH} = -\log\!\left(\dfrac{[\mathrm{H_3O^+}]}{c^\circ}\right) \qquad \Longleftrightarrow \qquad [\mathrm{H_3O^+}] = c^\circ \times 10^{-\mathrm{pH}}$$
:::

:::definition[Acide fort vs acide faible (taux d'avancement final $\tau$)]
Pour un acide $\mathrm{AH}$ de concentration apportée $c$ réagissant avec l'eau ($\mathrm{AH} + \mathrm{H_2O} \rightleftharpoons \mathrm{A^-} + \mathrm{H_3O^+}$), le **taux d'avancement final** vaut :
$$\tau = \dfrac{x_f}{x_{\max}} = \dfrac{[\mathrm{H_3O^+}]_f}{c}$$
- **Acide fort** (ex. $\mathrm{HCl}, \mathrm{HNO_3}$) : réaction **totale** ($\tau = 1$), donc $[\mathrm{H_3O^+}]_f = c$ et $\mathbf{\mathrm{pH} = -\log(c/c^\circ)}$.
- **Acide faible** (ex. $\mathrm{CH_3COOH}$) : réaction **non totale** ($\tau < 1$), donc $[\mathrm{H_3O^+}]_f < c$ et $\mathbf{\mathrm{pH} > -\log(c/c^\circ)}$.

*Exemple rédigé :* Une solution d'acide éthanoïque à $c = 1{,}0 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}}$ a un $\mathrm{pH} = 3{,}40$.
- Si l'acide était fort, on aurait $\mathrm{pH} = -\log(10^{-2}) = 2{,}00$.
- Ici $[\mathrm{H_3O^+}]_f = 10^{-3{,}40} \approx 4{,}0 \times 10^{-4}\ \mathrm{mol\cdot L^{-1}}$, d'où $\tau = \dfrac{4{,}0 \times 10^{-4}}{1{,}0 \times 10^{-2}} = 0{,}040 = 4{,}0\,\% < 1$ : c'est un **acide faible**.
:::

:::attention[Effet d'une dilution par $10$ et précision du pH-mètre]
- Diluer $10$ fois une solution d'acide fort divise $[\mathrm{H_3O^+}]$ par $10$ et fait **augmenter le pH de $+1$ unité**.
- Avant toute mesure, le pH-mètre doit être **étalonné** avec deux solutions tampons (ex. $\mathrm{pH} = 7$ et $\mathrm{pH} = 4$) en rinçant la sonde à l'eau distillée entre chaque immersion.
:::

## 3. Produit ionique $K_e$, constante d'acidité $K_A$ et prédominance

:::formule[Produit ionique de l'eau $K_e$, constante $K_A$ et relation d'Henderson]{usage="Relier $[\mathrm{H_3O^+}]$ et $[\mathrm{HO^-}]$ (autoprotolyse de l'eau), calculer $K_A$/$\mathrm{pK_A}$ et déterminer l'espèce prédominante selon le pH" units="$K_e, K_A, \mathrm{pK_A}$ sans unité ; concentrations en $\mathrm{mol\cdot L^{-1}}$" trap="À $25\,^\circ\mathrm{C}$, $K_e = 1{,}0 \times 10^{-14}$ ($\mathrm{pK_e} = 14{,}0$). Plus le $\mathrm{pK_A}$ est PETIT, plus l'acide $\mathrm{AH}$ est FORT (et sa base conjuguée $\mathrm{A^-}$ est faible) !"}
$$2\,\mathrm{H_2O}_{(l)} \rightleftharpoons \mathrm{H_3O^+}_{(aq)} + \mathrm{HO^-}_{(aq)} \qquad ; \qquad K_e = \dfrac{[\mathrm{H_3O^+}]\cdot[\mathrm{HO^-}]}{(c^\circ)^2} = 1{,}0 \times 10^{-14} \ (\text{à } 25\,^\circ\mathrm{C})$$
$$K_A = \dfrac{[\mathrm{A^-}]_{\text{éq}}\cdot[\mathrm{H_3O^+}]_{\text{éq}}}{[\mathrm{AH}]_{\text{éq}}\cdot c^\circ} = 10^{-\mathrm{pK_A}} \qquad \Longleftrightarrow \qquad \mathrm{pH} = \mathrm{pK_A} + \log\!\left(\dfrac{[\mathrm{A^-}]_{\text{éq}}}{[\mathrm{AH}]_{\text{éq}}}\right)$$
:::

:::methode[Exploiter un diagramme de prédominance et une solution tampon]
D'après $\mathrm{pH} = \mathrm{pK_A} + \log\dfrac{[\mathrm{A^-}]}{[\mathrm{AH}]}$ :
- Si **$\mathrm{pH} < \mathrm{pK_A}$** : $\log\frac{[\mathrm{A^-}]}{[\mathrm{AH}]} < 0 \implies [\mathrm{AH}] > [\mathrm{A^-}]$ (**l'acide $\mathrm{AH}$ prédomine**).
- Si **$\mathrm{pH} > \mathrm{pK_A}$** : $[\mathrm{A^-}] > [\mathrm{AH}]$ (**la base $\mathrm{A^-}$ prédomine**).
- Si **$\mathrm{pH} = \mathrm{pK_A}$** : $[\mathrm{AH}] = [\mathrm{A^-}]$ (à $\mathrm{pK_A} \pm 1$, on obtient une **solution tampon** dont le pH varie peu par ajout modéré d'acide, de base ou d'eau).
:::

## 4. Exemples chiffrés résolus (fiches du cours)

:::methode[Application 1 — Calculs de pH et de $[\mathrm{H_3O^+}]$ (vinaigre vs nettoyant basique)]
1. **Vinaigre** : on mesure $[\mathrm{H_3O^+}] = 1{,}6 \times 10^{-3}\ \mathrm{mol\cdot L^{-1}}$.

$$\mathrm{pH} = -\log\!\left(\dfrac{1{,}6 \times 10^{-3}}{1}\right) = 2{,}80 \approx 2{,}8$$

Comme $\mathrm{pH} < 7$, la solution est **acide**.

2. **Solution basique de nettoyage** : le pH-mètre indique $\mathrm{pH} = 11{,}5$.

$$[\mathrm{H_3O^+}] = c^\circ \times 10^{-\mathrm{pH}} = 10^{-11{,}5} \approx 3{,}2 \times 10^{-12}\ \mathrm{mol\cdot L^{-1}}$$

3. **Comparaison** : le vinaigre possède la plus forte concentration en $\mathrm{H_3O^+}$ ($1{,}6 \times 10^{-3} \gg 3{,}2 \times 10^{-12}\ \mathrm{mol\cdot L^{-1}}$) mais le pH le plus **faible** ($2{,}8 < 11{,}5$), car la fonction $x \mapsto -\log(x)$ est décroissante.
:::

:::methode[Application 2 — Acidification des océans et ampholyte $\mathrm{HCO_3^-}$]
1. **Fragilisation des coquilles marines ($\mathrm{CaCO_3}$)** par l'acide carbonique $\mathrm{H_2CO_3}$ (ou $\mathrm{CO_2,H_2O}$) :
   - Couples mis en jeu : $\mathrm{CO_2,H_2O}/\mathrm{HCO_3^-}$ et $\mathrm{HCO_3^-}/\mathrm{CO_3^{2-}}$.
   - Équation bilan : $\mathrm{H_2CO_3}_{(aq)} + \mathrm{CO_3^{2-}}_{(aq)} \rightleftharpoons 2\,\mathrm{HCO_3^-}_{(aq)}$.
   - L'ion hydrogénocarbonate $\mathrm{HCO_3^-}$ est un **ampholyte** (espèce amphotère), à la fois base du premier couple et acide du second.
2. **Comportement du bicarbonate de soude ($\mathrm{HCO_3^-}$) selon le réactif** :
   - Face à un acide (acide éthanoïque $\mathrm{CH_3COOH}$), $\mathrm{HCO_3^-}$ joue le rôle de **base** : $\mathrm{CH_3COOH} + \mathrm{HCO_3^-} \rightleftharpoons \mathrm{CH_3COO^-} + \mathrm{CO_2,H_2O}$.
   - Face à une base (ammoniac $\mathrm{NH_3}$), $\mathrm{HCO_3^-}$ joue le rôle d'**acide** : $\mathrm{NH_3} + \mathrm{HCO_3^-} \rightleftharpoons \mathrm{NH_4^+} + \mathrm{CO_3^{2-}}$.
:::

:::methode[Application 3 — Réaction de la méthylamine avec la phénolphtaléine]
On ajoute de la méthylamine $\mathrm{CH_3{-}NH_2}$ à une solution incolore de phénolphtaléine $\mathrm{AH}$ (base conjuguée $\mathrm{A^-}$ rose). Le mélange rosit :
- Équation : $\mathrm{CH_3{-}NH_2}_{(aq)} + \mathrm{AH}_{(aq)} \rightleftharpoons \mathrm{CH_3{-}NH_3^+}_{(aq)} + \mathrm{A^-}_{(aq)}$.
- $\mathrm{CH_3{-}NH_2}$ capte un proton $\mathrm{H^+}$ : c'est une **base de Brønsted**.
- Si on ajoute ensuite de l'acide chlorhydrique ($\mathrm{H_3O^+} + \mathrm{Cl^-}$) en excès, $\mathrm{A^-} + \mathrm{H_3O^+} \to \mathrm{AH} + \mathrm{H_2O}$ consomme la forme rose $\mathrm{A^-}$ : la solution redevient **incolore**.
:::

## 5. TP & Protocoles expérimentaux du cours

### TP n°1 : Mesure de pH — Vérification expérimentale de $\mathrm{pH} = -\log([\mathrm{H_3O^+}]/c^\circ)$ et domaine de validité

:::methode[Objectif, verrerie et protocole de dilution en cascade]
**Objectif** : Mettre en évidence le lien entre le $\mathrm{pH}$ d'une solution d'acide chlorhydrique ($\mathrm{H_3O^+} + \mathrm{Cl^-}$, acide fort donc $[\mathrm{H_3O^+}] = c$) et sa concentration, valider la relation à l'aide du **z-score**, puis déterminer son **domaine de validité**.

**Protocole de préparation de $S_2$ ($50{,}0\ \mathrm{mL}$, dilution $F = 10$ à partir de $S_1$ à $c_1 = 1{,}0 \times 10^{-1}\ \mathrm{mol\cdot L^{-1}}$) :**
1. **Calcul du volume à prélever** : $c_2 = \dfrac{c_1}{10} = 1{,}0 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}}$ et $V_1 = \dfrac{V_2}{F} = \dfrac{50{,}0}{10} = 5{,}0\ \mathrm{mL}$.
2. **Prélèvement** : verser un peu de solution mère $S_1$ dans un bécher, prélever exactement $V_1 = 5{,}0\ \mathrm{mL}$ à l'aide d'une **pipette jaugée de $5{,}0\ \mathrm{mL}$** munie d'une propipette.
3. **Dilution** : introduire le prélèvement dans une **fiole jaugée de $50{,}0\ \mathrm{mL}$** contenant déjà un peu d'eau distillée, compléter à l'eau distillée jusqu'au **trait de jauge** (bas du ménisque tangent au trait), boucher et homogénéiser par retournements successifs.
4. **Dilutions successives** : répéter exactement le même protocole ($5{,}0\ \mathrm{mL}$ dans $50{,}0\ \mathrm{mL}$) à partir de $S_2$ pour obtenir $S_3$, puis de $S_3$ pour $S_4$ (et jusqu'à $S_5, S_6, S_7$). Étiqueter soigneusement chaque fiole !
:::

:::methode[Utilisation du pH-mètre, valeurs attendues et exploitation par z-score]
**1. Étalonnage et mesure au pH-mètre :**
- Le pH-mètre mesure une tension entre deux électrodes en verre dépendant de la température et de la sonde : il faut **l'étalonner** avant la séance avec **deux solutions tampons** de pH connus (ex. $\mathrm{pH} = 7$ et $\mathrm{pH} = 4$).
- Entre deux mesures : **rincer la sonde à l'eau distillée** et **l'essuyer délicatement** avec du papier absorbant sans frotter la membrane de verre. (Précision : $\pm 0{,}1$ au pH-mètre, contre $\pm 1$ au papier pH.)

**2. Tableau des valeurs attendues ($S_1$ à $S_4$) :**

| Solution | $S_1$ | $S_2$ | $S_3$ | $S_4$ | $S_5$ | $S_6$ | $S_7$ |
|---|---|---|---|---|---|---|---|
| $c = [\mathrm{H_3O^+}]$ ($\mathrm{mol\cdot L^{-1}}$) | $1{,}0 \times 10^{-1}$ | $1{,}0 \times 10^{-2}$ | $1{,}0 \times 10^{-3}$ | $1{,}0 \times 10^{-4}$ | $1{,}0 \times 10^{-5}$ | $1{,}0 \times 10^{-6}$ | $1{,}0 \times 10^{-7}$ |
| $\mathrm{pH}_{\text{théorique}} = -\log(c/c^\circ)$ | $1{,}0$ | $2{,}0$ | $3{,}0$ | $4{,}0$ | $5{,}0$ | $6{,}0$ | $7{,}0$ |
| Comportement expérimental | Légère dérive ($c > 5\times 10^{-2}$) | Compatible ($\approx 2{,}0$) | Compatible ($\approx 3{,}0$) | Compatible ($\approx 4{,}0$) | Compatible ($\approx 5{,}0$) | Écart croissant ($\approx 6{,}0\text{–}6{,}2$) | Sature vers $\approx 6{,}8\text{–}7{,}0$ (eau pure) |

**3. Évaluation de la mesure par le z-score (écart normalisé) :**
Avec une incertitude-type $u(\mathrm{pH}) = 0{,}05$, le résultat s'écrit $\mathrm{pH} = \mathrm{pH}_{\text{mes}} \pm u(\mathrm{pH})$ et on compare à la valeur théorique par :

$$z = \dfrac{\left|\mathrm{pH}_{\text{mes}} - \mathrm{pH}_{\text{réf}}\right|}{u(\mathrm{pH})}$$

- Si **$z < 2$** : la mesure est **compatible** avec le modèle théorique.
- Si **$z \ge 2$** : la mesure est **incompatible** (erreur de dilution, mauvais étalonnage ou sortie du domaine de validité).
- Le graphique $\mathrm{pH}_{\text{mes}} = f(\mathrm{pH}_{\text{th}})$ (tracé sur papier ou sous Python) est une **droite passant par l'origine de pente $1$** sur le domaine de validité : $10^{-5}\ \mathrm{mol\cdot L^{-1}} \le [\mathrm{H_3O^+}] \le 5 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}}$ (soit $1{,}3 \le \mathrm{pH} \le 5$ à $6$).
:::

:::attention[Pièges classiques d'ECE et du Bac (TP Mesure de pH)]
- **Toujours préciser le nom ET le volume de la verrerie** dans un protocole de dilution (*« pipette jaugée de $5{,}0\ \mathrm{mL}$ »*, *« fiole jaugée de $50{,}0\ \mathrm{mL}$ »* — jamais d'éprouvette graduée ni de bécher pour prélever un volume précis !).
- **Diluer par $100$** un acide fort fait augmenter le pH de **$+2$ unités** (et non $\times 100$ !).
- **Sources d'incertitudes** : incertitude de la verrerie (cumulée lors des dilutions en cascade !), qualité de l'étalonnage du pH-mètre, rinçage/essuyage imparfait de la sonde, variation de température et dissolution du $\mathrm{CO_2}$ atmosphérique dans les solutions très diluées ($S_6, S_7$).
:::

## À connaître PAR CŒUR vs Donné au contrôle / au Bac

:::theoreme[À connaître PAR CŒUR (exigible sans document)]
- **Définitions de Brønsted** : un acide $\mathrm{AH}$ cède au moins un proton $\mathrm{H^+}$, une base $\mathrm{A^-}$ capte au moins un proton $\mathrm{H^+}$ ; notation d'un couple $\text{Acide}/\text{Base}$ ; définition d'une espèce amphotère (ampholyte, ex. $\mathrm{H_2O}$ et $\mathrm{HCO_3^-}$).
- **Couples acide/base usuels** : $\mathrm{H_3O^+}/\mathrm{H_2O}$, $\mathrm{H_2O}/\mathrm{HO^-}$, acides carboxyliques $\mathrm{R{-}COOH}/\mathrm{R{-}COO^-}$, amines $\mathrm{R{-}NH_3^+}/\mathrm{R{-}NH_2}$, $\mathrm{NH_4^+}/\mathrm{NH_3}$, $\mathrm{CO_2,H_2O}/\mathrm{HCO_3^-}$ et $\mathrm{HCO_3^-}/\mathrm{CO_3^{2-}}$ ; savoir écrire une demi-équation protonique et l'équation bilan sans $\mathrm{H^+}$ libre.
- **Définition du pH et calcul inverse** : $\mathrm{pH} = -\log\!\left(\dfrac{[\mathrm{H_3O^+}]}{c^\circ}\right) \iff [\mathrm{H_3O^+}] = c^\circ \cdot 10^{-\mathrm{pH}}$ avec $c^\circ = 1{,}0\ \mathrm{mol\cdot L^{-1}}$ (logarithme décimal $\log$, valable pour des solutions diluées $[\mathrm{H_3O^+}] \le 5 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}}$).
- **Acide fort vs acide faible** : taux d'avancement final $\tau = \dfrac{x_f}{x_{\max}} = \dfrac{[\mathrm{H_3O^+}]_f}{c}$ ; acide fort ($\tau = 1$, $\mathrm{pH} = -\log(c/c^\circ)$, diluer $10$ fois fait augmenter le $\mathrm{pH}$ de $+1$) vs acide faible ($\tau < 1$, $\mathrm{pH} > -\log(c/c^\circ)$).
- **Produit ionique $K_e$, constante d'acidité $K_A$ et relation d'Henderson** : $K_e = \dfrac{[\mathrm{H_3O^+}][\mathrm{HO^-}]}{(c^\circ)^2}$, $K_A = \dfrac{[\mathrm{A^-}]_{\text{éq}}[\mathrm{H_3O^+}]_{\text{éq}}}{[\mathrm{AH}]_{\text{éq}}\,c^\circ} = 10^{-\mathrm{pK_A}}$, $\mathrm{pK_A} = -\log K_A$ et $\mathrm{pH} = \mathrm{pK_A} + \log\!\left(\dfrac{[\mathrm{A^-}]_{\text{éq}}}{[\mathrm{AH}]_{\text{éq}}}\right)$.
- **Diagramme de prédominance et solution tampon** : $\mathrm{pH} < \mathrm{pK_A} \implies \mathrm{AH}$ prédomine ; $\mathrm{pH} > \mathrm{pK_A} \implies \mathrm{A^-}$ prédomine ; $\mathrm{pH} = \mathrm{pK_A} \implies [\mathrm{AH}] = [\mathrm{A^-}]$ ; plus le $\mathrm{pK_A}$ est petit, plus l'acide est fort.
- **Quantités de matière, dilution et TP** : $n = \dfrac{m}{M} = c \cdot V$, conservation de la matière lors d'une dilution $c_0 V_0 = c_1 V_1$ ($F = c_0/c_1 = V_1/V_0 > 1$), protocole de dilution (pipette jaugée + fiole jaugée), étalonnage du pH-mètre avec 2 tampons, z-score $z = \dfrac{|x_{\text{mes}} - x_{\text{réf}}|}{u(x)}$ (compatible si $z < 2$).
:::

:::prerequis[Donné dans l'énoncé au contrôle / au Bac (à savoir exploiter)]
- **Constantes physico-chimiques** : valeur numérique du produit ionique de l'eau $K_e = 1{,}0 \times 10^{-14}$ (ou $\mathrm{pK_e} = 14{,}0$) à $25\,^\circ\mathrm{C}$ (ou sa valeur à une autre température si le sujet change de conditions).
- **Données des couples acide/base** : valeurs numériques des $\mathrm{pK_A}$ ou $K_A$ des couples étudiés, ainsi que les formules chimiques des espèces non usuelles (indicateurs colorés, molécules organiques complexes).
- **Données molaires et structurales** : masses molaires $M$, masses volumiques $\rho$, valeurs d'électronégativité (pour justifier la polarisation d'une liaison covalente).
- **Documents et incertitudes** : diagrammes de distribution ($\%$ de $\mathrm{AH}$ et $\mathrm{A^-}$ en fonction du $\mathrm{pH}$, où l'intersection donne $\mathrm{pK_A}$), incertitudes-types $u(\mathrm{pH})$ ou $u(c)$ et éventuelles formules d'incertitude composée.
:::
