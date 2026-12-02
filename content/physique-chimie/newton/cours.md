---
title: "Mouvement et deuxième loi de Newton"
subject: physique-chimie
chapterSlug: newton
chapterNumber: 11
subtitle: "Cinématique (position, vitesse, accélération), repère de Frenet, projection de vecteurs, lois de Newton, satellites en orbite circulaire, lois de Kepler et TP expérimentaux"
estimatedMinutes: 70
sourceScope: lgf
prerequisites:
  - "Variation du vecteur vitesse $\\Delta\\overrightarrow{v}$ et première loi de Newton (Première)"
  - "Force d'interaction gravitationnelle (Seconde / Première)"
  - "Dérivation d'une fonction du temps et trigonométrie dans le triangle rectangle (Maths)"
keyNotions:
  - "Vecteurs position, vitesse et accélération"
  - "Mouvement rectiligne accéléré, uniforme ou décéléré"
  - "Repère de Frenet (a_T et a_N)"
  - "Projection de vecteurs sur des axes et plan incliné"
  - "Lois de Newton (1re, 2e PFD et 3e)"
  - "Satellite en orbite circulaire uniforme et lois de Kepler"
  - "Chronophotographie, Python et TP Galileo"
sourceDocs:
  - "LGF/document/Physique Chimie/Chapitre 11/T°Chap11 Mouvement et deuxième loi de Newton.pdf"
  - "LGF/document/Physique Chimie/Chapitre 11/Fiche Méthode - Projection de vecteurs.pdf"
  - "LGF/document/Physique Chimie/Chapitre 11/T°Chap11TP1 Etude de mouvements.pdf"
  - "LGF/document/Physique Chimie/Chapitre 11/T°Chap11TP2 Mouvement du satellite Galileo.pdf"
---

## 1. Cinématique : vecteurs position, vitesse et accélération

