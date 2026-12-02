---
title: "Sons, intensité sonore et effet Doppler"
subject: physique-chimie
chapterSlug: sons-doppler
chapterNumber: 17
subtitle: "Intensité sonore, niveau d'intensité sonore en décibels, additivité des intensités, atténuation géométrique et par absorption, effet Doppler, cinémomètre radar et décalage Doppler-Fizeau"
estimatedMinutes: 50
sourceScope: lgf
prerequisites:
  - "Ondes mécaniques progressives périodiques : $\\lambda = c \\cdot T = c / f$ (Première)"
  - "Propriétés algébriques du logarithme décimal $\\log(ab) = \\log a + \\log b$ (Terminale)"
keyNotions:
  - "Intensité sonore I (W/m²)"
  - "Niveau d'intensité sonore L (dB)"
  - "Règle du +3 dB et +10 dB"
  - "Atténuation géométrique (-6 dB) et par absorption"
  - "Effet Doppler (approche vs éloignement)"
  - "Double effet Doppler (radar / échographie) et astronomie"
sourceDocs:
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 17/T°Chap17 Sons et effet Doppler.pdf"
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 17/T°Chap17 Type Bac1.pdf"
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 17/T°Chap17 Type Bac2.pdf"
---

## 1. Intensité sonore et niveau d'intensité sonore

:::prerequis[Vu en Première]
Le son est une **onde mécanique longitudinale** (succession de compressions et dilatations d'un milieu matériel : il ne se propage pas dans le vide).
- Célérité dans l'air à $20\,^\circ\mathrm{C}$ : $c_{\text{son}} \approx 340\ \mathrm{m\cdot s^{-1}}$ (plus rapide dans l'eau $\approx 1500\ \mathrm{m\cdot s^{-1}}$ et les solides).
- Domaine audible par l'oreille humaine : **$20\ \mathrm{Hz}$ à $20\ \mathrm{kHz}$** (en dessous : infrasons ; au-dessus : ultrasons).
:::

