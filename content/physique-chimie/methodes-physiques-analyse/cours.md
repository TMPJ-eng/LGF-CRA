---
title: "Méthodes physiques d'analyse d'un système chimique"
subject: physique-chimie
chapterSlug: methodes-physiques-analyse
chapterNumber: 2
subtitle: "Spectrophotométrie UV-visible et loi de Beer-Lambert, conductimétrie et loi de Kohlrausch, dosage par étalonnage, spectroscopie infrarouge (IR) et équation d'état des gaz parfaits"
estimatedMinutes: 65
sourceScope: lgf
prerequisites:
  - "Concentration molaire, concentration en masse Cm = c × M et protocole de dilution (Première)"
  - "Spectre d'absorption et couleur complémentaire sur le cercle chromatique (Première)"
keyNotions:
  - "Spectre UV-visible et longueur d'onde maximale"
  - "Loi de Beer-Lambert (absorbance)"
  - "Conductance, conductivité et loi de Kohlrausch"
  - "Protocole du dosage par étalonnage (spectrophotométrique et conductimétrique)"
  - "Spectroscopie infrarouge (IR) et groupes caractéristiques"
  - "Loi des gaz parfaits PV = nRT et volume molaire"
sourceDocs:
  - "LGF/document/Physique Chimie/drive-download-20261202T113619Z-1-001/T°Chap2 Méthodes physiques d_analyse.pdf"
  - "LGF/document/Physique Chimie/drive-download-20261202T113619Z-1-001/T°Chap2TP1 Dosage du sirop de menthe.pdf"
  - "LGF/document/Physique Chimie/drive-download-20261202T113619Z-1-001/T°Chap2TP2 Sérum physiologique.pdf"
  - "LGF/document/Physique Chimie/drive-download-20261202T113619Z-1-001/T°Chap2 Type Bac 1.pdf"
  - "LGF/document/Physique Chimie/drive-download-20261202T113619Z-1-001/T°Chap2 Type Bac 2.pdf"
---

## 1. Spectrophotométrie UV-visible et loi de Beer-Lambert

:::prerequis[Vu en Première]
- Une solution est **colorée** si elle absorbe au moins une radiation du domaine visible ($400\text{–}800\ \mathrm{nm}$). Sa couleur perçue est la **couleur complémentaire** (opposée sur le cercle chromatique) de la radiation majoritairement absorbée.
- Exemple : le diiode absorbe dans le bleu ($\lambda_{\max} \approx 460\ \mathrm{nm}$) $\implies$ il apparaît **jaune-orangé** ; le sulfate de cuivre absorbe dans le rouge ($\approx 700\ \mathrm{nm}$) $\implies$ il apparaît **cyan/bleu**.
:::

:::formule[Loi de Beer-Lambert]{usage="Relier l'absorbance $A$ d'une solution diluée contenant une unique espèce colorée à sa concentration molaire $c$" units="$A$ sans unité ; $\varepsilon_\lambda$ en $\mathrm{L\cdot mol^{-1}\cdot cm^{-1}}$ ; $\ell$ en $\mathrm{cm}$ (souvent $1{,}0\ \mathrm{cm}$) ; $c$ en $\mathrm{mol\cdot L^{-1}}$" trap="Valable UNIQUEMENT pour des solutions peu concentrées ($c < 5{,}0 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}}$ et $A < 1{,}5\text{–}2$) et en lumière monochromatique. Toujours régler le spectrophotomètre à $\lambda_{\max}$ et faire le « blanc » avec le solvant seul !"}
$$A = -\log\!\left(\dfrac{I}{I_0}\right) \qquad ; \qquad A(\lambda) = \varepsilon_\lambda \cdot \ell \cdot c = k \cdot c$$

