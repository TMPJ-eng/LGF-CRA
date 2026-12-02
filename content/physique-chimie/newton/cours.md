---
title: "Mouvement et deuxième loi de Newton"
subject: physique-chimie
chapterSlug: newton
chapterNumber: 11
subtitle: "Cinématique (position, vitesse, accélération), repère de Frenet, référentiels galiléens, deuxième loi de Newton, satellites en orbite circulaire, satellite géostationnaire et les trois lois de Kepler"
estimatedMinutes: 55
sourceScope: lgf
prerequisites:
  - "Variation du vecteur vitesse $\\Delta\\vec{v}$ et première loi de Newton (Première)"
  - "Force d'interaction gravitationnelle (Seconde / Première)"
  - "Dérivation d'une fonction du temps (Maths)"
keyNotions:
  - "Vecteurs position, vitesse et accélération"
  - "Mouvement rectiligne accéléré, uniforme ou décéléré"
  - "Repère de Frenet (a_T et a_N)"
  - "Deuxième loi de Newton (PFD)"
  - "Satellite en orbite circulaire uniforme"
  - "Les 3 lois de Kepler et satellite géostationnaire"
sourceDocs:
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 11/T°Chap11 Mouvement et deuxième loi de Newton.pdf"
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 11/T°Chap11TP2 Mouvement du satellite Galileo.pdf"
---

## 1. Cinématique : vecteurs position, vitesse et accélération

