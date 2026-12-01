---
title: "Mouvement et deuxième loi de Newton"
subject: physique-chimie
chapterSlug: newton
chapterNumber: 11
subtitle: "Vecteurs position, vitesse et accélération, repère de Frenet, deuxième loi de Newton, satellites en orbite circulaire et lois de Kepler"
estimatedMinutes: 50
sourceScope: lgf
prerequisites:
  - "Variation du vecteur vitesse et principe d'inertie (Première)"
  - "Force d'interaction gravitationnelle (Seconde / Première)"
keyNotions:
  - "Cinématique : position, vitesse, accélération"
  - "Repère de Frenet"
  - "Deuxième loi de Newton"
  - "Mouvement circulaire uniforme d'un satellite"
  - "Troisième loi de Kepler"
  - "Satellite géostationnaire"
sourceDocs:
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 11/T°Chap11 Mouvement et deuxième loi de Newton.pdf"
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 11/T°Chap11TP2 Mouvement du satellite Galileo.pdf"
---

## Cinématique : vecteurs vitesse, accélération et repère de Frenet

:::prerequis[Vu en Première]
Le vecteur vitesse $\vec{v}$ est toujours tangent à la trajectoire et orienté dans le sens du mouvement. D'après la première loi de Newton (principe d'inertie), dans un référentiel galiléen, si $\sum \vec{F}_{\text{ext}} = \vec{0}$, le mouvement est rectiligne uniforme ($\vec{v} = \overrightarrow{\text{cte}}$).
:::

:::formule[Vecteurs vitesse et accélération]{usage="Passer du vecteur position $\overrightarrow{OM}(t)$ à la vitesse $\vec{v}(t)$ puis à l'accélération $\vec{a}(t)$ par dérivation" units="$OM$ en $\mathrm{m}$, $v$ en $\mathrm{m\cdot s^{-1}}$, $a$ en $\mathrm{m\cdot s^{-2}}$, $t$ en $\mathrm{s}$" trap="Ne pas confondre la norme de l'accélération $\|\vec{a}\|$ avec la dérivée de la valeur de la vitesse $\frac{\mathrm{d}v}{\mathrm{d}t}$ : sur un cercle à vitesse constante, $\frac{\mathrm{d}v}{\mathrm{d}t} = 0$ mais $\|\vec{a}\| = \frac{v^2}{r} \ne 0$ !"}
$$\vec{v}(t) = \dfrac{\mathrm{d}\overrightarrow{OM}}{\mathrm{d}t} \qquad \text{et} \qquad \vec{a}(t) = \dfrac{\mathrm{d}\vec{v}}{\mathrm{d}t} = \dfrac{\mathrm{d}^2\overrightarrow{OM}}{\mathrm{d}t^2}$$
:::

:::formule[Accélération dans le repère de Frenet]{usage="Étudier un mouvement circulaire de rayon $r$ (satellites, planètes, virages)" units="$a_T$ et $a_N$ en $\mathrm{m\cdot s^{-2}}$, $v$ en $\mathrm{m\cdot s^{-1}}$, $r$ en $\mathrm{m}$" trap="Le vecteur normal $\vec{u}_N$ est TOUJOURS dirigé vers le CENTRE du cercle (centripète). Pour un mouvement circulaire uniforme, $a_T = 0$ donc $\vec{a} = \frac{v^2}{r}\vec{u}_N$"}
Dans la base locale $(\vec{u}_T, \vec{u}_N)$ attachée au mobile :
$$\vec{a} = a_T \vec{u}_T + a_N \vec{u}_N = \dfrac{\mathrm{d}v}{\mathrm{d}t}\vec{u}_T + \dfrac{v^2}{r}\vec{u}_N$$
:::

## Deuxième loi de Newton et satellites

:::formule[Deuxième loi de Newton (PFD)]{usage="Relier la somme des forces extérieures appliquées à un système de masse constante $m$ à l'accélération de son centre de masse" units="$F$ en $\mathrm{N}$, $m$ en $\mathrm{kg}$, $a$ en $\mathrm{m\cdot s^{-2}}$" trap="TOUJOURS préciser avant de l'appliquer : 1) le système étudié, 2) le référentiel supposé galiléen, 3) le bilan des forces extérieures !"}
Dans un référentiel galiléen, pour un système de masse $m$ constante :
$$\sum \vec{F}_{\text{ext}} = m \cdot \vec{a}$$
:::

:::methode[Étudier un satellite en orbite circulaire de rayon $r = R_T + h$ (incontournable Bac)]
1. **Système** : satellite de masse $m$. **Référentiel** : géocentrique (supposé galiléen).
2. **Force unique** : force gravitationnelle $\vec{F}_{T/S} = G \dfrac{M_T m}{r^2} \vec{u}_N$.
3. **2e loi de Newton** : $m\vec{a} = G\dfrac{M_T m}{r^2}\vec{u}_N \implies \vec{a} = G\dfrac{M_T}{r^2}\vec{u}_N$.
4. **Projection dans Frenet** :
   - Sur $\vec{u}_T$ : $\dfrac{\mathrm{d}v}{\mathrm{d}t} = 0 \implies v = \text{cte}$ (mouvement circulaire **uniforme**).
   - Sur $\vec{u}_N$ : $\dfrac{v^2}{r} = G\dfrac{M_T}{r^2} \implies v = \sqrt{\dfrac{G M_T}{r}}$.
5. **Période de révolution** : $T = \dfrac{2\pi r}{v} = 2\pi \sqrt{\dfrac{r^3}{G M_T}}$.
:::

:::formule[Troisième loi de Kepler (cas circulaire)]{usage="Relier la période de révolution $T$ au rayon orbital $r$ et déterminer la masse $M$ de l'astre attracteur" units="$T$ en $\mathrm{s}$, $r$ en $\mathrm{m}$, $G = 6{,}67 \times 10^{-11}\ \mathrm{m^3\cdot kg^{-1}\cdot s^{-2}}$, $M$ en $\mathrm{kg}$" trap="Ne pas confondre le rayon orbital $r = R_{\text{astre}} + h$ avec l'altitude $h$ seule ! Et penser à convertir $r$ en mètres et $T$ en secondes"}
$$\dfrac{T^2}{r^3} = \dfrac{4\pi^2}{G \cdot M}$$
:::

:::attention[Satellite géostationnaire]
Un satellite est **géostationnaire** s'il vérifie **3 conditions** : orbite dans le plan de l'équateur, sens de rotation identique à celui de la Terre, et période $T = T_{\text{Terre}} \approx 23\ \mathrm{h}\ 56\ \mathrm{min}\ 4\ \mathrm{s}$ (soit une altitude unique $h \approx 35\,800\ \mathrm{km}$).
:::
