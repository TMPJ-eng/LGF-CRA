---
title: "Géométrie dans l'espace : vecteurs, droites et plans"
subject: mathematiques
chapterSlug: geometrie-espace
chapterNumber: 2
subtitle: "Vecteurs de l'espace, bases, produit scalaire, orthogonalité, représentations paramétriques de droites, équations cartésiennes de plans, projeté orthogonal et volume"
estimatedMinutes: 55
sourceScope: lgf
prerequisites:
  - "Vecteurs, colinéarité et produit scalaire dans le plan (Première)"
  - "Équation cartésienne d'une droite dans le plan (Première)"
  - "Résolution de systèmes linéaires 2×2 et 3×2"
keyNotions:
  - "Vecteurs coplanaires et base de l'espace"
  - "Positions relatives de droites et de plans"
  - "Produit scalaire et norme en repère orthonormé"
  - "Orthogonalité droite/droite et droite/plan"
  - "Représentation paramétrique d'une droite"
  - "Vecteur normal et équation cartésienne d'un plan"
  - "Projeté orthogonal, distance et volume d'un tétraèdre"
sourceDocs:
  - "LGF/document/Mathématique/Cours_Maths_Terminale_Pronote/Chapitre 2 - Géométrie dans l'espace/T.C2 - 0.1 Leçon.pdf"
---

## 1. Vecteurs, bases et positions relatives dans l'espace

:::prerequis[Vu en Première]
Dans le plan muni d'un repère orthonormé, pour $A(x_A;y_A)$ et $B(x_B;y_B)$ :
- $\overrightarrow{AB}\begin{pmatrix}x_B - x_A \\ y_B - y_A\end{pmatrix}$ et milieu $I\left(\dfrac{x_A+x_B}{2} ; \dfrac{y_A+y_B}{2}\right)$.
- $\overrightarrow{u}\cdot\overrightarrow{v} = xx' + yy'$ et $\overrightarrow{u}\perp\overrightarrow{v} \iff \overrightarrow{u}\cdot\overrightarrow{v} = 0$.
En Terminale, toutes ces formules s'étendent directement à l'espace en ajoutant la troisième coordonnée $z$ (la **cote**).
:::