:::prerequis[Vu en Première]
Le mouvement d'un solide est modélisé par celui de son **centre de masse $G$** dans un **référentiel** muni d'un repère d'espace et d'une horloge.
- **1re loi de Newton (principe d'inertie)** : dans un référentiel galiléen, $\sum\vec{F}_{\text{ext}} = \vec{0} \iff \vec{v}_G = \overrightarrow{\text{cte}}$ (repos ou mouvement rectiligne uniforme).
:::

:::formule[Vecteurs vitesse et accélération en coordonnées cartésiennes]{usage="Passer des équations horaires $(x(t), y(t), z(t))$ aux composantes de la vitesse et de l'accélération par dérivation" units="$OM$ en $\mathrm{m}$ ; $v$ en $\mathrm{m\cdot s^{-1}}$ ; $a$ en $\mathrm{m\cdot s^{-2}}$ ; $t$ en $\mathrm{s}$" trap="La norme du vecteur accélération vaut $\|\vec{a}\| = \sqrt{a_x^2 + a_y^2 + a_z^2}$, ce qui est DIFFÉRENT de $\frac{\mathrm{d}v}{\mathrm{d}t}$ dès que la trajectoire est courbe !"}
$$\vec{v}(t) = \dfrac{\mathrm{d}\overrightarrow{OM}}{\mathrm{d}t} \begin{pmatrix}\dot{x}\\\dot{y}\\\dot{z}\end{pmatrix} \qquad ; \qquad \vec{a}(t) = \dfrac{\mathrm{d}\vec{v}}{\mathrm{d}t} = \dfrac{\mathrm{d}^2\overrightarrow{OM}}{\mathrm{d}t^2} \begin{pmatrix}\ddot{x}\\\ddot{y}\\\ddot{z}\end{pmatrix}$$
- **Mouvement accéléré** : $\vec{a}\cdot\vec{v} > 0$ ($\vec{a}$ et $\vec{v}$ dans le même sens en rectiligne).
- **Mouvement décéléré (freiné)** : $\vec{a}\cdot\vec{v} < 0$ ($\vec{a}$ et $\vec{v}$ de sens opposés en rectiligne).
:::

:::formule[Accélération dans le repère de Frenet $(\vec{u}_T, \vec{u}_N)$]{usage="Décrire facilement un mouvement circulaire de rayon $r$ (satellites, planètes, virages)" units="$a_T$ et $a_N$ en $\mathrm{m\cdot s^{-2}}$ ; $v$ en $\mathrm{m\cdot s^{-1}}$ ; $r$ en $\mathrm{m}$" trap="$\vec{u}_N$ est TOUJOURS dirigé vers l'INTÉRIEUR (le centre du cercle). Pour un mouvement circulaire uniforme, $a_T = 0$ mais $a_N = \frac{v^2}{r} \ne 0$ (accélération centripète) !"}
$$\vec{a} = a_T\,\vec{u}_T + a_N\,\vec{u}_N = \dfrac{\mathrm{d}v}{\mathrm{d}t}\,\vec{u}_T + \dfrac{v^2}{r}\,\vec{u}_N$$
:::

## 2. Deuxième loi de Newton et choix du référentiel

| Référentiel galiléen | Origine et axes | Utilisation typique au Bac |
|---|---|---|
| **Terrestre** | Lié au sol terrestre | Chute libre, projectile, skieur, voiture |
| **Géocentrique** | Centre de la Terre, axes vers 3 étoiles lointaines | Satellites artificiels (Galileo, ISS), Lune |
| **Héliocentrique** | Centre du Soleil, axes vers 3 étoiles lointaines | Planètes, sondes interplanétaires, comètes |

:::formule[Deuxième loi de Newton (PFD)]{usage="Relier la résultante des forces extérieures à l'accélération du centre de masse" units="$F$ en $\mathrm{N}$ ; $m$ en $\mathrm{kg}$ ; $a$ en $\mathrm{m\cdot s^{-2}}$" trap="Au Bac, TOUJOURS annoncer dans l'ordre : 1) le système, 2) le référentiel supposé galiléen, 3) le bilan des forces, 4) la 2e loi de Newton"}
$$\sum \vec{F}_{\text{ext}} = m \cdot \vec{a}$$
:::

## 3. Satellites en orbite circulaire et les 3 lois de Kepler

:::methode[Démonstration complète du mouvement d'un satellite (exigible par cœur au Bac)]
1. **Système** : satellite de masse $m$. **Référentiel** : géocentrique (supposé galiléen).
2. **Force unique** : interaction gravitationnelle $\vec{F}_{T/S} = G\dfrac{M_T m}{r^2}\,\vec{u}_N$ avec **$r = R_T + h$** (converti en mètres !).
3. **2e loi de Newton** : $m\vec{a} = G\dfrac{M_T m}{r^2}\,\vec{u}_N \implies \vec{a} = G\dfrac{M_T}{r^2}\,\vec{u}_N$ (indépendante de $m$ !).
4. **Projection dans Frenet** :
   - Sur $\vec{u}_T$ : $a_T = \dfrac{\mathrm{d}v}{\mathrm{d}t} = 0 \implies v = \text{cte}$ (**mouvement circulaire uniforme**).
   - Sur $\vec{u}_N$ : $a_N = \dfrac{v^2}{r} = G\dfrac{M_T}{r^2} \implies \mathbf{v = \sqrt{\dfrac{G M_T}{r}}}$.
5. **Période de révolution** : un tour mesure $2\pi r$ à vitesse $v$, donc $\mathbf{T = \dfrac{2\pi r}{v} = 2\pi\sqrt{\dfrac{r^3}{G M_T}}}$.
:::

:::theoreme[Les trois lois de Kepler (mouvement des planètes et satellites)]
1. **1re loi (loi des orbites)** : Dans le référentiel héliocentrique, la trajectoire d'une planète est une **ellipse** dont le centre du Soleil occupe l'un des deux foyers.
2. **2e loi (loi des aires)** : Le segment Soleil-planète balaie des **aires égales pendant des durées égales** $\implies$ la planète accélère lorsqu'elle se rapproche du Soleil (périhélie) et ralentit lorsqu'elle s'éloigne (aphélie).
3. **3e loi (loi des périodes)** : Pour toutes les planètes autour d'un même astre de masse $M$, le rapport $\dfrac{T^2}{a^3}$ (où $a$ est le demi-grand axe, égal à $r$ pour un cercle) est une constante ne dépendant que de $M$.
:::

:::formule[Troisième loi de Kepler (cas circulaire)]{usage="Relier $T$ et $r$ pour un satellite, comparer deux satellites d'une même planète ou peser un astre de masse $M$" units="$T$ en $\mathrm{s}$ ; $r$ en $\mathrm{m}$ ; $G = 6{,}67 \times 10^{-11}\ \mathrm{m^3\cdot kg^{-1}\cdot s^{-2}}$ ; $M$ en $\mathrm{kg}$" trap="Ne JAMAIS oublier d'ajouter le rayon de la planète ($r = R + h$) et de convertir $r$ en mètres et $T$ en secondes ($1\ \mathrm{jour} = 86\,400\ \mathrm{s}$) !"}
$$\dfrac{T^2}{r^3} = \dfrac{4\pi^2}{G \cdot M} \qquad \Longrightarrow \qquad M = \dfrac{4\pi^2 r^3}{G T^2}$$
:::

:::attention[Les 3 conditions d'un satellite géostationnaire]
Un satellite paraît immobile au-dessus d'un point de la Terre si et seulement si :
1. Son orbite est circulaire dans le **plan de l'équateur** ;
2. Il tourne dans le **même sens** que la Terre (d'ouest en est) ;
3. Sa période vaut exactement un jour sidéral $T = 23\ \mathrm{h}\ 56\ \mathrm{min}\ 4\ \mathrm{s} \approx 86\,164\ \mathrm{s}$, ce qui impose une **unique** altitude $h \approx 35\,800\ \mathrm{km}$.
:::