*(S'il y a plusieurs espèces colorées absorbant à $\lambda$, les absorbances s'additionnent : $A = \sum_i \varepsilon_i \ell c_i$. Dans un mélange de colorants — ex. E102 + E133 dans une boisson verte — on choisit une longueur d'onde où **seul** le colorant à doser absorbe, même si elle est légèrement décalée de son $\lambda_{\max}$ !)*
:::

## 2. Conductimétrie et loi de Kohlrausch

:::definition[Conductance $G$, constante de cellule et conductivité $\sigma$]
Une solution **ionique** (électrolytique) conduit le courant électrique grâce à la migration en sens opposés des cations (vers la cathode $-$) et des anions (vers l'anode $+$).
- La **conductance** $G = \dfrac{1}{R}$ (en siemens, $\mathrm{S}$) mesure la capacité d'une portion de solution (entre deux plaques de surface $S$ en $\mathrm{m^2}$ distantes de $\ell$ en $\mathrm{m}$) à laisser passer le courant :

$$G = \sigma \cdot \dfrac{S}{\ell} \qquad \Longleftrightarrow \qquad \sigma = G \cdot \dfrac{\ell}{S}$$

- Le rapport $\dfrac{\ell}{S}$ est la **constante de cellule**. L'étalonnage du conductimètre avec une solution étalon de conductivité connue permet de régler cette constante afin que l'appareil affiche directement la **conductivité $\sigma$** (en $\mathrm{S\cdot m^{-1}}$, souvent affichée en $\mathrm{mS\cdot cm^{-1}}$ ou $\mu\mathrm{S\cdot cm^{-1}}$), qui est une caractéristique de la solution (indépendante de la sonde).
:::

:::formule[Loi de Kohlrausch]{usage="Calculer la conductivité $\sigma$ d'une solution ionique diluée à partir des concentrations des ions présents, ou retrouver une concentration par étalonnage" units="$\sigma$ en $\mathrm{S\cdot m^{-1}}$ (ou $\mathrm{mS\cdot m^{-1}}$) ; $\lambda_i$ en $\mathrm{S\cdot m^2\cdot mol^{-1}}$ (ou $\mathrm{mS\cdot m^2\cdot mol^{-1}}$) ; $[X_i]$ en $\mathrm{mol\cdot m^{-3}}$" trap="PIÈGE N°1 DU BAC : les concentrations $[X_i]$ doivent IMPÉRATIVEMENT être en $\mathrm{mol\cdot m^{-3}}$ ($1\ \mathrm{mol\cdot L^{-1}} = 10^3\ \mathrm{mol\cdot m^{-3}}$) ! Valable uniquement pour $c < 10^{-2}\ \mathrm{mol\cdot L^{-1}} = 10\ \mathrm{mol\cdot m^{-3}}$. Tenir compte de TOUS les ions, y compris les ions spectateurs !"}
$$\sigma = \sum_i \lambda_i \cdot [X_i] \qquad \text{(et pour un seul soluté dissous : } \sigma = k \cdot c \text{)}$$

*Exemple rédigé (exercice du cours — $\mathrm{MgCl_2}$)* : Une solution de chlorure de magnésium $\mathrm{MgCl_2}$ a pour conductivité $\sigma = 12{,}9 \times 10^{-3}\ \mathrm{S\cdot m^{-1}}$ (avec $\lambda(\mathrm{Mg^{2+}}) = 10{,}6$ et $\lambda(\mathrm{Cl^-}) = 7{,}63\ \mathrm{mS\cdot m^2\cdot mol^{-1}}$).
1. Équation de dissolution : $\mathrm{MgCl_2}_{(s)} \xrightarrow{\mathrm{H_2O}} \mathrm{Mg^{2+}}_{(aq)} + 2\,\mathrm{Cl^-}_{(aq)} \implies [\mathrm{Mg^{2+}}] = c$ et $[\mathrm{Cl^-}] = 2c$.
2. Loi de Kohlrausch : $\sigma = (\lambda_{\mathrm{Mg^{2+}}} + 2\,\lambda_{\mathrm{Cl^-}}) \cdot c = (10{,}6 + 2 \times 7{,}63)\times 10^{-3} \cdot c = 25{,}86 \times 10^{-3} \cdot c$.
3. Résultat : $c = \dfrac{12{,}9 \times 10^{-3}}{25{,}86 \times 10^{-3}} = 0{,}499\ \mathrm{mol\cdot m^{-3}} = 4{,}99 \times 10^{-4}\ \mathrm{mol\cdot L^{-1}}$.
:::

:::methode[Les 5 étapes officielles d'un dosage par étalonnage (non destructif)]
1. **Réglage / Étalonnage de l'appareil** :
   - *Spectrophotométrie* : choisir $\lambda_{\max}$ (sensibilité maximale) à partir du spectre d'absorption et faire le **blanc** avec le solvant (eau distillée).
   - *Conductimétrie* : étalonner le conductimètre avec une solution étalon de conductivité connue (et travailler à température constante).
2. **Gamme d'étalonnage** : préparer par dilution $4$ à $6$ solutions étalons de concentrations connues $c_1, \dots, c_n$ (pipette jaugée + fiole jaugée).
3. **Construction de la droite d'étalonnage** : mesurer $A$ ou $\sigma$ de chaque étalon et tracer $A = f(c)$ ou $\sigma = f(c)$. Les points s'alignent sur une **droite passant par l'origine** ($y = k \cdot c$), ce qui confirme la loi de Beer-Lambert ou de Kohlrausch.
4. **Mesure de la solution inconnue** : mesurer $A_{\text{inc}}$ ou $\sigma_{\text{inc}}$ (après dilution d'un facteur $F$ connu si la solution sort de la gamme ou du domaine de linéarité).
5. **Exploitation** : déterminer $c_{\text{dil}}$ par **lecture graphique** ou par **calcul** ($c_{\text{dil}} = y_{\text{inc}} / k$), puis remonter à $c_0 = F \cdot c_{\text{dil}}$ et $C_m = c_0 \cdot M$.
:::

## 3. Spectroscopie infrarouge (IR) et gaz parfaits

:::definition[Lecture d'un spectre infrarouge (IR)]
Le rayonnement IR ($800\text{–}25\,000\ \mathrm{nm}$) excite les mouvements de vibration (élongation et déformation) des liaisons covalentes. Le spectre IR trace la **transmittance $T = I/I_0$** (en $\%$) en fonction du **nombre d'onde $\sigma$ (ou $\tilde{\nu}$) $= 1/\lambda$** (en $\mathrm{cm}^{-1}$, axe gradué de droite à gauche ; ne pas confondre ce $\sigma$ avec la conductivité !).
- **Zone exploitée ($1300\text{–}4000\ \mathrm{cm}^{-1}$)** : chaque bande d'absorption (dirigée vers le bas) est décrite par sa **position** (nombre d'onde), sa **largeur** (fine, moyenne, large) et son **intensité** (faible, moyenne, forte).
- **Empreinte digitale ($400\text{–}1500\ \mathrm{cm}^{-1}$)** : zone complexe non exploitée directement au lycée, servant à comparer avec un spectre de référence.

| Liaison / Groupe | Nombre d'onde ($\mathrm{cm}^{-1}$) | Aspect de la bande | Famille identifiée |
|---|---|---|---|
| $\mathrm{O{-}H}$ lié (alcool) | $3200\text{–}3400$ | **Large et forte** | Alcool (ex. pentan-1-ol) |
| $\mathrm{O{-}H}$ (acide carb.) | $2500\text{–}3200$ | **Très large et forte** | Acide carboxylique |
| $\mathrm{C=O}$ (carbonyle) | $1700\text{–}1740$ | **Fine et très intense** | Aldéhyde, cétone (ex. pentan-3-one), ester, acide carb. |
| $\mathrm{N{-}H}$ | $3300\text{–}3500$ | Moyenne (1 ou 2 pics) | Amine, amide |
| $\mathrm{C{-}H}$ | $2850\text{–}3000$ | Moyenne | Chaîne carbonée (présente partout) |
:::

:::formule[Équation d'état des gaz parfaits]{usage="Calculer la quantité de matière $n$ d'un gaz à partir de sa pression $P$, son volume $V$ et sa température absolue $T$" units="$P$ en $\mathrm{Pa}$ ; $V$ en $\mathrm{m^3}$ ; $n$ en $\mathrm{mol}$ ; $T$ en $\mathrm{K}$ ; $R = 8{,}314\ \mathrm{J\cdot mol^{-1}\cdot K^{-1}}$" trap="Hypothèses du modèle : molécules ponctuelles et interactions négligeables (valable pour $P \le 5{,}0 \times 10^5\ \mathrm{Pa} \approx 5\ \mathrm{bar}$). TOUJOURS convertir en SI : $1\ \mathrm{bar} = 10^5\ \mathrm{Pa}$, $1\ \mathrm{atm} = 1013\ \mathrm{hPa} = 1{,}013 \times 10^5\ \mathrm{Pa}$, $1\ \mathrm{L} = 10^{-3}\ \mathrm{m^3}$, $T(\mathrm{K}) = \theta(^\circ\mathrm{C}) + 273{,}15$ !"}
$$P \cdot V = n \cdot R \cdot T \qquad \Longrightarrow \qquad V_m = \dfrac{V}{n} = \dfrac{R \cdot T}{P}$$

*(À $1013\ \mathrm{hPa}$ : $V_m = 22{,}4\ \mathrm{L\cdot mol^{-1}}$ à $0\,^\circ\mathrm{C}$ et $V_m = 24{,}0\ \mathrm{L\cdot mol^{-1}}$ à $20\,^\circ\mathrm{C}$ : quand la température augmente, le volume occupé par une mole de gaz augmente proportionnellement à $T$.)*
:::

:::attention[Encadrement dans la gamme et incertitudes]
La mesure de la solution inconnue doit toujours tomber **à l'intérieur** de la gamme des étalons (pas d'extrapolation). Si l'absorbance dépasse $1{,}5\text{–}2$, la loi de Beer-Lambert n'est plus linéaire : il faut diluer d'un facteur $F$ connu.
:::

## 4. Exemples chiffrés résolus (exercices du cours)

:::methode[Application 1 — Gaz parfait (Bac 2021 Amérique du Nord)]
On dissout $V = 150\ \mathrm{L}$ de chlorure d'hydrogène gazeux $\mathrm{HCl}_{(g)}$ dans l'eau pour obtenir $V_S = 1{,}00\ \mathrm{L}$ de solution à $P = 1013\ \mathrm{hPa} = 1{,}013 \times 10^5\ \mathrm{Pa}$ et $\theta = 20\,^\circ\mathrm{C}$ ($T = 293{,}15\ \mathrm{K}$).
1. Conversion du volume de gaz : $V = 150 \times 10^{-3} = 0{,}150\ \mathrm{m^3}$.
2. Quantité de matière dissoute :

$$n = \dfrac{P \cdot V}{R \cdot T} = \dfrac{1{,}013 \times 10^5 \times 0{,}150}{8{,}314 \times 293{,}15} \approx 6{,}23\ \mathrm{mol}$$

3. Concentration de la solution $S$ : $c_S = \dfrac{n}{V_S} = \dfrac{6{,}23}{1{,}00} = 6{,}23\ \mathrm{mol\cdot L^{-1}}$.
:::

:::methode[Application 2 — Teneur en calcaire d'une terre par mesure de volume de $\mathrm{CO_2}$]
On verse de l'acide chlorhydrique **en excès** (pour que tout le calcaire $\mathrm{CaCO_3}$ soit le réactif limitant et réagisse totalement) sur $m_{\text{terre}} = 1{,}2\ \mathrm{g}$ de terre : $\mathrm{CaCO_3}_{(s)} + 2\,\mathrm{H_3O^+}_{(aq)} \to \mathrm{Ca^{2+}}_{(aq)} + \mathrm{CO_2}_{(g)} + 3\,\mathrm{H_2O}_{(\ell)}$.
À $20\,^\circ\mathrm{C}$ et $1013\ \mathrm{hPa}$, on recueille $V(\mathrm{CO_2}) = 72\ \mathrm{mL} = 72 \times 10^{-6}\ \mathrm{m^3}$.
1. Quantité de $\mathrm{CO_2}$ formé : $n(\mathrm{CO_2}) = \dfrac{1{,}013 \times 10^5 \times 72 \times 10^{-6}}{8{,}314 \times 293{,}15} \approx 3{,}0 \times 10^{-3}\ \mathrm{mol}$.
2. Stœchiométrie $1:1 \implies n(\mathrm{CaCO_3}) = 3{,}0 \times 10^{-3}\ \mathrm{mol}$. Avec $M(\mathrm{CaCO_3}) = 40{,}1 + 12{,}0 + 3 \times 16{,}0 = 100{,}1\ \mathrm{g\cdot mol^{-1}}$, $m(\mathrm{CaCO_3}) \approx 0{,}30\ \mathrm{g}$.
3. Pourcentage massique de calcaire : $w = \dfrac{0{,}30}{1{,}2} \times 100 = 25\,\%$.
:::

## 5. TP & Protocoles expérimentaux du cours

### TP n°1 : Dosage spectrophotométrique du sirop de menthe (Bleu patenté V — E131)

:::methode[Objectif, gamme étalon et protocole expérimental (TP1)]
**Objectif** : Déterminer si Émilie ($m = 55\ \mathrm{kg}$), qui boit $8$ verres contenant chacun $15\ \mathrm{mL}$ de sirop de menthe pur (soit $V_{\text{bu}} = 120\ \mathrm{mL}$), dépasse la **Dose Journalière Acceptable (DJA)** du colorant Bleu patenté V (E131 : $\mathrm{DJA} = 2{,}5\ \mathrm{mg\cdot kg^{-1}\cdot j^{-1}}$, $M = 580\ \mathrm{g\cdot mol^{-1}}$).

**1. Choix de $\lambda_{\max}$ et couleur :**
- Le spectre du Bleu patenté V présente un pic maximal dans le **rouge** ($\lambda_{\max} \approx 640\ \mathrm{nm}$) $\implies$ sa couleur complémentaire perçue est **bleu-cyan**. On règle le spectrophotomètre à $\lambda_{\max}$ pour une sensibilité maximale.

**2. Préparation de la gamme étalon ($50{,}0\ \mathrm{mL}$ par solution, à partir de $c_0 = 1{,}0 \times 10^{-4}\ \mathrm{mol\cdot L^{-1}}$ soit $C_{m0} = c_0 \cdot M = 58\ \mathrm{mg\cdot L^{-1}}$) :**

| Solution | $S_1$ | $S_2$ | $S_3$ | $S_4$ | $S_5$ | Sirop dilué ($F=10$) |
|---|---|---|---|---|---|---|
| $c_{\text{fille}}$ ($\mathrm{mol\cdot L^{-1}}$) | $4{,}0 \times 10^{-6}$ | $8{,}0 \times 10^{-6}$ | $1{,}2 \times 10^{-5}$ | $2{,}0 \times 10^{-5}$ | $4{,}0 \times 10^{-5}$ | Inconnue |
| $V_{\text{mère}} = \dfrac{c_{\text{fille}} \cdot 50{,}0}{1{,}0 \times 10^{-4}}$ ($\mathrm{mL}$) | $2{,}0$ | $4{,}0$ | $6{,}0$ | $10{,}0$ | $20{,}0$ | — |

- *Verrerie* : fiole jaugée de $50{,}0\ \mathrm{mL}$ + pipettes jaugées de $10\ \mathrm{mL}$ et $20\ \mathrm{mL}$ (pour $S_4, S_5$) et pipettes graduées de $5\ \mathrm{mL}$ / $10\ \mathrm{mL}$ (pour $2{,}0 ; 4{,}0 ; 6{,}0\ \mathrm{mL}$).

**3. Calibration (blanc) et mesures sur EsaoStudio :**
1. Placer la cuve remplie d'**eau distillée** dans le spectrophotomètre (attention à l'orientation des faces transparentes !).
2. Lancer la calibration : mettre l'**obturateur** (plaque noire) quand le logiciel demande d'occulter la source, puis le retirer pour libérer le faisceau.
3. Mesurer $A$ pour $S_1 \dots S_5$ puis pour le sirop de menthe dilué $10$ fois.

**4. Exploitation et réponse à la problématique :**
- Les points $A = f(c)$ s'alignent sur une droite passant par l'origine $\implies$ loi de Beer-Lambert vérifiée.
- On lit $c_{\text{dil}}$ sur la droite, on calcule $C_{m,\text{sirop}} = F \cdot c_{\text{dil}} \cdot M$ (avec $F = 10$), puis la masse ingérée $m_{\text{ingérée}} = C_{m,\text{sirop}} \times 0{,}120\ \mathrm{L}$.
- On compare à la masse maximale admissible pour Émilie : $m_{\max} = 55 \times 2{,}5 = 137{,}5\ \mathrm{mg}$ (en pratique, la masse ingérée dans $8$ verres de sirop est de quelques milligrammes seulement : la DJA n'est **pas** dépassée !).
:::

### TP n°2 : Dosage conductimétrique d'un sérum physiologique ($\mathrm{NaCl}$ à $0{,}90\,\%$)

:::methode[Objectif, gamme étalon et protocole expérimental (TP2)]
**Objectif** : Vérifier l'indication « $0{,}90\,\%$ en masse de $\mathrm{NaCl}$ », soit $C_m = 9{,}0\ \mathrm{g\cdot L^{-1}}$ et $c_{\text{th}} = \dfrac{9{,}0}{58{,}5} = 0{,}154\ \mathrm{mol\cdot L^{-1}}$, avec un critère de conformité par écart relatif $< 5\,\%$.

**1. Gamme étalon ($V_{\text{fille}} = 50{,}0\ \mathrm{mL}$, solution mère de $\mathrm{NaCl}$ à $c_0 = 1{,}00 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}}$) :**

| Solution | $S_1$ | $S_2$ | $S_3$ | $S_4$ | $S_5$ |
|---|---|---|---|---|---|
| $V_{\text{mère}}$ prélevé ($\mathrm{mL}$) | $10{,}0$ | $15{,}0$ | $20{,}0$ | $30{,}0$ | $40{,}0$ |
| $c_{\text{fille}} = c_0 \cdot \dfrac{V_{\text{mère}}}{50{,}0}$ ($\mathrm{mmol\cdot L^{-1}}$) | $2{,}0$ | $3{,}0$ | $4{,}0$ | $6{,}0$ | $8{,}0$ |

**2. Précautions d'utilisation du conductimètre :**
- Toujours **commencer par la solution la plus diluée** ($S_1 \to S_5$) pour limiter les contaminations.
- Chasser toute **bulle d'air** coincée entre les deux plaques de la sonde, attendre la stabilité avant de lire, puis **rincer à l'eau distillée et sécher** la sonde entre chaque mesure.

**3. Dilution obligatoire du sérum ($F = 20$) et validation :**
- Comme $c_{\text{th}} = 0{,}154\ \mathrm{mol\cdot L^{-1}} \gg 10^{-2}\ \mathrm{mol\cdot L^{-1}}$ (hors gamme et hors domaine de Kohlrausch), on dilue $20$ fois : prélever $V_0 = \dfrac{100{,}0}{20} = 5{,}0\ \mathrm{mL}$ de sérum à la **pipette jaugée de $5{,}0\ \mathrm{mL}$** dans une **fiole jaugée de $100{,}0\ \mathrm{mL}$** complétée à l'eau distillée ($c_{\text{dil}} \approx 7{,}7\ \mathrm{mmol\cdot L^{-1}}$, bien encadrée entre $S_4$ et $S_5$ !).
- On relève $\sigma_{\text{dil}}$, on en déduit $c_{\text{dil}}$ sur la droite $\sigma = f(c)$ sous Regressi, puis $c_{\text{exp}} = 20 \cdot c_{\text{dil}}$ et $C_{m,\text{exp}} = c_{\text{exp}} \cdot M(\mathrm{NaCl})$.
- On conclut avec l'**écart relatif** : $\dfrac{|C_{m,\text{exp}} - 9{,}0|}{9{,}0} \times 100 < 5\,\% \implies$ indication conforme.
:::

:::attention[Pièges classiques d'ECE et du Bac (TP1 & TP2)]
- **Orientation de la cuve** en spectrophotométrie : les faces transparentes (non striées) doivent être perpendiculaires au faisceau lumineux ; jamais de traces de doigts sur les faces optiques.
- **Ne pas oublier le facteur de dilution $F$** ($F = 10$ pour le sirop de menthe, $F = 20$ pour le sérum physiologique) avant de conclure !
- **Colorant jaune dans le sirop de menthe** : le sirop de menthe vert contient aussi un colorant jaune (tartrazine E102, $\lambda_{\max} \approx 420\ \mathrm{nm}$), mais à $\lambda_{\max} \approx 640\ \mathrm{nm}$ seul le Bleu patenté V absorbe, ce qui permet de le doser sans interférence.
:::

## À connaître PAR CŒUR vs Donné au contrôle / au Bac

:::theoreme[À connaître PAR CŒUR (exigible sans document)]
- **Spectrophotométrie UV-visible et loi de Beer-Lambert** : $A(\lambda) = \varepsilon_\lambda \cdot \ell \cdot c = k \cdot c$ ($A$ sans unité, $c$ en $\mathrm{mol\cdot L^{-1}}$, valable en solution diluée $A < 1{,}5\text{–}2$) ; réglage à $\lambda_{\max}$ (ou longueur d'onde sélective dans un mélange) et réalisation du **blanc** avec le solvant ; domaine visible $400\text{–}800\ \mathrm{nm}$ et lien entre radiation absorbée et **couleur complémentaire**.
- **Conductimétrie et loi de Kohlrausch** : conductance $G = \dfrac{1}{R} = \sigma \cdot \dfrac{S}{\ell}$ (en $\mathrm{S}$) et conductivité $\sigma = \sum_i \lambda_i \cdot [X_i]$ (en $\mathrm{S\cdot m^{-1}}$) ; **conversion impérative** : $[X_i]$ en $\mathrm{mol\cdot m^{-3}}$ ($1\ \mathrm{mol\cdot L^{-1}} = 10^3\ \mathrm{mol\cdot m^{-3}}$) ; valable pour $c < 10^{-2}\ \mathrm{mol\cdot L^{-1}}$ en incluant **tous** les ions présents (y compris les ions spectateurs).
- **Protocole du dosage par étalonnage** : méthode physique **non destructive** en 5 étapes (étalonnage/blanc, gamme étalon par dilutions à la pipette et fiole jaugées, droite $A = f(c)$ ou $\sigma = f(c)$ passant par l'origine, mesure de la solution inconnue encadrée dans la gamme, calcul final $c_0 = F \cdot c_{\text{dil}}$ et $C_m = c_0 \cdot M$).
- **Lecture d'un spectre infrarouge (IR)** : axe des abscisses en nombre d'onde $\tilde{\nu} = 1/\lambda$ ($\mathrm{cm}^{-1}$) orienté de droite à gauche, bandes d'absorption dirigées vers le bas, zone exploitable ($1300\text{–}4000\ \mathrm{cm}^{-1}$) vs empreinte digitale ($< 1500\ \mathrm{cm}^{-1}$) ; savoir relier les bandes aux groupes caractéristiques.
- **Loi des gaz parfaits et conversions SI** : $P \cdot V = n \cdot R \cdot T$ et $V_m = \dfrac{V}{n} = \dfrac{R \cdot T}{P}$ ; $P$ en $\mathrm{Pa}$ ($1\ \mathrm{bar} = 10^5\ \mathrm{Pa}$, $1\ \mathrm{hPa} = 10^2\ \mathrm{Pa}$), $V$ en $\mathrm{m^3}$ ($1\ \mathrm{L} = 10^{-3}\ \mathrm{m^3}$, $1\ \mathrm{mL} = 10^{-6}\ \mathrm{m^3}$), $T(\mathrm{K}) = \theta(^\circ\mathrm{C}) + 273{,}15$.
:::

:::prerequis[Donné dans l'énoncé au contrôle / au Bac (à savoir exploiter)]
- **Table des bandes d'absorption IR** : les plages de nombres d'onde ($\mathrm{cm}^{-1}$), largeurs et intensités des liaisons ($\mathrm{O{-}H}$, $\mathrm{C=O}$, $\mathrm{N{-}H}$, $\mathrm{C{-}H}$...) sont **toujours fournies** dans le sujet (aucune valeur numérique n'est à retenir par cœur).
- **Conductivités molaires ioniques $\lambda_i$** : toujours données dans un tableau (en $\mathrm{S\cdot m^2\cdot mol^{-1}}$ ou $\mathrm{mS\cdot m^2\cdot mol^{-1}}$) à la température de l'expérience.
- **Constantes et données chimiques** : constante des gaz parfaits $R = 8{,}314\ \mathrm{J\cdot mol^{-1}\cdot K^{-1}}$, nombre d'Avogadro $N_A = 6{,}02 \times 10^{23}\ \mathrm{mol^{-1}}$, masses molaires $M$, cercle chromatique si nécessaire, coefficient $\varepsilon_\lambda$ et épaisseur de cuve $\ell$.
- **Données expérimentales et réglementaires** : spectres UV-visible ou IR enregistrés, tableaux de mesures, DJA et critères de conformité (écart relatif maximal ou incertitudes-types).
:::
