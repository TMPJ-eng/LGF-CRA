---
title: "Mouvement dans un champ uniforme"
subject: physique-chimie
chapterSlug: champ-uniforme
chapterNumber: 12
subtitle: "Chute libre dans un champ de pesanteur uniforme, primitives et équations horaires, trajectoire parabolique, portée et flèche, particule dans un champ électrique uniforme et approche énergétique"
estimatedMinutes: 55
sourceScope: lgf
prerequisites:
  - "Deuxième loi de Newton et cinématique vectorielle (Terminale Ch.11)"
  - "Primitives de fonctions polynômes : primitive de $0$, $k$ et $at$ (Maths)"
  - "Travail d'une force constante, énergie cinétique et énergie potentielle de pesanteur (Première)"
keyNotions:
  - "Champ de pesanteur uniforme (chute libre)"
  - "Équations horaires de vitesse et de position"
  - "Équation de la trajectoire parabolique"
  - "Flèche (sommet) et portée horizontale"
  - "Condensateur plan et force électrostatique qE"
  - "Conservation de l'énergie mécanique et théorème de l'énergie cinétique"
sourceDocs:
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 12/Mouvement_champ_uniforme_annote.pdf"
  - "LGF/document/Physique Chimie/Physique Chimie/Chapitre 12/Fiche Méthode - Primitive d'une fonction.pdf"
---

## 1. Mouvement dans un champ de pesanteur uniforme

:::prerequis[Vu en Première & Maths — Primitives utiles en mécanique]
Trouver la **primitive** d'une fonction $f(t)$, c'est trouver la fonction $F(t)$ dont la dérivée vaut $f(t)$, **à une constante $C$ près** fixée par les **conditions initiales à $t = 0$** :
- Primitive de $0$ $\longrightarrow C$
- Primitive d'une constante $a$ $\longrightarrow a t + C$
- Primitive de $a t + b$ $\longrightarrow \dfrac{1}{2} a t^2 + b t + C$
:::

