---
title: "Géométrie dans l'espace : vecteurs, droites et plans"
subject: mathematiques
chapterSlug: geometrie-espace
chapterNumber: 2
subtitle: "Vecteurs de l'espace, orthogonalité, produit scalaire, représentations paramétriques de droites et équations cartésiennes de plans"
estimatedMinutes: 50
sourceScope: lgf
prerequisites:
  - "Vecteurs et produit scalaire dans le plan (Première)"
  - "Équation cartésienne d'une droite dans le plan (Première)"
keyNotions:
  - "Vecteurs coplanaires"
  - "Base et repère de l'espace"
  - "Produit scalaire dans l'espace"
  - "Représentation paramétrique de droite"
  - "Vecteur normal et équation cartésienne de plan"
  - "Projeté orthogonal et distance"
sourceDocs:
  - "LGF/document/Mathématique/Cours_Maths_Terminale_Pronote/Chapitre 2 - Géométrie dans l'espace/T.C2 - 0.1 Leçon.pdf"
---

## Vecteurs, droites et plans de l'espace

:::prerequis[Vu en Première]
Dans le plan muni d'un repère orthonormé, si $\vec{u}\begin{pmatrix}x\\y\end{pmatrix}$ et $\vec{v}\begin{pmatrix}x'\\y'\end{pmatrix}$, alors $\vec{u}\cdot\vec{v} = xx'+yy'$ et $\vec{u}\perp\vec{v} \iff \vec{u}\cdot\vec{v}=0$. En Terminale, on ajoute simplement la troisième coordonnée $z$.
:::