:::definition[Vecteurs coplanaires et base de l'espace]
- Trois vecteurs $\overrightarrow{u}, \overrightarrow{v}, \overrightarrow{w}$ sont **coplanaires** si et seulement s'ils peuvent être représentés dans un même plan. Si $\overrightarrow{u}$ et $\overrightarrow{v}$ ne sont pas colinéaires, cela équivaut à l'existence d'un unique couple de réels $(\alpha, \beta)$ tel que :
$$\overrightarrow{w} = \alpha\overrightarrow{u} + \beta\overrightarrow{v}$$
- Trois vecteurs **non coplanaires** $(\overrightarrow{i}, \overrightarrow{j}, \overrightarrow{k})$ forment une **base de l'espace** : tout vecteur $\overrightarrow{u}$ de l'espace s'écrit de manière **unique** $\overrightarrow{u} = x\overrightarrow{i} + y\overrightarrow{j} + z\overrightarrow{k}$.
- Une base est **orthonormée** si les trois vecteurs sont deux à deux orthogonaux et de norme $1$.
:::

### Tableau récapitulatif des positions relatives

| Objets | Cas 1 | Cas 2 | Cas 3 |
|---|---|---|---|
| **2 droites $(d_1), (d_2)$** | **Coplanaires parallèles** (strictes ou confondues) : $\overrightarrow{u}_1, \overrightarrow{u}_2$ colinéaires | **Coplanaires sécantes** : 1 point commun (système $t, s$ compatible) | **Non coplanaires** : ni parallèles ni sécantes (système incompatible) |
| **Droite $(d)$ et plan $\mathcal{P}$** | **Parallèles** ($\overrightarrow{u}\cdot\overrightarrow{n} = 0$) : strictement ou $(d)\subset\mathcal{P}$ | **Sécants** ($\overrightarrow{u}\cdot\overrightarrow{n} \ne 0$) : 1 point d'intersection | **Orthogonaux** : $\overrightarrow{u}$ et $\overrightarrow{n}$ colinéaires |
| **2 plans $\mathcal{P}_1, \mathcal{P}_2$** | **Parallèles** (stricts ou confondus) : $\overrightarrow{n}_1, \overrightarrow{n}_2$ colinéaires | **Sécants** selon une **droite** : $\overrightarrow{n}_1, \overrightarrow{n}_2$ non colinéaires | **Perpendiculaires** : $\overrightarrow{n}_1 \cdot \overrightarrow{n}_2 = 0$ |

:::methode[Montrer que 4 points $A, B, C, D$ sont coplanaires (exemple rédigé)]
1. Calculer $\overrightarrow{AB}$, $\overrightarrow{AC}$ et $\overrightarrow{AD}$.
2. Vérifier que $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ne sont pas colinéaires (donc $A, B, C$ définissent un plan).
3. Chercher $\alpha, \beta \in \mathbb{R}$ tels que $\overrightarrow{AD} = \alpha\overrightarrow{AB} + \beta\overrightarrow{AC}$ : résoudre avec 2 coordonnées et **vérifier obligatoirement** dans la 3e coordonnée !

*Exemple :* $\overrightarrow{AB}(1;2;0)$, $\overrightarrow{AC}(0;1;1)$, $\overrightarrow{AD}(2;5;1)$. On a $x : \alpha = 2$, $z : \beta = 1$. On vérifie $y : 2(2) + 1(1) = 5$ — c'est exact ! Donc $\overrightarrow{AD} = 2\overrightarrow{AB} + \overrightarrow{AC}$ et les 4 points sont coplanaires.
:::

## 2. Produit scalaire, norme et orthogonalité

:::formule[Produit scalaire, norme et angle en repère orthonormé]{usage="Tester l'orthogonalité de deux vecteurs, calculer une longueur $AB$ ou déterminer l'angle géométrique $\theta = \widehat{(\overrightarrow{u},\overrightarrow{v})}$" units="Produit scalaire sans unité ; norme en unité de longueur ; $\theta$ en degrés ou radians" trap="Valable UNIQUEMENT en repère orthonormé ! Ne pas oublier les parenthèses autour des coordonnées négatives dans $x^2 + y^2 + z^2$"}
Pour $\overrightarrow{u}\begin{pmatrix}x\\y\\z\end{pmatrix}$ et $\overrightarrow{v}\begin{pmatrix}x'\\y'\\z'\end{pmatrix}$ :
$$\overrightarrow{u}\cdot\overrightarrow{v} = xx' + yy' + zz' = \|\overrightarrow{u}\|\cdot\|\overrightarrow{v}\|\cdot\cos(\theta) \qquad ; \qquad \|\overrightarrow{u}\| = \sqrt{x^2 + y^2 + z^2}$$
$$\overrightarrow{u} \perp \overrightarrow{v} \iff \overrightarrow{u}\cdot\overrightarrow{v} = 0$$
:::

:::theoreme[Orthogonalité d'une droite et d'un plan]
Une droite $(d)$ de vecteur directeur $\overrightarrow{u}$ est **orthogonale à un plan $\mathcal{P}$** dirigé par deux vecteurs non colinéaires $\overrightarrow{v}$ et $\overrightarrow{w}$ si et seulement si $\overrightarrow{u}$ est orthogonal à $\overrightarrow{v}$ **et** à $\overrightarrow{w}$ :
$$\overrightarrow{u}\cdot\overrightarrow{v} = 0 \quad \text{et} \quad \overrightarrow{u}\cdot\overrightarrow{w} = 0$$
**Conséquence fondamentale :** $\overrightarrow{u}$ est alors orthogonal à **toutes** les droites contenues dans $\mathcal{P}$ (c'est un **vecteur normal** à $\mathcal{P}$).
:::

:::attention[Droites orthogonales vs droites perpendiculaires]
Dans l'espace, deux droites sont **orthogonales** si leurs vecteurs directeurs vérifient $\overrightarrow{u}_1\cdot\overrightarrow{u}_2 = 0$ — elles ne se coupent pas forcément (ex. deux arêtes non coplanaires d'un cube) ! Elles sont **perpendiculaires** si elles sont orthogonales **et sécantes**.
:::

## 3. Représentation paramétrique d'une droite

:::formule[Représentation paramétrique d'une droite]{usage="Exprimer les coordonnées de tout point $M(x;y;z)$ d'une droite $(d)$ passant par $A(x_A;y_A;z_A)$ et de vecteur directeur $\overrightarrow{u}(a;b;c)$" units="Paramètre réel $t \in \mathbb{R}$" trap="Une droite possède une infinité de représentations paramétriques. Pour tester l'intersection de deux droites, il est OBLIGATOIRE d'utiliser deux paramètres différents ($t$ et $s$) !"}
$$M(x;y;z) \in (d) \iff \exists t \in \mathbb{R},\ \begin{cases} x = x_A + a t \\ y = y_A + b t \\ z = z_A + c t \end{cases}$$
:::

:::methode[Tester si un point appartient à $(d)$ ou trouver l'intersection de $(d_1)$ et $(d_2)$]
- **Appartenance d'un point $B(x_B;y_B;z_B)$ à $(d)$** : calculer la valeur de $t$ donnée par chaque ligne ; $B \in (d)$ si et seulement si les **trois lignes donnent le même réel $t$**.
- **Intersection de $(d_1)$ et $(d_2)$** : poser $t$ pour $(d_1)$ et $s$ pour $(d_2)$, résoudre le système des 2 premières équations pour trouver $(t, s)$, puis **vérifier la 3e équation**. Si elle est vérifiée, les droites sont sécantes au point obtenu en remplaçant $t$ dans $(d_1)$ ; sinon elles sont non coplanaires.
:::

## 4. Équation cartésienne d'un plan, projeté orthogonal et volume

:::formule[Équation cartésienne d'un plan]{usage="Caractériser l'ensemble des points $M(x;y;z)$ d'un plan $\mathcal{P}$ de vecteur normal $\overrightarrow{n}(a;b;c) \ne \overrightarrow{0}$" units="Réels $(a,b,c) \ne (0,0,0)$" trap="Si une lettre est absente (ex. $2y + z - 10 = 0$), le coefficient devant $x$ vaut $0$, donc $\overrightarrow{n}(0;2;1)$ !"}
$$M(x;y;z) \in \mathcal{P} \iff ax + by + cz + d = 0 \qquad \text{avec } d = -(ax_A + by_A + cz_A) \text{ pour } A \in \mathcal{P}$$
:::

:::methode[Trouver le projeté orthogonal $H$ d'un point $M$ sur un plan $\mathcal{P}$ (rédaction Bac)]
1. $H$ est l'intersection de $\mathcal{P}$ et de la droite $(\Delta)$ passant par $M$ et de vecteur directeur $\overrightarrow{n}$ (vecteur normal à $\mathcal{P}$).
2. Écrire une représentation paramétrique de $(\Delta) : x = x_M + at,\ y = y_M + bt,\ z = z_M + ct$.
3. Injecter dans $ax + by + cz + d = 0$ : on obtient une équation du 1er degré en $t$ qui donne $t_H = -\dfrac{ax_M+by_M+cz_M+d}{a^2+b^2+c^2}$.
4. Remplacer $t_H$ dans $(\Delta)$ pour lire les coordonnées exactes de $H$.

*Exemple :* $M(1;0;2)$ et $\mathcal{P} : 2x - y + 2z - 12 = 0$ ($\overrightarrow{n}(2;-1;2)$). $(\Delta) : x = 1+2t, y = -t, z = 2+2t$. Injection : $2(1+2t) - (-t) + 2(2+2t) - 12 = 0 \iff 9t - 6 = 0 \iff t_H = \frac{2}{3}$. D'où $H\left(\frac{7}{3}; -\frac{2}{3}; \frac{10}{3}\right)$ et $MH = |t_H|\cdot\|\overrightarrow{n}\| = \frac{2}{3} \times 3 = 2$.
:::

:::formule[Distance point-plan et volume d'un tétraèdre]{usage="Calculer directement la hauteur $h = d(M,\mathcal{P})$ et le volume d'un tétraèdre $ABCD$" units="Longueur ($u$) et volume ($u^3$)" trap="Ne jamais oublier la valeur absolue $|ax_M+by_M+cz_M+d|$, la racine carrée $\sqrt{a^2+b^2+c^2}$, ni le facteur $\frac{1}{3}$ dans le volume du tétraèdre"}
$$d(M, \mathcal{P}) = \dfrac{|ax_M + by_M + cz_M + d|}{\sqrt{a^2 + b^2 + c^2}} \qquad ; \qquad V_{\text{tétraèdre}} = \dfrac{1}{3} \times \mathcal{B}_{\text{base}} \times h$$
:::

## À connaître PAR CŒUR vs Donné au contrôle / au Bac

:::theoreme[À connaître PAR CŒUR (exigible sans document)]
- **Repère orthonormé de l'espace** : coordonnées de $\overrightarrow{AB}(x_B - x_A ; y_B - y_A ; z_B - z_A)$, milieu $I$, norme $\|\overrightarrow{u}\| = \sqrt{x^2 + y^2 + z^2}$ et distance $AB$.
- **Produit scalaire et orthogonalité** : $\overrightarrow{u}\cdot\overrightarrow{v} = xx' + yy' + zz' = \|\overrightarrow{u}\|\cdot\|\overrightarrow{v}\|\cos(\theta)$ et $\overrightarrow{u} \perp \overrightarrow{v} \iff \overrightarrow{u}\cdot\overrightarrow{v} = 0$.
- **Coplanarité, base et orthogonalité droite/plan** : $\overrightarrow{w} = \alpha\overrightarrow{u} + \beta\overrightarrow{v}$ ($\overrightarrow{u}, \overrightarrow{v}$ non colinéaires) ; une droite de vecteur directeur $\overrightarrow{u}$ est orthogonale à un plan si $\overrightarrow{u}$ est orthogonal à **deux vecteurs directeurs non colinéaires** du plan.
- **Représentation paramétrique d'une droite** passant par $A(x_A ; y_A ; z_A)$ de vecteur directeur $\overrightarrow{u}(a ; b ; c)$ : $x = x_A + at,\; y = y_A + bt,\; z = z_A + ct$ ($t \in \mathbb{R}$), avec **deux paramètres distincts** ($t$ et $s$) pour l'intersection de deux droites.
- **Équation cartésienne d'un plan** : $ax + by + cz + d = 0$ avec vecteur normal $\overrightarrow{n}(a ; b ; c) \ne \overrightarrow{0}$ (savoir trouver $d$ avec un point du plan et lire $\overrightarrow{n}$ directement).
- **Projeté orthogonal $H$ d'un point $M$ sur un plan $\mathcal{P}$** : méthode par intersection de $\mathcal{P}$ avec la droite passant par $M$ de vecteur directeur $\overrightarrow{n}$, et formule de la distance $d(M, \mathcal{P}) = \frac{|ax_M + by_M + cz_M + d|}{\sqrt{a^2 + b^2 + c^2}}$.
- **Volume d'un tétraèdre** : $V = \frac{1}{3} \times \mathcal{B}_{\text{base}} \times h$ (et aire d'un triangle rectangle $\frac{1}{2}ab$).
:::

:::prerequis[Donné dans l'énoncé au contrôle / au Bac (à savoir exploiter)]
- **Repère orthonormé et coordonnées des sommets** du solide (cube, pavé droit, pyramide, tétraèdre) : le repère est précisé dans l'énoncé (ex. $(A ; \overrightarrow{AB}, \overrightarrow{AD}, \overrightarrow{AE})$) ; il faut savoir en déduire les coordonnées des autres points ou milieux.
- **Vecteur normal ou équation cartésienne à vérifier** : les sujets proposent très souvent « Vérifier que $\overrightarrow{n}(\dots)$ est normal au plan $(ABC)$ » ou « Montrer qu'une équation de $(ABC)$ est $\dots$ » afin de permettre de poursuivre l'exercice.
- **Figure en perspective** (et éventuelle formule de volume spécifique hors tétraèdre/pavé) fournie pour visualiser les positions relatives et choisir la bonne base pour un calcul de volume.
- **Calculatrice en mode examen** pour les valeurs approchées d'angles ($\arccos$), de longueurs ou de volumes demandées en fin de question.
:::