:::methode[Établir les équations horaires d'un projectile (rédaction complète Bac)]
1. **Système** : projectile de masse $m$. **Référentiel** : terrestre supposé galiléen, repère $(O, x, z)$ avec $(Oz)$ vertical ascendant.
2. **Bilan des forces** : le poids $\vec{P} = m\vec{g}$ uniquement (frottements de l'air et poussée d'Archimède négligés $\implies$ **chute libre**).
3. **2e loi de Newton** : $m\vec{a} = m\vec{g} \implies \vec{a} = \vec{g}$ (indépendant de $m$ !), donc :
$$a_x(t) = 0 \qquad \text{et} \qquad a_z(t) = -g$$
4. **1re intégration (vecteur vitesse)** avec $\vec{v}_0\begin{pmatrix}v_0\cos\alpha\\v_0\sin\alpha\end{pmatrix}$ à $t=0$ :
$$v_x(t) = v_0\cos\alpha \qquad \text{et} \qquad v_z(t) = -g t + v_0\sin\alpha$$
*(Le mouvement projeté sur $(Ox)$ est **rectiligne uniforme** ; sur $(Oz)$ il est **rectiligne uniformément varié**.)*
5. **2e intégration (vecteur position)** avec $\overrightarrow{OM}_0\begin{pmatrix}x_0\\z_0\end{pmatrix}$ à $t=0$ :
$$x(t) = (v_0\cos\alpha) t + x_0 \qquad \text{et} \qquad z(t) = -\dfrac{1}{2} g t^2 + (v_0\sin\alpha) t + z_0$$
:::

:::formule[Équation de la trajectoire parabolique]{usage="Calculer l'altitude $z$ pour une abscisse $x$ donnée (passage au-dessus d'un filet, tir au panier, point d'impact)" units="$x, z, z_0$ en $\mathrm{m}$ ; $v_0$ en $\mathrm{m\cdot s^{-1}}$ ; $g = 9{,}81\ \mathrm{m\cdot s^{-2}}$" trap="Ne jamais réciter cette formule sans vérifier $x_0 = 0$ et l'orientation de l'axe $(Oz)$ ! Il est toujours plus sûr de la retrouver en 2 lignes en remplaçant $t = \frac{x}{v_0\cos\alpha}$ dans $z(t)$"}
Pour $x_0 = 0$ et $\cos\alpha \ne 0$, en éliminant $t = \dfrac{x}{v_0\cos\alpha}$ :
$$z(x) = -\dfrac{g}{2 v_0^2 \cos^2\alpha}\,x^2 + (\tan\alpha)\,x + z_0$$
:::

:::definition[Flèche (sommet $S$) et portée ($x_P$)]
- **Flèche (altitude maximale au sommet $S$)** : au sommet, la composante verticale de la vitesse s'annule :
$$v_z(t_S) = 0 \iff -g t_S + v_0\sin\alpha = 0 \iff t_S = \dfrac{v_0\sin\alpha}{g}$$
On remplace ensuite $t_S$ dans $z(t)$ pour obtenir $z_S = z(t_S)$. **Attention** : au sommet, la vitesse $v_S = v_0\cos\alpha$ n'est **pas** nulle !
- **Portée (impact au sol $z = 0$)** : on résout $z(t_P) = 0$ (en gardant la solution $t_P > 0$), puis $x_P = x(t_P)$. Pour un tir depuis le sol ($z_0 = 0$), $x_P = \dfrac{v_0^2 \sin(2\alpha)}{g}$, maximale pour **$\alpha = 45^\circ$**.
:::

## 2. Particule chargée dans un champ électrique uniforme

:::formule[Force électrostatique et champ uniforme dans un condensateur plan]{usage="Étudier l'accélération (canon à électrons) ou la déviation parabolique d'un électron ou d'un ion entre deux plaques planes parallèles" units="$F_e$ en $\mathrm{N}$ ; $q$ en $\mathrm{C}$ ($e = 1{,}60 \times 10^{-19}\ \mathrm{C}$) ; $E$ en $\mathrm{V\cdot m^{-1}}$ ; $U$ en $\mathrm{V}$ ; $d$ en $\mathrm{m}$" trap="Le vecteur $\vec{E}$ est dirigé de la plaque POSITIVE (+) vers la plaque NÉGATIVE (−). Pour un électron ($q = -e < 0$), $\vec{F}_e = q\vec{E}$ est de sens OPPOSÉ à $\vec{E}$ (il est attiré par la plaque positive) !"}
$$\vec{F}_e = q\,\vec{E} \qquad ; \qquad E = \dfrac{|U|}{d} \qquad ; \qquad \vec{a} = \dfrac{q}{m}\,\vec{E}$$
*(À la sortie du condensateur, $\vec{E} = \vec{0}$, donc d'après la 1re loi de Newton le mouvement redevient **rectiligne uniforme** selon la tangente de sortie !)*
:::

:::attention[Pourquoi néglige-t-on le poids devant la force électrostatique ?]
Pour un électron ($m = 9{,}11 \times 10^{-31}\ \mathrm{kg}$) dans un champ $E = 10^4\ \mathrm{V\cdot m^{-1}}$ : $P = mg \approx 9 \times 10^{-30}\ \mathrm{N}$ contre $F_e = eE \approx 1{,}6 \times 10^{-15}\ \mathrm{N}$, soit $F_e / P \approx 10^{14} \gg 1$ !
:::

## 3. Approche énergétique (raccourci ultra-puissant au Bac)

:::formule[Conservation de l'énergie mécanique et théorème de l'énergie cinétique]{usage="Calculer directement la valeur de la vitesse finale $v_B$ sans passer par les équations horaires ni le temps $t$" units="$E_c, E_{pp}, E_m$ en $\mathrm{J}$ ; $1\ \mathrm{eV} = 1{,}60 \times 10^{-19}\ \mathrm{J}$" trap="Attention au signe de $q U_{AB}$ : un électron ($q < 0$) accélère vers les potentiels CROISSANTS ($U_{AB} = V_A - V_B < 0$, donc $q U_{AB} > 0$)"}
- **Pesanteur (sans frottements)** : $\Delta E_m = 0 \implies \dfrac{1}{2}m v_B^2 + m g z_B = \dfrac{1}{2}m v_A^2 + m g z_A \implies v_B = \sqrt{v_A^2 + 2g(z_A - z_B)}$
- **Champ électrique (poids négligé)** : $\Delta E_c = \dfrac{1}{2}m v_B^2 - \dfrac{1}{2}m v_A^2 = q \cdot U_{AB}$
:::
