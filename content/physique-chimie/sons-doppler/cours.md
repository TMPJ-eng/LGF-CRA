---
title: "Sons, intensité sonore et effet Doppler"
subject: physique-chimie
chapterSlug: sons-doppler
chapterNumber: 17
subtitle: "Intensité sonore, niveau d'intensité sonore en décibels, atténuation géométrique et par absorption, effet Doppler et mesure de vitesse"
estimatedMinutes: 45
sourceScope: lgf
prerequisites:
  - "Ondes mécaniques progressives périodiques : $v = \\lambda f = \\lambda/T$ (Première)"
  - "Logarithme décimal $\\log$ et propriétés algébriques (Terminale)"
keyNotions:
  - "Intensité sonore $I$"
  - "Niveau d'intensité sonore $L$ (dB)"
  - "Additivité des intensités ($+3\\ \\mathrm{dB}$)"
  - "Atténuation géométrique et par absorption"
  - "Effet Doppler (approche vs éloignement)"
  - "Décalage Doppler et cinémomètre"
sourceDocs:
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 17/T°Chap17 Sons et effet Doppler.pdf"
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 17/T°Chap17 Type Bac1.pdf"
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 17/T°Chap17 Type Bac2.pdf"
---

## Intensité sonore et niveau d'intensité sonore

:::prerequis[Vu en Première]
Une onde sonore est une **onde mécanique longitudinale** qui nécessite un milieu matériel (célérité dans l'air à $20\,^\circ\mathrm{C}$ : $c_{\text{son}} \approx 340\ \mathrm{m\cdot s^{-1}}$). Sa longueur d'onde vérifie $\lambda = c \cdot T = \dfrac{c}{f}$.
:::

:::formule[Intensité sonore et niveau d'intensité sonore $L$]{usage="Convertir une intensité sonore $I$ en niveau sonore $L$ (décibels) ou inversement" units="$I$ en $\mathrm{W\cdot m^{-2}}$, $I_0 = 1{,}0 \times 10^{-12}\ \mathrm{W\cdot m^{-2}}$, $L$ en $\mathrm{dB}$" trap="Les niveaux sonores en $\mathrm{dB}$ NE S'ADDITIONNENT JAMAIS ! Ce sont les intensités sonores $I$ (en $\mathrm{W\cdot m^{-2}}$) qui s'additionnent : doubler $I$ ajoute seulement $+3\ \mathrm{dB}$ (car $10\log 2 \approx 3{,}0$) !"}
$$I = \dfrac{P}{S} \qquad ; \qquad L = 10 \log\!\left(\dfrac{I}{I_0}\right) \qquad \Longleftrightarrow \qquad I = I_0 \cdot 10^{L/10}$$
:::

:::formule[Atténuation sonore $A$ (géométrique et par absorption)]{usage="Calculer la perte de niveau sonore entre deux points ou à travers une paroi" units="$A$, $L_1$, $L_2$ en $\mathrm{dB}$ ; $d$ en $\mathrm{m}$" trap="Pour une source ponctuelle isotrope sans absorption ($I = \frac{P}{4\pi d^2}$), multiplier la distance $d$ par $2$ divise $I$ par $4$ et fait baisser $L$ de $6\ \mathrm{dB}$ ($10\log 4 \approx 6{,}0$)"}
$$A = L_{\text{incident}} - L_{\text{transmis}} = 10\log\!\left(\dfrac{I_{\text{incident}}}{I_{\text{transmis}}}\right)$$
:::

## Effet Doppler

:::definition[Principe physique de l'effet Doppler]
L'**effet Doppler** est le décalage de fréquence observé entre l'onde émise ($f_E$) et l'onde reçue ($f_R$) lorsque la distance entre l'émetteur et le récepteur varie au cours du temps :
- **Rapprochement** : les fronts d'onde se compriment $\implies \lambda_R < \lambda_E \implies \mathbf{f_R > f_E}$ (son plus **aigu**, décalage vers le bleu en astronomie).
- **Éloignement** : les fronts d'onde s'étirent $\implies \lambda_R > \lambda_E \implies \mathbf{f_R < f_E}$ (son plus **grave**, décalage vers le rouge / *redshift*).
:::

:::formule[Fréquence perçue par effet Doppler (source mobile, récepteur fixe)]{usage="Calculer la fréquence reçue $f_R$ ou retrouver la vitesse $v_S$ d'une source mobile (sirène, voiture, astre)" units="$f_R, f_E$ en $\mathrm{Hz}$ ; $v_S, c$ dans la même unité ($\mathrm{m\cdot s^{-1}}$)" trap="Ne pas inverser le signe au dénominateur : rapprochement $\implies f_R > f_E \implies$ signe **MOINS** ($1 - v_S/c$) ; éloignement $\implies f_R < f_E \implies$ signe **PLUS** ($1 + v_S/c$) !"}
$$f_R = \dfrac{f_E}{1 - \dfrac{v_S}{c}} \quad (\text{rapprochement}) \qquad ; \qquad f_R = \dfrac{f_E}{1 + \dfrac{v_S}{c}} \quad (\text{éloignement})$$
:::

:::methode[Décalage Doppler $\Delta f$ pour un radar / échographie ($v \ll c$)]
Pour un radar (ou échographie Doppler) où l'onde fait un **aller-retour** (réflexion sur la cible mobile de vitesse $v \ll c$), il y a un **double effet Doppler** :
$$|\Delta f| = |f_R - f_E| \approx \dfrac{2\,v}{c}\,f_E \quad (\text{ou } \dfrac{2\,v\cos\theta}{c}\,f_E \text{ sous incidence } \theta)$$
:::

:::attention[Onde sonore vs onde électromagnétique]
Ne jamais confondre la célérité $c$ dans la formule Doppler ! Pour un **son** dans l'air, $c_{\text{son}} \approx 340\ \mathrm{m\cdot s^{-1}}$ ; pour un **radar ou la lumière** (astrophysique), $c = 3{,}00 \times 10^8\ \mathrm{m\cdot s^{-1}}$. Et penser à convertir $\mathrm{m\cdot s^{-1}} \leftrightarrow \mathrm{km\cdot h^{-1}}$ (facteur $3{,}6$).
:::
