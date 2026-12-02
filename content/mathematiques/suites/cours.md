---
title: "Suites : récurrence, limites et comparaison"
subject: mathematiques
chapterSlug: suites
chapterNumber: 1
subtitle: "Raisonnement par récurrence, limites, théorèmes de comparaison et d'encadrement, suites monotones, suites géométriques"
estimatedMinutes: 45
sourceScope: lgf
prerequisites:
  - "Suites arithmétiques et géométriques (Première)"
  - "Sens de variation d'une suite"
keyNotions:
  - "Récurrence"
  - "Inégalité de Bernoulli"
  - "Limite finie et infinie"
  - "Formes indéterminées"
  - "Théorème des gendarmes"
  - "Convergence monotone"
  - "Suite géométrique"
sourceDocs:
  - "LGF/document/Mathématique/Cours_Maths_Terminale_Pronote/Chapitre 1 - Suites/T.C1 - 0.1 Leçon.pdf"
---

## Raisonnement par récurrence

:::prerequis[Vu en Première]
Une suite $(u_n)$ est définie soit **explicitement** ($u_n=f(n)$), soit **par récurrence** ($u_{n+1}=f(u_n)$ et $u_0$ donné). Elle est croissante si $u_{n+1}-u_n\ge 0$ pour tout $n$.
:::

:::theoreme[Principe de récurrence]
Soit $P(n)$ une propriété. Si
- **Initialisation** : $P(n_0)$ est vraie ;
- **Hérédité** : pour tout $k\ge n_0$, « $P(k)$ vraie » entraîne « $P(k+1)$ vraie » ;

alors $P(n)$ est vraie pour tout entier $n\ge n_0$.
:::

:::methode[Rédiger une récurrence]
1. Énoncer clairement $P(n)$.
2. **Initialisation** : vérifier $P(n_0)$ par calcul.
3. **Hérédité** : « Soit $k\ge n_0$ tel que $P(k)$ est vraie (hypothèse de récurrence). Montrons $P(k+1)$. » On part de $u_{k+1}=f(u_k)$ et on encadre avec l'hypothèse.
4. **Conclusion** : « $P(n_0)$ est vraie et $P$ est héréditaire, donc $P(n)$ est vraie pour tout $n\ge n_0$. »
:::

:::attention
L'initialisation est **indispensable**. Exemple : « $2^n$ est divisible par 3 » est héréditaire (si $2^k=3p$ alors $2^{k+1}=3\times 2p$) mais **fausse pour tout $n$**.
:::

:::theoreme[Inégalité de Bernoulli]
Pour tout réel $a\ge 0$ et tout entier naturel $n$ : $(1+a)^n\ge 1+na$.

*Démonstration (au programme).* Initialisation : $(1+a)^0=1=1+0\times a$. Hérédité : si $(1+a)^k\ge 1+ka$, en multipliant par $1+a>0$ : $(1+a)^{k+1}\ge(1+a)(1+ka)=1+(k+1)a+ka^2\ge 1+(k+1)a$ car $ka^2\ge0$.
:::

## Limite d'une suite

:::definition[Limite infinie]
$\displaystyle\lim_{n\to+\infty}u_n=+\infty$ si $u_n$ est aussi grand que l'on veut à partir d'un certain rang : pour tout réel $A$, il existe un rang $n_0$ tel que $u_n>A$ pour tout $n\ge n_0$.
:::

:::definition[Limite finie, convergence]
$\displaystyle\lim_{n\to+\infty}u_n=L$ si tout intervalle ouvert contenant $L$ contient tous les termes de la suite à partir d'un certain rang. La suite est alors **convergente** ; sinon elle est **divergente**.
:::

:::attention
Divergente ne veut pas dire « tend vers l'infini » : $((-1)^n)$ est divergente et n'a **aucune** limite.
:::

:::theoreme[Limites usuelles]
$\displaystyle\lim n=\lim n^2=\lim\sqrt n=+\infty$ et $\displaystyle\lim\frac1n=\lim\frac1{n^2}=\lim\frac1{\sqrt n}=0$.
:::

### Opérations sur les limites

| $\lim u_n$ | $\lim v_n$ | $\lim(u_n+v_n)$ |
|---|---|---|
| $L$ | $L'$ | $L+L'$ |
| $L$ | $\pm\infty$ | $\pm\infty$ |
| $+\infty$ | $+\infty$ | $+\infty$ |
| $-\infty$ | $-\infty$ | $-\infty$ |
| $+\infty$ | $-\infty$ | **F.I.** |

