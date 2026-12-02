---
title: "Mouvement dans un champ uniforme"
subject: physique-chimie
chapterSlug: champ-uniforme
chapterNumber: 12
subtitle: "Chute libre dans un champ de pesanteur uniforme, équations horaires par primitives, trajectoire parabolique, portée, flèche et particule dans un champ électrique uniforme"
estimatedMinutes: 50
sourceScope: lgf
prerequisites:
  - "Deuxième loi de Newton et dérivation vectorielle (Terminale Ch.11)"
  - "Primitives d'un polynôme et conditions initiales (Maths)"
  - "Travail d'une force constante et énergie mécanique (Première)"
keyNotions:
  - "Champ de pesanteur uniforme"
  - "Équations horaires de vitesse et de position"
  - "Équation de la trajectoire parabolique"
  - "Flèche (sommet) et portée"
  - "Particule chargée dans un champ électrique uniforme"
  - "Conservation de l'énergie mécanique"
sourceDocs:
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 12/Mouvement_champ_uniforme_annote.pdf"
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 12/Fiche Méthode - Primitive d'une fonction.pdf"
---

## Mouvement dans un champ de pesanteur uniforme

:::prerequis[Vu en Première]
En l'absence de frottements, l'énergie mécanique $E_m = E_c + E_{pp} = \dfrac{1}{2}mv^2 + mgz$ se **conserve** ($\Delta E_m = 0$). La primitive de $0$ est une constante $C$, celle d'une constante $a$ est $at + C$, et celle de $at$ est $\dfrac{1}{2}at^2 + C$.
:::

:::methode[Établir les équations horaires d'un projectile (rédaction type Bac)]
1. **Système** : projectile de masse $m$. **Référentiel** : terrestre, supposé galiléen, muni d'un repère $(O, x, z)$ avec $(Oz)$ vertical ascendant.
2. **Bilan des forces** : uniquement le poids $\vec{P} = m\vec{g}$ (frottements et poussée d'Archimède négligés).
3. **2e loi de Newton** : $m\vec{a} = m\vec{g} \implies \vec{a} = \vec{g}$, soit $a_x(t) = 0$ et $a_z(t) = -g$.
4. **Intégration (primitives)** avec les conditions initiales $\vec{v}_0\begin{pmatrix}v_0\cos\alpha\\v_0\sin\alpha\end{pmatrix}$ et $\overrightarrow{OM}_0\begin{pmatrix}x_0\\z_0\end{pmatrix}$ :
   - Vitesse : $v_x(t) = v_0\cos\alpha$ et $v_z(t) = -gt + v_0\sin\alpha$.
   - Position : $x(t) = (v_0\cos\alpha)t + x_0$ et $z(t) = -\dfrac{1}{2}gt^2 + (v_0\sin\alpha)t + z_0$.
:::

:::formule[Équation de la trajectoire parabolique]{usage="Trouver l'altitude $z$ en fonction de l'abscisse $x$ (vérifier si une balle passe au-dessus d'un filet ou d'un mur, trouver la portée)" units="$x, z, z_0$ en $\mathrm{m}$, $v_0$ en $\mathrm{m\cdot s^{-1}}$, $g$ en $\mathrm{m\cdot s^{-2}}$, $\alpha$ en degrés ou radians" trap="Ne jamais apprendre cette équation par cœur sans savoir la redémontrer en éliminant $t = \frac{x-x_0}{v_0\cos\alpha}$ ! Attention au facteur $\frac{1}{2}$ et au signe $-$ devant $g$"}
Pour un tir depuis $(0 ; z_0)$ avec $\cos\alpha \ne 0$ :
$$z(x) = -\dfrac{g}{2 v_0^2 \cos^2\alpha}\,x^2 + (\tan\alpha)\,x + z_0$$
:::

:::definition[Flèche (sommet $S$) et portée ($P$)]
- **Flèche** (altitude maximale au sommet $S$) : la vitesse verticale s'annule : **$v_z(t_S) = 0 \implies t_S = \dfrac{v_0\sin\alpha}{g}$** (attention : la vitesse $v(t_S) = v_0\cos\alpha$ n'est **pas** nulle !).
- **Portée** (impact au sol $z = 0$) : résoudre $z(t_P) = 0$ (ou $z(x_P) = 0$). Pour $z_0 = 0$, $x_P = \dfrac{v_0^2 \sin(2\alpha)}{g}$ (maximale pour $\alpha = 45^\circ$).
:::

## Particule chargée dans un champ électrique uniforme

:::formule[Force électrostatique et accélération entre deux plaques planes]{usage="Étudier la déviation ou l'accélération d'un électron ou d'un ion dans un condensateur plan (champ uniforme $\vec{E}$)" units="$F_e$ en $\mathrm{N}$, $q$ en $\mathrm{C}$, $E$ en $\mathrm{V\cdot m^{-1}}$, $U$ en $\mathrm{V}$, $d$ en $\mathrm{m}$" trap="Le champ $\vec{E}$ est dirigé de la plaque POSITIVE vers la plaque NÉGATIVE ($E = \frac{|U|}{d}$). Si $q < 0$ (électron), $\vec{F}_e = q\vec{E}$ est de sens OPPOSÉ à $\vec{E}$ !"}
$$\vec{F}_e = q\vec{E} \qquad ; \qquad E = \dfrac{|U|}{d} \qquad ; \qquad \vec{a} = \dfrac{q}{m}\vec{E}$$
:::

:::attention[Poids négligeable devant la force électrique]
Pour un électron ou un proton dans un condensateur, le rapport $F_e / P$ dépasse généralement $10^{10}$ : on néglige systématiquement le poids devant la force électrostatique $\vec{F}_e$ (après l'avoir justifié ou si l'énoncé le précise).
:::

:::formule[Approche énergétique (énergie mécanique et théorème de l'énergie cinétique)]{usage="Calculer rapidement la vitesse finale d'un projectile ou d'une particule chargée accélérée sous une tension $U$" units="$E_c, E_{pp}, E_m$ en $\mathrm{J}$ ; $m$ en $\mathrm{kg}$ ; $v$ en $\mathrm{m\cdot s^{-1}}$ ; $q$ en $\mathrm{C}$ ; $U$ en $\mathrm{V}$" trap="Attention au signe de $q U_{AB}$ : pour un électron ($q = -e < 0$), il accélère vers les potentiels CROISSANTS ($U_{AB} = V_A - V_B < 0 \implies qU_{AB} > 0$)"}
$$\text{Pesanteur (sans frottements) : } \dfrac{1}{2}m v_B^2 + m g z_B = \dfrac{1}{2}m v_A^2 + m g z_A$$
$$\text{Champ électrique : } \Delta E_c = \dfrac{1}{2}m v_B^2 - \dfrac{1}{2}m v_A^2 = q \cdot U_{AB}$$
:::
