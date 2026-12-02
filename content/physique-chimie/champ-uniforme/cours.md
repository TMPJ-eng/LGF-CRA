---
title: "Mouvement dans un champ uniforme"
subject: physique-chimie
chapterSlug: champ-uniforme
chapterNumber: 12
subtitle: "Primitives et conditions initiales, chute libre dans un champ de pesanteur uniforme, trajectoire parabolique, portée et flèche, condensateur plan et champ électrique uniforme, approche énergétique"
estimatedMinutes: 70
sourceScope: lgf
prerequisites:
  - "Deuxième loi de Newton et cinématique vectorielle (Terminale Ch.11)"
  - "Projection de vecteurs sur des axes orthonormés (Terminale Ch.11)"
  - "Travail d'une force constante, énergie cinétique et énergie potentielle de pesanteur (Première)"
keyNotions:
  - "Primitives d'une fonction et constantes d'intégration"
  - "Champ de pesanteur uniforme (chute libre avec et sans vitesse initiale)"
  - "Équations horaires de vitesse et de position"
  - "Équation de la trajectoire parabolique, flèche et portée"
  - "Condensateur plan, force électrostatique qE et déflexion"
  - "Théorème de l'énergie cinétique et conservation de l'énergie mécanique"
sourceDocs:
  - "LGF/document/Physique Chimie/Chapitre 12/T°Chap12 Mouvement dans un champ uniforme.pdf"
  - "LGF/document/Physique Chimie/Chapitre 12/Fiche Méthode - Primitive d_une fonction.pdf"
---

## 1. Fiche Méthode : Primitive d'une fonction

:::definition[Primitive et constante d'intégration]
Une fonction $F(t)$ est une **primitive** de $f(t)$ si la dérivée de $F(t)$ est égale à $f(t)$ :
$$F'(t) = f(t)$$

Toutes les primitives d'une même fonction sont définies **à une constante $K$ près** (appelée **constante d'intégration**), car la dérivée d'une constante est nulle : si $F(t)$ est une primitive de $f(t)$, alors $F(t) + K$ l'est aussi.
:::

En mécanique, **dérivation** et **intégration** permettent de naviguer entre les trois vecteurs cinématiques :
- **Dérivation** : $\overrightarrow{OM}(t) \xrightarrow{\mathrm{d}/\mathrm{d}t} \overrightarrow{v}(t) \xrightarrow{\mathrm{d}/\mathrm{d}t} \overrightarrow{a}(t)$.
- **Intégration (primitives)** : $\overrightarrow{a}(t) \xrightarrow{\text{primitive} + \overrightarrow{v}_0} \overrightarrow{v}(t) \xrightarrow{\text{primitive} + \overrightarrow{OM}_0} \overrightarrow{OM}(t)$.

### Tableau des primitives usuelles (Fiche Méthode du cours)

| Fonction $f(t)$ | Primitive $F(t)$ | Usage typique en mécanique |
|---|---|---|
| $f(t) = 0$ | $F(t) = K$ | Coordonnée d'accélération nulle $\implies$ vitesse constante |
| $f(t) = a$ (constante) | $F(t) = a\,t + K$ | Accélération constante $\implies$ vitesse affine en $t$ |
| $f(t) = a\,t$ | $F(t) = \dfrac{1}{2}\,a\,t^2 + K$ | Vitesse linéaire $\implies$ position parabolique en $t^2$ |
| $f(t) = a\,t^n \ (n \ne -1)$ | $F(t) = a\,\dfrac{t^{n+1}}{n+1} + K$ | Formule générale des fonctions polynômes |

