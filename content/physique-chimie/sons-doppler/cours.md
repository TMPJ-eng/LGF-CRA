---
title: "Sons, intensité sonore et effet Doppler"
subject: physique-chimie
chapterSlug: sons-doppler
chapterNumber: 17
subtitle: "Intensité sonore, niveau d'intensité sonore en décibels, additivité des intensités, atténuation géométrique et par absorption, effet Doppler, cinémomètre radar et décalage Doppler-Fizeau"
estimatedMinutes: 65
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
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 17/T°Chap17TP1 L’effet Doppler.pdf"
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

*Source ponctuelle isotrope :* l'onde se propage dans toutes les directions sur une sphère de rayon $R$ et de surface $S = 4\pi R^2$, donc $I = \dfrac{P}{4\pi R^2}$. Le niveau sonore $L$ se mesure avec un **sonomètre**.
:::

:::methode[Additionner deux sources de niveaux sonores différents ($L_1 \neq L_2$)]
On ne fait **jamais** $L_1 + L_2$. On suit toujours les 3 étapes :
1. Convertir chaque niveau en intensité sonore : $I_1 = I_0 \cdot 10^{L_1/10}$ et $I_2 = I_0 \cdot 10^{L_2/10}$.
2. Additionner les intensités : $I_{\text{tot}} = I_1 + I_2$.
3. Repasser en décibels : $L_{\text{tot}} = 10\log\!\left(\dfrac{I_{\text{tot}}}{I_0}\right)$.

*Exemple du cours :* deux guitares jouent à $L_1 = 75\ \mathrm{dB}$ ($I_1 = 3{,}16 \times 10^{-5}\ \mathrm{W\cdot m^{-2}}$) et $L_2 = 70\ \mathrm{dB}$ ($I_2 = 1{,}00 \times 10^{-5}\ \mathrm{W\cdot m^{-2}}$). On obtient $I_{\text{tot}} = 4{,}16 \times 10^{-5}\ \mathrm{W\cdot m^{-2}}$, soit $L_{\text{tot}} = 10\log(4{,}16 \times 10^{7}) \approx \mathbf{76{,}2\ \mathrm{dB}}$ (la source la plus intense domine).
:::

### Règles d'or de l'échelle des décibels (à connaître par cœur)

| Opération physique | Effet sur l'intensité $I$ | Effet sur le niveau sonore $L$ | Justification mathématique |
|---|---|---|---|
| **2 sources identiques** | $I' = 2\,I$ | **$L' = L + 3\ \mathrm{dB}$** | $10\log(2) \approx 3{,}0\ \mathrm{dB}$ |
| **10 sources identiques** | $I' = 10\,I$ | **$L' = L + 10\ \mathrm{dB}$** | $10\log(10) = 10\ \mathrm{dB}$ |
| **Distance $d$ doublée** (source ponctuelle) | $I' = I / 4$ | **$L' = L - 6\ \mathrm{dB}$** | $I = \frac{P}{4\pi d^2} \implies -10\log(4) \approx -6{,}0\ \mathrm{dB}$ |
| **Distance $d$ multipliée par $10$** | $I' = I / 100$ | **$L' = L - 20\ \mathrm{dB}$** | $-10\log(100) = -20\ \mathrm{dB}$ |

*Repères auditifs :* $0\ \mathrm{dB}$ = seuil d'audibilité ($I_0 = 10^{-12}\ \mathrm{W\cdot m^{-2}}$) ; $85\ \mathrm{dB}$ = seuil de risque ; $90\ \mathrm{dB}$ = seuil de danger ; $120\ \mathrm{dB}$ = seuil de douleur ($I_{\max} = 1\ \mathrm{W\cdot m^{-2}}$).

:::formule[Atténuation sonore $A$ (géométrique et par absorption)]{usage="Calculer la perte de niveau sonore entre deux distances ou à la traversée d'une paroi isolante" units="$A, L_1, L_2$ en $\mathrm{dB}$ ; $d_1, d_2$ en $\mathrm{m}$" trap="En champ libre (source ponctuelle isotrope sans absorption), $I_1/I_2 = (d_2/d_1)^2$, d'où $A_{\text{géom}} = 20\log(d_2/d_1)$ (attention au facteur $20$, pas $10$ !)"}
$$A = L - L' = 10\log\!\left(\dfrac{I}{I'}\right) \qquad ; \qquad A_{\text{géom}} = 20\log\!\left(\dfrac{d_2}{d_1}\right)$$

