---
title: "Transformations acide-base et mesure de pH"
subject: physique-chimie
chapterSlug: acides-bases
chapterNumber: 1
subtitle: "Couples acide/base au sens de Brønsted, ampholytes, réaction acide-base, définition du pH et schémas de Lewis"
estimatedMinutes: 40
sourceScope: lgf
prerequisites:
  - "Quantité de matière, concentration molaire $c = n/V$ et dilution (Première)"
  - "Schémas de Lewis et polarité des liaisons (Première)"
keyNotions:
  - "Acide et base de Brønsted"
  - "Couple acide/base conjugués"
  - "Espèce amphotère (eau)"
  - "Réaction acide-base"
  - "Relation pH et concentration en ions oxonium"
  - "Couples acides carboxyliques / amines"
sourceDocs:
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 1/PDF.pdf"
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 1/Exercice.pdf"
---

## Acides, bases et couples selon Brønsted

:::prerequis[Vu en Première]
La concentration molaire en soluté apporté vaut $c = \dfrac{n}{V}$ (en $\mathrm{mol\cdot L^{-1}}$). Lors d'une dilution, la quantité de matière se conserve : $c_0 V_0 = c_1 V_1$.
:::

:::definition[Acide et base au sens de Brønsted]
- Un **acide** $\mathrm{AH}$ est une espèce chimique capable de **céder un proton $\mathrm{H^+}$** : $\mathrm{AH} = \mathrm{A^-} + \mathrm{H^+}$.
- Une **base** $\mathrm{A^-}$ est une espèce chimique capable de **capter un proton $\mathrm{H^+}$** : $\mathrm{A^-} + \mathrm{H^+} = \mathrm{AH}$.
- Un **couple acide/base** se note toujours **$\text{Acide}/\text{Base}$** (exemple : $\mathrm{CH_3COOH}/\mathrm{CH_3COO^-}$, $\mathrm{NH_4^+}/\mathrm{NH_3}$).
:::

:::attention[Espèces amphotères (ampholytes)]
Une espèce **amphotère** peut jouer le rôle d'acide dans un couple et de base dans un autre. L'eau $\mathrm{H_2O}$ est l'ampholyte fondamental :
- Couple $\mathrm{H_3O^+}/\mathrm{H_2O}$ (l'eau est **base**) ;
- Couple $\mathrm{H_2O}/\mathrm{HO^-}$ (l'eau est **acide**).
Autre exemple classique au Bac : l'ion hydrogénocarbonate $\mathrm{HCO_3^-}$ (dans $\mathrm{CO_2,H_2O}/\mathrm{HCO_3^-}$ et $\mathrm{HCO_3^-}/\mathrm{CO_3^{2-}}$).
:::

:::methode[Écrire une équation de réaction acide-base]
1. Identifier les deux couples $\mathrm{A_1H}/\mathrm{A_1^-}$ et $\mathrm{A_2H}/\mathrm{A_2^-}$ mis en jeu.
2. Écrire les deux demi-équations protoniques en plaçant les réactifs à gauche.
3. Additionner membre à membre : les protons $\mathrm{H^+}$ n'apparaissent **jamais** dans l'équation bilan !
$$\mathrm{A_1H} + \mathrm{A_2^-} \rightleftharpoons \mathrm{A_1^-} + \mathrm{A_2H}$$
:::

## Mesure de pH et concentration en ions oxonium

:::formule[Définition du pH et relation inverse]{usage="Calculer le pH d'une solution aqueuse diluée à partir de $[\mathrm{H_3O^+}]$ ou inversement" units="$[\mathrm{H_3O^+}]$ en $\mathrm{mol\cdot L^{-1}}$, $c^\circ = 1{,}0\ \mathrm{mol\cdot L^{-1}}$, $\mathrm{pH}$ sans unité" trap="Utiliser le logarithme DÉCIMAL $\log$ (base 10) et non $\ln$ ! Valable pour des solutions suffisamment diluées ($[\mathrm{H_3O^+}] \le 5 \times 10^{-2}\ \mathrm{mol\cdot L^{-1}}$)"}
$$\mathrm{pH} = -\log\!\left(\dfrac{[\mathrm{H_3O^+}]}{c^\circ}\right) \qquad \Longleftrightarrow \qquad [\mathrm{H_3O^+}] = c^\circ \times 10^{-\mathrm{pH}}$$
:::

:::attention[Sens de variation et chiffres significatifs du pH]
- Plus une solution est **acide**, plus $[\mathrm{H_3O^+}]$ est **grande**, et plus le **pH est petit** ($\mathrm{pH} < 7$ à $25\,^\circ\mathrm{C}$).
- Si on dilue $10$ fois une solution d'acide fort, $[\mathrm{H_3O^+}]$ est divisée par $10$ et le $\mathrm{pH}$ **augmente de $1$ unité**.
- Une incertitude de $0{,}05$ unité pH correspond déjà à une incertitude relative d'environ $12\,\%$ sur $[\mathrm{H_3O^+}]$.
:::

:::theoreme[Couples organiques et structure de Lewis]
- Un **acide carboxylique** $\mathrm{R{-}COOH}$ possède une liaison $\mathrm{O{-}H}$ fortement polarisée : il cède facilement $\mathrm{H^+}$ pour former l'ion carboxylate $\mathrm{R{-}COO^-}$.
- Une **amine** $\mathrm{R{-}NH_2}$ possède un **doublet non liant** sur l'atome d'azote $\mathrm{N}$ : elle capte un proton $\mathrm{H^+}$ pour former l'ion alkylammonium $\mathrm{R{-}NH_3^+}$.
:::