Pour le produit, la règle des signes s'applique ; $0\times\infty$ est indéterminé. Pour le quotient, $\frac{\infty}{\infty}$ et $\frac00$ sont indéterminés.

:::attention[Les 4 formes indéterminées]
$\infty-\infty$, $\;0\times\infty$, $\;\dfrac{\infty}{\infty}$, $\;\dfrac00$. Il faut **lever l'indétermination** par un calcul algébrique.
:::

:::methode[Lever une forme indéterminée]
- **Polynôme / fraction rationnelle** : factoriser par le terme de plus haut degré ($n^2$, $n$…) puis utiliser $\frac1n\to0$.
- **Racines** : multiplier par la quantité conjuguée.
- **Suite géométrique** : factoriser par le terme dominant ($q^n$ avec $|q|$ le plus grand).
:::

## Comparaison et encadrement

:::theoreme[Théorème de comparaison]
Si $u_n\le v_n$ à partir d'un certain rang et $\displaystyle\lim u_n=+\infty$, alors $\displaystyle\lim v_n=+\infty$.
De même, si $u_n\ge v_n$ et $\lim u_n=-\infty$, alors $\lim v_n=-\infty$.
:::

:::theoreme[Théorème des gendarmes]
Si $u_n\le v_n\le w_n$ à partir d'un certain rang et $\lim u_n=\lim w_n=L$, alors $\lim v_n=L$.
:::

:::methode
Comparaison → pour une limite **infinie**. Encadrement → pour une limite **finie**. Exemple : $\dfrac{\cos n}{n}$ : on a $-\dfrac1n\le\dfrac{\cos n}n\le\dfrac1n$, donc la limite est $0$.
:::

## Suites majorées, minorées, monotones

:::definition[Majorée, minorée, bornée]
$(u_n)$ est **majorée** s'il existe $M$ tel que $u_n\le M$ pour tout $n$, **minorée** s'il existe $m$ tel que $u_n\ge m$, **bornée** si elle est les deux.
:::

:::theoreme[Convergence monotone (admis)]
- Croissante **et majorée** ⟹ convergente.
- Décroissante **et minorée** ⟹ convergente.
:::

:::attention
Ce théorème donne l'existence de la limite, **pas sa valeur**. Une suite décroissante minorée par $2$ peut converger vers $4$ : la limite est seulement $\ge 2$.
:::

:::theoreme[Corollaire]
Croissante et **non majorée** ⟹ $\lim u_n=+\infty$. Décroissante et non minorée ⟹ $\lim u_n=-\infty$.
:::

:::methode[Étudier une suite $u_{n+1}=f(u_n)$ au Bac]
1. Récurrence : montrer un encadrement (ex. $0\le u_n\le 3$).
2. Récurrence ou signe de $u_{n+1}-u_n$ : monotonie.
3. Convergence monotone ⟹ la suite converge vers $L$.
4. Si $f$ est continue, $L$ vérifie $L=f(L)$ : on résout.
:::

## Suites géométriques

:::prerequis[Vu en Première]
$(u_n)$ géométrique de raison $q$ : $u_{n+1}=q\,u_n$ et $u_n=u_0\,q^n$.
:::

:::theoreme[Limite de $q^n$]
| $q\le-1$ | $-1<q<1$ | $q=1$ | $q>1$ |
|---|---|---|---|
| pas de limite | $0$ | $1$ | $+\infty$ |

*Preuve ($q>1$)* : on pose $q=1+a$, $a>0$ ; Bernoulli donne $q^n\ge1+na\to+\infty$, puis comparaison.
:::