- **Atténuation géométrique** : lors de la propagation, l'énergie se répartit sur une surface $S = 4\pi R^2$ de plus en plus grande, donc $I$ et $L$ diminuent ($-6\ \mathrm{dB}$ si $R$ double).
- **Atténuation par absorption** : à la traversée d'un matériau ou d'un obstacle (mur, porte, bouchons d'oreille), une partie de l'onde incidente est réfléchie et une autre est absorbée, donc $I_{\text{transmise}} < I_{\text{incidente}}$ et $A = L_{\text{incident}} - L_{\text{transmis}} > 0$.
:::

## 2. Effet Doppler et mesure de vitesse

:::definition[Origine physique de l'effet Doppler]
L'**effet Doppler** (décrit par Christian Doppler en 1842 pour le son, confirmé par Buys Ballot en 1845, et étendu à la lumière par Hippolyte Fizeau en 1848) est le décalage de fréquence (et de longueur d'onde) entre l'onde émise et l'onde reçue lorsque la distance entre l'émetteur et le récepteur varie au cours du temps :
- **La source s'approche** : les fronts d'onde sont **comprimés** $\implies \lambda_R < \lambda_E \implies \mathbf{f_R > f_E}$ (son plus **aigu** ; lumière décalée vers le **bleu / blueshift**).
- **La source s'éloigne** : les fronts d'onde sont **étirés** $\implies \lambda_R > \lambda_E \implies \mathbf{f_R < f_E}$ (son plus **grave** ; lumière décalée vers le **rouge / redshift**).
:::

:::methode[Démonstration exigible au Bac : établir $f_R$ et $\Delta f$ (source en approche)]
Une source $S$ se rapproche à la vitesse $v < v_{\text{onde}}$ d'un récepteur fixe $R$ en émettant des bips de période $T_E = 1/f_E$ :
1. **Si la source était immobile**, la distance entre deux bips consécutifs serait $\lambda_E = v_{\text{onde}} \cdot T_E$.
2. **Déplacement de la source** : pendant la durée $T_E$, la source parcourt la distance $d = v \cdot T_E$ dans le sens de propagation.
3. **Longueur d'onde reçue** : quand le 2e bip est émis, l'écart entre les deux bips n'est plus que $\lambda_R = \lambda_E - d = (v_{\text{onde}} - v)\,T_E$.
4. **Passage aux périodes** : les deux bips se propagent à la même vitesse $v_{\text{onde}}$, donc $\lambda_R = v_{\text{onde}} \cdot T_R$. En divisant par $v_{\text{onde}}$ :
$$T_R = T_E \cdot \dfrac{v_{\text{onde}} - v}{v_{\text{onde}}} < T_E$$

5. **Passage aux fréquences ($f = 1/T$)** :
$$f_R = f_E \cdot \dfrac{v_{\text{onde}}}{v_{\text{onde}} - v} = \dfrac{f_E}{1 - \dfrac{v}{v_{\text{onde}}}}$$

On en déduit le **décalage Doppler** $\Delta f = f_R - f_E$ :
$$\Delta f = f_E \left(\dfrac{v_{\text{onde}}}{v_{\text{onde}} - v} - 1\right) = f_E \cdot \dfrac{v}{v_{\text{onde}} - v} > 0$$

*(Pour un **éloignement**, on remplace $v$ par $-v$ : $f_R = f_E \cdot \dfrac{v_{\text{onde}}}{v_{\text{onde}} + v}$ et $\Delta f = -f_E \cdot \dfrac{v}{v_{\text{onde}} + v} < 0$.)*
:::

:::formule[Fréquence perçue par effet Doppler (source mobile, récepteur fixe)]{usage="Calculer la fréquence perçue $f_R$ ou la vitesse $v_S$ d'une sirène, d'un véhicule ou d'un astre" units="$f_R, f_E$ en $\mathrm{Hz}$ ; $v_S$ et $c$ dans la même unité ($\mathrm{m\cdot s^{-1}}$)" trap="Vérifier l'homogénéité : le rapport $v_S / c$ est sans dimension ! Moyen mnémotechnique : approche $\implies$ son plus AIGU ($f_R > f_E$) $\implies$ diviser par un nombre $< 1$, donc signe MOINS ($1 - v_S/c$)"}
$$f_R = \dfrac{f_E}{1 - \dfrac{v_S}{c}} \quad (\text{rapprochement}) \qquad ; \qquad f_R = \dfrac{f_E}{1 + \dfrac{v_S}{c}} \quad (\text{éloignement})$$

*Cas où la fréquence d'émission $f_E$ est inconnue :* si l'on mesure $f_1$ à l'approche et $f_2$ à l'éloignement d'une même source :
$$v_S = c \cdot \dfrac{f_1 - f_2}{f_1 + f_2}$$

:::

:::formule[Récepteur mobile (source fixe) & Décalage en longueur d'onde (astrophysique)]{usage="Calculer la fréquence perçue par un observateur mobile ou la vitesse radiale d'une étoile/galaxie à partir de son spectre (redshift / blueshift)" units="$v_R, v, c$ dans la même unité ; $\Delta\lambda, \lambda_0$ en $\mathrm{nm}$ ou $\mathrm{m}$" trap="Pour le récepteur mobile, la vitesse $v_R$ est au NUMÉRATEUR ($1 \pm v_R/c$), et non au dénominateur ! Pour la formule en longueur d'onde $\frac{\Delta\lambda}{\lambda_0} = \frac{v}{c}$, bien vérifier que $v \ll c$"}
$$f_R = f_E\left(1 \pm \dfrac{v_R}{c}\right) \quad (+ \text{ approche},\; - \text{ éloignement}) \qquad ; \qquad \dfrac{|\Delta\lambda|}{\lambda_0} = \dfrac{|\lambda_R - \lambda_0|}{\lambda_0} = \dfrac{v}{c} \quad (v \ll c)$$

:::

:::methode[Exploiter un radar Doppler, une échographie, un loch naval ou un spectre d'étoile]
- **Approximation $v \ll c$ (ondes électromagnétiques / astrophysique)** : comme $x = v/c \ll 1$, on utilise $\dfrac{1}{1 - x} \approx 1 + x$ (ex. Galaxie d'Andromède : $v \approx 300\ \mathrm{km\cdot s^{-1}}$, $x = 10^{-3} \ll 1$), ce qui donne :
$$|\Delta f| \approx f_E \cdot \dfrac{v}{c} \qquad \text{et} \qquad \dfrac{|\lambda_R - \lambda_E|}{\lambda_E} \approx \dfrac{v}{c}$$

*En astrophysique (effet Doppler-Fizeau)*, l'observation du décalage vers le rouge (*redshift*) des raies d'absorption des galaxies (Vesto Slipher 1917, Edwin Hubble 1929) a démontré l'expansion de l'Univers.
- **Radar routier / Échographie Doppler / Loch Doppler naval (réflexion sur cible mobile)** : l'onde subit un **aller-retour**, ce qui introduit un **facteur $2$** :
$$|\Delta f| = \dfrac{2\,v}{c}\,f_E \quad \Longrightarrow \quad v = \dfrac{c \cdot |\Delta f|}{2 f_E}$$

*(Si le faisceau fait un angle $\theta$ avec la direction du mouvement — radar à $\alpha = 25^\circ$, sonde échographique sur un vaisseau sanguin à $\theta = 45^\circ$ — on projette la vitesse : $|\Delta f| = \dfrac{2\,v\cos\theta}{c}\,f_E$.)*
:::

:::attention[Onde sonore vs ultrasonore vs électromagnétique]
Vérifier systématiquement la nature de l'onde et le milieu avant de choisir la célérité :
- **Son dans l'air** : $c \approx 340\ \mathrm{m\cdot s^{-1}}$ ;
- **Ultrasons dans l'eau (Loch Doppler) ou le sang (échographie)** : $c \approx 1{,}5 \times 10^3\ \mathrm{m\cdot s^{-1}}$ (sang : $1{,}57 \times 10^3\ \mathrm{m\cdot s^{-1}}$) ;
- **Radar radio ou lumière dans le vide** : $c = 3{,}00 \times 10^8\ \mathrm{m\cdot s^{-1}}$.

Et ne pas oublier la conversion : $1\ \mathrm{m\cdot s^{-1}} = 3{,}6\ \mathrm{km\cdot h^{-1}}$.
:::

## 3. TP & Protocoles expérimentaux du cours

### TP n°1 : L'effet Doppler — Mesurer la vitesse d'une moto sans radar

- **Contexte & problématique** : Un smartphone posé au bord d'une route limitée à $70\ \mathrm{km\cdot h^{-1}}$ enregistre le passage d'une moto (`moto.wav`). Comment déterminer sa vitesse alors que la fréquence propre $f_S$ du moteur est inconnue ? *(En introduction, le TP exploite aussi l'expérience historique de Christoph Buys Ballot en 1845 : des musiciens dans un train jouent un La $440\ \mathrm{Hz}$, perçu comme un La\# $466\ \mathrm{Hz}$ sur le quai à l'approche $\implies v = c(1 - f_S/f_1) \approx 19\ \mathrm{m\cdot s^{-1}} \approx 68\ \mathrm{km\cdot h^{-1}}$.)*
- **Protocole d'analyse spectrale (FFT) sous Regressi** :
  1. Ouvrir l'enregistrement `moto.wav` (`Fichier → Nouveau → Son`, puis `Traiter` et onglet `Fourier`).
  2. Cliquer sur `Temps` pour sélectionner une **fenêtre temporelle courte ($\approx 0{,}4\ \mathrm{s}$)** : d'abord pendant l'**approche** (entre $3{,}0\ \mathrm{s}$ et $3{,}6\ \mathrm{s}$), puis pendant l'**éloignement** (entre $5{,}0\ \mathrm{s}$ et $6{,}0\ \mathrm{s}$).
  3. Zoomer sur les basses fréquences ($0$ à $500\ \mathrm{Hz}$) avec la `Loupe`, car le son du moteur est grave ($\approx 200\ \mathrm{Hz}$).
  4. Afficher la fréquence du **pic fondamental** (premier grand pic le plus haut) : on relève $f_1$ à l'approche (ex. $f_1 \approx 220{,}7\ \mathrm{Hz}$) et $f_2$ à l'éloignement ($f_2 < f_1$).
- **Exploitation numérique** : comme $f_S$ est inconnue, on combine les deux relations $f_1 = \dfrac{f_S}{1 - v_S/c}$ et $f_2 = \dfrac{f_S}{1 + v_S/c}$ pour éliminer $f_S$ :
$$v_S = c \cdot \dfrac{f_1 - f_2}{f_1 + f_2} \qquad (c = 340\ \mathrm{m\cdot s^{-1}})$$

On convertit ensuite $v_S$ en $\mathrm{km\cdot h^{-1}}$ ($\times 3{,}6$) pour conclure sur le respect de la limitation de vitesse.
- **Validation & incertitudes (radar routier automatique)** : un radar routier émet des ondes radio de fréquence $f_0 = 34{,}3\ \mathrm{GHz}$ sous un angle réglementaire $\alpha = 25^\circ$ par rapport à la route :
$$\Delta f = \dfrac{2\,v\cos\alpha}{c}\,f_0 \qquad (c = 3{,}00 \times 10^8\ \mathrm{m\cdot s^{-1}})$$

Si le radar mesure $\Delta f$ avec une incertitude de $200\ \mathrm{Hz}$, un véhicule roulant à $92{,}0\ \mathrm{km\cdot h^{-1}}$ sur une route limitée à $90{,}0\ \mathrm{km\cdot h^{-1}}$ produit un écart $\Delta f_{92} - \Delta f_{90} \approx 115\ \mathrm{Hz} < 200\ \mathrm{Hz}$ : il n'est **pas flashé** (le seuil de déclenchement correspond à $\Delta f_{90} + 200\ \mathrm{Hz}$, soit environ $93{,}5\ \mathrm{km\cdot h^{-1}}$).

:::attention[Pièges d'ECE et du Bac sur le TP Doppler]
1. **Fenêtre temporelle trop large dans Regressi** : si la zone sélectionnée dépasse $\approx 0{,}5\ \mathrm{s}$ (ou englobe le passage devant le micro), la fréquence varie pendant l'analyse et les pics spectraux s'étalent, faussant la lecture.
2. **Harmonique vs fondamental** : toujours relever le **fondamental** (premier grand pic) et le même rang d'harmonique à l'approche et à l'éloignement.
3. **Mode de la calculatrice** : vérifier le mode **degrés** avant de calculer $\cos(25^\circ)$ ou $\cos(45^\circ)$.
4. **Incertitude de mesure** : ne jamais conclure à un dépassement ou un désaccord sans comparer l'écart à l'incertitude !
:::

## À connaître PAR CŒUR vs Donné au contrôle / au Bac

:::theoreme[À connaître PAR CŒUR (exigible sans document)]
- **Ondes sonores (prérequis)** : onde mécanique longitudinale (pas de propagation dans le vide), $\lambda = c \cdot T = \dfrac{c}{f}$, domaine audible **$20\ \mathrm{Hz}\text{–}20\ \mathrm{kHz}$** ; ordres de grandeur : $c_{\text{son}} \approx 340\ \mathrm{m\cdot s^{-1}}$ dans l'air et $c = 3{,}00 \times 10^8\ \mathrm{m\cdot s^{-1}}$ dans le vide.
- **Intensité sonore $I$ et niveau d'intensité sonore $L$** : $I = \dfrac{P}{S}$ (en $\mathrm{W\cdot m^{-2}}$, avec $S = 4\pi R^2$ pour une source ponctuelle isotrope) et **$L = 10\log\!\left(\dfrac{I}{I_0}\right) \iff I = I_0 \cdot 10^{L/10}$** (en $\mathrm{dB}$, logarithme décimal $\log$).
- **Additivité et règles d'or des décibels** : les niveaux $L$ ne s'additionnent **jamais**, seules les intensités $I$ s'additionnent ($I_{\text{tot}} = I_1 + I_2$) ; **$2$ sources identiques $\implies +3\ \mathrm{dB}$** ; **$10$ sources identiques $\implies +10\ \mathrm{dB}$** ; **distance doublée $\implies -6\ \mathrm{dB}$** ; **distance $\times 10 \implies -20\ \mathrm{dB}$**.
- **Atténuation sonore** : $A = L - L' = 10\log\!\left(\dfrac{I}{I'}\right)$ ; distinction entre **atténuation géométrique** ($A_{\text{géom}} = 20\log(d_2/d_1)$) et **atténuation par absorption** (traversée d'une paroi).
- **Effet Doppler (sens physique et démonstration exigible)** : approche $\implies$ compression des fronts d'onde $\implies \lambda_R < \lambda_E \implies f_R > f_E$ (son plus aigu / *blueshift*) ; éloignement $\implies \lambda_R > \lambda_E \implies f_R < f_E$ (son plus grave / *redshift*) ; **démonstration exigible** de $f_R = \dfrac{f_E}{1 \mp v_S/c}$ (source mobile, récepteur fixe) et $\Delta f = f_R - f_E$.
- **Conversions et calculatrice** : $1\ \mathrm{m\cdot s^{-1}} = 3{,}6\ \mathrm{km\cdot h^{-1}}$ ; vérifier le mode **degrés** avant de calculer $\cos\alpha$ ou $\cos\theta$.
:::

:::prerequis[Donné dans l'énoncé au contrôle / au Bac (à savoir exploiter)]
- **Seuil d'audibilité et repères** : $I_0 = 1{,}0 \times 10^{-12}\ \mathrm{W\cdot m^{-2}}$ (toujours rappelé dans le sujet), seuils réglementaires (risque $85\ \mathrm{dB}$, danger $90\ \mathrm{dB}$, douleur $120\ \mathrm{dB}$).
- **Célérités des ondes** : célérité du son dans l'air à la température de l'étude, célérité des ultrasons dans l'eau ou le sang ($\approx 1{,}5 \times 10^3\ \mathrm{m\cdot s^{-1}}$), célérité de la lumière dans le vide $c = 3{,}00 \times 10^8\ \mathrm{m\cdot s^{-1}}$.
- **Formules complexes d'effet Doppler** : les relations de double effet Doppler avec angle (radar routier $|\Delta f| = \dfrac{2\,v\cos\alpha}{c}\,f_E$, échographie Doppler, loch naval), le cas du récepteur mobile ou l'approximation astrophysique $\dfrac{|\Delta\lambda|}{\lambda_0} = \dfrac{v}{c}$ sont **généralement fournies** (ou guidées) dans le sujet — il faut savoir les inverser pour calculer $v$ et interpréter le signe.
- **Documents expérimentaux et incertitudes** : spectres FFT, longueurs d'onde au repos $\lambda_0$ des raies spectrales, et incertitudes de mesure de fréquence ou de vitesse.
:::