:::formule[Intensité sonore $I$ et niveau d'intensité sonore $L$]{usage="Quantifier la puissance acoustique reçue par unité de surface et la traduire sur l'échelle logarithmique des décibels (adaptée à la sensibilité de l'oreille)" units="$I$ en $\mathrm{W\cdot m^{-2}}$ ; $I_0 = 1{,}0 \times 10^{-12}\ \mathrm{W\cdot m^{-2}}$ (seuil d'audibilité) ; $L$ en $\mathrm{dB}$" trap="Les niveaux sonores en $\mathrm{dB}$ NE S'ADDITIONNENT JAMAIS ! Ce sont les intensités sonores $I$ qui s'additionnent : $I_{\text{tot}} = I_1 + I_2$"}
$$I = \dfrac{P}{S} \qquad ; \qquad L = 10 \log\!\left(\dfrac{I}{I_0}\right) \qquad \Longleftrightarrow \qquad I = I_0 \cdot 10^{L/10}$$
:::

### Règles d'or de l'échelle des décibels (à connaître par cœur)

| Opération physique | Effet sur l'intensité $I$ | Effet sur le niveau sonore $L$ | Justification mathématique |
|---|---|---|---|
| **2 sources identiques** | $I' = 2\,I$ | **$L' = L + 3\ \mathrm{dB}$** | $10\log(2) \approx 3{,}0\ \mathrm{dB}$ |
| **10 sources identiques** | $I' = 10\,I$ | **$L' = L + 10\ \mathrm{dB}$** | $10\log(10) = 10\ \mathrm{dB}$ |
| **Distance $d$ doublée** (source ponctuelle) | $I' = I / 4$ | **$L' = L - 6\ \mathrm{dB}$** | $I = \frac{P}{4\pi d^2} \implies -10\log(4) \approx -6{,}0\ \mathrm{dB}$ |
| **Distance $d$ multipliée par $10$** | $I' = I / 100$ | **$L' = L - 20\ \mathrm{dB}$** | $-10\log(100) = -20\ \mathrm{dB}$ |

*Repères auditifs :* $0\ \mathrm{dB}$ = seuil d'audibilité ; $85\ \mathrm{dB}$ = seuil de danger en exposition prolongée ; $120\ \mathrm{dB}$ = seuil de douleur.

:::formule[Atténuation sonore $A$ (géométrique et par absorption)]{usage="Calculer la perte de niveau sonore entre deux distances ou à la traversée d'une paroi isolante" units="$A, L_1, L_2$ en $\mathrm{dB}$ ; $d_1, d_2$ en $\mathrm{m}$" trap="En champ libre (source ponctuelle isotrope sans absorption), $I_1/I_2 = (d_2/d_1)^2$, d'où $A_{\text{géom}} = 20\log(d_2/d_1)$ (attention au facteur $20$, pas $10$ !)"}
$$A = L_{\text{incident}} - L_{\text{transmis}} = 10\log\!\left(\dfrac{I_{\text{incident}}}{I_{\text{transmis}}}\right) \qquad ; \qquad A_{\text{géom}} = 20\log\!\left(\dfrac{d_2}{d_1}\right)$$
:::

## 2. Effet Doppler et mesure de vitesse

:::definition[Origine physique de l'effet Doppler]
Lorsqu'une source émet une onde périodique de fréquence $f_E$ tout en se déplaçant à vitesse $v_S$ par rapport à un récepteur fixe, la distance entre deux fronts d'onde consécutifs (la longueur d'onde perçue $\lambda_R$) est modifiée :
- **La source s'approche** : les fronts d'onde sont **comprimés** $\implies \lambda_R = \lambda_E - v_S T_E < \lambda_E \implies \mathbf{f_R > f_E}$ (son plus **aigu** ; lumière décalée vers le **bleu**).
- **La source s'éloigne** : les fronts d'onde sont **étirés** $\implies \lambda_R = \lambda_E + v_S T_E > \lambda_E \implies \mathbf{f_R < f_E}$ (son plus **grave** ; lumière décalée vers le **rouge / redshift**).
:::

:::formule[Fréquence perçue par effet Doppler (source mobile, récepteur fixe)]{usage="Calculer la fréquence perçue $f_R$ ou la vitesse $v_S$ d'une sirène, d'un véhicule ou d'un astre" units="$f_R, f_E$ en $\mathrm{Hz}$ ; $v_S$ et $c$ dans la même unité ($\mathrm{m\cdot s^{-1}}$)" trap="Moyen mnémotechnique infaillible : approche $\implies$ son plus AIGU ($f_R > f_E$) $\implies$ diviser par un nombre $< 1$, donc signe MOINS ($1 - v_S/c$) !"}
$$f_R = \dfrac{f_E}{1 - \dfrac{v_S}{c}} \quad (\text{rapprochement}) \qquad ; \qquad f_R = \dfrac{f_E}{1 + \dfrac{v_S}{c}} \quad (\text{éloignement})$$
:::

:::methode[Exploiter un radar Doppler (cinémomètre / échographie) ou un spectre d'étoile]
- **Radar / Échographie Doppler ($v \ll c$)** : l'onde subit un **aller-retour** (réflexion sur la cible mobile), ce qui introduit un **facteur $2$** :
$$|\Delta f| = |f_R - f_E| \approx \dfrac{2\,v}{c}\,f_E \quad \Longrightarrow \quad v = \dfrac{c \cdot |\Delta f|}{2 f_E}$$
*(Si le faisceau fait un angle $\theta$ avec la direction du mouvement : $|\Delta f| = \dfrac{2\,v\cos\theta}{c}\,f_E$.)*
- **Astrophysique (effet Doppler-Fizeau)** : à partir du décalage en longueur d'onde d'une raie spectrale connue ($\lambda_E$), on mesure la vitesse radiale de l'étoile ou de la galaxie :
$$\dfrac{|\lambda_R - \lambda_E|}{\lambda_E} = \dfrac{v}{c}$$
:::

:::attention[Onde sonore vs onde électromagnétique]
Vérifier systématiquement la nature de l'onde avant de choisir $c$ : pour le **son**, $c \approx 340\ \mathrm{m\cdot s^{-1}}$ ; pour un **radar ou la lumière**, $c = 3{,}00 \times 10^8\ \mathrm{m\cdot s^{-1}}$. Et ne pas oublier la conversion $1\ \mathrm{m\cdot s^{-1}} = 3{,}6\ \mathrm{km\cdot h^{-1}}$.
:::