:::formule[Somme des termes d'une suite géométrique]{usage="Calculer $1+q+\dots+q^n$ ou une somme de termes consécutifs" units="Sans unité (nombre de termes : $n+1$)" trap="Compter $n+1$ termes (de $q^0$ à $q^n$), pas $n$ ; et $q\ne1$"}
$$1+q+q^2+\dots+q^n=\frac{1-q^{n+1}}{1-q}\quad(q\ne1)$$
:::

:::formule[Termes généraux et sommes (suites arithmétique et géométrique)]{usage="Exprimer $u_n$ en fonction de $n$ ou calculer une somme de termes consécutifs" units="Sans unité ($n \in \mathbb{N}$)" trap="Bien vérifier si le premier terme est $u_0$ ou $u_1$ : pour une suite géométrique partant de $u_p$, $u_n = u_p \cdot q^{n-p}$"}
- **Arithmétique** (raison $r$) : $u_n = u_0 + nr$ ; $S = (\text{nb termes}) \times \dfrac{\text{premier} + \text{dernier}}{2}$
- **Géométrique** (raison $q$) : $u_n = u_0 \cdot q^n$ ; $\lim_{n\to+\infty} q^n = 0$ si $-1<q<1$, $+\infty$ si $q>1$
:::

:::formule[Inégalité de Bernoulli et théorème du point fixe]{usage="Démontrer la divergence de $q^n$ ($q>1$) ou trouver la limite $\ell$ d'une suite récurrente $u_{n+1}=f(u_n)$" units="Sans unité ($a > 0$, $n \in \mathbb{N}$)" trap="Le théorème du point fixe exige de prouver D'ABORD que $(u_n)$ converge (ex. par convergence monotone) et que $f$ est continue !"}
$$(1+a)^n \ge 1 + na \quad (a > 0) \qquad ; \qquad u_{n+1} = f(u_n) \text{ converge vers } \ell \implies f(\ell) = \ell$$
:::

:::methode[Algorithme de seuil]
Pour trouver le premier rang $n$ tel que $u_n>A$ : `n ← 0 ; u ← u0 ; Tant que u ≤ A : n ← n+1 ; u ← f(u) ; Afficher n`.
:::

## À connaître PAR CŒUR vs Donné au contrôle / au Bac

:::theoreme[À connaître PAR CŒUR (exigible sans document)]
- **Raisonnement par récurrence** : les 3 étapes obligatoires (initialisation, hérédité, conclusion) et savoir expliquer pourquoi l'initialisation est indispensable.
- **Inégalité de Bernoulli et sa démonstration (exigible au Bac)** : pour tout réel $a \ge 0$ et tout $n \in \mathbb{N}$, $(1 + a)^n \ge 1 + na$.
- **Limites usuelles et opérations** : $\lim n = \lim n^2 = \lim \sqrt{n} = +\infty$, $\lim \frac{1}{n} = \lim \frac{1}{n^2} = \lim \frac{1}{\sqrt{n}} = 0$, les **4 formes indéterminées** ($\infty - \infty$, $0 \times \infty$, $\frac{\infty}{\infty}$, $\frac{0}{0}$) et les techniques de levée (factorisation par le terme dominant, quantité conjuguée).
- **Limite de $q^n$ et sa démonstration pour $q > 1$ (exigible au Bac)** : les 4 cas selon $q$ ($q \le -1$, $-1 < q < 1$, $q = 1$, $q > 1$), preuve via Bernoulli et comparaison.
- **Théorèmes de comparaison, des gendarmes et de convergence monotone** : croissante majorée $\implies$ convergente ; décroissante minorée $\implies$ convergente ; corollaires de divergence (croissante non majorée $\implies +\infty$, démonstration exigible).
- **Suites arithmétiques et géométriques** : termes généraux ($u_n = u_0 + nr$, $u_n = u_0 q^n$, $u_n = u_p q^{n-p}$) et somme géométrique $1 + q + \dots + q^n = \frac{1 - q^{n+1}}{1 - q}$ ($q \ne 1$).
- **Théorème du point fixe** : si $u_{n+1} = f(u_n)$ converge vers $\ell$ et $f$ est continue en $\ell$, alors $f(\ell) = \ell$.
:::

:::prerequis[Donné dans l'énoncé au contrôle / au Bac (à savoir exploiter)]
- **Suite auxiliaire** (ex. $v_n = u_n - \ell$ ou $v_n = \frac{1}{u_n - a}$) : généralement **fournie** dans l'énoncé pour se ramener à une suite géométrique ou arithmétique ; il faut savoir prouver la nature de $(v_n)$, exprimer $v_n$ puis $u_n$ en fonction de $n$.
- **Encadrement ou borne à prouver par récurrence** (ex. « Montrer par récurrence que $0 \le u_n \le 3$ ») et étude de la fonction associée $f$ lorsqu'elle est non triviale.
- **Squelette d'algorithme / script Python de recherche de seuil** (boucle `while`) à compléter ou interpréter (condition d'arrêt et signification de la valeur renvoyée).
- **Calculatrice en mode examen** (mode suites / table de valeurs) pour conjecturer la monotonie et la limite avant de démontrer.
:::