:::methode[Déterminer une constante d'intégration — Exemple résolu du cours (plan incliné)]
Un bloc glisse sans frottement sur un plan incliné d'angle $\alpha$. À $t = 0\ \mathrm{s}$, il est lâché depuis $x(0) = 0\ \mathrm{m}$ sans vitesse initiale ($v_x(0) = 0\ \mathrm{m\cdot s^{-1}}$).
1. **Accélération (2e loi de Newton)** : $a_x(t) = \dfrac{\mathrm{d}v_x(t)}{\mathrm{d}t} = g\sin\alpha$ (constante).
2. **Passage $\overrightarrow{a} \to \overrightarrow{v}$ (1re intégration)** :
   $$v_x(t) = (g\sin\alpha)\,t + K_1$$

   Condition initiale à $t = 0$ : $v_x(0) = (g\sin\alpha)\times 0 + K_1 = 0 \implies K_1 = 0$, donc **$v_x(t) = (g\sin\alpha)\,t$**.
3. **Passage $\overrightarrow{v} \to \overrightarrow{OM}$ (2e intégration)** : comme $v_x(t) = \dfrac{\mathrm{d}x(t)}{\mathrm{d}t} = (g\sin\alpha)\,t$,
   $$x(t) = \dfrac{1}{2}(g\sin\alpha)\,t^2 + K_2$$

   Condition initiale à $t = 0$ : $x(0) = \dfrac{1}{2}(g\sin\alpha)\times 0^2 + K_2 = 0 \implies K_2 = 0$, donc **$x(t) = \dfrac{1}{2}(g\sin\alpha)\,t^2$**.
:::

## 2. Mouvement dans un champ de pesanteur uniforme

Un champ de pesanteur $\overrightarrow{g}$ est **uniforme** (sur une zone peu étendue au voisinage de la Terre) s'il conserve en tout point même direction (verticale), même sens (vers le bas) et même norme ($g = 9{,}81\ \mathrm{m\cdot s^{-2}} = 9{,}81\ \mathrm{N\cdot kg^{-1}}$). Un objet n'étant soumis qu'à son poids $\overrightarrow{P} = m\overrightarrow{g}$ (frottements de l'air et poussée d'Archimède négligés) est en **chute libre**, même si sa vitesse initiale est non nulle.

:::methode[Cas particulier : chute libre sans vitesse initiale depuis une hauteur $h$]
Dans $(O, x, z)$ avec $(Oz)$ vertical ascendant, $x(0)=0$, $z(0)=h$ et $\overrightarrow{v}(0)=\overrightarrow{0}$ :
- $\overrightarrow{a} = \overrightarrow{g} \implies a_x = 0$ et $a_z = -g$ (mouvement rectiligne uniformément accéléré, indépendant de $m$).
- $v_x(t) = 0$ et $v_z(t) = -g t$ (norme $v = g t$).
- $x(t) = 0$ et $z(t) = -\dfrac{1}{2}g t^2 + h$.
- **Durée de la chute** ($z(T) = 0$) : $T = \sqrt{\dfrac{2h}{g}}$, et **vitesse à l'impact** : $v = gT = \sqrt{2gh}$.
:::

:::methode[Établir les équations horaires d'un projectile (rédaction complète Bac)]
1. **Système** : projectile de masse $m$ constante. **Référentiel** : terrestre supposé galiléen, repère $(O, x, z)$ avec $(Ox)$ horizontal et $(Oz)$ vertical ascendant (la 3e coordonnée reste nulle $\implies$ **mouvement plan**).
2. **Bilan des forces** : uniquement le poids $\overrightarrow{P} = m\overrightarrow{g}$ (**chute libre**).
3. **2e loi de Newton** : $m\overrightarrow{a} = m\overrightarrow{g} \implies \overrightarrow{a} = \overrightarrow{g}$ (indépendant de $m$ !), donc par projection :
$$a_x(t) = 0 \qquad \text{et} \qquad a_z(t) = -g$$

4. **1re intégration (vecteur vitesse)** avec $\overrightarrow{v}_0\begin{pmatrix}v_0\cos\alpha\\v_0\sin\alpha\end{pmatrix}$ à $t=0$ :
$$v_x(t) = v_0\cos\alpha \qquad \text{et} \qquad v_z(t) = -g t + v_0\sin\alpha$$

*(Sur $(Ox)$, le mouvement projeté est **rectiligne uniforme** ; sur $(Oz)$, il est **rectiligne uniformément varié**.)*
5. **2e intégration (vecteur position)** avec $\overrightarrow{OM}_0\begin{pmatrix}x_0\\z_0\end{pmatrix}$ à $t=0$ :
$$x(t) = (v_0\cos\alpha)\,t + x_0 \qquad \text{et} \qquad z(t) = -\dfrac{1}{2} g t^2 + (v_0\sin\alpha)\,t + z_0$$

:::

:::formule[Équation de la trajectoire parabolique]{usage="Calculer l'altitude $z$ pour une abscisse $x$ donnée (passage au-dessus d'un filet, tir au panier, point d'impact)" units="$x, z, z_0$ en $\mathrm{m}$ ; $v_0$ en $\mathrm{m\cdot s^{-1}}$ ; $g = 9{,}81\ \mathrm{m\cdot s^{-2}}$" trap="Ne jamais réciter cette formule sans vérifier $x_0 = 0$ et l'orientation de l'axe $(Oz)$ ! Il est toujours plus sûr de la retrouver en 2 lignes en remplaçant $t = \frac{x}{v_0\cos\alpha}$ dans $z(t)$"}
Pour $x_0 = 0$ et $\cos\alpha \ne 0$, en éliminant $t = \dfrac{x}{v_0\cos\alpha}$ :
$$z(x) = -\dfrac{g}{2 v_0^2 \cos^2\alpha}\,x^2 + (\tan\alpha)\,x + z_0$$

:::

:::definition[Flèche (sommet $S$) et portée ($x_P$)]
- **Flèche (altitude maximale au sommet $S$)** : au sommet, la composante verticale de la vitesse s'annule (ou de manière équivalente $z'(x_S) = 0$) :
$$v_z(t_S) = 0 \iff -g t_S + v_0\sin\alpha = 0 \iff t_S = \dfrac{v_0\sin\alpha}{g}$$

On remplace ensuite $t_S$ dans $z(t)$ pour obtenir $z_S = z(t_S)$. **Attention** : au sommet, la vitesse $v_S = v_0\cos\alpha$ n'est **pas** nulle !
- **Portée (impact au sol $z = 0$)** : on résout $z(t_P) = 0$ (ou $z(x_P) = 0$, en utilisant le discriminant $\Delta$ si $z_0 \ne 0$ et en gardant la racine positive). Pour un tir depuis le sol ($z_0 = 0$), $x_P = \dfrac{v_0^2 \sin(2\alpha)}{g} = 2\,x_S$, maximale pour **$\alpha = 45^\circ$**.
:::

## 3. Particule chargée dans un champ électrique uniforme

Un **condensateur plan** est constitué de deux plaques métalliques parallèles (armatures) séparées d'une distance $d$ et soumises à une tension constante $U$. Il crée entre ses plaques un **champ électrique uniforme $\overrightarrow{E}$** :
- **Direction** : perpendiculaire aux armatures ;
- **Sens** : de la plaque chargée positivement ($+$) vers la plaque chargée négativement ($-$) ;
- **Norme** : $E = \dfrac{|U|}{d}$ (en $\mathrm{V\cdot m^{-1}}$).

:::formule[Force électrostatique et accélération dans un condensateur plan]{usage="Étudier l'accélération (canon à électrons, accélérateur linéaire) ou la déviation parabolique d'un électron ou d'un ion entre deux plaques planes parallèles" units="$F_e$ en $\mathrm{N}$ ; $q$ en $\mathrm{C}$ ($e = 1{,}60 \times 10^{-19}\ \mathrm{C}$) ; $E$ en $\mathrm{V\cdot m^{-1}}$ ; $U$ en $\mathrm{V}$ ; $d$ en $\mathrm{m}$" trap="Pour une charge positive ($q > 0$, proton), $\overrightarrow{F}_e$ et $\overrightarrow{E}$ sont de MÊME sens. Pour un électron ($q = -e < 0$), $\overrightarrow{F}_e = q\overrightarrow{E}$ est de sens OPPOSÉ à $\overrightarrow{E}$ (il est attiré par la plaque positive) !"}
$$\overrightarrow{F}_e = q\,\overrightarrow{E} \qquad ; \qquad E = \dfrac{|U|}{d} \qquad ; \qquad \overrightarrow{a} = \dfrac{q}{m}\,\overrightarrow{E}$$

*(À la sortie du condensateur, $\overrightarrow{E} = \overrightarrow{0}$, donc d'après la 1re loi de Newton le mouvement redevient **rectiligne uniforme** selon la tangente au point de sortie !)*
:::

:::attention[Pourquoi néglige-t-on le poids devant la force électrostatique ?]
Dans un champ $E = 10^4\ \mathrm{V\cdot m^{-1}}$ :
- Pour un **proton** ($m = 1{,}67 \times 10^{-27}\ \mathrm{kg}$) : $P = 1{,}64 \times 10^{-26}\ \mathrm{N}$ contre $F_e = 1{,}60 \times 10^{-15}\ \mathrm{N}$, soit $F_e / P \approx 10^{11} \gg 1$.
- Pour un **électron** ($m = 9{,}11 \times 10^{-31}\ \mathrm{kg}$) : $P \approx 9 \times 10^{-30}\ \mathrm{N}$ contre $F_e \approx 1{,}60 \times 10^{-15}\ \mathrm{N}$, soit $F_e / P \approx 10^{14} \gg 1$.

Contrairement à la chute libre, l'accélération $\overrightarrow{a} = \dfrac{q}{m}\overrightarrow{E}$ **dépend de la charge $q$ et de la masse $m$** de la particule (ce qui permet de mesurer le rapport $e/m$ ou de trier des ions).
:::

:::methode[Déflexion d'un faisceau d'électrons dans un condensateur plan (méthode complète)]
Un électron ($q = -e$, masse $m$) entre en $O(0;0)$ avec une vitesse horizontale $\overrightarrow{v}_0(v_0;0)$ entre deux armatures horizontales de longueur $L$ séparées de $d$, la plaque supérieure étant positive ($+$) et la plaque inférieure négative ($-$).
1. **Champ et force** : $\overrightarrow{E}$ est vertical vers le bas $\overrightarrow{E}\begin{pmatrix}0\\-E\end{pmatrix}$, donc $\overrightarrow{F}_e = -e\overrightarrow{E}$ est vertical vers le haut : $\overrightarrow{F}_e\begin{pmatrix}0\\+eE\end{pmatrix}$.
2. **2e loi de Newton (poids négligé)** : $\overrightarrow{a} = \dfrac{\overrightarrow{F}_e}{m} \implies a_x(t) = 0$ et $a_y(t) = +\dfrac{eE}{m}$.
3. **1re intégration (vitesse)** avec $v_x(0) = v_0$ et $v_y(0) = 0$ :
   $$v_x(t) = v_0 \qquad \text{et} \qquad v_y(t) = \dfrac{eE}{m}\,t$$

4. **2e intégration (position)** avec $x(0) = 0$ et $y(0) = 0$ :
   $$x(t) = v_0\,t \qquad \text{et} \qquad y(t) = \dfrac{eE}{2m}\,t^2$$

5. **Équation de la trajectoire (parabole)** en posant $t = \dfrac{x}{v_0}$ et $E = \dfrac{U}{d}$ :
   $$y(x) = \dfrac{eE}{2m v_0^2}\,x^2 = \dfrac{eU}{2m d v_0^2}\,x^2$$

6. **Condition de sortie sans choc** : à la sortie $x = L$, la déflexion vaut $y_S = y(L)$ ; l'électron sort du condensateur sans heurter la plaque supérieure si et seulement si $|y_S| < \dfrac{d}{2}$.
:::

:::definition[Application : accélérateurs linéaires de particules]
Un **accélérateur linéaire** associe plusieurs condensateurs plans en série alimentés par une tension alternative pour accélérer en ligne droite des particules chargées (utilisés en **médecine pour la radiothérapie** et en **recherche fondamentale**). Pour que la particule accélère entre $A$ et $B$, le travail électrique $q\,U_{AB}$ doit être **positif**.
:::

## 4. Approche énergétique (raccourci ultra-puissant au Bac)

:::prerequis[Travail d'une force constante et énergies]
- **Travail d'une force constante** $\overrightarrow{F}$ de $A$ vers $B$ : $W_{AB}(\overrightarrow{F}) = \overrightarrow{F}\cdot\overrightarrow{AB} = F\cdot AB\cdot\cos\alpha$ (moteur si $W > 0$, nul si $\overrightarrow{F}\perp\overrightarrow{AB}$, résistant si $W < 0$).
- **Travail du poids** (force conservative, indépendant du chemin suivi) : $W_{AB}(\overrightarrow{P}) = m g (z_A - z_B)$.
- **Travail de la force électrique** dans un champ uniforme : $W_{AB}(\overrightarrow{F}_e) = q\,U_{AB}$ (avec $U_{AB} = V_A - V_B$).
- **Énergies** : $E_c = \dfrac{1}{2}m v^2$, $E_{pp} = m g z$ (axe $Oz$ ascendant), $E_m = E_c + E_{pp}$.
:::

:::formule[Théorème de l'énergie cinétique et conservation de l'énergie mécanique]{usage="Calculer directement la valeur de la vitesse finale $v_B$ sans passer par les équations horaires ni le temps $t$" units="$E_c, E_{pp}, E_m, W$ en $\mathrm{J}$ ; $1\ \mathrm{eV} = 1{,}60 \times 10^{-19}\ \mathrm{J}$" trap="Attention au signe de $q U_{AB}$ : un électron ($q = -e < 0$) accélère vers les potentiels CROISSANTS ($U_{AB} = V_A - V_B < 0$, donc $q U_{AB} = +e|U_{AB}| > 0$)"}
- **Théorème de l'énergie cinétique (TEC)** : $\Delta E_c = E_c(B) - E_c(A) = \sum W_{AB}(\overrightarrow{F}_{\text{ext}})$
- **Théorème de l'énergie mécanique** : $\Delta E_m = E_m(B) - E_m(A) = \sum W_{AB}(\overrightarrow{F}_{\text{non conservatives}})$
- **Pesanteur sans frottements ($\Delta E_m = 0$)** :
  $$\dfrac{1}{2}m v_B^2 + m g z_B = \dfrac{1}{2}m v_A^2 + m g z_A \implies v_B = \sqrt{v_A^2 + 2g(z_A - z_B)}$$

- **Champ électrique (poids négligé)** :
  $$\Delta E_c = \dfrac{1}{2}m v_B^2 - \dfrac{1}{2}m v_A^2 = q \cdot U_{AB}$$

:::

## À connaître PAR CŒUR vs Donné au contrôle / au Bac

:::theoreme[À connaître PAR CŒUR (exigible sans document)]
- **Primitives usuelles et conditions initiales** : primitive de $0$ ($\to K$), d'une constante $a$ ($\to a\,t + K$), de $a\,t$ ($\to \dfrac{1}{2}a\,t^2 + K$) ; détermination des constantes d'intégration à $t = 0$ avec $\overrightarrow{v}_0$ et $\overrightarrow{OM}_0$.
- **Démonstration complète des équations horaires dans $\overrightarrow{g}$ uniforme (chute libre)** : 2e loi de Newton $\overrightarrow{a} = \overrightarrow{g}$ (indépendante de $m$), projection $(a_x = 0,\; a_z = -g)$, 1re intégration ($v_x = v_0\cos\alpha$, $v_z = -gt + v_0\sin\alpha$), 2e intégration ($x(t) = (v_0\cos\alpha)\,t + x_0$, $z(t) = -\dfrac{1}{2}gt^2 + (v_0\sin\alpha)\,t + z_0$), et élimination de $t$ pour établir l'**équation de la trajectoire parabolique** $z(x)$.
- **Flèche, portée et chute verticale** : au sommet $S$ (flèche), **$v_z(t_S) = 0$** (mais $v_x = v_0\cos\alpha \ne 0$) ; à l'impact au sol (portée), **$z(t_P) = 0$** ou **$z(x_P) = 0$** ; pour une chute libre sans vitesse initiale depuis $h$, $T = \sqrt{\dfrac{2h}{g}}$ et $v = \sqrt{2gh}$.
- **Condensateur plan et champ électrique uniforme $\overrightarrow{E}$** : direction perpendiculaire aux armatures, sens de la plaque $+$ vers la plaque $-$, norme **$E = \dfrac{|U|}{d}$** (en $\mathrm{V\cdot m^{-1}}$) ; force électrostatique **$\overrightarrow{F}_e = q\,\overrightarrow{E}$** (même sens que $\overrightarrow{E}$ si $q > 0$, sens opposé si $q < 0$) ; accélération (poids négligé) $\overrightarrow{a} = \dfrac{q}{m}\,\overrightarrow{E}$ ; démonstration des équations horaires et de la trajectoire parabolique entre les plaques, puis mouvement **rectiligne uniforme** à la sortie ($\overrightarrow{E} = \overrightarrow{0}$).
- **Approche énergétique (TEC et conservation de $E_m$)** : $E_c = \dfrac{1}{2}m v^2$, $E_{pp} = m g z$, $E_m = E_c + E_{pp}$ ; $W_{AB}(\overrightarrow{F}) = \overrightarrow{F}\cdot\overrightarrow{AB}$, $W_{AB}(\overrightarrow{P}) = mg(z_A - z_B)$, $W_{AB}(\overrightarrow{F}_e) = q\,U_{AB}$ ; **TEC** $\Delta E_c = \sum W_{AB}(\overrightarrow{F}_{\text{ext}})$ et conservation de $E_m$ sans frottement ($\Delta E_m = 0$).
:::

:::prerequis[Donné dans l'énoncé au contrôle / au Bac (à savoir exploiter)]
- **Constantes fondamentales** : intensité de la pesanteur $g = 9{,}81\ \mathrm{m\cdot s^{-2}}$, charge élémentaire $e = 1{,}60 \times 10^{-19}\ \mathrm{C}$, masse de l'électron $m_e = 9{,}11 \times 10^{-31}\ \mathrm{kg}$, masse du proton $m_p = 1{,}67 \times 10^{-27}\ \mathrm{kg}$ (ou masse d'un ion), conversion $1\ \mathrm{eV} = 1{,}60 \times 10^{-19}\ \mathrm{J}$.
- **Géométrie du dispositif et conditions initiales** : schéma du repère $(O, x, y)$ ou $(O, x, z)$, angle de tir $\alpha$, vitesse initiale $v_0$, hauteur initiale $z_0$, tension $U$ entre les plaques, écartement $d$ et longueur $L$ du condensateur.
- **Données de validation** : hauteur d'un obstacle ou d'un filet, position d'un écran ou condition de sortie sans choc ($|y_S| < d/2$) à vérifier numériquement.
:::