:::prerequis[Vu en Première]
Le mouvement d'un solide est modélisé par celui de son **centre de masse $G$** dans un **référentiel** muni d'un repère d'espace $(O\,;\overrightarrow{i},\overrightarrow{j},\overrightarrow{k})$ et d'un repère de temps (horloge).
- **1re loi de Newton (principe d'inertie)** : dans un référentiel galiléen, $\sum\overrightarrow{F}_{\text{ext}} = \overrightarrow{0} \iff \overrightarrow{v}_G = \overrightarrow{\text{cte}}$ (repos ou mouvement rectiligne uniforme).
:::

:::formule[Vecteurs vitesse et accélération en coordonnées cartésiennes]{usage="Passer des équations horaires $(x(t), y(t), z(t))$ aux composantes de la vitesse et de l'accélération par dérivation" units="$OM$ en $\mathrm{m}$ ; $v$ en $\mathrm{m\cdot s^{-1}}$ ; $a$ en $\mathrm{m\cdot s^{-2}}$ ; $t$ en $\mathrm{s}$" trap="La norme du vecteur accélération vaut $\|\overrightarrow{a}\| = \sqrt{a_x^2 + a_y^2 + a_z^2}$, ce qui est DIFFÉRENT de $\frac{\mathrm{d}v}{\mathrm{d}t}$ dès que la trajectoire est courbe !"}
$$\overrightarrow{v}(t) = \dfrac{\mathrm{d}\overrightarrow{OM}}{\mathrm{d}t} \begin{pmatrix}\dot{x}\\\dot{y}\\\dot{z}\end{pmatrix} \qquad ; \qquad \overrightarrow{a}(t) = \dfrac{\mathrm{d}\overrightarrow{v}}{\mathrm{d}t} = \dfrac{\mathrm{d}^2\overrightarrow{OM}}{\mathrm{d}t^2} \begin{pmatrix}\ddot{x}\\\ddot{y}\\\ddot{z}\end{pmatrix}$$

- **Mouvement rectiligne uniforme** : $\overrightarrow{v} = \overrightarrow{\text{cte}}$ et $\overrightarrow{a} = \overrightarrow{0}$.
- **Mouvement rectiligne uniformément accéléré** : $\overrightarrow{a} = \overrightarrow{\text{cte}}$ dans le même sens que $\overrightarrow{v}$ ($\overrightarrow{a}\cdot\overrightarrow{v} > 0$).
- **Mouvement rectiligne uniformément ralenti (décéléré)** : $\overrightarrow{a} = \overrightarrow{\text{cte}}$ de sens opposé à $\overrightarrow{v}$ ($\overrightarrow{a}\cdot\overrightarrow{v} < 0$).

**Équations horaires d'un mouvement rectiligne uniformément varié (MRUV)** d'accélération constante $a_x$ :
$$v_x(t) = a_x\,t + v_{0x} \qquad ; \qquad x(t) = \dfrac{1}{2}\,a_x\,t^2 + v_{0x}\,t + x_0$$

:::

:::formule[Accélération dans le repère de Frenet $(\overrightarrow{u}_T, \overrightarrow{u}_N)$]{usage="Décrire facilement un mouvement circulaire de rayon $r$ (satellites, planètes, virages)" units="$a_T$ et $a_N$ en $\mathrm{m\cdot s^{-2}}$ ; $v$ en $\mathrm{m\cdot s^{-1}}$ ; $r$ en $\mathrm{m}$" trap="$\overrightarrow{u}_N$ est TOUJOURS dirigé vers l'INTÉRIEUR (le centre du cercle). Pour un mouvement circulaire uniforme, $a_T = 0$ mais $a_N = \frac{v^2}{r} \ne 0$ (accélération centripète) !"}
$$\overrightarrow{a} = a_T\,\overrightarrow{u}_T + a_N\,\overrightarrow{u}_N = \dfrac{\mathrm{d}v}{\mathrm{d}t}\,\overrightarrow{u}_T + \dfrac{v^2}{r}\,\overrightarrow{u}_N$$

- Si $v$ augmente ($a_T > 0$), $\overrightarrow{a}$ est orienté vers l'avant et l'intérieur ; si $v$ diminue ($a_T < 0$), $\overrightarrow{a}$ est orienté vers l'arrière et l'intérieur.
:::

## 2. Lois de Newton et choix du référentiel

| Référentiel galiléen | Origine et axes | Utilisation typique au Bac |
|---|---|---|
| **Terrestre** | Point immobile à la surface de la Terre (axes tournant avec elle) | Chute libre, projectile, skieur, voiture |
| **Géocentrique** | Centre de la Terre, axes vers 3 étoiles lointaines fixes | Satellites artificiels (Galileo, ISS), Lune |
| **Héliocentrique** | Centre du Soleil, axes vers 3 étoiles lointaines fixes | Planètes, sondes interplanétaires, comètes |

:::formule[Quantité de mouvement et deuxième loi de Newton (PFD)]{usage="Relier la résultante des forces extérieures à la variation de quantité de mouvement ou à l'accélération du centre de masse" units="$p$ en $\mathrm{kg\cdot m\cdot s^{-1}}$ ; $F$ en $\mathrm{N}$ ; $m$ en $\mathrm{kg}$ ; $a$ en $\mathrm{m\cdot s^{-2}}$" trap="Au Bac, TOUJOURS dérouler les 6 étapes : 1) système, 2) référentiel supposé galiléen, 3) bilan des forces, 4) schéma + axes, 5) 2e loi de Newton, 6) projection sur les axes. La forme $\sum \overrightarrow{F}_{\text{ext}} = m\overrightarrow{a}_G$ suppose la masse $m$ constante !"}
$$\overrightarrow{p} = m \cdot \overrightarrow{v}_G \qquad ; \qquad \sum \overrightarrow{F}_{\text{ext}} = \dfrac{\mathrm{d}\overrightarrow{p}}{\mathrm{d}t} \quad \underset{(m = \text{cte})}{\Longrightarrow} \quad \sum \overrightarrow{F}_{\text{ext}} = m \cdot \overrightarrow{a}_G$$

:::

:::theoreme[Troisième loi de Newton (principe des actions réciproques)]
Si un corps $A$ exerce sur un corps $B$ une force $\overrightarrow{F}_{A/B}$, alors $B$ exerce simultanément sur $A$ une force $\overrightarrow{F}_{B/A}$ de même direction, même norme et sens opposé :
$$\overrightarrow{F}_{A/B} = -\overrightarrow{F}_{B/A}$$

**Attention** : ces deux forces ne sont pas appliquées au même système ; elles ne peuvent donc pas « s'annuler mutuellement ».
:::

## 3. Fiche Méthode : Projection de vecteurs

:::methode[Projeter un vecteur sur des axes $(Ox, Oy)$ — Méthode complète du cours]
**Étape 1 — Choix des axes :**
- **1er cas (le plus courant en Terminale)** : les axes sont déjà imposés par l'énoncé.
- **2e cas** : les axes ne sont pas donnés $\implies$ les choisir astucieusement pour qu'un **maximum de vecteurs soit directement porté par un axe** (par exemple sur un plan incliné, choisir $(Ox)$ parallèle à la pente et $(Oy)$ perpendiculaire à la pente : ainsi les frottements $\overrightarrow{f}$ et la réaction normale $\overrightarrow{R}_N$ n'ont chacun qu'une seule coordonnée non nulle).

**Étape 2 — Rappels de trigonométrie (triangle rectangle) :**
$$\cos\alpha = \dfrac{\text{côté adjacent}}{\text{hypoténuse}} \qquad ; \qquad \sin\alpha = \dfrac{\text{côté opposé}}{\text{hypoténuse}} \qquad ; \qquad \tan\alpha = \dfrac{\text{côté opposé}}{\text{côté adjacent}}$$

*(Propriété utile : la somme des angles d'un triangle vaut toujours $180^\circ$.)*

**Étape 3 — Déterminer les coordonnées $(V_x, V_y)$ d'un vecteur $\overrightarrow{V}$ :**
1. **Vecteur porté par un axe** : il n'a qu'une coordonnée non nulle, **positive** s'il est dans le même sens que l'axe, **négative** s'il est en sens opposé.
   - Exemples : $\overrightarrow{f}$ selon $+x \implies \overrightarrow{f}\begin{pmatrix}f\\0\end{pmatrix}$ ; $\overrightarrow{R}_N$ selon $+y \implies \overrightarrow{R}_N\begin{pmatrix}0\\R_N\end{pmatrix}$ ; $\overrightarrow{g}$ vers le bas avec $(Oy)$ ascendant $\implies \overrightarrow{g}\begin{pmatrix}0\\-g\end{pmatrix}$.
2. **Vecteur incliné d'un angle $\alpha$** : réaliser son projeté orthogonal sur chaque axe :
   - **Signe** : repérer si la projection est dans le sens de l'axe ($+$) ou en sens opposé ($-$).
   - **Valeur absolue** : utiliser $\cos\alpha$ pour la coordonnée **adjacente** à l'angle $\alpha$, et $\sin\alpha$ pour la coordonnée **opposée** à l'angle $\alpha$.
   - **Résultat final** : associer le signe et l'expression trigonométrique.
:::

### Cas usuels à connaître (dont le plan incliné)

| Situation géométrique | Coordonnée sur $(Ox)$ | Coordonnée sur $(Oy)$ |
|---|---|---|
| Vitesse initiale $\overrightarrow{v}_0$ faisant un angle $\alpha$ avec $(Ox)$ (vers $+x$ et $+y$) | $v_{0x} = +v_0\cos\alpha$ | $v_{0y} = +v_0\sin\alpha$ |
| Tension $\overrightarrow{T}$ faisant un angle $\alpha$ avec $(Ox)$ (vers $-x$ et $+y$) | $T_x = -T\cos\alpha$ | $T_y = +T\sin\alpha$ |
| Poids $\overrightarrow{P}$ sur un plan incliné d'angle $\alpha$, $(Ox)$ **montant** selon la pente, $(Oy)$ vers le haut | $P_x = -P\sin\alpha = -mg\sin\alpha$ | $P_y = -P\cos\alpha = -mg\cos\alpha$ |
| Poids $\overrightarrow{P}$ sur un plan incliné d'angle $\alpha$, $(Ox)$ **descendant** selon la pente, $(Oy)$ vers le haut | $P_x = +P\sin\alpha = +mg\sin\alpha$ | $P_y = -P\cos\alpha = -mg\cos\alpha$ |

:::attention[Bonus du cours — Pourquoi l'angle entre $\overrightarrow{P}$ et $(Oy)$ vaut-il $\alpha$ sur un plan incliné ?]
Sur un plan incliné faisant un angle $\alpha$ avec l'horizontale :
1. Dans le grand triangle rectangle $OCA$ formé par la pente, l'horizontale et la perpendiculaire à la pente : $\widehat{OCA} = 180^\circ - 90^\circ - \alpha = 90^\circ - \alpha$.
2. Dans le petit triangle rectangle $COD$ formé par la verticale du poids $\overrightarrow{P}$ (perpendiculaire à l'horizontale) et la perpendiculaire à la pente : $\widehat{COD} = 180^\circ - 90^\circ - (90^\circ - \alpha) = \alpha$.

L'angle entre le vecteur poids $\overrightarrow{P}$ et l'axe $(Oy)$ perpendiculaire à la pente est donc **toujours égal à l'angle d'inclinaison $\alpha$ de la pente**. Sans frottement, un solide descendant la pente a donc pour accélération $a_x = g\sin\alpha$ (et $a_y = 0$, donc $R_N = mg\cos\alpha$).
:::

## 4. Satellites en orbite circulaire et les 3 lois de Kepler

:::methode[Démonstration complète du mouvement d'un satellite (exigible par cœur au Bac)]
1. **Système** : satellite de masse $m$. **Référentiel** : géocentrique (supposé galiléen).
2. **Force unique** : interaction gravitationnelle $\overrightarrow{F}_{T/S} = G\dfrac{M_T m}{r^2}\,\overrightarrow{u}_N$ avec **$r = R_T + h$** (converti en mètres !).
3. **2e loi de Newton** : $m\overrightarrow{a} = G\dfrac{M_T m}{r^2}\,\overrightarrow{u}_N \implies \overrightarrow{a} = G\dfrac{M_T}{r^2}\,\overrightarrow{u}_N$ (indépendante de $m$ !).
4. **Projection dans Frenet** :
   - Sur $\overrightarrow{u}_T$ : $a_T = \dfrac{\mathrm{d}v}{\mathrm{d}t} = 0 \implies v = \text{cte}$ (**mouvement circulaire uniforme**).
   - Sur $\overrightarrow{u}_N$ : $a_N = \dfrac{v^2}{r} = G\dfrac{M_T}{r^2} \implies \mathbf{v = \sqrt{\dfrac{G M_T}{r}}}$.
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

## 5. TP & Protocoles expérimentaux du cours

### TP1 : Étude de mouvements (chronophotographie et Python)

:::methode[Protocole expérimental — Construction graphique de $\overrightarrow{v}_i$, $\Delta\overrightarrow{v}_i$ et $\overrightarrow{a}_i$]
À partir d'une **chronophotographie** (ou d'un pointage vidéo) donnant les positions successives $M_i$ d'un point à intervalles de temps réguliers $\Delta t$ (exemple du TP : extrémité d'une pale d'éolienne de rayon $R = 80\ \mathrm{m}$, $\Delta t = 200\ \mathrm{ms}$) :
1. **Vecteur vitesse $\overrightarrow{v}_i$ au point $M_i$** (méthode des points encadrants $M_{i-1}$ et $M_{i+1}$) :
   $$v_i = \dfrac{M_{i-1}M_{i+1}}{2\,\Delta t}$$

   On mesure la longueur du segment $[M_{i-1}M_{i+1}]$ en tenant compte de l'échelle des longueurs, puis on trace $\overrightarrow{v}_i$ à partir de $M_i$, **tangent à la trajectoire**, dans le **sens du mouvement**, avec l'échelle des vitesses.
2. **Vecteur variation de vitesse $\Delta\overrightarrow{v}_i$ au point $M_i$** :
   $$\Delta\overrightarrow{v}_i = \overrightarrow{v}_{i+1} - \overrightarrow{v}_{i-1}$$

   On reporte $\overrightarrow{v}_{i+1}$ à partir de $M_i$, puis on ajoute $-\overrightarrow{v}_{i-1}$ à son extrémité.
3. **Vecteur accélération $\overrightarrow{a}_i$ au point $M_i$** :
   $$\overrightarrow{a}_i = \dfrac{\Delta\overrightarrow{v}_i}{2\,\Delta t} \qquad \text{de norme} \qquad a_i = \dfrac{\Delta v_i}{2\,\Delta t}$$

   Il a la **même direction et le même sens que $\Delta\overrightarrow{v}_i$** (et donc que $\sum\overrightarrow{F}_{\text{ext}}$ d'après la 2e loi de Newton).
4. **Validation** : sur la pale d'éolienne en mouvement circulaire uniforme, les vecteurs $\overrightarrow{a}_4$ et $\overrightarrow{a}_{14}$ sont tous dirigés vers l'axe de rotation (accélération centripète) et leur norme coïncide avec la valeur théorique $a_{\text{th}} = \dfrac{v^2}{R}$.
:::

:::methode[Exploitation en Python — Expérience de Galilée sur un plan incliné]
Pour une liste de dates `t` et d'abscisses `x` issues d'un pointage, il faut calculer les coordonnées centrées en **deux boucles distinctes** : on remplit d'abord toute la liste `vx`, puis on calcule `ax` à partir de `vx` :
```python
vx = []
for i in range(1, len(t) - 1):
    vx.append((x[i + 1] - x[i - 1]) / (t[i + 1] - t[i - 1]))

ax = []
for i in range(1, len(vx) - 1):
    ax.append((vx[i + 1] - vx[i - 1]) / (t[i + 2] - t[i]))
```
Sur le plan incliné de Galilée, le programme affiche des vecteurs $\overrightarrow{a}$ **constants**, **parallèles à la pente** et de même sens que le mouvement : le mouvement de la bille est **rectiligne uniformément accéléré**.
:::

### TP2 : Mouvement du satellite Galileo (validation de la 2e loi de Newton)

:::methode[Protocole du TP Galileo — De la chronophotographie à $\overrightarrow{F}_G = m\overrightarrow{a}$]
Les satellites européens **Galileo** ($m = 700\ \mathrm{kg}$) évoluent sur une orbite circulaire à l'altitude $h = 23\,222\ \mathrm{km}$ autour de la Terre ($R_T = 6\,371\ \mathrm{km}$, $M_T = 5{,}97 \times 10^{24}\ \mathrm{kg}$), avec une période $T \approx 14\ \mathrm{h}$. Sur la chronophotographie ($\Delta t = 1\ \mathrm{h} = 3\,600\ \mathrm{s}$) :
1. **Échelle des longueurs** : déduite du rayon orbital $r = R_T + h = 29\,593\ \mathrm{km} = 2{,}959 \times 10^7\ \mathrm{m}$.
2. **Étude cinématique** : les distances entre positions successives sont égales $\implies$ mouvement **circulaire uniforme**. Le calcul de $v_3, v_5, v_8, v_{10}$ par $v_i = \dfrac{M_{i-1}M_{i+1}}{2\Delta t}$ donne une vitesse constante $v \approx 3{,}6 \times 10^3\ \mathrm{m\cdot s^{-1}}$ (valeur théorique $\sqrt{GM_T/r} = 3{,}67 \times 10^3\ \mathrm{m\cdot s^{-1}}$).
3. **Accélération expérimentale** : le tracé de $\Delta\overrightarrow{v}_4 = \overrightarrow{v}_5 - \overrightarrow{v}_3$ et $\Delta\overrightarrow{v}_9 = \overrightarrow{v}_{10} - \overrightarrow{v}_8$ montre que $\overrightarrow{a}_4$ et $\overrightarrow{a}_9$ sont **centripètes** (dirigés vers le centre de la Terre, selon $\overrightarrow{u}_N$), de norme $a = \dfrac{\Delta v}{2\Delta t} \approx 0{,}43\text{–}0{,}45\ \mathrm{m\cdot s^{-2}}$.
4. **Force gravitationnelle** : seule force extérieure, $\overrightarrow{F}_G = G\dfrac{M_T m}{r^2}\,\overrightarrow{u}_N$, de norme $F_G \approx 318\ \mathrm{N}$, d'où :
   $$\dfrac{F_G}{m} = \dfrac{318}{700} \approx 0{,}455\ \mathrm{N\cdot kg^{-1}} = 0{,}455\ \mathrm{m\cdot s^{-2}}$$

5. **Validation** : $\overrightarrow{F}_G$ et $\overrightarrow{a}$ ont **même direction, même sens**, et $\dfrac{F_G}{m} \approx a$ (aux incertitudes de tracé et de pas $\Delta t = 1\ \mathrm{h}$ près) $\implies$ on vérifie expérimentalement la **deuxième loi de Newton** $\overrightarrow{F}_G = m\overrightarrow{a}$, qui conduit directement à $v = \sqrt{\dfrac{GM_T}{r}}$ et à la **3e loi de Kepler** $\dfrac{T^2}{r^3} = \dfrac{4\pi^2}{GM_T}$ ($T \approx 14{,}1\ \mathrm{h}$).
:::

## À connaître PAR CŒUR vs Donné au contrôle / au Bac

:::theoreme[À connaître PAR CŒUR (exigible sans document)]
- **Cinématique vectorielle** : $\overrightarrow{v}(t) = \dfrac{\mathrm{d}\overrightarrow{OM}}{\mathrm{d}t}$ et $\overrightarrow{a}(t) = \dfrac{\mathrm{d}\overrightarrow{v}}{\mathrm{d}t} = \dfrac{\mathrm{d}^2\overrightarrow{OM}}{\mathrm{d}t^2}$ ; normes $\|\overrightarrow{v}\| = \sqrt{v_x^2 + v_y^2 + v_z^2}$ et $\|\overrightarrow{a}\| = \sqrt{a_x^2 + a_y^2 + a_z^2}$ ; équations horaires du MRUV ($v_x(t) = a_x t + v_{0x}$ et $x(t) = \dfrac{1}{2}a_x t^2 + v_{0x}t + x_0$) ; signe de $\overrightarrow{a}\cdot\overrightarrow{v}$ (accéléré $> 0$, ralenti $< 0$).
- **Repère de Frenet** : $\overrightarrow{a} = a_T\,\overrightarrow{u}_T + a_N\,\overrightarrow{u}_N = \dfrac{\mathrm{d}v}{\mathrm{d}t}\,\overrightarrow{u}_T + \dfrac{v^2}{r}\,\overrightarrow{u}_N$ ($\overrightarrow{u}_N$ toujours dirigé vers le centre de la trajectoire).
- **Les 3 lois de Newton et les référentiels galiléens** : terrestre, géocentrique, héliocentrique ; quantité de mouvement $\overrightarrow{p} = m\,\overrightarrow{v}_G$ ; 1re loi (principe d'inertie), **2e loi (PFD)** $\sum \overrightarrow{F}_{\text{ext}} = \dfrac{\mathrm{d}\overrightarrow{p}}{\mathrm{d}t} = m\,\overrightarrow{a}_G$ (si $m = \text{cte}$), 3e loi ($\overrightarrow{F}_{A/B} = -\overrightarrow{F}_{B/A}$) ; méthode de rédaction en 6 étapes.
- **Projection de vecteurs** : trigonométrie dans le triangle rectangle ($\cos$, $\sin$, $\tan$) et projections du poids sur un **plan incliné** d'angle $\alpha$ ($P_x = \pm mg\sin\alpha$, $P_y = -mg\cos\alpha$).
- **Démonstration complète exigible (satellite circulaire & 3e loi de Kepler)** : $\overrightarrow{F}_{T/S} = G\dfrac{M_T m}{r^2}\,\overrightarrow{u}_N$ avec **$r = R_T + h$**, preuve du mouvement circulaire uniforme ($a_T = 0 \implies v = \text{cte}$), vitesse orbitale $v = \sqrt{\dfrac{G M_T}{r}}$, période $T = \dfrac{2\pi r}{v} = 2\pi\sqrt{\dfrac{r^3}{G M_T}}$ et **3e loi de Kepler** $\dfrac{T^2}{r^3} = \dfrac{4\pi^2}{G M_T}$.
- **Énoncé des 3 lois de Kepler et satellite géostationnaire** : loi des orbites (ellipse), loi des aires, loi des périodes ; les **3 conditions** d'un satellite géostationnaire (orbite circulaire dans le plan de l'équateur, même sens que la Terre, $T = T_{\text{sidéral}} \approx 23\ \mathrm{h}\ 56\ \mathrm{min}$).
- **Chronophotographie, Python et unités SI** : $v_i = \dfrac{M_{i-1}M_{i+1}}{2\,\Delta t}$ et $\overrightarrow{a}_i = \dfrac{\overrightarrow{v}_{i+1} - \overrightarrow{v}_{i-1}}{2\,\Delta t}$ ; $r$ en $\mathrm{m}$, $T$ en $\mathrm{s}$ ($1\ \mathrm{jour} = 86\,400\ \mathrm{s}$), $1\ \mathrm{m\cdot s^{-1}} = 3{,}6\ \mathrm{km\cdot h^{-1}}$.
:::

:::prerequis[Donné dans l'énoncé au contrôle / au Bac (à savoir exploiter)]
- **Constantes universelles et astronomiques** : constante de gravitation $G = 6{,}67 \times 10^{-11}\ \mathrm{m^3\cdot kg^{-1}\cdot s^{-2}}$, masse de la Terre $M_T$, rayon terrestre $R_T$, masse du Soleil $M_S$, masses et rayons des autres astres étudiés.
- **Intensité de la pesanteur** : valeur numérique de $g = 9{,}81\ \mathrm{m\cdot s^{-2}}$ (ou $9{,}8\ \mathrm{m\cdot s^{-2}}$).
- **Données géométriques et expérimentales** : altitudes $h$, périodes de révolution $T$, angles d'inclinaison $\alpha$, valeurs de forces de frottement ou de traction, chronophotographies avec échelle et extraits de code Python à compléter ou interpréter.
:::