:::definition[Vecteurs coplanaires et base de l'espace]
Trois vecteurs $\vec{u}, \vec{v}, \vec{w}$ de l'espace sont **coplanaires** s'il existe des réels $a, b, c$ non tous nuls tels que $a\vec{u}+b\vec{v}+c\vec{w}=\vec{0}$ (équivalent : l'un des trois est combinaison linéaire des deux autres si deux sont non colinéaires).
Trois vecteurs **non coplanaires** $(\vec{i}, \vec{j}, \vec{k})$ forment une **base de l'espace** : tout vecteur $\vec{u}$ s'écrit de manière unique $\vec{u} = x\vec{i}+y\vec{j}+z\vec{k}$.
:::

:::methode[Montrer que 4 points $A, B, C, D$ sont coplanaires]
Calculer les coordonnées des vecteurs $\overrightarrow{AB}$, $\overrightarrow{AC}$ et $\overrightarrow{AD}$. Vérifier si $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ne sont pas colinéaires, puis chercher s'il existe deux réels $\alpha, \beta$ tels que $\overrightarrow{AD} = \alpha\overrightarrow{AB} + \beta\overrightarrow{AC}$ (système de 3 équations à 2 inconnues : résoudre avec 2 équations et vérifier dans la 3e).
:::

## Produit scalaire et orthogonalité

:::formule[Produit scalaire et norme en repère orthonormé]{usage="Tester l'orthogonalité de deux vecteurs, calculer une longueur ou un angle dans l'espace" units="Sans unité (produit scalaire) ; unité de longueur (norme)" trap="Valable UNIQUEMENT dans un repère orthonormé ! Ne pas oublier les parenthèses autour des coordonnées négatives"}
Dans un repère orthonormé $(O; \vec{i}, \vec{j}, \vec{k})$, pour $\vec{u}\begin{pmatrix}x\\y\\z\end{pmatrix}$ et $\vec{v}\begin{pmatrix}x'\\y'\\z'\end{pmatrix}$ :
$$\vec{u}\cdot\vec{v} = xx' + yy' + zz' \qquad \text{et} \qquad \|\vec{u}\| = \sqrt{x^2 + y^2 + z^2}$$
$$\vec{u} \perp \vec{v} \iff \vec{u}\cdot\vec{v} = 0$$
:::

:::theoreme[Orthogonalité d'une droite et d'un plan]
Une droite $(d)$ de vecteur directeur $\vec{u}$ est **orthogonale à un plan $\mathcal{P}$** dirigé par deux vecteurs non colinéaires $\vec{v}$ et $\vec{w}$ si et seulement si $\vec{u}$ est orthogonal à $\vec{v}$ **et** à $\vec{w}$ :
$$\vec{u}\cdot\vec{v} = 0 \quad \text{et} \quad \vec{u}\cdot\vec{w} = 0$$
Dans ce cas, $\vec{u}$ est orthogonal à **tous** les vecteurs du plan $\mathcal{P}$ : c'est un **vecteur normal** à $\mathcal{P}$.
:::

:::attention[Droites orthogonales vs perpendiculaires]
Dans l'espace, deux droites sont **orthogonales** si leurs vecteurs directeurs sont orthogonaux (elles ne sont pas forcément sécantes !). Elles sont **perpendiculaires** si elles sont orthogonales **et** sécantes (donc coplanaires).
:::

## Représentation paramétrique d'une droite

:::formule[Représentation paramétrique d'une droite]{usage="Décrire tous les points $M(x;y;z)$ d'une droite passant par $A(x_A;y_A;z_A)$ de vecteur directeur $\vec{u}(a;b;c)$" units="Paramètre $t \in \mathbb{R}$ sans unité" trap="Une droite possède une infinité de représentations paramétriques (choix du point $A$ et du multiple de $\vec{u}$). Pour tester l'intersection de deux droites, utiliser DEUX paramètres différents ($t$ et $s$) !"}
$$\begin{cases} x = x_A + a t \\ y = y_A + b t \\ z = z_A + c t \end{cases} \quad (t \in \mathbb{R})$$
:::

:::methode[Intersection de deux droites $(d_1)$ et $(d_2)$]
1. Vérifier si leurs vecteurs directeurs $\vec{u}_1$ et $\vec{u}_2$ sont colinéaires (si oui : droites parallèles ou confondues).
2. Sinon, utiliser deux paramètres distincts $t$ et $s$ et résoudre le système de 3 équations à 2 inconnues $x_1(t)=x_2(s)$, $y_1(t)=y_2(s)$, $z_1(t)=z_2(s)$.
3. S'il existe un unique couple $(t,s)$ vérifiant les **3** équations, les droites sont sécantes ; sinon elles sont **non coplanaires**.
:::

## Équation cartésienne d'un plan et projeté orthogonal

:::formule[Équation cartésienne d'un plan]{usage="Caractériser un plan $\mathcal{P}$ de vecteur normal $\vec{n}(a;b;c)$ non nul" units="Coefficients réels $(a,b,c) \ne (0,0,0)$" trap="Les coordonnées du vecteur normal se lisent directement devant $x, y, z$ ; si une variable manque (ex. $2x - z + 1 = 0$), sa coordonnée vaut $0$, donc $\vec{n}(2;0;-1)$"}
Un plan $\mathcal{P}$ de vecteur normal $\vec{n}\begin{pmatrix}a\\b\\c\end{pmatrix}$ admet une équation cartésienne de la forme :
$$ax + by + cz + d = 0$$
où $d = -(ax_A + by_A + cz_A)$ pour tout point $A(x_A;y_A;z_A) \in \mathcal{P}$.
:::

:::methode[Trouver le projeté orthogonal $H$ d'un point $M$ sur un plan $\mathcal{P}$]
1. Écrire une représentation paramétrique de la droite $(d)$ passant par $M$ et dirigée par un vecteur normal $\vec{n}$ à $\mathcal{P}$.
2. Substituer $x(t), y(t), z(t)$ dans l'équation cartésienne $ax+by+cz+d=0$ de $\mathcal{P}$ pour trouver $t_H$.
3. Remplacer $t_H$ dans le système paramétrique pour obtenir les coordonnées de $H$. La distance de $M$ à $\mathcal{P}$ vaut alors $MH$.
:::

:::formule[Distance d'un point à un plan]{usage="Calculer directement la distance $d(M,\mathcal{P}) = MH$ sans chercher $H$ (ou vérifier le résultat de $MH$)" units="Unité du repère orthonormé" trap="Ne pas oublier la valeur absolue au numérateur ni la racine carrée de $a^2+b^2+c^2$ au dénominateur"}
Pour $M(x_M;y_M;z_M)$ et $\mathcal{P} : ax + by + cz + d = 0$ :
$$d(M, \mathcal{P}) = \dfrac{|ax_M + by_M + cz_M + d|}{\sqrt{a^2 + b^2 + c^2}}$$
:::

:::formule[Angle géométrique et volume d'un tétraèdre]{usage="Calculer l'angle $\theta$ entre deux vecteurs non nuls ou le volume d'un tétraèdre" units="$\theta$ en radians ou degrés ; volume en $u^3$" trap="Ne pas oublier le facteur $\frac{1}{3}$ dans le volume du tétraèdre (comme une pyramide)"}
$$\cos(\theta) = \dfrac{\vec{u}\cdot\vec{v}}{\|\vec{u}\|\cdot\|\vec{v}\|} \qquad ; \qquad V_{\text{tétraèdre}} = \dfrac{1}{3} \times \mathcal{B}_{\text{base}} \times h$$
:::
