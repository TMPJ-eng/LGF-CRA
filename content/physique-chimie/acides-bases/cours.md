---
title: "Transformations acide-base et mesure de pH"
subject: physique-chimie
chapterSlug: acides-bases
chapterNumber: 1
subtitle: "Couples acide/base de Brønsted, ampholytes, réaction acide-base, pH, taux d'avancement, acides forts et faibles, produit ionique Ke, constante Ka/pKa et diagramme de prédominance"
estimatedMinutes: 50
sourceScope: lgf
prerequisites:
  - "Quantité de matière $n = m/M = cV$, concentration molaire et dilution $c_0 V_0 = c_1 V_1$ (Première)"
  - "Schémas de Lewis, doublets non liants et polarité des liaisons (Première)"
keyNotions:
  - "Acide et base selon Brønsted"
  - "Couples usuels et espèces amphotères"
  - "Relation pH et concentration en H3O+"
  - "Acide fort vs acide faible (taux d'avancement)"
  - "Produit ionique de l'eau Ke"
  - "Constante d'acidité Ka, pKa et diagramme de prédominance"
sourceDocs:
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 1/PDF.pdf"
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 1/Exercice.pdf"
---

## 1. Acides, bases, couples conjugués et ampholytes

:::prerequis[Vu en Première]
- Quantité de matière : $n = \dfrac{m}{M} = c \cdot V$ (avec $c$ en $\mathrm{mol\cdot L^{-1}}$ et $V$ en $\mathrm{L}$).
- Lors d'une **dilution** d'un facteur $F = \dfrac{V_{\text{fiole}}}{V_{\text{pipette}}}$, la quantité de matière se conserve : $c_0 V_0 = c_1 V_1 \implies c_1 = \dfrac{c_0}{F}$.
- Une liaison covalente $\mathrm{A{-}B}$ est **polarisée** lorsque la différence d'électronégativité entre $\mathrm{A}$ et $\mathrm{B}$ est importante (ex. $\mathrm{O{-}H}$).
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

:::methode[Écrire une équation de réaction acide-base sans erreur]
1. Repérer l'acide $\mathrm{A_1H}$ et la base $\mathrm{A_2^-}$ qui réagissent, ainsi que leurs couples conjugués.
2. Écrire les deux demi-équations protoniques en plaçant les réactifs à gauche :
   - $\mathrm{A_1H} = \mathrm{A_1^-} + \mathrm{H^+}$
   - $\mathrm{A_2^-} + \mathrm{H^+} = \mathrm{A_2H}$
3. Additionner membre à membre : les protons $\mathrm{H^+}$ se simplifient et **n'apparaissent jamais** dans l'équation bilan :
$$\mathrm{A_1H} + \mathrm{A_2^-} \rightleftharpoons \mathrm{A_1^-} + \mathrm{A_2H}$$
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
